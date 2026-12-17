// Ducky Dive "Explain it" feedback server (Cloudflare Worker).
// Also grades the Written exam: list questions send pts (accepted points), n (points needed), o (order matters).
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
// Workers AI binding "AI" (set in wrangler.toml) powers:
//   POST /stt  raw audio body (iPhone m4a or webm)  -> {text}   (Whisper)
//   POST /tts  {text}                                -> audio/mpeg (Deepgram Aura voice)

const MODEL = "claude-opus-5-5";
const DEFAULT_ORIGINS = "https://damienganem-a11y.github.io,capacitor://localhost,http://localhost:8765";

const SYSTEM = `You are a friendly, precise AIDA freediving instructor coaching a student who is preparing the AIDA theory exam.
The student was asked a question and answered OUT LOUD in their own words (the text is a speech-to-text transcript, so ignore filler words, small transcription errors and missing punctuation).
You get the question, the reference answer from the AIDA manual, and an explanation from the manual.
Judge only the freediving content against the reference. Do not add facts that are not in the reference or the explanation unless they are basic, uncontroversial safety facts.
Be encouraging but honest: a vague or partly wrong answer is not "correct".
Write the feedback in the language named in the request (the app's language). Keep every item short: one sentence.
Never give medical advice beyond what the manual says.

Some questions are LIST questions, like a written exam: "Name four signs of…". Then you also get the number of points required and the list of accepted points.
For a list question:
- Count each distinct point the student gave that matches an accepted point (same meaning in other words counts; a clearly correct fact from the reference that is not on the list counts too). Two words for the same idea count once.
- score = round(100 × min(valid points, required) / required). Take off up to 20 for a wrong or unsafe statement. If ORDER MATTERS, take off up to 25 when the steps are in a clearly wrong order.
- "good": the points they got (short). "missing": accepted points they could have added, up to the number still needed (at least 1 if the score is below 100). "wrong": incorrect or unsafe statements.
- count: the number of valid points you counted.
For other questions, count is 0.`;

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["score", "verdict", "good", "missing", "wrong", "tip", "count"],
  properties: {
    score: { type: "integer", description: "0 to 100: how complete and correct the explanation is" },
    verdict: { type: "string", enum: ["correct", "partly", "wrong", "off_topic"] },
    good: { type: "array", items: { type: "string" }, description: "What the student got right (0-3 items)" },
    missing: { type: "array", items: { type: "string" }, description: "Key points from the reference they left out (0-3 items)" },
    wrong: { type: "array", items: { type: "string" }, description: "Statements that are incorrect or unsafe (0-3 items)" },
    tip: { type: "string", description: "One sentence to remember, phrased simply" },
    count: { type: "integer", description: "List questions: number of valid distinct points given; otherwise 0" }
  }
};

const STT_MODEL = "@cf/openai/whisper-large-v3-turbo";
// Natural voices on Workers AI: English (Aura 1) and Spanish (Aura 2). French and Italian are read by the device voice in the app.
const TTS = { en: { model: "@cf/deepgram/aura-1", speaker: "asteria" }, es: { model: "@cf/deepgram/aura-2-es", speaker: "carina" } };
const LANGS = { en: "English", fr: "French", es: "Spanish", it: "Italian" };

const hits = new Map(); // best-effort per-visitor counter (per worker instance)
function over(kind, ip, max) {
  const k = kind + ip + new Date().toISOString().slice(0, 10), n = (hits.get(k) || 0) + 1;
  hits.set(k, n);
  if (hits.size > 5000) hits.clear();
  return n > max;
}
function b64(buf) {
  const u = new Uint8Array(buf); let s = "";
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}

function cors(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || DEFAULT_ORIGINS).split(",").map(s => s.trim());
  const ok = allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Expose-Headers": "Content-Type",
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
    if (request.method === "GET") return json({ ok: true, service: "ducky-dive-feedback", key: !!env.ANTHROPIC_API_KEY, ai: !!env.AI }, 200, h);
    if (request.method !== "POST") return json({ error: "method" }, 405, h);
    if (!h.ok) return json({ error: "origin not allowed" }, 403, h);
    
    const ip = request.headers.get("CF-Connecting-IP") || "?";
    const path = new URL(request.url).pathname.replace(/\/+$/, "");

    if (path === "/stt") {
      if (!env.AI) return json({ error: "Speech recognition isn't enabled on the server." }, 503, h);
      if (over("stt", ip, 400)) return json({ error: "Daily limit reached, try again tomorrow." }, 429, h);
      const buf = await request.arrayBuffer();
      if (buf.byteLength < 800) return json({ error: "I didn't hear anything, try again." }, 400, h);
      if (buf.byteLength > 8e6) return json({ error: "That recording is too long." }, 413, h);
      const lang = (new URL(request.url).searchParams.get("lang") || "en").slice(0, 2);
      try {
        const r = await env.AI.run(STT_MODEL, { audio: b64(buf), language: lang, vad_filter: true,
          initial_prompt: "Freediving theory: apnea, equalization, Frenzel, Valsalva, CO2, O2, hypoxia, blackout, LMC, buddy, lanyard, residual volume, AIDA." });
        return json({ text: (r && r.text || "").trim() }, 200, h);
      } catch (e) { return json({ error: "Couldn't understand the recording." }, 502, h); }
    }

    if (path === "/tts") {
      if (!env.AI) return json({ error: "Voice isn't enabled on the server." }, 503, h);
      if (over("tts", ip, 600)) return json({ error: "Daily limit reached." }, 429, h);
      let t, l; try { const b = await request.json(); t = clip(b.text, 900).trim(); l = String(b.lang || "en").slice(0, 2); } catch { t = ""; }
      if (!t) return json({ error: "no text" }, 400, h);
      const v = TTS[l];
      if (!v) return json({ error: "No server voice for this language." }, 400, h);
      const cache = caches.default, key = new Request("https://tts.cache/" + v.speaker + "/" + encodeURIComponent(t));
      let res = await cache.match(key);
      if (!res) {
        try {
          const r = await env.AI.run(v.model, { text: t, speaker: v.speaker, encoding: "mp3" }, { returnRawResponse: true });
          const audio = await r.arrayBuffer();
          res = new Response(audio, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=2592000" } });
          await cache.put(key, res.clone());
        } catch (e) { return json({ error: "Voice unavailable." }, 502, h); }
      }
      const { ok, ...hh } = h;
      return new Response(res.body, { headers: { ...hh, "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=86400" } });
    }

    // Simple daily limit per visitor, to protect the prepaid credit.
    if (!env.ANTHROPIC_API_KEY) return json({ error: "The server has no API key yet." }, 503, h);
    if (over("fb", ip, +env.DAILY_LIMIT || 60)) return json({ error: "Daily limit reached, try again tomorrow." }, 429, h);

    let b;
    try { b = await request.json(); } catch { return json({ error: "bad json" }, 400, h); }
    const q = clip(b.q, 600), ref = clip(b.ref, 600), expl = clip(b.e, 1500), said = clip(b.said, 3000), lang = LANGS[String(b.lang || "").slice(0, 2)] || "";
    if (!q || !ref || said.trim().length < 3) return json({ error: "missing question or answer" }, 400, h);

    const pts = Array.isArray(b.pts) ? b.pts.slice(0, 15).map(x => clip(x, 200)) : null, need = Math.max(1, Math.min(10, b.n | 0 || 1));
    const list = pts && pts.length ? `\n\nLIST QUESTION: the student must give ${need} point(s).${b.o ? " ORDER MATTERS (these are steps)." : ""}\nACCEPTED POINTS:\n${pts.map(x => "- " + x).join("\n")}` : "";
    const user = `QUESTION: ${q}${list}\n\nREFERENCE ANSWER (AIDA manual): ${ref}\n\nEXPLANATION (AIDA manual): ${expl || "(none)"}\n\nSTUDENT'S SPOKEN ANSWER (transcript):\n"""${said}"""\n\nFEEDBACK LANGUAGE: ${lang || "the language the student used"}`;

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
