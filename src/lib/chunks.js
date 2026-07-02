import { isLetter } from './layout.js';

// Rows ordered by distance from the shape's home row (ties broken toward the
// lower row index) — this is the order chunks unlock in.
function getChunkRowOrder(shape) {
  const rows = [...new Set(shape.slots.map((s) => s.row))];
  return rows.sort((a, b) => {
    const da = Math.abs(a - shape.homeRow);
    const db = Math.abs(b - shape.homeRow);
    return da !== db ? da - db : a - b;
  });
}

// Ordered, cumulative groups of letters to learn: home row first, then rows
// radiating outward. Each entry's `row` is the physical shape row it covers.
export function getChunks(layout) {
  const rowOrder = getChunkRowOrder(layout.shape);
  return rowOrder.map((row, index) => {
    const letters = layout.shape.slots
      .filter((slot) => slot.row === row)
      .sort((a, b) => a.x - b.x)
      .map((slot) => layout.keyMap[slot.slotId])
      .filter(isLetter)
      .map((ch) => ch.toUpperCase());
    return { index, row, letters };
  });
}

// Slot ids belonging to chunks the learner hasn't reached yet, for dimming
// them in the UI. `unlockedChunks` is a count (1 = only the first chunk).
export function getLockedSlotIds(layout, chunks, unlockedChunks) {
  const lockedRows = new Set(chunks.slice(unlockedChunks).map((c) => c.row));
  return new Set(
    layout.shape.slots
      .filter((slot) => lockedRows.has(slot.row) && isLetter(layout.keyMap[slot.slotId]))
      .map((slot) => slot.slotId),
  );
}
