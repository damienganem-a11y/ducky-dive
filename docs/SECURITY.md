# How Ducky Dive is protected

There are no accounts, no payments and no database of learners. Names, progress and training history stay on the phone.

| What | Protection | Where |
|---|---|---|
| The app's pages | A strict security policy: only the app's own files can run or load, and the only outside address is our feedback server | top of `index.html` |
| Challenge links | Come from anyone, so only a short name, numbers in range and a known course are kept | `readChal()` in `app.js` |
| What learners say or write | Sent only after they agree; can be turned off in Me › Settings | `consent()` in `voice.js` |
| The AI key | Only in Cloudflare, as a secret. Never in the app or on GitHub | `worker/feedback-worker.js` |
| The AI bill | The server only accepts the app's own questions, with limits per person and for everyone, per minute and per day | `worker/bank.js`, class `Limiter` |
| Server storage | No recording and no answer. Only counters, under a scrambled code that changes every day | class `Limiter` |
| Website | Served by Cloudflare with HTTPS only (HSTS), no display inside other sites, microphone only for our own page | `wrangler.toml`, `scripts/build-web.mjs` |
| Fonts | Served by the app: no call to Google | `fonts/` |
| Builds | GitHub Actions pinned to exact versions, packages may not run code at install, weekly update checks | `.github/` |

## Rules when changing the app

- No inline `<script>` and no `onclick="…"`-style attributes: the policy blocks them. For a missing picture use `data-fb` (see `boot.js`).
- Anything typed by a person or read from a link goes through `esc()` before it is shown.
- A new outside address must be added to the policy in `index.html`, on purpose.
- After changing questions or translations: `node scripts/gen-bank.mjs`.
- Never write a key in the code, a commit message or a chat.

## If a key leaks

- AI key: Anthropic console › API keys › delete it, create a new one, replace the secret `ANTHROPIC_API_KEY` in Cloudflare.
- Apple key: App Store Connect › Users and Access › Integrations › revoke it, make a new one, replace the `ASC_…` secrets on GitHub.
