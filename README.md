# TypeForge — Typing Speed & Mastery Platform

TypeForge is a modern, responsive typing speed, accuracy, touch-typing, and developer code mastery application built with Vite, React, and Tailwind CSS.

## Features

- **Five Specialized Typing Tracks**
  - **Standard**: Everyday prose, science, and literature passages.
  - **Learning Lab**: Progressive touch-typing drills (Home Row, Top Row, Bottom Row, Numbers & Symbols) paired with an interactive On-Screen QWERTY Keyboard Finger Guide and an optional **Voice Coach** (`window.speechSynthesis`) that announces lesson objectives and softly coaches finger placement after 3 consecutive mistakes on the same character.
  - **Coding Mode**: Multi-line snippets in JavaScript, Python, C++, and Java with visible newline (`↵`) markers, monospace layout, and `Tab` key interception that inserts 2 spaces.
  - **Professional**: Business emails, compliance documentation, technical RFCs, and executive reports.
  - **Dictation (Listen & Type)**: Audio-first dictation drills across `Easy`, `Medium`, and `Hard` pools using `window.speechSynthesis`, with Blind Mode (plus `Peek Text`), automatic sentence advancement, voice selector, speech rate controls (`0.75x`, `1.0x`, `1.25x`), and playback shortcuts.
- **Three Difficulty Levels**: `Easy`, `Medium`, and `Hard` pools across every track.
- **Dual Test Modes**:
  - **Time-Based**: `15s`, `30s`, `60s`, and `120s` countdowns with automatic passage appending so you never run out of text.
  - **Text-Based**: `1x`, `2x`, or `4x` passage completion sprints with an elapsed stopwatch.
- **Real-Time Telemetry & Sound Design**:
  - Live Net WPM, Raw WPM, Accuracy %, and Error Count.
  - Character-by-character highlighting with a smooth blinking caret and auto-scrolling prompt view.
  - Web Audio API synthesizer powered by a single unlocked `AudioContext` (respecting the global Mute toggle): UI navigation clicks, countdown start chime, mechanical keypress thock, spacebar/newline word-completion tick, muted error thud, final 5-second low-time pulse, and completion chord with celebratory New Personal Best fanfare.
  - Post-test WPM-over-time SVG sparkline chart, personal bests, and recent test history persisted in `localStorage`.
- **Day & Night Themes**: Persistent Light and Dark mode saved in `localStorage`.

## Keyboard Shortcuts

- `Tab` + `Enter`: Quick-restart the current prompt.
- `Tab` (Coding Mode): Insert 2 spaces.
- `Ctrl + Space` (Dictation Mode): Replay the current sentence at the selected speech rate.
- `Ctrl + Shift + Space` (Dictation Mode): Speak the current sentence slowly at `0.75x` speed.

## Local Development

### Prerequisites

- Node.js 18+ and npm

### Setup & Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Deployment

### Deploy to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket (or use the Vercel CLI).
2. Import the project in Vercel:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. `vercel.json` is included with SPA rewrite rules so client routes resolve to `/index.html`.

### Deploy to Render (Static Site)

1. Create a new **Static Site** in Render and connect your repository.
2. Configure the build settings:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. Add a rewrite rule in Render (`/*` -> `/index.html`, Status `200 Rewrite`) if needed for SPA routing.
