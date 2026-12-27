# 🤿 AIDA Speedrun (AIDA2 + AIDA3)

**Freediver theory, minus the 139 pages.**

A fun, mobile-friendly trainer for the AIDA2 Freediver and AIDA3 Advanced Freediver theory exams: short lessons, quick quizzes, a mock exam and a numbers blitz.

👉 **Play:** https://damienganem-a11y.github.io/aida2-speedrun/

## What's inside

- **3 levels, switchable any time**: 🎓 Full course by default (42 parts: read, mini-quiz, next part, then the chapter test), 📘 Standard (each chapter explained topic by topic), ⚡ Speedrun (essentials only)
- **8 interactive labs**: depth & pressure, inside a breath hold (normal vs hyperventilated), table lab, buoyancy lab, dive response, recovery breathing pacer, static safety checks, reverse block / vertigo scenarios
- **39 study diagrams**: lung volumes, Boyle's law, ear and sinuses, Valsalva vs Frenzel, shallow water blackout, training tables and more, redrawn for mobile and tappable to enlarge
- **Two courses**: pick AIDA2 or AIDA3 at the start, switch any time; each keeps its own progress, XP, badges and exam history
- **Dive map**: chapters are stops on a rope down to the bottom plate (20 m for AIDA2, 30 m for AIDA3) (the mock exam)
- **Gamification**: 7 diver levels earned by completing dive-path stops (then passing the mock exam for the top level), XP as points for the buddy board, 19 badges, day streak, daily goal ring, chapter stars

- **11 lessons**: each chapter as a 2-minute read with a TL;DR, the numbers to know, the must-know points and the classic exam traps
- **193 multiple-choice questions** with an explanation after every answer
- **Mock exam**: 30 questions across all chapters, 25 minutes, pass at 75% 
- **Numbers blitz**: 60 seconds of depths, pressures, times and ratios
- **Fix mistakes**: replays only what you got wrong
- **Cheat sheet**: every key number and acronym on one page
- **Depth gauge**: every mastered question takes you deeper, the plate = everything mastered
- **Buddy mode**: several players per device, plus challenge links that give your friend the exact same exam

Progress is stored in your browser (localStorage) and never leaves it. The only thing sent is what you say or write in "Explain it" and the written exam, once you have agreed: the recording to our Cloudflare server (speech to text), the text to Claude (feedback). How this is protected: `docs/SECURITY.md`.

## Run it locally

Static files, no build:

```bash
python3 -m http.server
```

## Edit the questions

Questions and Speedrun lessons live in `data.js`, Standard/Full course parts in `course.js` (each part lists the question indexes used for its mini-quiz). In each question, `a[0]` is the correct answer (options are shuffled at runtime). Add `n: true` to include a question in the Numbers blitz.

## Disclaimer

Unofficial study companion, written from the AIDA2 Freediver Manual v2.0 (2025) and the AIDA3 Advanced Freediver Manual v2.0 (2026). Not affiliated with or endorsed by AIDA International. The official manual and your AIDA instructor are the reference. Never hold your breath in water without a qualified buddy.

## Podcast (audio)

Every chapter of both courses has two audio episodes in `audio/`:

- **Lesson**: the full course text read aloud, then the key numbers and exam traps.
- **Oral quiz**: each question and its 4 answers are read, then a 5-second pause to answer out loud, then the correct answer and why.

Play them from a chapter page (Listen) or from Me › Podcast. Playback continues with the screen locked and moves on to the next episode by itself. Speed: 0.85× to 1.5×. Voices are generated with Kokoro (open-source TTS), including the short diagram descriptions in audio/fig/ `pod.js` lists the episodes and their durations.
