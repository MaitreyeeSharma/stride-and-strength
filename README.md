# Stride & Strength

## Problem

Combining running and strength work makes it easy to lose track of missed sessions and changes in weekly volume. A session timer alone cannot show those trends.

```mermaid
flowchart LR
    N0["Workout plan"] --> N1["Browser player"] --> N2["Local history"]
```

## Weekly training review

Enter one record per week with planned and completed sessions and actual minutes. Changes compare consecutive weeks only. This independent review does not read your saved workouts.

![Weekly training review running locally with fictional input](review/preview.png)

Download the repository and open [review/index.html](review/index.html) locally. Expand **Edit input records**, change the example JSON and select **Apply changes**. Filter the table to export just the visible rows. This standalone tool processes up to 500 records in memory and has no live connection to the main application.

Run `node review/analysis.test.cjs` from the repository root to check the calculations and input validation with Node.js 22.

## Project overview

**A mobile-first hybrid training companion for strength, plyometrics, isometrics and running.**

Stride & Strength turns a structured eight-week athletic training programme into a guided, interactive workout player. It is built with vanilla HTML, CSS and JavaScript — no framework, API key, account or build process required.

## Live demo

**[Launch Stride & Strength](https://stride-strength-training.gratefulweaver16.chatgpt.site)**

The app is publicly hosted over HTTPS and can be opened directly on desktop or mobile — no installation or local server required.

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

## Getting started

1. Open the [live application](https://stride-strength-training.gratefulweaver16.chatgpt.site).
2. Select a training week and choose a workout.
3. Start the session and follow the on-screen and spoken cues.

To inspect or modify the source, clone this repository:

```bash
git clone https://github.com/MaitreyeeSharma/stride-and-strength.git
cd stride-and-strength
```

## How the application works

1. **Plan selection:** Choose a training week and a session.
2. **Step generation:** The application expands each exercise into individual sets, side-specific repetitions or holds, and recovery steps.
3. **Workout player:** Rep-based exercises advance on manual completion. Hold and run timers use an absolute target timestamp to compute time remaining. Rest timers start automatically; running transitions continue through the interval sequence.
4. **Audio:** The player announces the current step and countdown using the device's available speech synthesizer.
5. **Completion:** Reaching the end records a session in localStorage. Ending early does not record completion; skipped steps can still count toward session completion.
6. **Progress:** The progress screen reads saved sessions and displays totals, the running progression, and history.

### Storage

Workout data is predefined in the client. No database or backend service is required. The selected week, voice preference and session history use browser-local storage; data is not synced across devices or sent to a server by the application.

## Deployment

The production application is publicly hosted using ChatGPT Sites: [Live website](https://stride-strength-training.gratefulweaver16.chatgpt.site). The source is maintained in this GitHub repository. The site consists of static HTML, CSS and JavaScript and requires no build step.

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
