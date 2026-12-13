// Ducky Dive "Explain it" feedback server (Cloudflare Worker).
//
// The app sends a theory question, the manual's answer and what the learner said.
// This worker asks Claude for short coaching feedback and returns it as JSON.
// The Anthropic API key lives ONLY here, as the secret ANTHROPIC_API_KEY.
//
// It uses plain fetch() on purpose: the worker is pasted into the Cloudflare
// dashboard editor, which has no npm install step for the Anthropic SDK.
//
// Settings (Cloudflare > Worker > Settings > Variables and Secrets):
//   ANTHROPIC_API_KEY  (secret, required)
//   ALLOWED_ORIGINS    (optional, comma separated; default below)
//   DAILY_LIMIT        (optional, max feedbacks per visitor per day; default 60)

const MODEL = "claude-opus-5-5";
const DEFAULT_ORIGINS = "https://damienganem-a11y.github.io,capacitor://localhost,http://localhost:8765";

const SYSTEM = `You are a friendly, precise AIDA freediving instructor coaching a student who is preparing the AIDA theory exam.
The student was asked a question and answered OUT LOUD in their own words (the text is a speech-to-text transcript, so ignore filler words, small transcription errors and missing punctuation).
You get the question, the reference answer from the AIDA manual, and an explanation from the manual.
Judge only the freediving content against the reference. Do not add facts that are not in the reference or the explanation unless they are basic, uncontroversial safety facts.
Be encouraging but honest: a vague or partly wrong answer is not "correct".
Write in the same language the student used (French or English). Keep every item short: one sentence.
Never give medical advice beyond what the manual says.`;

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["score", "verdict", "good", "missing", "wrong", "tip"],
  properties: {
    score: { type: "integer", description: "0 to 100: how complete and correct the explanation is" },
    verdict: { type: "string", enum: ["correct", "partly", "wrong", "off_topic"] },
    good: { type: "array", items: { type: "string" }, description: "What the student got right (0-3 items)" },
    missing: { type: "array", items: { type: "string" }, description: "Key points from the reference they left out (0-3 items)" },
    wrong: { type: "array", items: { type: "string" }, description: "Statements that are incorrect or unsafe (0-3 items)" },
    tip: { type: "string", description: "One sentence to remember, phrased simply" }
  }
};

const hits = new Map(); // best-effort per-visitor counter (per worker instance)

function cors(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || DEFAULT_ORIGINS).split(",").map(s => s.trim());
  const ok = allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
    ok
  };
}

function json(body, status, headers) {
  const { ok, ...h } = headers;
  return new Response(JSON.stringify(body), { status, headers: { ...h, "Content-Type": "application/json" } });
}

const clip = (s, n) => String(s || "").slice(0, n);

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const h = cors(origin, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: (({ ok, ...x }) => x)(h) });
    if (request.method === "GET") return json({ ok: true, service: "ducky-dive-feedback", key: !!env.ANTHROPIC_API_KEY }, 200, h);
    if (request.method !== "POST") return json({ error: "method" }, 405, h);
    if (!h.ok) return json({ error: "origin not allowed" }, 403, h);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "The server has no API key yet." }, 503, h);

    // Simple daily limit per visitor, to protect the prepaid credit.
    const ip = request.headers.get("CF-Connecting-IP") || "?";
    const day = new Date().toISOString().slice(0, 10);
    const k = ip + day, n = (hits.get(k) || 0) + 1;
    hits.set(k, n);
    if (hits.size > 5000) hits.clear();
    if (n > (+env.DAILY_LIMIT || 60)) return json({ error: "Daily limit reached, try again tomorrow." }, 429, h);

    let b;
    try { b = await request.json(); } catch { return json({ error: "bad json" }, 400, h); }
    const q = clip(b.q, 600), ref = clip(b.ref, 600), expl = clip(b.e, 1500), said = clip(b.said, 3000);
    if (!q || !ref || said.trim().length < 3) return json({ error: "missing question or answer" }, 400, h);

    const user = `QUESTION: ${q}\n\nREFERENCE ANSWER (AIDA manual): ${ref}\n\nEXPLANATION (AIDA manual): ${expl || "(none)"}\n\nSTUDENT'S SPOKEN ANSWER (transcript):\n"""${said}"""`;

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "server-side-fallback-2026-07-01",
        "content-type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 4000,
        system: SYSTEM,
        output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
        fallbacks: "default",
        messages: [{ role: "user", content: user }]
      })
    });

    if (!r.ok) {
      const t = await r.text();
      const msg = r.status === 401 ? "The API key is not valid." : r.status === 429 ? "Too many requests, try again in a minute." : r.status === 400 && /credit/i.test(t) ? "The API credit is used up." : "Claude is not reachable right now.";
      return json({ error: msg, status: r.status }, 502, h);
    }
    const m = await r.json();
    if (m.stop_reason === "refusal") return json({ error: "Claude could not grade this answer." }, 502, h);
    const text = (m.content || []).filter(c => c.type === "text").map(c => c.text).join("");
    let fb;
    try { fb = JSON.parse(text); } catch { return json({ error: "Unreadable feedback, try again." }, 502, h); }
    return json(fb, 200, h);
  }
};
