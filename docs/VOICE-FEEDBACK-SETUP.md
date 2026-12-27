# "Explain it out loud": set up Claude feedback (about 15 minutes, all from a phone or any browser)

The app asks a question, you answer out loud, and Claude tells you what you got right, what's missing and what's wrong.
Claude is reached through a tiny free server (a Cloudflare Worker) that keeps your API key secret.
The key is never put inside the app, so nobody can copy it from the page.

## 1. Anthropic API credit (prepaid)

1. Open https://console.anthropic.com and create an account (it's separate from your Claude subscription).
2. Go to **Settings › Billing**, add a card and buy **$5** of credit. Leave **auto-reload off**: when the credit is used up, feedback just stops, nothing more is charged.
3. Go to **Settings › API keys › Create key**, name it `ducky-dive`, and copy it. Keep the tab open: the key is only shown once.
   Don't paste the key in a chat, an email or the app.

Cost: one feedback is a short request to Claude Opus 5.5. A practice session of 20 answers costs a few cents, so $5 lasts a long time.

## 2. The feedback server (Cloudflare Worker, free plan)

1. Open https://dash.cloudflare.com and create a free account.
2. Go to **Workers & Pages › Create › Import a repository**, pick `ducky-dive`, root directory `worker`, name `ducky-feedback`, then **Deploy**.
   (Pasting the code by hand no longer works: the server is now several files plus a counter, all described in `worker/wrangler.toml`.)
3. Go back to the worker, then **Settings › Variables and Secrets › Add**:
   - Type **Secret**, name `ANTHROPIC_API_KEY`, value: paste your key. **Deploy**.
4. Copy the worker address shown at the top, like `https://ducky-feedback.<your-name>.workers.dev`.
   Opening it in the browser should show `{"ok":true,...}`.

Optional settings in the same place (as plain text variables):
- `DAILY_LIMIT`: maximum feedbacks per person per day (default 60).
- `GLOBAL_DAILY_LIMIT`: maximum feedbacks per day for everyone together (default 500). This is the ceiling on the bill: raise it as the app grows.
- `ALLOWED_ORIGINS`: which websites may use the server. The default already allows the GitHub Pages app and the iOS app.

## 3. Connect the app

The address is written in two places, which must match: `SERVER` in `voice.js` and `connect-src` in the security policy at the top of `index.html`. Learners can no longer change it.

**After changing any question, answer or translation:** run `node scripts/gen-bank.mjs` and commit `worker/bank.js`. The server refuses questions it doesn't know; GitHub's "Checks" turns red when this was forgotten.

Tap 🇬🇧 EN / 🇫🇷 FR to choose the language you speak in; the feedback comes back in that language.

## If something goes wrong

- "The API key is not valid": re-create the key and replace the secret in Cloudflare.
- "The API credit is used up": add credit in the Anthropic console.
- "Unknown question": `worker/bank.js` is out of date (see step 3), or the phone has a very old version of the app.
- "Limit reached": the daily or per-minute limit, for this person or for everyone (`GLOBAL_DAILY_LIMIT`).
- "origin not allowed": you opened the app from another address; add it to `ALLOWED_ORIGINS`.
- To stop everything at once: delete the key in the Anthropic console.
