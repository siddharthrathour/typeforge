import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Keyboard,
  Code2,
  Briefcase,
  BookOpen,
  GraduationCap,
  Timer,
  FileText,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  RefreshCw,
  Trophy,
  History,
  Trash2,
  Zap,
  Target,
  AlertCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  Hand,
  Headphones,
  Eye,
  EyeOff,
  Gauge,
  Radio,
} from 'lucide-react';

// ============================================================================
// CONTENT POOLS (5 Tracks x 3 Difficulty Levels + Sub-filters)
// ============================================================================

const CONTENT_POOLS = {
  standard: {
    easy: [
      'The morning sun cast warm golden light across the quiet harbor as small wooden boats drifted gently along the pier. Seagulls circled above the water while shopkeepers opened their shutters to welcome another calm coastal day.',
      'Reading a good book in a quiet room helps clear the mind after a busy afternoon. Each chapter opens a door to unfamiliar places, letting ideas settle slowly like autumn leaves resting on cool green grass.',
      'A steady daily walk improves focus, lifts mood, and keeps energy balanced from dawn until dusk. Even twenty minutes beneath tall neighborhood trees can turn an ordinary lunch break into a refreshing pause.',
      'Fresh bread cooling on a kitchen rack fills the house with a comforting aroma. Simple recipes rely on patience, clean ingredients, and careful timing rather than complicated tools or rare spices.',
    ],
    medium: [
      'Ocean currents act like vast planetary conveyor belts, redistributing solar heat from equatorial latitudes toward polar seas. Subtle shifts in salinity and temperature drive deep-water circulation that shapes regional climates across entire continents.',
      'Modern timber architecture pairs engineered cross-laminated beams with passive solar orientation to reduce embodied carbon. By prefabricating structural panels off-site, builders achieve millimeter precision while dramatically shortening noisy urban construction schedules.',
      'In classical literature, unreliable narrators invite readers to look beyond surface declarations and examine small contradictions in memory or tone. Every omitted detail becomes a quiet clue about pride, loyalty, or unspoken regret.',
      'Astronomers measure the composition of distant exoplanet atmospheres by analyzing starlight filtered during brief orbital transits. Narrow absorption lines reveal traces of water vapor, methane, and carbon dioxide across hundreds of light-years.',
    ],
    hard: [
      'Thermodynamic equilibrium rarely implies static immobility; rather, microscopic particles exchange momentum continuously while macroscopic observables—pressure, entropy, and chemical potential—remain invariant across statistically indistinguishable microstates.',
      'The polyphonic counterpoint of Baroque fugues demands simultaneous cognitive tracking of independent melodic voices: subjects invert, augment, and overlap in stretto, resolving dissonant suspensions into crystalline harmonic cadences.',
      'Paleoclimatologists reconstruct millennial atmospheric oscillations by extracting cylindrical ice cores from Antarctic plateaus, where microscopic air bubbles preserve ancient isotopic ratios of oxygen-18 alongside volcanic sulfate strata.',
      'Epistemological skepticism challenges whether empirical induction can ever justify universal physical laws without circularity, prompting philosophers of science to favor falsifiability, Bayesian updating, and pragmatic explanatory coherence.',
    ],
  },

  learning: {
    home: {
      easy: [
        'asdf jkl; asdf jkl; dad sad lad fad ask flask fall salad; all lads ask a dad;',
        'fall glad half sash dash lash; a small flask falls; ask a lad; dad had a salad;',
        'jak lak fad sad; add a dash; half a glass; all lads fall; a glad lad asks dad;',
      ],
      medium: [
        'Glad lads shall add a half dash; a tall glass flask falls; all dads ask Sally;',
        'Flash a glad smile; Jake had a small salad; dads and lads dash past the hall;',
        'A sad lad asks a tall glass; half a flask; all glass halls hold a flash of light;',
      ],
      hard: [
        'Ask Sally: "Shall Jake add a half-glass salad?" All dads fall; flash a glad, calm sash;',
        'Lads & dads: "All glass flasks shall hold a dash!" Jake asks; Sally laughs, half-glad;',
        'Half-past fall; a tall glass hall holds flags; ask Jake, ask Sally, ask all lads;',
      ],
    },
    top: {
      easy: [
        'we try out top row keys; quiet people write poetry; true power rests with you;',
        'your quiet puppy tore our paper towel; we try to write pretty prose quite early;',
        'two witty writers quote old poetry; our red kite flew up over the quiet tree;',
      ],
      medium: [
        'Quietly writing pure prose requires steady posture, relaxed wrists, and rhythmic finger travel.',
        'Properly typed reports equip every team to share crisp output without repetitive typos.',
        'Twenty-four bright tulip petals opened toward the upper terrace after yesterday poured.',
      ],
      hard: [
        'Quixotic reporters quietly queried thirty-two European poets about witty, uproarious prose.',
        'Outpost operators routinely prioritize quality telemetry over premature throughput quotas.',
        'Typewriter etiquette requires upright posture, quiet upper-row leaps, and zero hurried errors.',
      ],
    },
    bottom: {
      easy: [
        'zen box mix calm van next; six cozy cubs nap by a warm cave; move back and zoom;',
        'max can mix six beans; a brave fox jumps near a calm brook; zinc and wax shine;',
        'ben gave max a bronze coin; seven nimble mice ran across clean wooden planks;',
      ],
      medium: [
        'Complex puzzles combine vivid imagination, calm logic, and maximum focus across every move.',
        'Zebra finches navigate breezy coastal cliffs, weaving compact nests between mossy branches.',
        'Seven vibrant jazz musicians improvised smooth melodies before midnight crowds cheered.',
      ],
      hard: [
        'Byzantine mosaics dazzle visitors: crimson glaze, zinc-framed glass, and convex bronze curves.',
        'Maximum-velocity benchmarks expose subtle bottlenecks in complex, zero-copy network buffers.',
        'Juxtaposing vivid cynicism with quiet benevolence makes Nabokovian prose remarkably nimble.',
      ],
    },
    symbols: {
      easy: [
        'Room 104 opens at 8:30 AM. Call 555-0192 or send 24 boxes to Dock 7.',
        'Order #482 includes 12 pens, 6 notebooks, and 3 binders for $49.50 total.',
        'Flight 719 departs Gate B12 at 14:45; seats 18A, 18B, and 18C are confirmed.',
      ],
      medium: [
        'Use promo code SAVE-25% before 12/31/2026! Total: $184.90 (tax included @ 8.25%).',
        'Config path: /etc/typeforge/settings.json -> port=8080, retries=3, timeout=1500ms.',
        'Balance check: [+$420.00] - [$135.75] = $284.25; verify account #904-118-22.',
      ],
      hard: [
        'Regex ^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$ matches 99.4% of valid emails!',
        'Shell export: API_KEY="tf_live_98#K$2" && curl -s "https://api.example.io/v2?q=a&n=10"',
        'Formula: net = (gross * 0.82) - (fees + $12.50); assert(net >= 0 && rate <= 100%);',
      ],
    },
  },

  coding: {
    javascript: {
      easy: [
        `function sumPositive(nums) {\n  let total = 0;\n  for (const n of nums) {\n    if (n > 0) total += n;\n  }\n  return total;\n}`,
        `const formatUser = (name, role = "member") => {\n  const clean = name.trim();\n  return \`\${clean} (\${role})\`;\n};`,
        `function countWords(text) {\n  if (!text.trim()) return 0;\n  return text.trim().split(/\\s+/).length;\n}`,
      ],
      medium: [
        `export function debounce(fn, delay = 250) {\n  let timerId = null;\n  return (...args) => {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => {\n      fn(...args);\n    }, delay);\n  };\n}`,
        `async function fetchJson(url, options = {}) {\n  const res = await fetch(url, options);\n  if (!res.ok) {\n    throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);\n  }\n  return res.json();\n}`,
      ],
      hard: [
        `class LRUCache {\n  constructor(capacity = 64) {\n    this.capacity = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) {\n      const oldest = this.map.keys().next().value;\n      this.map.delete(oldest);\n    }\n  }\n}`,
      ],
    },
    python: {
      easy: [
        `def average_score(scores):\n  if not scores:\n    return 0.0\n  return sum(scores) / len(scores)`,
        `def filter_active(users):\n  return [\n    user["name"]\n    for user in users\n    if user.get("active", False)\n  ]`,
      ],
      medium: [
        `from collections import Counter\n\ndef top_k_words(text: str, k: int = 3) -> list[tuple[str, int]]:\n  tokens = [w.strip(".,!?").lower() for w in text.split()]\n  counts = Counter(t for t in tokens if t)\n  return counts.most_common(k)`,
        `def chunk_items(items: list, size: int):\n  if size <= 0:\n    raise ValueError("size must be positive")\n  for idx in range(0, len(items), size):\n    yield items[idx : idx + size]`,
      ],
      hard: [
        `import asyncio\n\nasync def retry_async(coro_fn, attempts: int = 3, base_delay: float = 0.25):\n  last_err = None\n  for step in range(attempts):\n    try:\n      return await coro_fn()\n    except Exception as exc:\n      last_err = exc\n      await asyncio.sleep(base_delay * (2 ** step))\n  raise last_err`,
      ],
    },
    cpp: {
      easy: [
        `#include <vector>\n\nint maxValue(const std::vector<int>& nums) {\n  int best = nums[0];\n  for (int x : nums) {\n    if (x > best) best = x;\n  }\n  return best;\n}`,
        `#include <string>\n\nbool isPalindrome(const std::string& s) {\n  int l = 0, r = static_cast<int>(s.size()) - 1;\n  while (l < r) {\n    if (s[l++] != s[r--]) return false;\n  }\n  return true;\n}`,
      ],
      medium: [
        `#include <vector>\n\nint binarySearch(const std::vector<int>& arr, int target) {\n  int low = 0, high = static_cast<int>(arr.size()) - 1;\n  while (low <= high) {\n    int mid = low + (high - low) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}`,
      ],
      hard: [
        `#include <unordered_map>\n#include <vector>\n\nstd::vector<int> twoSum(const std::vector<int>& nums, int target) {\n  std::unordered_map<int, int> seen;\n  for (int i = 0; i < static_cast<int>(nums.size()); ++i) {\n    int need = target - nums[i];\n    auto it = seen.find(need);\n    if (it != seen.end()) {\n      return {it->second, i};\n    }\n    seen[nums[i]] = i;\n  }\n  return {};\n}`,
      ],
    },
    java: {
      easy: [
        `public class MathUtils {\n  public static int clamp(int value, int min, int max) {\n    if (value < min) return min;\n    if (value > max) return max;\n    return value;\n  }\n}`,
        `import java.util.List;\n\npublic class Filter {\n  public static long countEven(List<Integer> nums) {\n    return nums.stream()\n      .filter(n -> n % 2 == 0)\n      .count();\n  }\n}`,
      ],
      medium: [
        `import java.util.HashMap;\nimport java.util.Map;\n\npublic class Frequency {\n  public static Map<Character, Integer> countChars(String input) {\n    Map<Character, Integer> map = new HashMap<>();\n    for (char ch : input.toCharArray()) {\n      map.put(ch, map.getOrDefault(ch, 0) + 1);\n    }\n    return map;\n  }\n}`,
      ],
      hard: [
        `import java.util.concurrent.CompletableFuture;\n\npublic class AsyncPipeline {\n  public static CompletableFuture<String> loadNormalized(String id) {\n    return CompletableFuture.supplyAsync(() -> id.trim())\n      .thenApply(String::toUpperCase)\n      .exceptionally(err -> "UNKNOWN");\n  }\n}`,
      ],
    },
  },

  professional: {
    easy: [
      'Hi Team, please find the updated sprint schedule attached below. We will review open design blockers during tomorrow morning stand-up at 9:30 AM and confirm release owners before noon.',
      'Thank you for sending the quarterly onboarding checklist. Every new contractor should complete security awareness training and verify two-factor authentication before requesting repository access.',
      'Good afternoon, following our client call today, I have summarized the three agreed action items: finalize invoice milestones, confirm staging credentials, and schedule Friday acceptance testing.',
    ],
    medium: [
      'Executive Summary: Q3 platform uptime reached 99.97% across all primary regions while p95 API latency improved by 18% following database read-replica tuning and edge cache optimization.',
      'Compliance Notice (SOC 2 Control CC6.1): Production secrets must be rotated every ninety days via the managed vault, and privileged administrative sessions require hardware-key authentication plus audit logging.',
      'Subject: Vendor Risk Assessment Follow-Up — Please confirm whether your sub-processors maintain ISO 27001 certification, encrypt backups at rest using AES-256, and support 24-hour incident notification.',
    ],
    hard: [
      'RFC-042 (Idempotent Webhook Delivery): Consumers MUST persist event_id keys within a 72-hour deduplication window, return HTTP 2xx only after durable queue persistence, and verify HMAC-SHA256 signatures over the raw payload.',
      'Board Briefing: Gross margin expanded 240 bps YoY to 74.6% as cloud unit economics improved; however, net dollar retention moderated to 114% amid longer enterprise procurement cycles and multi-year consolidation.',
      'Audit Exception Remediation Plan: Effective immediately, CI/CD deployment pipelines shall enforce signed artifact provenance, mandatory dual-approver branch protection, and automated CVE severity gating prior to production promotion.',
    ],
  },

  dictation: {
    easy: [
      'The morning train arrived right on time.',
      'Please close the window before you leave the room.',
      'Fresh coffee smells wonderful on a rainy Sunday.',
      'She wrote a quick note and left it on the desk.',
      'The library stays open until nine every evening.',
      'Our team met in the garden after lunch.',
      'Bright lanterns lit the narrow path near the lake.',
      'Check the weather forecast before packing your bag.',
    ],
    medium: [
      'Accurate listening improves both typing speed and spelling confidence.',
      'Remember to save your configuration changes before restarting the server.',
      'Coastal fog cleared quickly once the afternoon breeze shifted eastward.',
      'Quarterly metrics showed steady growth across every regional engineering team.',
      'Clear communication prevents costly misunderstandings during complex product launches.',
      'Please schedule the security audit for Tuesday morning at ten thirty.',
      'Clean typography helps readers scan dense technical documents without fatigue.',
      'Consistent daily practice builds muscle memory far faster than cramming.',
    ],
    hard: [
      'Asynchronous message queues decouple bursty traffic from downstream database writes.',
      'Cryptographic signatures guarantee payload integrity across untrusted public networks.',
      'Observability dashboards correlate distributed traces with real-time latency percentiles.',
      'Rigorous regression testing catches subtle edge cases before production deployment.',
      'Environmental sensors calibrated at dawn recorded unprecedented barometric fluctuations.',
      'Architects balanced acoustic insulation with natural daylight throughout the atrium.',
      'Deterministic builds eliminate environment drift between staging and production clusters.',
      'Multilingual synthesis engines adjust cadence and prosody for natural articulation.',
    ],
  },
};

const TRACKS = [
  { id: 'standard', label: 'Standard', icon: BookOpen, desc: 'Prose, science & literature' },
  { id: 'learning', label: 'Learning Lab', icon: GraduationCap, desc: 'Guided lessons & finger map' },
  { id: 'coding', label: 'Coding Mode', icon: Code2, desc: 'JS, Python, C++ & Java' },
  { id: 'professional', label: 'Professional', icon: Briefcase, desc: 'Emails, RFCs & compliance' },
  { id: 'dictation', label: 'Dictation', icon: Headphones, desc: 'Listen & type audio drills' },
];

const DICTATION_RATES = [0.75, 1.0, 1.25];

const DIFFICULTIES = [
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
];

const LEARNING_LESSONS = [
  { id: 'all', label: 'All Lessons' },
  { id: 'home', label: 'Home Row' },
  { id: 'top', label: 'Top Row' },
  { id: 'bottom', label: 'Bottom Row' },
  { id: 'symbols', label: 'Numbers & Symbols' },
];

const CODING_LANGUAGES = [
  { id: 'all', label: 'All Languages' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
];

const TIME_OPTIONS = [15, 30, 60, 120];
const TEXT_MULTIPLIERS = [1, 2, 4];

// ============================================================================
// ON-SCREEN QWERTY KEYBOARD & FINGER GUIDE METADATA
// ============================================================================

const FINGER_INFO = {
  'L-Pinky': { label: 'Left Pinky', short: 'L5', color: 'bg-rose-500/20 border-rose-400 text-rose-600 dark:text-rose-300', dot: 'bg-rose-500' },
  'L-Ring': { label: 'Left Ring', short: 'L4', color: 'bg-amber-500/20 border-amber-400 text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  'L-Middle': { label: 'Left Middle', short: 'L3', color: 'bg-emerald-500/20 border-emerald-400 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  'L-Index': { label: 'Left Index', short: 'L2', color: 'bg-sky-500/20 border-sky-400 text-sky-700 dark:text-sky-300', dot: 'bg-sky-500' },
  'R-Index': { label: 'Right Index', short: 'R2', color: 'bg-cyan-500/20 border-cyan-400 text-cyan-700 dark:text-cyan-300', dot: 'bg-cyan-500' },
  'R-Middle': { label: 'Right Middle', short: 'R3', color: 'bg-indigo-500/20 border-indigo-400 text-indigo-700 dark:text-indigo-300', dot: 'bg-indigo-500' },
  'R-Ring': { label: 'Right Ring', short: 'R4', color: 'bg-violet-500/20 border-violet-400 text-violet-700 dark:text-violet-300', dot: 'bg-violet-500' },
  'R-Pinky': { label: 'Right Pinky', short: 'R5', color: 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-700 dark:text-fuchsia-300', dot: 'bg-fuchsia-500' },
  Thumb: { label: 'Thumb', short: 'TH', color: 'bg-teal-500/20 border-teal-400 text-teal-700 dark:text-teal-300', dot: 'bg-teal-500' },
};

const KEYBOARD_ROWS = [
  [
    { id: '`', main: '`', shift: '~', finger: 'L-Pinky', w: 'w-9 sm:w-11' },
    { id: '1', main: '1', shift: '!', finger: 'L-Pinky', w: 'w-9 sm:w-11' },
    { id: '2', main: '2', shift: '@', finger: 'L-Ring', w: 'w-9 sm:w-11' },
    { id: '3', main: '3', shift: '#', finger: 'L-Middle', w: 'w-9 sm:w-11' },
    { id: '4', main: '4', shift: '$', finger: 'L-Index', w: 'w-9 sm:w-11' },
    { id: '5', main: '5', shift: '%', finger: 'L-Index', w: 'w-9 sm:w-11' },
    { id: '6', main: '6', shift: '^', finger: 'R-Index', w: 'w-9 sm:w-11' },
    { id: '7', main: '7', shift: '&', finger: 'R-Index', w: 'w-9 sm:w-11' },
    { id: '8', main: '8', shift: '*', finger: 'R-Middle', w: 'w-9 sm:w-11' },
    { id: '9', main: '9', shift: '(', finger: 'R-Ring', w: 'w-9 sm:w-11' },
    { id: '0', main: '0', shift: ')', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: '-', main: '-', shift: '_', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: '=', main: '=', shift: '+', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: 'Backspace', main: 'Bksp', finger: 'R-Pinky', w: 'w-16 sm:w-20', special: true },
  ],
  [
    { id: 'Tab', main: 'Tab', finger: 'L-Pinky', w: 'w-14 sm:w-16', special: true },
    { id: 'q', main: 'Q', finger: 'L-Pinky', w: 'w-9 sm:w-11' },
    { id: 'w', main: 'W', finger: 'L-Ring', w: 'w-9 sm:w-11' },
    { id: 'e', main: 'E', finger: 'L-Middle', w: 'w-9 sm:w-11' },
    { id: 'r', main: 'R', finger: 'L-Index', w: 'w-9 sm:w-11' },
    { id: 't', main: 'T', finger: 'L-Index', w: 'w-9 sm:w-11' },
    { id: 'y', main: 'Y', finger: 'R-Index', w: 'w-9 sm:w-11' },
    { id: 'u', main: 'U', finger: 'R-Index', w: 'w-9 sm:w-11' },
    { id: 'i', main: 'I', finger: 'R-Middle', w: 'w-9 sm:w-11' },
    { id: 'o', main: 'O', finger: 'R-Ring', w: 'w-9 sm:w-11' },
    { id: 'p', main: 'P', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: '[', main: '[', shift: '{', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: ']', main: ']', shift: '}', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: '\\', main: '\\', shift: '|', finger: 'R-Pinky', w: 'w-11 sm:w-14' },
  ],
  [
    { id: 'Caps', main: 'Caps', finger: 'L-Pinky', w: 'w-16 sm:w-20', special: true },
    { id: 'a', main: 'A', finger: 'L-Pinky', w: 'w-9 sm:w-11', home: true },
    { id: 's', main: 'S', finger: 'L-Ring', w: 'w-9 sm:w-11', home: true },
    { id: 'd', main: 'D', finger: 'L-Middle', w: 'w-9 sm:w-11', home: true },
    { id: 'f', main: 'F', finger: 'L-Index', w: 'w-9 sm:w-11', home: true, bump: true },
    { id: 'g', main: 'G', finger: 'L-Index', w: 'w-9 sm:w-11' },
    { id: 'h', main: 'H', finger: 'R-Index', w: 'w-9 sm:w-11' },
    { id: 'j', main: 'J', finger: 'R-Index', w: 'w-9 sm:w-11', home: true, bump: true },
    { id: 'k', main: 'K', finger: 'R-Middle', w: 'w-9 sm:w-11', home: true },
    { id: 'l', main: 'L', finger: 'R-Ring', w: 'w-9 sm:w-11', home: true },
    { id: ';', main: ';', shift: ':', finger: 'R-Pinky', w: 'w-9 sm:w-11', home: true },
    { id: "'", main: "'", shift: '"', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: 'Enter', main: 'Enter ↵', finger: 'R-Pinky', w: 'w-16 sm:w-[5.5rem]', special: true },
  ],
  [
    { id: 'LShift', main: 'Shift', finger: 'L-Pinky', w: 'w-20 sm:w-24', special: true },
    { id: 'z', main: 'Z', finger: 'L-Pinky', w: 'w-9 sm:w-11' },
    { id: 'x', main: 'X', finger: 'L-Ring', w: 'w-9 sm:w-11' },
    { id: 'c', main: 'C', finger: 'L-Middle', w: 'w-9 sm:w-11' },
    { id: 'v', main: 'V', finger: 'L-Index', w: 'w-9 sm:w-11' },
    { id: 'b', main: 'B', finger: 'L-Index', w: 'w-9 sm:w-11' },
    { id: 'n', main: 'N', finger: 'R-Index', w: 'w-9 sm:w-11' },
    { id: 'm', main: 'M', finger: 'R-Index', w: 'w-9 sm:w-11' },
    { id: ',', main: ',', shift: '<', finger: 'R-Middle', w: 'w-9 sm:w-11' },
    { id: '.', main: '.', shift: '>', finger: 'R-Ring', w: 'w-9 sm:w-11' },
    { id: '/', main: '/', shift: '?', finger: 'R-Pinky', w: 'w-9 sm:w-11' },
    { id: 'RShift', main: 'Shift', finger: 'R-Pinky', w: 'w-20 sm:w-24', special: true },
  ],
  [
    { id: ' ', main: 'Space', finger: 'Thumb', w: 'w-56 sm:w-80', special: true },
  ],
];

// Build lookup map from any character to { keyId, finger, shiftKey }
const CHAR_TO_KEY_TARGET = (() => {
  const map = {};
  for (const row of KEYBOARD_ROWS) {
    for (const k of row) {
      if (k.special) {
        if (k.id === ' ') {
          map[' '] = { keyId: ' ', finger: 'Thumb', shiftKey: null, display: 'Space' };
        } else if (k.id === 'Enter') {
          map['\n'] = { keyId: 'Enter', finger: 'R-Pinky', shiftKey: null, display: 'Enter ↵' };
        }
        continue;
      }
      const isLeftHand = k.finger.startsWith('L-');
      const lower = k.id;
      map[lower] = { keyId: k.id, finger: k.finger, shiftKey: null, display: k.main };
      if (/^[a-z]$/.test(lower)) {
        map[lower.toUpperCase()] = {
          keyId: k.id,
          finger: k.finger,
          shiftKey: isLeftHand ? 'RShift' : 'LShift',
          display: lower.toUpperCase(),
        };
      }
      if (k.shift) {
        map[k.shift] = {
          keyId: k.id,
          finger: k.finger,
          shiftKey: isLeftHand ? 'RShift' : 'LShift',
          display: k.shift,
        };
      }
    }
  }
  return map;
})();

// ============================================================================
// WEB AUDIO API SOUND SYNTHESIZER (Single unlocked AudioContext)
// ============================================================================

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  setMuted(isMuted) {
    this.muted = Boolean(isMuted);
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    this.ensureContext();
  }

  playTone({ type = 'sine', freqStart, freqEnd, duration = 0.05, gainPeak = 0.05, delay = 0 }) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, start);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), start + duration);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(gainPeak, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  }

  playUiClick() {
    this.playTone({ type: 'sine', freqStart: 540, freqEnd: 310, duration: 0.025, gainPeak: 0.04 });
  }

  playStart() {
    this.playTone({ type: 'sine', freqStart: 587.33, duration: 0.11, gainPeak: 0.06, delay: 0 });
    this.playTone({ type: 'sine', freqStart: 880, duration: 0.16, gainPeak: 0.065, delay: 0.075 });
  }

  playKeypress() {
    if (this.muted) return;
    const pitchJitter = 0.94 + Math.random() * 0.13;
    // Tactile low-mid thock
    this.playTone({
      type: 'triangle',
      freqStart: 225 * pitchJitter,
      freqEnd: 74,
      duration: 0.034,
      gainPeak: 0.075,
    });
    // Crisp mechanical click transient
    this.playTone({
      type: 'sine',
      freqStart: 1420 * pitchJitter,
      freqEnd: 410,
      duration: 0.013,
      gainPeak: 0.03,
    });
  }

  playWordComplete() {
    this.playTone({ type: 'sine', freqStart: 660, freqEnd: 720, duration: 0.045, gainPeak: 0.038 });
    this.playTone({ type: 'triangle', freqStart: 990, duration: 0.04, gainPeak: 0.022, delay: 0.012 });
  }

  playError() {
    this.playTone({ type: 'triangle', freqStart: 145, freqEnd: 78, duration: 0.09, gainPeak: 0.07 });
    this.playTone({ type: 'sine', freqStart: 108, freqEnd: 64, duration: 0.085, gainPeak: 0.045 });
  }

  playLowTimeTick(secondsLeft) {
    const pitch = 440 + Math.max(0, 5 - secondsLeft) * 48;
    this.playTone({ type: 'sine', freqStart: pitch, freqEnd: pitch * 0.92, duration: 0.065, gainPeak: 0.045 });
  }

  playComplete(isNewBest = false) {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, idx) => {
      this.playTone({
        type: 'sine',
        freqStart: freq,
        duration: 0.28,
        gainPeak: 0.07,
        delay: idx * 0.07,
      });
    });

    if (isNewBest) {
      const fanfare = [1318.51, 1567.98, 2093.0];
      fanfare.forEach((freq, idx) => {
        this.playTone({
          type: 'triangle',
          freqStart: freq,
          duration: 0.24,
          gainPeak: 0.055,
          delay: 0.34 + idx * 0.08,
        });
      });
    }
  }
}

const soundEngine = new SoundEngine();

// ============================================================================
// SPEECH SYNTHESIS HELPERS (Learning Voice Coach & Dictation Mode)
// ============================================================================

function cancelSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakText(
  text,
  { rate = 1.0, pitch = 1.0, volume = 1.0, voice = null, interrupt = true, onStart, onEnd } = {}
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
    return false;
  }
  const synth = window.speechSynthesis;
  if (interrupt) {
    synth.cancel();
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = pitch;
  utterance.volume = volume;
  if (voice) utterance.voice = voice;
  if (onStart) utterance.onstart = onStart;
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  synth.speak(utterance);
  return true;
}

const SPOKEN_SYMBOL_MAP = {
  ' ': 'space',
  '\n': 'enter',
  ';': 'semicolon',
  ':': 'colon',
  ',': 'comma',
  '.': 'period',
  '/': 'slash',
  '?': 'question mark',
  '-': 'dash',
  _: 'underscore',
  '=': 'equals',
  '+': 'plus',
  '(': 'left parenthesis',
  ')': 'right parenthesis',
  '[': 'left bracket',
  ']': 'right bracket',
  '{': 'left brace',
  '}': 'right brace',
  "'": 'apostrophe',
  '"': 'quote',
  '@': 'at sign',
  '#': 'hash',
  $: 'dollar sign',
  '%': 'percent',
  '&': 'ampersand',
  '*': 'asterisk',
  '!': 'exclamation mark',
  '\\': 'backslash',
  '|': 'vertical bar',
  '<': 'less than',
  '>': 'greater than',
  '`': 'backtick',
  '~': 'tilde',
  '^': 'caret',
};

function formatSpokenChar(ch) {
  if (SPOKEN_SYMBOL_MAP[ch]) return SPOKEN_SYMBOL_MAP[ch];
  if (/^[A-Z]$/.test(ch)) return `capital ${ch}`;
  return ch;
}

function getLearningLessonAnnouncement(lessonId, promptText) {
  const sampleSnippet = promptText.split(';')[0]?.trim().slice(0, 28) || '';
  switch (lessonId) {
    case 'home':
      return `Home row drill. Place fingers on A, S, D, F and J, K, L, semicolon. Type: ${sampleSnippet}`;
    case 'top':
      return `Top row drill. Reach up from home row to Q, W, E, R, T and Y, U, I, O, P. Type: ${sampleSnippet}`;
    case 'bottom':
      return `Bottom row drill. Reach down smoothly to Z, X, C, V, B and N, M, comma, period.`;
    case 'symbols':
      return `Numbers and symbols drill. Use the top number row and right pinky punctuation keys.`;
    default:
      return `Mixed touch-typing drill. Keep your fingers anchored on the home row between reaches.`;
  }
}

function getDictationSentenceBounds(text) {
  if (!text) return [];
  const bounds = [];
  const regex = /[^.!?]+[.!?]+/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const leadingSpaces = raw.length - raw.trimStart().length;
    const start = match.index + leadingSpaces;
    const trimmed = raw.trim();
    const end = start + trimmed.length;
    bounds.push({ text: trimmed, start, end });
  }
  if (bounds.length === 0 && text.trim()) {
    bounds.push({ text: text.trim(), start: 0, end: text.trim().length });
  }
  return bounds;
}

// ============================================================================
// PROMPT POOL HELPERS
// ============================================================================

function getCandidatePassages(track, difficulty, lesson, language) {
  if (track === 'learning') {
    if (lesson === 'all') {
      return ['home', 'top', 'bottom', 'symbols'].flatMap(
        (key) => CONTENT_POOLS.learning[key][difficulty] || []
      );
    }
    return CONTENT_POOLS.learning[lesson]?.[difficulty] || CONTENT_POOLS.learning.home[difficulty];
  }

  if (track === 'coding') {
    if (language === 'all') {
      return ['javascript', 'python', 'cpp', 'java'].flatMap(
        (lang) => CONTENT_POOLS.coding[lang][difficulty] || []
      );
    }
    return CONTENT_POOLS.coding[language]?.[difficulty] || CONTENT_POOLS.coding.javascript[difficulty];
  }

  return CONTENT_POOLS[track]?.[difficulty] || CONTENT_POOLS.standard.easy;
}

function pickRandomPassage(pool, exclude = '') {
  if (!pool.length) return '';
  if (pool.length === 1) return pool[0];
  const filtered = pool.filter((item) => item !== exclude);
  const source = filtered.length > 0 ? filtered : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function buildPromptText({ track, difficulty, lesson, language, testMode, multiplier, previous = '' }) {
  const pool = getCandidatePassages(track, difficulty, lesson, language);
  const joiner = track === 'coding' ? '\n\n' : ' ';

  if (testMode === 'text') {
    const chunks = [];
    let last = previous;
    for (let i = 0; i < multiplier; i++) {
      const next = pickRandomPassage(pool, last);
      chunks.push(next);
      last = next;
    }
    return chunks.join(joiner);
  }

  // Time-based starts with 2 passages buffered and auto-appends more as the user types
  const first = pickRandomPassage(pool, previous);
  const second = pickRandomPassage(pool, first);
  return `${first}${joiner}${second}`;
}

function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

function KeyboardGuide({ nextChar, lastErrorKey }) {
  const target = nextChar !== undefined ? CHAR_TO_KEY_TARGET[nextChar] : null;
  const fingerMeta = target ? FINGER_INFO[target.finger] : null;
  const shiftMeta = target?.shiftKey ? FINGER_INFO[target.shiftKey === 'LShift' ? 'L-Pinky' : 'R-Pinky'] : null;

  return (
    <div className="mt-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 p-3 sm:p-4 transition-colors">
      {/* Live Finger Instruction Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
          <Hand className="w-4 h-4 text-sky-500 shrink-0" />
          <span>Finger Guide:</span>
          {target ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-md font-mono text-xs font-bold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">
                {target.display}
              </span>
              {target.shiftKey && (
                <>
                  <span className="text-slate-400">+</span>
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                    {target.shiftKey === 'LShift' ? 'Left Shift' : 'Right Shift'} ({shiftMeta?.label})
                  </span>
                </>
              )}
              <span className="text-slate-400">with</span>
              <span className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${fingerMeta?.color}`}>
                {fingerMeta?.label}
              </span>
            </div>
          ) : (
            <span className="text-slate-400">Lesson ready</span>
          )}
        </div>

        {/* Compact Finger Legend */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          {['L-Pinky', 'L-Ring', 'L-Middle', 'L-Index', 'Thumb', 'R-Index', 'R-Middle', 'R-Ring', 'R-Pinky'].map((f) => (
            <span key={f} className="inline-flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${FINGER_INFO[f].dot}`} />
              <span>{FINGER_INFO[f].short}</span>
            </span>
          ))}
        </div>
      </div>

      {/* QWERTY Rows */}
      <div className="flex flex-col items-center gap-1.5 select-none overflow-x-auto pb-1">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex items-center gap-1 sm:gap-1.5">
            {row.map((keyObj) => {
              const isMainTarget = target && target.keyId === keyObj.id;
              const isShiftTarget = target && target.shiftKey === keyObj.id;
              const isActive = isMainTarget || isShiftTarget;
              const isErrored = lastErrorKey && lastErrorKey === keyObj.id;
              const fStyle = FINGER_INFO[keyObj.finger];

              let keyClasses =
                'bg-white dark:bg-slate-800/90 border-slate-300/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-sm';
              if (isErrored) {
                keyClasses =
                  'bg-rose-500 text-white border-rose-400 ring-2 ring-rose-400/50 scale-95';
              } else if (isActive) {
                keyClasses =
                  'bg-sky-500 text-white border-sky-400 ring-2 ring-sky-400/60 shadow-md shadow-sky-500/25 -translate-y-0.5 font-bold';
              } else if (keyObj.home) {
                keyClasses =
                  'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100';
              }

              return (
                <div
                  key={keyObj.id}
                  className={`relative ${keyObj.w} h-9 sm:h-11 rounded-lg border flex flex-col items-center justify-center text-[11px] sm:text-xs font-mono transition-all duration-100 ${keyClasses}`}
                >
                  {keyObj.shift && (
                    <span
                      className={`text-[9px] leading-none mb-0.5 ${
                        isActive ? 'text-sky-100' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {keyObj.shift}
                    </span>
                  )}
                  <span className="leading-none">{keyObj.main}</span>

                  {/* Subtle finger color underline */}
                  {!isActive && !isErrored && (
                    <span
                      className={`absolute bottom-1 w-3/5 h-0.5 rounded-full opacity-55 ${fStyle.dot}`}
                    />
                  )}
                  {/* Tactile home-row bump on F and J */}
                  {keyObj.bump && (
                    <span
                      className={`absolute bottom-1.5 w-2.5 h-0.5 rounded-full ${
                        isActive ? 'bg-white' : 'bg-slate-400 dark:bg-slate-400'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function WpmSparkline({ samples }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!samples || samples.length === 0) {
    return (
      <div className="h-44 flex items-center justify-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-400">
        Type for at least 1 second to generate your WPM telemetry curve.
      </div>
    );
  }

  const width = 680;
  const height = 190;
  const pad = { top: 20, right: 20, bottom: 28, left: 38 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allValues = samples.flatMap((s) => [s.wpm, s.rawWpm]);
  const maxVal = Math.max(40, Math.ceil((Math.max(...allValues, 20) * 1.15) / 10) * 10);
  const minVal = 0;

  const getX = (idx) => {
    if (samples.length === 1) return pad.left + plotW / 2;
    return pad.left + (idx / (samples.length - 1)) * plotW;
  };

  const getY = (val) => {
    const ratio = (val - minVal) / (maxVal - minVal || 1);
    return pad.top + plotH - ratio * plotH;
  };

  const netPoints = samples.map((s, i) => `${getX(i).toFixed(1)},${getY(s.wpm).toFixed(1)}`).join(' ');
  const rawPoints = samples.map((s, i) => `${getX(i).toFixed(1)},${getY(s.rawWpm).toFixed(1)}`).join(' ');

  const areaPath =
    samples.length > 1
      ? `M ${getX(0).toFixed(1)},${(pad.top + plotH).toFixed(1)} ` +
        samples.map((s, i) => `L ${getX(i).toFixed(1)},${getY(s.wpm).toFixed(1)}`).join(' ') +
        ` L ${getX(samples.length - 1).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`
      : '';

  const yTicks = [0, Math.round(maxVal * 0.33), Math.round(maxVal * 0.66), maxVal];
  const hovered = hoveredIdx !== null ? samples[hoveredIdx] : null;

  return (
    <div className="relative w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
            <span className="w-3 h-0.5 bg-sky-500 rounded-full" /> Net WPM
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 border-t-2 border-dashed border-slate-400" /> Raw WPM
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500" /> Errors
          </span>
        </div>
        {hovered ? (
          <div className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
            {hovered.second}s · Net {hovered.wpm} WPM · Raw {hovered.rawWpm} WPM · {hovered.errors} err
          </div>
        ) : (
          <span>Hover chart points to inspect each second</span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-48 overflow-visible select-none"
        role="img"
        aria-label="WPM over time chart"
      >
        <defs>
          <linearGradient id="wpmAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines & Y-axis labels */}
        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Area under Net WPM */}
        {areaPath && <path d={areaPath} fill="url(#wpmAreaGrad)" />}

        {/* Raw WPM dashed curve */}
        {samples.length > 1 && (
          <polyline
            fill="none"
            points={rawPoints}
            className="stroke-slate-400 dark:stroke-slate-500"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            strokeLinejoin="round"
          />
        )}

        {/* Net WPM solid curve */}
        {samples.length > 1 && (
          <polyline
            fill="none"
            points={netPoints}
            stroke="#0ea5e9"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Data points + error markers + interactive hover targets */}
        {samples.map((s, idx) => {
          const cx = getX(idx);
          const cy = getY(s.wpm);
          const showLabel =
            samples.length <= 12 ||
            idx === 0 ||
            idx === samples.length - 1 ||
            idx % Math.ceil(samples.length / 8) === 0;

          return (
            <g key={idx}>
              {showLabel && (
                <text
                  x={cx}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
                >
                  {s.second}s
                </text>
              )}

              {s.errorsDelta > 0 && (
                <circle
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  className="fill-rose-500 stroke-white dark:stroke-slate-900"
                  strokeWidth="1.5"
                />
              )}

              {hoveredIdx === idx && (
                <>
                  <line
                    x1={cx}
                    y1={pad.top}
                    x2={cx}
                    y2={pad.top + plotH}
                    className="stroke-sky-400/50"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r="5"
                    className="fill-sky-500 stroke-white dark:stroke-slate-900"
                    strokeWidth="2"
                  />
                </>
              )}

              {/* Invisible wider hit zone for smooth hovering */}
              <rect
                x={cx - Math.max(8, plotW / Math.max(samples.length * 2, 2))}
                y={pad.top}
                width={Math.max(16, plotW / Math.max(samples.length, 1))}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  // Persistent Theme (Dark / Light)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('typeforge_theme');
      if (saved !== null) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('typeforge_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage quota issues
    }
  }, [darkMode]);

  // Persistent Mute Toggle
  const [muted, setMuted] = useState(() => {
    try {
      return localStorage.getItem('typeforge_muted') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    soundEngine.setMuted(muted);
    try {
      localStorage.setItem('typeforge_muted', String(muted));
    } catch {
      // Ignore
    }
  }, [muted]);

  // Unlock single AudioContext on first user interaction & cancel speech on unmount
  useEffect(() => {
    const unlockAudio = () => soundEngine.unlock();
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      cancelSpeech();
    };
  }, []);

  // Voice Coach (Learning Lab) & Dictation speech synthesis state
  const [voiceCoachEnabled, setVoiceCoachEnabled] = useState(true);
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [dictationRate, setDictationRate] = useState(1.0);
  const [blindMode, setBlindMode] = useState(true);
  const [peekText, setPeekText] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      if (available.length > 0) {
        const sorted = [...available].sort((a, b) => {
          const aEn = a.lang?.toLowerCase().startsWith('en') ? 0 : 1;
          const bEn = b.lang?.toLowerCase().startsWith('en') ? 0 : 1;
          return aEn - bEn || a.name.localeCompare(b.name);
        });
        setVoices(sorted);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const selectedVoice = useMemo(
    () => voices.find((v) => v.voiceURI === selectedVoiceURI) || null,
    [voices, selectedVoiceURI]
  );

  // Persistent Personal Bests & History
  const [personalBests, setPersonalBests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('typeforge_bests') || '{}');
    } catch {
      return {};
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('typeforge_history') || '[]');
    } catch {
      return [];
    }
  });

  // Track, Difficulty & Mode Controls
  const [track, setTrack] = useState('standard');
  const [difficulty, setDifficulty] = useState('medium');
  const [lesson, setLesson] = useState('home');
  const [language, setLanguage] = useState('javascript');
  const [testMode, setTestMode] = useState('time'); // 'time' | 'text'
  const [timeLimit, setTimeLimit] = useState(30);
  const [multiplier, setMultiplier] = useState(1);

  // Typing Session State
  const [promptText, setPromptText] = useState(() =>
    buildPromptText({
      track: 'standard',
      difficulty: 'medium',
      lesson: 'home',
      language: 'javascript',
      testMode: 'time',
      multiplier: 1,
    })
  );
  const [typed, setTyped] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'running' | 'finished'
  const [elapsedMs, setElapsedMs] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [wpmSamples, setWpmSamples] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [tabArmed, setTabArmed] = useState(false);
  const [newBestAchieved, setNewBestAchieved] = useState(false);
  const [lastErrorKey, setLastErrorKey] = useState(null);
  const [showHistoryPanel, setShowHistoryPanel] = useState(false);

  // Refs for accurate timing & speech debounce without stale closures
  const inputRef = useRef(null);
  const activeCharRef = useRef(null);
  const startTimeRef = useRef(null);
  const tabArmedTimeoutRef = useRef(null);
  const lastSampleSecondRef = useRef(0);
  const lastSampleErrorsRef = useRef(0);
  const lastLowTimeTickRef = useRef(null);
  const finalizedRef = useRef(false);
  const consecutiveErrorRef = useRef({ index: -1, expected: '', count: 0 });
  const lastCoachHintAtRef = useRef(0);
  const lastSpokenSentenceIdxRef = useRef(-1);

  // Latest live metrics & session refs for interval sampling without restarting timer
  const liveStatsRef = useRef({ netWpm: 0, rawWpm: 0, errors: 0 });
  const latestSessionRef = useRef({
    typed: '',
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    errorCount: 0,
  });
  const finishTestRef = useRef(null);

  // Dictation sentence boundaries & active sentence tracking
  const dictationBounds = useMemo(
    () => (track === 'dictation' ? getDictationSentenceBounds(promptText) : []),
    [track, promptText]
  );

  const activeSentenceIdx = useMemo(() => {
    if (track !== 'dictation' || dictationBounds.length === 0) return 0;
    for (let i = 0; i < dictationBounds.length; i++) {
      if (typed.length < dictationBounds[i].end) return i;
    }
    return dictationBounds.length - 1;
  }, [track, dictationBounds, typed.length]);

  const speakDictation = useCallback(
    (sentenceText, rateOverride) => {
      if (!sentenceText) return;
      speakText(sentenceText, {
        rate: rateOverride ?? dictationRate,
        pitch: 1.0,
        volume: 1.0,
        voice: selectedVoice,
        interrupt: true,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    },
    [dictationRate, selectedVoice]
  );

  const announceLearningLesson = useCallback((targetLesson, targetPrompt) => {
    const announcement = getLearningLessonAnnouncement(targetLesson, targetPrompt);
    speakText(announcement, {
      rate: 1.0,
      pitch: 1.0,
      volume: 0.9,
      interrupt: true,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  }, []);

  // Global keyboard shortcuts for Dictation playback (Ctrl+Space & Ctrl+Shift+Space)
  useEffect(() => {
    if (track !== 'dictation') return;
    const onGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
        e.preventDefault();
        const currentSentence = dictationBounds[activeSentenceIdx]?.text;
        if (!currentSentence) return;
        const rate = e.shiftKey ? 0.75 : dictationRate;
        speakDictation(currentSentence, rate);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [track, dictationBounds, activeSentenceIdx, dictationRate, speakDictation]);

  // Auto-speak next sentence in Dictation mode when advancing past the previous sentence
  useEffect(() => {
    if (track !== 'dictation' || status !== 'running') return;
    const sentence = dictationBounds[activeSentenceIdx]?.text;
    if (!sentence) return;
    if (activeSentenceIdx > lastSpokenSentenceIdxRef.current) {
      lastSpokenSentenceIdxRef.current = activeSentenceIdx;
      speakDictation(sentence, dictationRate);
    }
  }, [track, status, activeSentenceIdx, dictationBounds, dictationRate, speakDictation]);

  // Focus helper
  const focusTypingInput = useCallback(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  // Derived Telemetry
  const metrics = useMemo(() => {
    let correctChars = 0;
    let uncorrectedErrors = 0;
    const len = typed.length;
    for (let i = 0; i < len; i++) {
      if (typed[i] === promptText[i]) correctChars++;
      else uncorrectedErrors++;
    }

    const elapsedSeconds = elapsedMs / 1000;
    const elapsedMinutes = elapsedSeconds / 60;
    const netWpm =
      elapsedMinutes > 0.008 ? Math.max(0, Math.round((correctChars / 5) / elapsedMinutes)) : 0;
    const rawWpm =
      elapsedMinutes > 0.008 ? Math.max(0, Math.round((totalKeystrokes / 5) / elapsedMinutes)) : 0;
    const accuracy =
      totalKeystrokes > 0 ? Math.max(0, Math.min(100, Math.round((correctKeystrokes / totalKeystrokes) * 100))) : 100;

    const progress =
      testMode === 'text'
        ? Math.min(100, Math.round((typed.length / Math.max(1, promptText.length)) * 100))
        : Math.min(100, Math.round(((elapsedMs / 1000) / timeLimit) * 100));

    return {
      correctChars,
      uncorrectedErrors,
      netWpm,
      rawWpm,
      accuracy,
      progress,
      elapsedSeconds,
    };
  }, [typed, promptText, elapsedMs, totalKeystrokes, correctKeystrokes, testMode, timeLimit]);

  useEffect(() => {
    liveStatsRef.current = {
      netWpm: metrics.netWpm,
      rawWpm: metrics.rawWpm,
      errors: errorCount,
    };
    latestSessionRef.current = {
      typed,
      totalKeystrokes,
      correctKeystrokes,
      errorCount,
    };
  }, [metrics.netWpm, metrics.rawWpm, typed, totalKeystrokes, correctKeystrokes, errorCount]);

  // Auto-scroll active caret character into view smoothly
  useEffect(() => {
    if (activeCharRef.current) {
      activeCharRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [typed.length, promptText]);

  // Clear temporary error key flash on keyboard guide
  useEffect(() => {
    if (!lastErrorKey) return;
    const timer = setTimeout(() => setLastErrorKey(null), 220);
    return () => clearTimeout(timer);
  }, [lastErrorKey]);

  // Finalize Test & Persist Results
  const finishTest = useCallback(
    (finalElapsedMs, finalTyped, finalTotalKeys, finalCorrectKeys, finalErrors) => {
      if (finalizedRef.current) return;
      finalizedRef.current = true;

      setStatus('finished');
      setElapsedMs(finalElapsedMs);

      const mins = Math.max(finalElapsedMs / 60000, 1 / 60);
      let correctChars = 0;
      for (let i = 0; i < finalTyped.length; i++) {
        if (finalTyped[i] === promptText[i]) correctChars++;
      }

      const finalNetWpm = Math.max(0, Math.round((correctChars / 5) / mins));
      const finalRawWpm = Math.max(0, Math.round((finalTotalKeys / 5) / mins));
      const finalAccuracy =
        finalTotalKeys > 0 ? Math.round((finalCorrectKeys / finalTotalKeys) * 100) : 100;

      // Append final telemetry point if needed
      const finalSec = Math.max(1, Math.round(finalElapsedMs / 1000));
      setWpmSamples((prev) => {
        const last = prev[prev.length - 1];
        if (!last || last.second < finalSec) {
          return [
            ...prev,
            {
              second: finalSec,
              wpm: finalNetWpm,
              rawWpm: finalRawWpm,
              errors: finalErrors,
              errorsDelta: Math.max(0, finalErrors - lastSampleErrorsRef.current),
            },
          ];
        }
        return prev;
      });

      cancelSpeech();
      setIsSpeaking(false);

      // Update Personal Bests & History in localStorage
      const bestKey = `${track}:${difficulty}`;
      const prevBest = personalBests[bestKey]?.wpm ?? 0;
      const isNewBest = finalNetWpm > prevBest && finalNetWpm > 0;
      setNewBestAchieved(isNewBest);

      soundEngine.playComplete(isNewBest);

      const updatedBests = {
        ...personalBests,
        [bestKey]: isNewBest
          ? { wpm: finalNetWpm, accuracy: finalAccuracy, date: new Date().toISOString() }
          : personalBests[bestKey] || { wpm: finalNetWpm, accuracy: finalAccuracy, date: new Date().toISOString() },
        overallBestWpm: Math.max(personalBests.overallBestWpm ?? 0, finalNetWpm),
        highestAccuracy: Math.max(personalBests.highestAccuracy ?? 0, finalAccuracy),
      };

      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        track,
        difficulty,
        subLabel:
          track === 'learning'
            ? LEARNING_LESSONS.find((l) => l.id === lesson)?.label
            : track === 'coding'
            ? CODING_LANGUAGES.find((l) => l.id === language)?.label
            : null,
        modeLabel: testMode === 'time' ? `${timeLimit}s` : `${multiplier}x`,
        netWpm: finalNetWpm,
        rawWpm: finalRawWpm,
        accuracy: finalAccuracy,
        errors: finalErrors,
        durationSec: Math.round(finalElapsedMs / 1000),
      };

      const updatedHistory = [entry, ...history].slice(0, 20);
      setPersonalBests(updatedBests);
      setHistory(updatedHistory);

      try {
        localStorage.setItem('typeforge_bests', JSON.stringify(updatedBests));
        localStorage.setItem('typeforge_history', JSON.stringify(updatedHistory));
      } catch {
        // Ignore storage errors
      }
    },
    [
      promptText,
      muted,
      track,
      difficulty,
      lesson,
      language,
      testMode,
      timeLimit,
      multiplier,
      personalBests,
      history,
    ]
  );

  useEffect(() => {
    finishTestRef.current = finishTest;
  }, [finishTest]);

  // High-resolution timer loop while running (does not restart on keystrokes)
  useEffect(() => {
    if (status !== 'running') return;

    const interval = setInterval(() => {
      const now = performance.now();
      const elapsed = now - startTimeRef.current;

      // Capture 1-second telemetry sample for sparkline
      const currentSecond = Math.floor(elapsed / 1000);
      if (currentSecond > lastSampleSecondRef.current && currentSecond >= 1) {
        lastSampleSecondRef.current = currentSecond;
        const { netWpm, rawWpm, errors } = liveStatsRef.current;
        const errorsDelta = Math.max(0, errors - lastSampleErrorsRef.current);
        lastSampleErrorsRef.current = errors;
        setWpmSamples((prev) => [
          ...prev,
          { second: currentSecond, wpm: netWpm, rawWpm, errors, errorsDelta },
        ]);
      }

      if (testMode === 'time') {
        const secLeft = Math.ceil((timeLimit * 1000 - elapsed) / 1000);
        if (secLeft >= 1 && secLeft <= 5 && secLeft !== lastLowTimeTickRef.current) {
          lastLowTimeTickRef.current = secLeft;
          soundEngine.playLowTimeTick(secLeft);
        }
      }

      if (testMode === 'time' && elapsed >= timeLimit * 1000) {
        const snap = latestSessionRef.current;
        finishTestRef.current?.(
          timeLimit * 1000,
          snap.typed,
          snap.totalKeystrokes,
          snap.correctKeystrokes,
          snap.errorCount
        );
        return;
      }

      setElapsedMs(elapsed);
    }, 100);

    return () => clearInterval(interval);
  }, [status, testMode, timeLimit]);

  // Reset helper (keep same prompt OR generate fresh prompt)
  const resetSession = useCallback(
    ({ newPrompt = false, nextConfig = {}, speakOnReset = true } = {}) => {
      cancelSpeech();
      setIsSpeaking(false);

      const cfg = {
        track: nextConfig.track ?? track,
        difficulty: nextConfig.difficulty ?? difficulty,
        lesson: nextConfig.lesson ?? lesson,
        language: nextConfig.language ?? language,
        testMode: nextConfig.testMode ?? testMode,
        multiplier: nextConfig.multiplier ?? multiplier,
      };

      const nextPrompt = newPrompt
        ? buildPromptText({ ...cfg, previous: promptText })
        : promptText;
      if (newPrompt) {
        setPromptText(nextPrompt);
      }

      finalizedRef.current = false;
      startTimeRef.current = null;
      lastSampleSecondRef.current = 0;
      lastSampleErrorsRef.current = 0;
      lastLowTimeTickRef.current = null;
      consecutiveErrorRef.current = { index: -1, expected: '', count: 0 };
      lastSpokenSentenceIdxRef.current = cfg.track === 'dictation' ? 0 : -1;
      setTyped('');
      setStatus('idle');
      setElapsedMs(0);
      setTotalKeystrokes(0);
      setCorrectKeystrokes(0);
      setErrorCount(0);
      setWpmSamples([]);
      setNewBestAchieved(false);
      setPeekText(false);
      setTabArmed(false);
      if (tabArmedTimeoutRef.current) clearTimeout(tabArmedTimeoutRef.current);

      if (speakOnReset) {
        if (cfg.track === 'learning' && (nextConfig.voiceCoach ?? voiceCoachEnabled)) {
          announceLearningLesson(cfg.lesson, nextPrompt);
        } else if (cfg.track === 'dictation') {
          const bounds = getDictationSentenceBounds(nextPrompt);
          if (bounds[0]?.text) {
            speakDictation(bounds[0].text, dictationRate);
          }
        }
      }

      setTimeout(() => focusTypingInput(), 10);
    },
    [
      track,
      difficulty,
      lesson,
      language,
      testMode,
      multiplier,
      promptText,
      voiceCoachEnabled,
      dictationRate,
      announceLearningLesson,
      speakDictation,
      focusTypingInput,
    ]
  );

  // Configuration change handlers that immediately refresh the prompt cleanly
  const handleSelectTrack = (nextTrack) => {
    soundEngine.playUiClick();
    setTrack(nextTrack);
    resetSession({ newPrompt: true, nextConfig: { track: nextTrack } });
  };

  const handleSelectDifficulty = (nextDifficulty) => {
    soundEngine.playUiClick();
    setDifficulty(nextDifficulty);
    resetSession({ newPrompt: true, nextConfig: { difficulty: nextDifficulty } });
  };

  const handleSelectLesson = (nextLesson) => {
    soundEngine.playUiClick();
    setLesson(nextLesson);
    resetSession({ newPrompt: true, nextConfig: { lesson: nextLesson } });
  };

  const handleSelectLanguage = (nextLang) => {
    soundEngine.playUiClick();
    setLanguage(nextLang);
    resetSession({ newPrompt: true, nextConfig: { language: nextLang } });
  };

  const handleSelectTestMode = (nextMode) => {
    soundEngine.playUiClick();
    setTestMode(nextMode);
    resetSession({ newPrompt: true, nextConfig: { testMode: nextMode } });
  };

  const handleSelectTimeLimit = (secs) => {
    soundEngine.playUiClick();
    setTimeLimit(secs);
    resetSession({ newPrompt: false });
  };

  const handleSelectMultiplier = (mult) => {
    soundEngine.playUiClick();
    setMultiplier(mult);
    resetSession({ newPrompt: true, nextConfig: { multiplier: mult } });
  };

  const handleStartClick = () => {
    if (status === 'finished') {
      resetSession({ newPrompt: false });
      return;
    }
    if (status === 'idle') {
      startTimeRef.current = performance.now();
      setStatus('running');
      soundEngine.playStart();
      if (track === 'dictation') {
        const sentence = dictationBounds[activeSentenceIdx]?.text;
        if (sentence) {
          lastSpokenSentenceIdxRef.current = activeSentenceIdx;
          speakDictation(sentence, dictationRate);
        }
      }
    }
    focusTypingInput();
  };

  // Auto-append more passages during Time-Based mode so user never runs out of text
  const maybeAppendPassage = useCallback(
    (nextLength) => {
      if (testMode !== 'time') return;
      const threshold = track === 'dictation' ? 120 : 80;
      if (promptText.length - nextLength < threshold) {
        const pool = getCandidatePassages(track, difficulty, lesson, language);
        const joiner = track === 'coding' ? '\n\n' : ' ';
        const addition = pickRandomPassage(pool, promptText.slice(-120));
        if (addition) {
          setPromptText((prev) => `${prev}${joiner}${addition}`);
        }
      }
    },
    [testMode, promptText, track, difficulty, lesson, language]
  );

  // Process typed characters (single char or 2 spaces from Tab in Coding Mode)
  const processTypedChunk = useCallback(
    (chunk) => {
      if (status === 'finished') return;

      let currentStart = startTimeRef.current;
      if (status === 'idle') {
        currentStart = performance.now();
        startTimeRef.current = currentStart;
        setStatus('running');
        soundEngine.playStart();
      }

      let nextTyped = typed;
      let nextTotalKeys = totalKeystrokes;
      let nextCorrectKeys = correctKeystrokes;
      let nextErrors = errorCount;
      let hadErrorInChunk = false;
      let completedWordOrLine = false;

      for (let i = 0; i < chunk.length; i++) {
        if (nextTyped.length >= promptText.length) break;
        const ch = chunk[i];
        const pos = nextTyped.length;
        const expected = promptText[pos];
        nextTotalKeys += 1;

        if (ch === expected) {
          nextCorrectKeys += 1;
          consecutiveErrorRef.current = { index: -1, expected: '', count: 0 };

          if (
            (ch === ' ' && pos > 0 && promptText[pos - 1] !== ' ' && promptText[pos - 1] !== '\n') ||
            (track === 'coding' && ch === '\n')
          ) {
            completedWordOrLine = true;
          }
        } else {
          nextErrors += 1;
          hadErrorInChunk = true;
          const errTarget = CHAR_TO_KEY_TARGET[ch];
          if (errTarget) setLastErrorKey(errTarget.keyId);

          if (track === 'learning' && voiceCoachEnabled) {
            const prevErr = consecutiveErrorRef.current;
            const nextCount =
              prevErr.index === pos && prevErr.expected === expected ? prevErr.count + 1 : 1;
            consecutiveErrorRef.current = { index: pos, expected, count: nextCount };

            if (nextCount >= 3 && nextCount % 3 === 0) {
              const nowMs = Date.now();
              if (nowMs - lastCoachHintAtRef.current > 1800) {
                lastCoachHintAtRef.current = nowMs;
                const targetInfo = CHAR_TO_KEY_TARGET[expected];
                const fingerName = targetInfo
                  ? FINGER_INFO[targetInfo.finger].label.toLowerCase()
                  : '';
                const fingerPhrase =
                  targetInfo?.finger === 'Thumb' ? 'thumb' : `${fingerName} finger`;
                const shiftPrefix = targetInfo?.shiftKey
                  ? `Hold ${targetInfo.shiftKey === 'LShift' ? 'left' : 'right'} shift and `
                  : '';
                const spokenChar = formatSpokenChar(expected);
                const hintText = targetInfo
                  ? `${shiftPrefix}Type ${spokenChar} with ${fingerPhrase}`
                  : `Type ${spokenChar}`;
                speakText(hintText, {
                  rate: 1.0,
                  volume: 0.85,
                  interrupt: true,
                  onStart: () => setIsSpeaking(true),
                  onEnd: () => setIsSpeaking(false),
                });
              }
            }
          }
        }
        nextTyped += ch;
      }

      setTyped(nextTyped);
      setTotalKeystrokes(nextTotalKeys);
      setCorrectKeystrokes(nextCorrectKeys);
      setErrorCount(nextErrors);

      if (hadErrorInChunk) {
        soundEngine.playError();
      } else if (completedWordOrLine) {
        soundEngine.playWordComplete();
      } else {
        soundEngine.playKeypress();
      }

      maybeAppendPassage(nextTyped.length);

      // Text-based sprint finishes as soon as the passage length is reached
      if (testMode === 'text' && nextTyped.length >= promptText.length) {
        const finalMs = currentStart ? performance.now() - currentStart : 100;
        finishTest(finalMs, nextTyped, nextTotalKeys, nextCorrectKeys, nextErrors);
      }
    },
    [
      status,
      typed,
      totalKeystrokes,
      correctKeystrokes,
      errorCount,
      promptText,
      track,
      voiceCoachEnabled,
      maybeAppendPassage,
      testMode,
      finishTest,
    ]
  );

  const handleBackspace = (deleteWord = false) => {
    if (status !== 'running' || typed.length === 0) return;
    if (deleteWord) {
      const trimmed = typed.replace(/\s+$/, '');
      const lastBreak = Math.max(trimmed.lastIndexOf(' '), trimmed.lastIndexOf('\n'));
      setTyped(lastBreak >= 0 ? typed.slice(0, lastBreak + 1) : '');
    } else {
      setTyped((prev) => prev.slice(0, -1));
    }
    soundEngine.playKeypress();
  };

  // Keyboard handling inside the typing box
  const handleKeyDown = (e) => {
    // Allow browser shortcuts like Cmd/Ctrl+R, Cmd/Ctrl+C, etc.
    if ((e.ctrlKey || e.metaKey) && e.key !== 'Backspace') return;

    if (e.key === 'Tab') {
      e.preventDefault();
      // Arm Tab + Enter quick-restart shortcut
      setTabArmed(true);
      if (tabArmedTimeoutRef.current) clearTimeout(tabArmedTimeoutRef.current);
      tabArmedTimeoutRef.current = setTimeout(() => setTabArmed(false), 800);

      // In Coding Mode, Tab inserts 2 spaces if we're actively typing code
      if (track === 'coding' && status !== 'finished') {
        processTypedChunk('  ');
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (tabArmed) {
        resetSession({ newPrompt: false });
        return;
      }
      if (track === 'coding' && status !== 'finished') {
        processTypedChunk('\n');
      }
      return;
    }

    // Any other key clears Tab+Enter arming
    if (tabArmed) {
      setTabArmed(false);
      if (tabArmedTimeoutRef.current) clearTimeout(tabArmedTimeoutRef.current);
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      handleBackspace(e.ctrlKey || e.altKey || e.metaKey);
      return;
    }

    if (e.key.length === 1 && !e.altKey) {
      e.preventDefault();
      processTypedChunk(e.key);
    }
  };

  // Fallback for mobile virtual keyboards where keydown reports 'Unidentified'
  const handleMobileChange = (e) => {
    const val = e.target.value;
    if (!val) return;
    processTypedChunk(val);
    e.target.value = '';
  };

  const clearHistory = () => {
    setHistory([]);
    setPersonalBests({});
    try {
      localStorage.removeItem('typeforge_history');
      localStorage.removeItem('typeforge_bests');
    } catch {
      // Ignore
    }
  };

  const currentTrackBest = personalBests[`${track}:${difficulty}`]?.wpm ?? 0;
  const remainingTimeSec = Math.max(0, Math.ceil(timeLimit - elapsedMs / 1000));
  const nextChar = promptText[typed.length];

  // Render prompt characters cleanly with visible newline markers (Coding) and Blind masking (Dictation)
  const isBlindHidden = track === 'dictation' && blindMode && !peekText;

  const renderedCharacters = useMemo(() => {
    const chars = [];
    for (let i = 0; i < promptText.length; i++) {
      const ch = promptText[i];
      const isCurrent = i === typed.length && status !== 'finished';
      const isTyped = i < typed.length;
      const isCorrect = isTyped && typed[i] === ch;
      const isWrong = isTyped && typed[i] !== ch;

      let stateClass = 'text-slate-400 dark:text-slate-500';
      if (isCorrect) {
        stateClass = 'text-emerald-600 dark:text-emerald-400';
      } else if (isWrong) {
        stateClass =
          'text-rose-600 dark:text-rose-400 bg-rose-500/15 dark:bg-rose-500/20 rounded-[2px] underline decoration-rose-500/70';
      }

      const caretEl = isCurrent ? (
        <span
          ref={activeCharRef}
          className={`inline-block w-[2.5px] h-[1.25em] align-text-bottom -ml-[1px] -mr-[1.5px] rounded-full bg-sky-500 dark:bg-sky-400 ${
            status === 'running' ? 'caret-active' : 'caret-blink'
          }`}
        />
      ) : null;

      if (ch === '\n') {
        chars.push(
          <React.Fragment key={i}>
            {caretEl}
            <span
              className={`inline-block px-0.5 text-xs align-middle select-none ${
                isTyped
                  ? isCorrect
                    ? 'text-emerald-500/80'
                    : 'text-rose-500 bg-rose-500/20 rounded'
                  : 'text-slate-400/60 dark:text-slate-600'
              }`}
            >
              ↵
            </span>
            <br />
          </React.Fragment>
        );
      } else {
        let displayChar;
        if (isBlindHidden) {
          if (isTyped) {
            displayChar = typed[i] === ' ' && ch !== ' ' ? '·' : typed[i];
          } else {
            displayChar = ch === ' ' ? ' ' : '•';
          }
        } else {
          displayChar = isWrong && ch === ' ' ? '·' : ch;
        }
        chars.push(
          <React.Fragment key={i}>
            {caretEl}
            <span className={stateClass}>{displayChar}</span>
          </React.Fragment>
        );
      }
    }
    return chars;
  }, [promptText, typed, status, isBlindHidden]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 flex flex-col">
      {/* ================================================================== */}
      {/* TOP NAVIGATION BAR                                                 */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-tight">TypeForge</h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                  Mastery Suite
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Precision typing, touch-typing lab &amp; code fluency
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Overall Best Pill */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-slate-500 dark:text-slate-400">Best:</span>
              <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                {personalBests.overallBestWpm ?? 0} WPM
              </span>
            </div>

            {/* History Toggle */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playUiClick();
                setShowHistoryPanel((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                showHistoryPanel
                  ? 'bg-sky-500 text-white border-sky-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Toggle History & Personal Bests"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
              {history.length > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                    showHistoryPanel
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {history.length}
                </span>
              )}
            </button>

            {/* Sound Mute Toggle */}
            <button
              type="button"
              onClick={() => {
                if (muted) {
                  soundEngine.setMuted(false);
                  soundEngine.playUiClick();
                }
                setMuted((m) => !m);
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={muted ? 'Unmute mechanical sound effects' : 'Mute sound effects'}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-sky-500" />}
            </button>

            {/* Day / Night Theme Toggle */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playUiClick();
                setDarkMode((d) => !d);
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* MAIN WORKSPACE                                                     */}
      {/* ================================================================== */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Track Selector Cards (5 Tracks) */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {TRACKS.map((t) => {
            const Icon = t.icon;
            const active = track === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTrack(t.id)}
                className={`group text-left p-3 sm:p-3.5 rounded-2xl border transition-all ${
                  active
                    ? 'bg-sky-500/10 dark:bg-sky-500/15 border-sky-500 shadow-sm shadow-sky-500/10'
                    : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                      active
                        ? 'bg-sky-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-bold truncate ${
                        active ? 'text-sky-700 dark:text-sky-300' : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {t.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {t.desc}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Unified Configuration Bar: Difficulty, Sub-track, Test Mode & Timing */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3 sm:px-4 flex flex-wrap items-center justify-between gap-3">
          {/* Left group: Difficulty + Track-specific sub-filter */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Difficulty segmented control */}
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelectDifficulty(d.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    difficulty === d.id
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {/* Learning Lab Lessons & Voice Coach */}
            {track === 'learning' && (
              <>
                <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60">
                  {LEARNING_LESSONS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => handleSelectLesson(l.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        lesson === l.id
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playUiClick();
                    const next = !voiceCoachEnabled;
                    setVoiceCoachEnabled(next);
                    if (next) {
                      announceLearningLesson(lesson, promptText);
                    } else {
                      cancelSpeech();
                      setIsSpeaking(false);
                    }
                    focusTypingInput();
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                    voiceCoachEnabled
                      ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                  }`}
                  title="Toggle spoken lesson & finger guidance"
                >
                  {voiceCoachEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>Voice Coach: {voiceCoachEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </>
            )}

            {/* Dictation Quick Status Pill in Config Bar */}
            {track === 'dictation' && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/25 text-xs font-semibold text-sky-700 dark:text-sky-300">
                <Radio className={`w-3.5 h-3.5 ${isSpeaking ? 'animate-pulse text-sky-500' : ''}`} />
                <span>{isSpeaking ? 'Speaking sentence…' : 'Listen & type mode'}</span>
              </div>
            )}

            {/* Coding Mode Languages */}
            {track === 'coding' && (
              <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60">
                {CODING_LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => handleSelectLanguage(lang.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      language === lang.id
                        ? 'bg-indigo-500 text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right group: Dual Test Mode (Time vs Text) + Options */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60">
              <button
                type="button"
                onClick={() => handleSelectTestMode('time')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  testMode === 'time'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Timer className="w-3.5 h-3.5" /> Time
              </button>
              <button
                type="button"
                onClick={() => handleSelectTestMode('text')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  testMode === 'text'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> Passage
              </button>
            </div>

            {testMode === 'time' ? (
              <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60">
                {TIME_OPTIONS.map((secs) => (
                  <button
                    key={secs}
                    type="button"
                    onClick={() => handleSelectTimeLimit(secs)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold transition-colors ${
                      timeLimit === secs
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {secs}s
                  </button>
                ))}
              </div>
            ) : (
              <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/60 dark:border-slate-700/60">
                {TEXT_MULTIPLIERS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleSelectMultiplier(m)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold transition-colors ${
                      multiplier === m
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {m}x
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Live Telemetry Bar */}
        <section className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-4 py-3">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <span>Net WPM</span>
              <Zap className="w-3.5 h-3.5 text-sky-500" />
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-sky-600 dark:text-sky-400">
              {metrics.netWpm}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-4 py-3">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <span>Raw WPM</span>
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-slate-700 dark:text-slate-200">
              {metrics.rawWpm}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-4 py-3">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <span>Accuracy</span>
              <Target className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {metrics.accuracy}%
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-4 py-3">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <span>Errors</span>
              <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-rose-600 dark:text-rose-400">
              {errorCount}
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-4 py-3">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <span>{testMode === 'time' ? 'Remaining' : 'Stopwatch'}</span>
              <Clock className="w-3.5 h-3.5 text-amber-500" />
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
              {testMode === 'time' ? `${remainingTimeSec}s` : `${metrics.elapsedSeconds.toFixed(1)}s`}
            </div>
          </div>
        </section>

        {/* Typing Arena OR Post-Test Results Summary */}
        {status !== 'finished' ? (
          <section
            onClick={focusTypingInput}
            className={`relative rounded-3xl border bg-white dark:bg-slate-900/85 p-5 sm:p-7 shadow-sm transition-all cursor-text ${
              isFocused
                ? 'border-sky-500/70 ring-4 ring-sky-500/10'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            {/* Progress Strip */}
            <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-150"
                style={{ width: `${metrics.progress}%` }}
              />
            </div>

            {/* Arena Header Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-lg font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 capitalize">
                  {track === 'learning'
                    ? `Learning Lab · ${LEARNING_LESSONS.find((l) => l.id === lesson)?.label}`
                    : track === 'coding'
                    ? `Coding · ${CODING_LANGUAGES.find((l) => l.id === language)?.label}`
                    : track}
                </span>
                <span className="px-2.5 py-1 rounded-lg font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 capitalize">
                  {difficulty}
                </span>
                {currentTrackBest > 0 && (
                  <span className="px-2.5 py-1 rounded-lg font-mono font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                    Track PB: {currentTrackBest} WPM
                  </span>
                )}
                {track === 'coding' && (
                  <span className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    Tab = 2 spaces · Enter = ↵
                  </span>
                )}
              </div>

              <div className="text-xs font-medium text-slate-400">
                {tabArmed ? (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-300 font-semibold animate-pulse">
                    Press Enter now to restart
                  </span>
                ) : !isFocused ? (
                  <span className="text-sky-600 dark:text-sky-400 font-semibold">
                    Click arena or press Start to focus
                  </span>
                ) : status === 'idle' ? (
                  <span>Start typing to begin timer</span>
                ) : (
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    Recording live telemetry…
                  </span>
                )}
              </div>
            </div>

            {/* Hidden Capture Textarea */}
            <textarea
              ref={inputRef}
              aria-label="Typing input area"
              onKeyDown={handleKeyDown}
              onChange={handleMobileChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              className="absolute opacity-0 pointer-events-none w-px h-px -z-10"
            />

            {/* Dictation Audio Playback Deck */}
            {track === 'dictation' && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mb-5 rounded-2xl border border-sky-500/25 bg-sky-500/5 dark:bg-sky-500/10 p-3 sm:p-3.5 flex flex-wrap items-center justify-between gap-3 cursor-default"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playUiClick();
                      const sentence = dictationBounds[activeSentenceIdx]?.text;
                      if (sentence) speakDictation(sentence, dictationRate);
                      focusTypingInput();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition-colors"
                    title="Replay current sentence (Ctrl + Space)"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Replay</span>
                    <kbd className="hidden sm:inline ml-1 px-1 py-0.5 rounded bg-white/20 text-[10px] font-mono">
                      Ctrl+Space
                    </kbd>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playUiClick();
                      const sentence = dictationBounds[activeSentenceIdx]?.text;
                      if (sentence) speakDictation(sentence, 0.75);
                      focusTypingInput();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                    title="Speak slowly at 0.75x (Ctrl + Shift + Space)"
                  >
                    <Gauge className="w-3.5 h-3.5 text-amber-500" />
                    <span>Slow 0.75x</span>
                    <kbd className="hidden md:inline ml-1 px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-[10px] font-mono">
                      Ctrl+Shift+Space
                    </kbd>
                  </button>

                  {/* Speech Rate Selector */}
                  <div className="inline-flex items-center p-0.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    {DICTATION_RATES.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          soundEngine.playUiClick();
                          setDictationRate(r);
                          focusTypingInput();
                        }}
                        className={`px-2 py-1 rounded-lg font-mono text-[11px] font-semibold transition-colors ${
                          dictationRate === r
                            ? 'bg-sky-500 text-white'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Voice Selector */}
                  {voices.length > 0 && (
                    <select
                      aria-label="Dictation voice"
                      value={selectedVoiceURI}
                      onChange={(e) => {
                        soundEngine.playUiClick();
                        setSelectedVoiceURI(e.target.value);
                        focusTypingInput();
                      }}
                      className="max-w-[170px] truncate px-2.5 py-1.5 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    >
                      <option value="">Default System Voice</option>
                      {voices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                  )}

                  {/* Blind / Audio-First Toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playUiClick();
                      setBlindMode((b) => !b);
                      setPeekText(false);
                      focusTypingInput();
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      blindMode
                        ? 'bg-indigo-500 text-white border-indigo-500'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {blindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>Blind: {blindMode ? 'ON' : 'OFF'}</span>
                  </button>

                  {/* Peek Text when Blind Mode is ON */}
                  {blindMode && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playUiClick();
                        setPeekText((p) => !p);
                        focusTypingInput();
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        peekText
                          ? 'bg-amber-500/20 border-amber-500/40 text-amber-700 dark:text-amber-300'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{peekText ? 'Hide Text' : 'Peek Text'}</span>
                    </button>
                  )}
                </div>

                {/* Sentence Progress Cue */}
                <div className="w-full flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sky-500/15 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>
                    Sentence <strong className="font-mono text-slate-700 dark:text-slate-200">{activeSentenceIdx + 1}</strong>
                    {testMode === 'text' ? ` of ${dictationBounds.length}` : ''}
                    {isBlindHidden ? ' · Audio-first blind mode active' : ''}
                  </span>
                  {promptText[typed.length] === ' ' &&
                    dictationBounds[activeSentenceIdx]?.start > typed.length && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold">
                        Sentence complete — press Space to type the next sentence
                      </span>
                    )}
                </div>
              </div>
            )}

            {/* Scrollable Character Display */}
            <div
              className={`custom-scrollbar overflow-y-auto max-h-60 sm:max-h-72 pr-2 leading-relaxed tracking-wide select-none ${
                track === 'coding'
                  ? 'font-mono text-base sm:text-lg whitespace-pre-wrap'
                  : 'font-mono text-lg sm:text-xl whitespace-pre-wrap'
              }`}
            >
              {renderedCharacters}
            </div>

            {/* Learning Lab Interactive QWERTY Finger Guide */}
            {track === 'learning' && (
              <KeyboardGuide nextChar={nextChar} lastErrorKey={lastErrorKey} />
            )}

            {/* Action Controls Footer */}
            <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartClick();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-sm shadow-sky-500/20 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  {status === 'running' ? 'Focus' : 'Start'}
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playUiClick();
                    resetSession({ newPrompt: false });
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restart
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playUiClick();
                    resetSession({ newPrompt: true });
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  New Prompt / Reset
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-[11px]">
                  Tab
                </kbd>
                <span>+</span>
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-[11px]">
                  Enter
                </kbd>
                <span>quick restart</span>
              </div>
            </div>
          </section>
        ) : (
          /* ================================================================ */
          /* POST-TEST RESULTS & WPM SPARKLINE CHART                          */
          /* ================================================================ */
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 sm:p-7 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold">Session Complete</h2>
                    {newBestAchieved && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                        <Trophy className="w-3.5 h-3.5" /> New Personal Best!
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                    {track} · {difficulty} · {testMode === 'time' ? `${timeLimit}s timer` : `${multiplier}x passage`} ·{' '}
                    {formatDuration(metrics.elapsedSeconds)} elapsed
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => resetSession({ newPrompt: false })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retry Same Prompt
                </button>
                <button
                  type="button"
                  onClick={() => resetSession({ newPrompt: true })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-sm shadow-sky-500/20 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  New Prompt
                </button>
              </div>
            </div>

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-sky-500/10 border border-sky-500/25 p-4">
                <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">Final Net WPM</div>
                <div className="mt-1 font-mono text-3xl font-extrabold text-sky-600 dark:text-sky-400">
                  {metrics.netWpm}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Raw Speed</div>
                <div className="mt-1 font-mono text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                  {metrics.rawWpm}
                </div>
              </div>
              <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-4">
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Accuracy</div>
                <div className="mt-1 font-mono text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {metrics.accuracy}%
                </div>
              </div>
              <div className="rounded-2xl bg-rose-500/10 border border-rose-500/25 p-4">
                <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">Total Errors</div>
                <div className="mt-1 font-mono text-3xl font-extrabold text-rose-600 dark:text-rose-400">
                  {errorCount}
                </div>
              </div>
            </div>

            {/* WPM Over Time SVG Sparkline Chart */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4">
              <WpmSparkline samples={wpmSamples} />
            </div>
          </section>
        )}

        {/* ================================================================ */}
        {/* PERSONAL BESTS & RECENT TEST HISTORY PANEL                       */}
        {/* ================================================================ */}
        {showHistoryPanel && (
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h3 className="text-base font-bold">Personal Bests &amp; Recent History</h3>
              </div>

              {history.length > 0 && (
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear History
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Overall Best WPM</div>
                <div className="font-mono text-xl font-bold text-amber-500">
                  {personalBests.overallBestWpm ?? 0} WPM
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Highest Accuracy</div>
                <div className="font-mono text-xl font-bold text-emerald-500">
                  {personalBests.highestAccuracy ?? 0}%
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Current Track Best</div>
                <div className="font-mono text-xl font-bold text-sky-500">
                  {currentTrackBest} WPM
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Saved Runs</div>
                <div className="font-mono text-xl font-bold text-slate-700 dark:text-slate-200">
                  {history.length}
                </div>
              </div>
            </div>

            {history.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
                Complete a typing session to record your personal bests and history here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs uppercase">
                      <th className="py-2 pr-3 font-semibold">Track</th>
                      <th className="py-2 px-3 font-semibold">Mode</th>
                      <th className="py-2 px-3 font-semibold">Net WPM</th>
                      <th className="py-2 px-3 font-semibold">Raw</th>
                      <th className="py-2 px-3 font-semibold">Accuracy</th>
                      <th className="py-2 px-3 font-semibold">Errors</th>
                      <th className="py-2 pl-3 font-semibold text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                    {history.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 pr-3 font-medium capitalize">
                          {item.track}
                          <span className="ml-1.5 text-[11px] text-slate-400">
                            ({item.difficulty}
                            {item.subLabel ? ` · ${item.subLabel}` : ''})
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-mono text-xs">{item.modeLabel}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-sky-600 dark:text-sky-400">
                          {item.netWpm}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-500 dark:text-slate-400">
                          {item.rawWpm}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-emerald-600 dark:text-emerald-400">
                          {item.accuracy}%
                        </td>
                        <td className="py-2.5 px-3 font-mono text-rose-500">{item.errors}</td>
                        <td className="py-2.5 pl-3 text-right text-xs text-slate-400">
                          {new Date(item.timestamp).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200/70 dark:border-slate-800/70 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
        TypeForge · Built for speed, touch-typing precision &amp; developer fluency
      </footer>
    </div>
  );
}
