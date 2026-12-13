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
2. Go to **Workers & Pages › Create › Create Worker** (start from "Hello World").
3. Name it `ducky-feedback`, then **Deploy**.
4. Click **Edit code**, delete everything, and paste the whole content of
   https://github.com/damienganem-a11y/ducky-dive/blob/main/worker/feedback-worker.js
   (open it, use the "Copy raw file" button). Click **Deploy**.
5. Go back to the worker, then **Settings › Variables and Secrets › Add**:
   - Type **Secret**, name `ANTHROPIC_API_KEY`, value: paste your key. **Deploy**.
6. Copy the worker address shown at the top, like `https://ducky-feedback.<your-name>.workers.dev`.
   Opening it in the browser should show `{"ok":true,...,"key":true}`.

Optional settings in the same place (as plain text variables):
- `DAILY_LIMIT`: maximum feedbacks per person per day (default 60).
- `ALLOWED_ORIGINS`: which websites may use the server. The default already allows the GitHub Pages app and the iOS app.

## 3. Connect the app

1. In Ducky Dive, on the Dive screen, tap **Explain it out loud**.
2. Tap ⚙️, paste the worker address, **Save**.
3. Tap the microphone, explain your answer, then **Get feedback**.

Voice typing uses the browser's speech recognition. If the microphone button says it isn't available
(some iPhone home-screen apps), tap in the text box and use the 🎤 on the iPhone keyboard instead: it works the same way.
Tap 🇬🇧 EN / 🇫🇷 FR to choose the language you speak in; the feedback comes back in that language.

## If something goes wrong

- "The API key is not valid": re-create the key and replace the secret in Cloudflare.
- "The API credit is used up": add credit in the Anthropic console.
- "origin not allowed": you opened the app from another address; add it to `ALLOWED_ORIGINS`.
- To stop everything at once: delete the key in the Anthropic console.
