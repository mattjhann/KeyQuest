// A slot is quiz-eligible iff its mapped character is a single letter — no
// separate metadata flag needed. Punctuation slots still render (for visual
// realism) but never appear as quiz targets or valid answers.
export const isLetter = (ch) => /^[a-z]$/i.test(ch);

export function getBounds(shape) {
  const rows = shape.slots.map((s) => s.row);
  const rights = shape.slots.map((s) => s.x + s.w);
  const bottoms = shape.slots.map((s) => s.row + s.h);
  return {
    minRow: Math.min(...rows),
    maxRow: Math.max(...bottoms),
    minX: Math.min(...shape.slots.map((s) => s.x)),
    maxX: Math.max(...rights),
  };
}

export function getLetterSlots(layout) {
  return layout.shape.slots.filter((slot) => isLetter(layout.keyMap[slot.slotId]));
}

// letter (uppercase) -> slotId, for O(1) answer scoring.
export function buildCharIndex(layout) {
  const index = {};
  for (const slot of layout.shape.slots) {
    const ch = layout.keyMap[slot.slotId];
    if (isLetter(ch)) index[ch.toUpperCase()] = slot.slotId;
  }
  return index;
}

export function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
