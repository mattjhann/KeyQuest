const PROGRESS_KEY = 'kbt:progress:v1';
const PROGRESS_VERSION = 1;

// Consecutive correct answers needed to unlock the next chunk.
export const STREAK_TARGET = 20;

function emptyProgress() {
  return { version: PROGRESS_VERSION, layouts: {} };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    if (parsed.version !== PROGRESS_VERSION) return emptyProgress();
    return parsed;
  } catch {
    return emptyProgress();
  }
}

function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

const DEFAULT_LAYOUT_PROGRESS = { unlockedChunks: 1, streak: 0 };

export function getLayoutProgress(layoutId) {
  const progress = loadProgress();
  return progress.layouts[layoutId] ?? DEFAULT_LAYOUT_PROGRESS;
}

// Advances streak/unlock state for one learning-mode answer. Unlocking resets
// the streak so the next chunk has to be earned on its own terms.
export function recordLearningAttempt(layoutId, correct, totalChunks) {
  const progress = loadProgress();
  const current = progress.layouts[layoutId] ?? DEFAULT_LAYOUT_PROGRESS;

  let { unlockedChunks, streak } = current;
  let justUnlocked = false;

  if (correct) {
    streak += 1;
    if (streak >= STREAK_TARGET && unlockedChunks < totalChunks) {
      unlockedChunks += 1;
      streak = 0;
      justUnlocked = true;
    }
  } else {
    streak = 0;
  }

  progress.layouts[layoutId] = { unlockedChunks, streak };
  saveProgress(progress);
  return { unlockedChunks, streak, justUnlocked };
}

// Viewing the full layout map resets the streak — no free peeking your way
// to the next section.
export function resetStreakOnPeek(layoutId) {
  const progress = loadProgress();
  const current = progress.layouts[layoutId] ?? DEFAULT_LAYOUT_PROGRESS;
  progress.layouts[layoutId] = { ...current, streak: 0 };
  saveProgress(progress);
  return progress.layouts[layoutId];
}

// Manual reset for coming back after a break: rewinds to the first chunk.
// Leaves stats.js's per-letter accuracy history untouched.
export function resetLayoutProgress(layoutId) {
  const progress = loadProgress();
  progress.layouts[layoutId] = { ...DEFAULT_LAYOUT_PROGRESS };
  saveProgress(progress);
  return progress.layouts[layoutId];
}
