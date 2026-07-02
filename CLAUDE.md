# CLAUDE.md

Guidance for AI agents working in this repo. Keep it accurate — fix it when the code drifts.

## What this is

KeyQuest: a static React + Vite touchscreen keyboard-layout trainer. Shows a blank
keyboard, announces a target letter, and scores taps against QWERTY, Dvorak, Colemak,
and two custom layouts (Kasroz, Clearflow). It's a learning tool, not a game: Learning
mode teaches the layout in chunks (home row first) and gates progression on accuracy,
rather than just testing recall. No backend; `dist/` deploys to any static host. Stats
and progress persist in `localStorage`.

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # production build into dist/ (use this to verify changes compile)
npm run preview  # preview the production build
npm test         # vitest run — currently just the layout-registry integrity check
```

The app is visual and touch-driven and can't be fully eyeballed in a headless
environment — call out any change whose look/feel/touch behavior you couldn't confirm
on a real device or DevTools touch emulation.

## Architecture

- **Layout registry** (`src/data/layouts/registry.js`) is the single source of truth:
  the `LAYOUTS` array drives the layout picker and everything downstream. Add a layout
  by adding one data file (`src/data/layouts/<name>.js`) + one line in `registry.js` —
  nothing else to wire. `registry.test.js` guards that every layout maps exactly A–Z
  with no duplicates or gaps.
- **Shape vs. layout**: a *shape* (`src/data/shapes/*.js`) is just physical key
  geometry — a list of `{ slotId, row, x, w, h }` slots, `x` a continuous key-width
  offset so a staggered PC row and a uniform grid fit the same model. A *layout* is a
  shape reference plus a `slotId → character` map. QWERTY/Dvorak/Colemak share
  `STAGGERED_SHAPE`; Kasroz/Clearflow share `GRID_5X6_SHAPE`. Rendering and quiz logic
  only ever read `row`/`x`/`w`/`h` off the shape — they don't care which kind it is.
- **Quiz eligibility is derived, not flagged**: a slot is a quiz target iff its mapped
  character matches `/^[a-z]$/i`. Punctuation slots render (for visual realism) but are
  filtered out of both the target queue and answer scoring — see `lib/layout.js`.
- **Content is data-driven**: shapes and layouts live in `src/data/`, not hardcoded in
  components.
- **Stats** (`lib/stats.js`) key by `(layoutId, letter)`, not physical slot, so history
  survives layout/shape changes. Schema is versioned (`kbt:stats:v1`) — bump the version
  and add a migration in `loadStats()` rather than silently reinterpreting old data.
- **Chunked learning** (`lib/chunks.js`): each layout's letters are grouped by physical
  shape row, ordered outward from `shape.homeRow` (home row first — matches how touch
  typing is actually taught). `getChunks(layout)` derives these fresh from shape + keyMap;
  there's no separate chunk-authoring step per layout.
- **Learning progress** (`lib/progress.js`, `kbt:progress:v1`, versioned like stats) tracks
  `unlockedChunks` (cumulative) and a consecutive-correct `streak` per layout. Hitting
  `STREAK_TARGET` (20) unlocks the next chunk and resets the streak. Opening the layout
  map (`LayoutMapOverlay`) also resets the streak — no free peeking your way to the next
  section. This is separate from `stats.js`'s per-letter accuracy history on purpose: a
  manual progress reset (coming back after a break) rewinds sections without discarding
  the "hardest keys" history.
- **Modes**: `{ kind: 'learning' }` quizzes only currently-unlocked chunk letters
  (cumulative); `{ kind: 'endless' }` quizzes the full alphabet with no gating. Both run
  until the user hits Finish — there's no fixed round count. See `useQuiz.js`: it decides
  the next letter pool *synchronously inside `submitAnswer`* (not in a separate effect)
  specifically to avoid a race between an unlock happening on an answer and the delayed
  flash-clear that advances to the next question.
- Screens (`pick` → `quiz` → `stats`) are switched with plain `useState` in `App.jsx`.
  No router — three screens don't need one. The layout map is an overlay within the quiz
  screen, not a fourth screen.

## Touch handling

Every key is a single `<button onClick>` — mouse/touch/pen all funnel through one
event. Do not add a parallel manual `touchstart` handler alongside `onClick`; that
combination is what causes double-fire bugs, not `onClick` itself. Visual press
feedback can use CSS `:active`, but scoring must stay on `onClick` as the single
source of truth.

## Conventions

- Match the surrounding style; keep comments meaningful, not narration.
- Deploy paths: GitHub Pages builds under a subpath via `VITE_BASE`; the default
  (unset) build stays at `/`.
- Respect `prefers-reduced-motion` via `useReducedMotion()` — animations should
  degrade to quick opacity/color changes with no scale/shake.
