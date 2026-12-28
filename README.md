# My Study Agent (BTech CSE AIML · Sem 4 · Batch AM2)

An installable, **offline-first personal PWA** built with Next.js (App Router), TypeScript, Tailwind CSS, Lucide React, and Framer Motion — designed for a single student with **zero API keys, zero login, and zero paid services**.

## Key Features

- **Today & Missed Task Carryover (`/workspace`)**
  - Live `Asia/Kolkata` **Now** and **Next** task cards.
  - Date-locked completion ticks (`YYYY-MM-DD`); other days are read-only previews.
  - **Bad-Day Minimum** mode for low-energy days.
  - **Missed Tasks Carryover** starting strictly from `2026-12-28` (or first use), suggesting free daytime slots without ever cutting `22:30 – 05:30` sleep.
  - Live **25:00 Focus Pomodoro** and **3D Spring-Flip Train-Recall Flashcards**.
- **Learn (10 Sem 4 Subjects)**
  - Covers OS, Data Analytics, PNS, Full Stack, OS Lab, Constitution, Ambedkar, Hindi, plus editable **DAA**, **DAA Lab**, and **Equity**.
  - Original unit notes, key formulas, worked examples, verified video/search links, book suggestions, and 10-question quizzes per unit.
  - **Weak Topics Radar** highlights units scoring below 70% for extra revision.
- **16-Week Python DSA Coach**
  - Structured lessons, Striver A2Z Sheet link, progressive **Hint 1 → Hint 2 → Solution & Python Code**, and a **3-day spaced revision queue**.
- **Progress, Habits & Exams**
  - Streak tracker, 7-day completion chart, `9.0` SGPA goal, exercise/reading/project/internship habits, and editable exam countdowns (`CA 20 · Mid-Sem 20 · End-Sem 60`).
- **Reminders, `.ics` Export & Settings**
  - 10:00 PM tomorrow-preview check-in and 3-day DAA/Equity syllabus reminder.
  - One-click `.ics` calendar export for native phone notifications.
  - Light / Dark mode toggle and JSON backup & restore.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (personal dashboard) or `http://localhost:3000/workspace` (offline PWA).

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```
