# Stride & Strength

**A mobile-first hybrid training companion for strength, plyometrics, isometrics and running.**

Stride & Strength turns a structured eight-week athletic training programme into a guided, interactive workout player. It is built with vanilla HTML, CSS and JavaScript — no framework, API key, account or build process required.

## Features

- Five guided training sessions per week, with two designated recovery days.
- Rep-based strength and plyometric exercises with manual set completion.
- Timed isometric holds, including separate left/right steps and repeated bird-dog holds.
- Automatically starting rest countdowns and sequential running intervals.
- Spoken exercise announcements and three-second countdown cues using the browser Speech Synthesis API.
- Eight-week endurance and speed progression, with lighter running weeks in weeks 4 and 8.
- Workout history, session completion and selected training week stored locally.
- Pause, resume, previous-step and skip controls.
- Responsive, touch-friendly interface with a screen wake-lock request when supported.

## Weekly schedule

| Day | Session | Focus |
| --- | --- | --- |
| Monday | Lower body & power | Plyometrics, supported unilateral strength and isometrics |
| Tuesday | Endurance run | Conversational aerobic effort |
| Wednesday | Upper body & core | Upper-body strength and controlled core stability |
| Thursday | Recovery | Optional gentle mobility |
| Friday | Pace & speed run | Controlled fast intervals and easy recovery |
| Saturday | Full-body athletic | Coordination, balance and functional strength |
| Sunday | Complete rest | Recovery |

### Running progression

| Week | Easy run (excluding warm-up/cool-down) | Fast intervals | Recovery |
| --- | --- | --- | --- |
| 1 | 25 min | 6 × 1 min | 2 min |
| 2 | 30 min | 6 × 1 min | 2 min |
| 3 | 35 min | 7 × 1 min | 2 min |
| 4 | 25 min | 5 × 1 min | 2 min |
| 5 | 35 min | 5 × 2 min | 2 min |
| 6 | 40 min | 6 × 2 min | 2 min |
| 7 | 45 min | 5 × 3 min | 2 min |
| 8 | 30 min | 4 × 2 min | 2 min |

Adjust the programme to your ability, and progress only when recovering comfortably.

## Technology stack

| Layer | Technology |
| --- | --- |
| Presentation | Semantic HTML5, responsive CSS, CSS Grid and Flexbox |
| Application logic | Vanilla JavaScript (ES6+) |
| Timing | Timestamp-based countdowns and interval scheduling |
| Voice cues | Web Speech API (SpeechSynthesis) |
| Screen management | Screen Wake Lock API, where supported |
| Persistence | Browser localStorage |

## Project structure

```text
stride-and-strength/
├── index.html   # Application shell and navigation
├── style.css    # Responsive UI, cards, timer display, layout
├── app.js       # Workout data, progression, player and local history
└── README.md    # Project documentation and setup
```

## Local setup

### Prerequisites

- A modern browser (Safari, Chrome, Firefox or Edge).
- Git to clone the repository.
- Python 3 (optional, for serving the static files locally).

```bash
git clone https://github.com/MaitreyeeSharma/stride-and-strength.git
cd stride-and-strength
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser. Alternatively, open `index.html` directly; browser features may behave differently on file URLs. HTTPS hosting is recommended, especially for mobile wake-lock support.

## How the application works

1. **Plan selection:** Choose a training week and a session.
2. **Step generation:** The application expands each exercise into individual sets, side-specific repetitions or holds, and recovery steps.
3. **Workout player:** Rep-based exercises advance on manual completion. Hold and run timers use an absolute target timestamp to compute time remaining. Rest timers start automatically; running transitions continue through the interval sequence.
4. **Audio:** The player announces the current step and countdown using the device's available speech synthesizer.
5. **Completion:** Reaching the end records a session in localStorage. Ending early does not record completion; skipped steps can still count toward session completion.
6. **Progress:** The progress screen reads saved sessions and displays totals, the running progression, and history.

### Storage

Workout data is predefined in the client. No database or backend service is required. The selected week, voice preference and session history use browser-local storage; data is not synced across devices or sent to a server by the application.

## Deploy with GitHub Pages (optional)

This project has no build step and can be served directly from the repository root:

1. Open **Settings → Pages** in this repository.
2. Choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)`.
4. Save and wait for GitHub to publish the page.

After GitHub Pages is enabled, open the URL shown in the repository's Pages settings. This GitHub repository is separate from the existing private hosted app.

## iPhone usage and limitations

Open the deployed version in Safari, then use **Share → Add to Home Screen**. Tap a control to activate audio and keep the browser active during workouts.

- iOS may suspend speech and timers when the screen locks or the browser is backgrounded. The current timer recalculates when the app resumes, but missed cues and intervals may require manual adjustment.
- Wake lock and voice availability depend on browser and operating system support.
- Background music may be ducked, interrupted or compete with announcements.
- There is no integration with Google Fit, Fitbit or Apple Health; record activities independently if required.
- The app does not offer native offline installation, GPS or wearable heart-rate tracking.

## Safety and training scope

The programme favours supported strength exercises, conservative jumping drills and controlled stability work. It is not a medical or rehabilitation programme. Avoid painful movements and adapt sets, loads, and progression to individual ability. Seek professional assessment for persistent or radiating pain.

## Development checks

Verify JavaScript syntax with Node.js:

```bash
node --check app.js
```

The original hosted implementation was checked for workout-step generation across all eight weeks, interval duration totals, bird-dog hold counts and manual set advancement in a desktop browser. Physical iPhone background audio has not been verified.

## Possible future enhancements

- Editable exercise library and custom workout builder
- Exportable workout history and per-exercise performance tracking
- Offline caching and installable PWA assets
- Optional native fitness-service integrations
- Automated browser-based tests and configurable rest or hold durations
