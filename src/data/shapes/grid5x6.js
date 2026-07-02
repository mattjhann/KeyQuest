// Physical geometry for a uniform 5x6 grid (no stagger), used by custom
// layouts like Kasroz and Clearflow. Slot ids are `r{row}c{col}`.
const ROW_COUNT = 5;
const COL_COUNT = 6;

export const GRID_5X6_SHAPE = {
  id: 'grid-5x6',
  // No literal "home row" on a uniform grid, so treat the middle row (the
  // one your fingers naturally rest on) as the anchor for chunked learning.
  homeRow: 2,
  slots: Array.from({ length: ROW_COUNT }, (_, row) =>
    Array.from({ length: COL_COUNT }, (_, col) => ({
      slotId: `r${row}c${col}`,
      row,
      x: col,
      w: 1,
      h: 1,
    })),
  ).flat(),
};
