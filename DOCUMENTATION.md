# TypeForge — Project Documentation

## 1. Project Overview

**TypeForge** (`typeforge`, v1.0.0) is a responsive typing speed, accuracy, touch-typing, code fluency, and audio dictation web application built with **React 18**, **Vite 6**, and **Tailwind CSS v3**. It runs entirely client-side with zero external audio assets or backend dependencies, using the **Web Audio API** for synthesized sound effects, **`window.speechSynthesis`** for spoken guidance and dictation, and **`localStorage`** for persistent settings, personal bests, and session history.

### Tech Stack

| Layer | Technology | Version / Notes |
| :--- | :--- | :--- |
| UI Framework | React & React DOM | `^18.3.1` |
| Build Tool | Vite (`@vitejs/plugin-react`) | `^6.0.5` / `^4.3.4` |
| Styling | Tailwind CSS, PostCSS, Autoprefixer | `^3.4.17` / `^8.4.49` / `^10.4.20` |
| Icons | `lucide-react` | `^0.468.0` |
| Sound Design | Web Audio API (`SoundEngine`) | Single unlocked `AudioContext` |
| Voice & Dictation | Web Speech API (`window.speechSynthesis`) | Voice selection & rate control |
| Persistence | Browser `localStorage` | Theme, mute, personal bests, history |
| Hosting | Vercel & Render (Static Site) | Configured via `vercel.json` & `README.md` |

---

## 2. File Structure & Inventory

```text
typeforge/
├── index.html            # HTML shell, viewport meta, fonts, inline SVG favicon
├── package.json          # Project metadata, scripts, and dependencies
├── postcss.config.js     # PostCSS plugins (tailwindcss, autoprefixer)
├── tailwind.config.js    # Tailwind v3 config (darkMode: 'class', fonts, keyframes)
├── vite.config.js        # Vite React plugin configuration
├── vercel.json           # SPA rewrite rules for Vercel deployment
├── README.md             # Quick-start and Vercel/Render deployment guide
├── DOCUMENTATION.md      # Full technical and feature documentation
├── .gitignore            # Ignores node_modules, dist, .DS_Store, *.local
└── src/
    ├── main.jsx          # React root entry point
    ├── index.css         # Tailwind directives, fonts, caret & scrollbar CSS
    └── App.jsx           # Full application logic, data pools, audio, speech & UI
```

### Detailed File Descriptions

1. **`package.json`**
   - Configures `"name": "typeforge"`, `"type": "module"`, and scripts:
     - `"dev"`: `vite`
     - `"build"`: `vite build`
     - `"preview"`: `vite preview`
   - Declares runtime dependencies (`react`, `react-dom`, `lucide-react`) and dev dependencies (`@vitejs/plugin-react`, `vite`, `tailwindcss`, `postcss`, `autoprefixer`).

2. **`vite.config.js`**
   - Exports `defineConfig({ plugins: [react()] })` to enable React Fast Refresh and JSX compilation.

3. **`tailwind.config.js` & `postcss.config.js`**
   - Enables class-based dark mode (`darkMode: 'class'`).
   - Scans `./index.html` and `./src/**/*.{js,ts,jsx,tsx}`.
   - Extends `fontFamily` with `Inter` (`sans`) and `JetBrains Mono` (`mono`), and defines the `caretBlink` keyframe animation.

4. **`index.html`**
   - Sets title to `TypeForge — Typing Speed & Mastery Platform`.
   - Includes `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`.
   - Embeds an inline SVG keyboard favicon via `data:image/svg+xml`.
   - Preconnects and loads `Inter` and `JetBrains Mono` from Google Fonts.

5. **`src/main.jsx`**
   - Mounts `<App />` to `#root` using `ReactDOM.createRoot` wrapped in `<React.StrictMode>` and imports `./index.css`.

6. **`src/index.css`**
   - Imports Google Fonts (`Inter`, `JetBrains Mono`) and `@tailwind base; @tailwind components; @tailwind utilities;`.
   - Sets default `html` font to `Inter` and `code, pre, .font-mono` to `JetBrains Mono`.
   - Defines `.caret-blink`, `.caret-active`, and `.custom-scrollbar` utility classes.

7. **`vercel.json`**
   - Configures Single-Page Application fallback routing:
     ```json
     {
       "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
     }
     ```

8. **`README.md`**
   - Summarizes features, keyboard shortcuts, local commands (`npm install`, `npm run dev`, `npm run build`), and deployment setup for Vercel and Render Static Sites.

---

## 3. Core Architecture in `src/App.jsx`

### 3.1 Five Typing Tracks (`TRACKS` & `CONTENT_POOLS`)

Every track provides **Easy**, **Medium**, and **Hard** content pools:

| Track ID | Label | Sub-Filters | Content Description |
| :--- | :--- | :--- | :--- |
| `standard` | Standard | — | Everyday prose, astronomy, ecology, architecture, and classical literature passages. |
| `learning` | Learning Lab | `all`, `home`, `top`, `bottom`, `symbols` | Progressive touch-typing drills paired with `KeyboardGuide` and the spoken Voice Coach. |
| `coding` | Coding Mode | `all`, `javascript`, `python`, `cpp`, `java` | Multi-line snippets with 2-space indentation, visible `↵` markers, `Enter` newline matching, and `Tab` 2-space insertion. |
| `professional` | Professional | — | Business emails, SOC 2 compliance notices, technical RFCs, and board briefings. |
| `dictation` | Dictation | — | Spoken sentences across Easy, Medium, and Hard pools for listen-and-type training. |

---

### 3.2 Dual Test Modes & Session Lifecycle

- **Time-Based (`15s`, `30s`, `60s`, `120s`)**:
  - Uses a 100ms `setInterval` backed by `performance.now()` and React refs (`latestSessionRef`, `liveStatsRef`, `finishTestRef`) so fast typing never resets the timer interval.
  - `maybeAppendPassage` monitors remaining characters and automatically appends new passages (`80` chars threshold, or `120` chars in Dictation mode) so the user never runs out of text before the countdown ends.
- **Text-Based (`1x`, `2x`, `4x`)**:
  - `buildPromptText` concatenates 1, 2, or 4 distinct passages (joined by `\n\n` in Coding Mode or `' '` otherwise) and tracks elapsed stopwatch time until `typed.length >= promptText.length`.

---

### 3.3 Real-Time Telemetry & Post-Test Chart (`WpmSparkline`)

- **Metrics Computed**:
  - **Net WPM**: `Math.max(0, Math.round((correctChars / 5) / elapsedMinutes))`
  - **Raw WPM**: `Math.max(0, Math.round((totalKeystrokes / 5) / elapsedMinutes))`
  - **Accuracy %**: `Math.round((correctKeystrokes / totalKeystrokes) * 100)` (defaults to `100%` before first keystroke)
  - **Error Count**: Total incorrect keystrokes recorded during the session
- **Live Prompt Rendering (`renderedCharacters`)**:
  - Colors matched characters emerald, mistyped characters rose with underline (rendering mistyped spaces as `·`), and displays `\n` as `↵` followed by `<br />`.
  - Attaches `activeCharRef` to the active caret and calls `scrollIntoView({ block: 'nearest', behavior: 'smooth' })` so long prompts and multi-line code stay centered.
- **SVG Sparkline Chart (`WpmSparkline`)**:
  - Records `{ second, wpm, rawWpm, errors, errorsDelta }` every second.
  - Renders a responsive SVG with Net WPM area gradient + solid line, Raw WPM dashed line, red error dots on seconds where errors occurred, and interactive hover tooltips per second.

---

### 3.4 Interactive QWERTY Keyboard Finger Guide (`KeyboardGuide`)

Displayed automatically in **Learning Lab**:
- Uses `KEYBOARD_ROWS` (5-row QWERTY layout with home-row tactile bumps on `F` and `J`), `FINGER_INFO` (color-coded indicators for all 8 fingers + Thumb), and `CHAR_TO_KEY_TARGET` (maps every printable character, uppercase letter, and shifted symbol to its physical key, finger, and opposite-hand Shift key).
- Dynamically highlights the upcoming key, Left/Right `Shift` when uppercase or shifted symbols are required, and briefly flashes red (`lastErrorKey`) on a wrong keystroke.

---

### 3.5 Synthesized Web Audio Engine (`SoundEngine`)

All sound effects run through a single `AudioContext`, unlocked on the user's first `pointerdown` or `keydown` event and controlled globally by the Mute toggle (`muted`):

| Method | Trigger | Acoustic Profile |
| :--- | :--- | :--- |
| `playUiClick()` | Track, difficulty, lesson, language, mode, theme, and control buttons | Soft sine pop (`540Hz -> 310Hz`, `25ms`) |
| `playStart()` | Session start (`idle -> running`) via Start button or first keystroke | Double-tone chime (`587.33Hz` -> `880Hz`) |
| `playKeypress()` | Correct character keystroke or Backspace | Tactile triangle thock (`225Hz -> 74Hz`) + high sine click transient with subtle pitch jitter |
| `playWordComplete()` | Spacebar after a word or `Enter` newline in Coding Mode | Soft harmonic tick (`660Hz -> 720Hz` + `990Hz` overtone) |
| `playError()` | Mistyped character | Muted low dual-oscillator thud (`145Hz -> 78Hz` + `108Hz -> 64Hz`) |
| `playLowTimeTick(sec)` | Final 5 seconds (`5, 4, 3, 2, 1`) of a Time-Based test | Subtle rising sine pulse (`440Hz` stepping up per second) |
| `playComplete(isNewBest)` | Session completion | Uplifting 4-note chord (`C5-E5-G5-C6`), plus a 3-note ascending fanfare (`E6-G6-C7`) on a New Personal Best |

---

### 3.6 Spoken Voice Coach & Dictation (`window.speechSynthesis`)

- **Helpers**: `cancelSpeech`, `speakText`, `formatSpokenChar` (converts punctuation and capitals to clear spoken words like `"semicolon"`, `"capital R"`, `"left parenthesis"`), `getLearningLessonAnnouncement`, and `getDictationSentenceBounds`.
- **Learning Lab Voice Coach** (`voiceCoachEnabled`, default `true` in Learning Lab):
  - Speaks the lesson objective and opening snippet when a lesson loads or restarts.
  - Tracks consecutive errors on the same character (`consecutiveErrorRef`) and speaks the expected character + recommended finger + Shift key every 3rd consecutive mistake (debounced at `1800ms` via `lastCoachHintAtRef`).
- **Dictation Mode**:
  - Reads the active sentence aloud at start/reset and auto-speaks the next sentence when `activeSentenceIdx` advances.
  - **Blind Mode** (`blindMode`, ON by default) conceals untyped target characters with `•` while displaying typed progress; includes a **Peek Text** toggle if stuck.
  - Controls: **Replay** (`Ctrl + Space`), **Slow 0.75x** (`Ctrl + Shift + Space`), speed selector (`0.75x`, `1.0x`, `1.25x`), and system **Voice** selector populated via `speechSynthesis.getVoices()`.
  - Calls `cancelSpeech()` on component unmount, restart, completion, and mode/track switches.

---

## 4. `localStorage` Persistence Keys

| Key | Type | Description |
| :--- | :--- | :--- |
| `typeforge_theme` | `'dark' \| 'light'` | Persists Day/Night theme preference. |
| `typeforge_muted` | `'true' \| 'false'` | Persists global Web Audio mute state. |
| `typeforge_bests` | JSON Object | Stores `overallBestWpm`, `highestAccuracy`, and per-`${track}:${difficulty}` personal bests. |
| `typeforge_history` | JSON Array (max 20) | Stores recent completed sessions (`track`, `difficulty`, `subLabel`, `modeLabel`, `netWpm`, `rawWpm`, `accuracy`, `errors`, `durationSec`, `timestamp`). |

---

## 5. Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| `Tab` + `Enter` | Any track | Quick-restart the current prompt (800ms armed window) |
| `Tab` | Coding Mode | Insert 2 spaces (`  `) |
| `Enter` | Coding Mode | Match newline (`↵`) |
| `Ctrl` / `Alt` / `Cmd` + `Backspace` | Any track | Delete previous word |
| `Ctrl + Space` | Dictation Mode | Replay current sentence at selected speed |
| `Ctrl + Shift + Space` | Dictation Mode | Speak current sentence slowly at `0.75x` |

---

## 6. Local Setup & Deployment

### Run Locally

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

### Deploy on Vercel
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- SPA routing is handled automatically by `vercel.json`.

### Deploy on Render (Static Site)
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- Optional Rewrite Rule: `/*` -> `/index.html` (Status `200 Rewrite`)
