# Ducky Dive on iOS (Capacitor) – setup and automation

The repo is now the Capacitor project. The web app stays at the root (it is also what GitHub Pages serves). `npm run build` copies it into `www/`, and Capacitor puts `www/` inside the iOS app.

## 1. One-time setup on the Mac (Terminal)

```bash
cd ~/Documents                      # or wherever you keep projects
git clone https://github.com/damienganem-a11y/ducky-dive.git
cd ducky-dive
npm install
npx cap add ios                     # creates the ios/ folder (once)
npm run ios                         # copies the web files, syncs, opens Xcode
```

In Xcode: select the **App** target › Signing & Capabilities › Team = your Apple account. Press ▶ to run on your iPhone.

If your current Xcode project used another bundle id, change `appId` in `capacitor.config.json` to the same value before `npx cap add ios`.

Then save the iOS project in the repo:

```bash
git add ios package.json capacitor.config.json
git commit -m "Add iOS project"
git push
```

## 2. Day to day

Claude pushes changes to GitHub. On the Mac:

```bash
git pull && npm run ios
```

Step 3 does it without a Mac.

## 3. TestFlight, without a Mac

GitHub's own Mac builds the app, signs it and sends it (`.github/workflows/ios-testflight.yml`, same recipe as Tour Docs).

**Once, by the owner:**

1. **The app in App Store Connect**: Apps › + › New App. Platform iOS, name Ducky Dive, language English, bundle ID `com.duckydive.app`, SKU `duckydive`. If the bundle ID is not in the list, first add it on developer.apple.com › Identifiers.
2. **The keys on GitHub**: ducky-dive › Settings › Secrets and variables › Actions › New repository secret. The key belongs to the whole Apple account, so the one made for Tour Docs works here too.

| Secret | Value |
|---|---|
| `ASC_KEY_ID` | The key's ID, 10 letters and digits |
| `ASC_ISSUER_ID` | The Issuer ID, shown above the list of keys |
| `ASC_KEY` | The whole text of the .p8 file, with its BEGIN and END lines |

All three come from App Store Connect › Users and Access › Integrations › App Store Connect API. GitHub never shows a saved secret again and Apple lets you download the .p8 only once: if the file is lost, make a new key (Admin role).

**Then, for each version:** put `[send to apple]` in the message of a commit on `main`, or press Actions › iOS → TestFlight › Run workflow. Other pushes send nothing. `[iphone build]` only checks that the app builds and `[check signing]` also signs, on any branch.

The build number is the run number. To change the version people see (1.0), edit `MARKETING_VERSION` everywhere in the Xcode project. Texts for testers and for Apple: `docs/TESTFLIGHT.md`.

## 4. Native features (notifications, screen on, Live Activity)

The app has its own small native plugin, `ios/App/App/DuckyNativePlugin.swift`, which the web code reaches through `native.js` (on the website every call does nothing).

| Feature | Where | Notes |
|---|---|---|
| Screen stays on during a training session | `keepAwake` | `isIdleTimerDisabled` while a session runs |
| Notification at every step (hold, breathe, done) | `schedule("sess", …)` | Rescheduled at each step, so they ring on time even when the phone is locked. Not shown while the app is open. |
| Daily study reminder | `schedule("rem", …)` | Me tab › Daily reminder. The next 7 days are planned ahead and rebuilt after every save; today is skipped once you've practised; "your streak ends tonight" when you have a streak of 2+ days. |
| Lock Screen + Dynamic Island timer | `liveStart/liveUpdate/liveEnd` | Live Activity drawn by the **DuckyLive** widget extension (`ios/App/DuckyLive/`). The countdown runs natively, so it stays exact while the app sleeps. |
| Haptics | `haptic` | Replaces `navigator.vibrate`, which iOS ignores |

When you come back to the app after the phone was locked, the session catches up with the steps that ended in the meantime.

**First run after pulling this:** `git pull && npm run sync`, open Xcode, select the **DuckyLive** target › Signing & Capabilities › make sure your Team is selected (same as App), then Run the **App** scheme. iOS asks for notification permission the first time you start a session or turn on the reminder. Live Activities need iOS 16.2+; on an iPhone without a Dynamic Island the timer shows on the Lock Screen only.
