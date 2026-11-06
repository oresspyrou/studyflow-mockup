# StudyFlow — Interactive Mockup

StudyFlow is an AI study planner for university students. This repo is an
**interactive mockup**: a clickable preview of the app that looks and
behaves like the real thing but has no real backend or machine learning
behind it — all "AI" behavior is simulated with mocked data and simple
arithmetic, as specified for this assignment (ME366, HW1).

## The two AI surfaces

The assignment requires at least one of a recommender system or a
predictive model — StudyFlow demonstrates **both**:

- **Predictive model — "Predicted Risk"** (Dashboard screen): forecasts
  which course you're most likely to struggle with soonest, from mocked
  signals (days until exam, difficulty, last quiz score, hours studied).
  See `src/logic/riskModel.js`.
- **Recommender system — "Recommended Next Session"** (Dashboard screen)
  and the weekly plan (Schedule screen): suggests what to study next —
  topic, format, duration, and best time of day. See
  `src/logic/recommender.js`.

## Screens

- **Onboarding** — explains the app and shows your course list.
- **Dashboard** (home) — Predicted Risk card + Recommended Next Session
  card; "Refresh Risk Forecast" and "Shuffle" make both feel alive.
- **Session** — the active study session; "Mark Session Complete" updates
  your course's stats and risk forecast.
- **Courses** — all courses with a risk badge and progress bar each; tap
  a course to see the raw signals behind its risk score.
- **Schedule** — a mocked week-ahead study plan.
- **Settings** — profile, target study hours, notifications, and a
  "Reset Demo Data" button.

## Tech stack

React + Vite + Tailwind CSS. No backend, no router — all state is
in-memory (`useState` in `App.jsx`) and resets on page refresh or via
Settings → Reset Demo Data.

## Running locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints (defaults to `http://localhost:5173`).

## Project structure

```
src/
├── App.jsx              # top-level state + screen routing
├── data/mockData.js      # mocked courses, formats, times of day
├── logic/
│   ├── riskModel.js       # predictive "risk" model
│   └── recommender.js     # recommender logic
├── components/            # PhoneFrame, BottomNav, cards, badges
└── screens/               # Onboarding, Dashboard, Session, Courses, Schedule, Settings
```

## Team

- Orestis Spyrou
- _(add any teammates here — this was submitted as group work)_

## Roadmap

This mockup is the starting point for the semester. `src/logic/` and
`src/data/` are intentionally isolated so later homeworks can swap the
mocked risk model and recommender for real data pipelines/models without
touching the UI layer.
