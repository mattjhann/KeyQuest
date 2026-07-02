const STATS_KEY = 'kbt:stats:v1';
const STATS_VERSION = 1;
const SETTINGS_KEY = 'kbt:settings:v1';

function emptyStats() {
  return { version: STATS_VERSION, layouts: {} };
}

export function loadStats() {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return emptyStats();
    const parsed = JSON.parse(raw);
    if (parsed.version !== STATS_VERSION) return emptyStats();
    return parsed;
  } catch {
    return emptyStats();
  }
}

function saveStats(stats) {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

function ensureLayout(stats, layoutId) {
  if (!stats.layouts[layoutId]) {
    stats.layouts[layoutId] = { keys: {}, sessions: 0, lastPlayedAt: null };
  }
  return stats.layouts[layoutId];
}

export function recordAttempt(layoutId, letter, correct) {
  const stats = loadStats();
  const layout = ensureLayout(stats, layoutId);
  if (!layout.keys[letter]) layout.keys[letter] = { attempts: 0, correct: 0 };
  layout.keys[letter].attempts += 1;
  if (correct) layout.keys[letter].correct += 1;
  saveStats(stats);
  return stats;
}

export function recordSessionComplete(layoutId) {
  const stats = loadStats();
  const layout = ensureLayout(stats, layoutId);
  layout.sessions += 1;
  layout.lastPlayedAt = new Date().toISOString();
  saveStats(stats);
  return stats;
}

export function getHardestKeys(layoutId, { limit = 5, minAttempts = 3 } = {}) {
  const stats = loadStats();
  const layout = stats.layouts[layoutId];
  if (!layout) return [];
  return Object.entries(layout.keys)
    .map(([letter, { attempts, correct }]) => ({
      letter,
      attempts,
      correct,
      accuracy: attempts > 0 ? correct / attempts : 0,
    }))
    .filter((entry) => entry.attempts >= minAttempts)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, limit);
}

export function getLayoutSummary(layoutId) {
  const stats = loadStats();
  const layout = stats.layouts[layoutId];
  if (!layout) return { attempts: 0, correct: 0, accuracy: 0, sessions: 0, lastPlayedAt: null };
  const totals = Object.values(layout.keys).reduce(
    (acc, { attempts, correct }) => ({
      attempts: acc.attempts + attempts,
      correct: acc.correct + correct,
    }),
    { attempts: 0, correct: 0 },
  );
  return {
    ...totals,
    accuracy: totals.attempts > 0 ? totals.correct / totals.attempts : 0,
    sessions: layout.sessions,
    lastPlayedAt: layout.lastPlayedAt,
  };
}

export function resetLayoutStats(layoutId) {
  const stats = loadStats();
  delete stats.layouts[layoutId];
  saveStats(stats);
  return stats;
}

export function resetAllStats() {
  const stats = emptyStats();
  saveStats(stats);
  return stats;
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { lastLayoutId: null, lastMode: null };
    return JSON.parse(raw);
  } catch {
    return { lastLayoutId: null, lastMode: null };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
