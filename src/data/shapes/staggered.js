// Physical geometry for a standard 3-row staggered ANSI alpha block plus its
// surrounding punctuation keys. `x` is a continuous key-width offset, so the
// row stagger is just a different `startX` per row.
const ROWS = [
  { row: 0, startX: 0.5, slotIds: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'lbracket', 'rbracket'] },
  { row: 1, startX: 0.75, slotIds: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'semicolon', 'quote'] },
  { row: 2, startX: 1.25, slotIds: ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'comma', 'period', 'slash'] },
];

export const STAGGERED_SHAPE = {
  id: 'staggered-ansi',
  // Row 1 (ASDFGHJKL;') is the physical home row — chunked learning starts
  // there and radiates outward, matching how touch typing is actually taught.
  homeRow: 1,
  slots: ROWS.flatMap(({ row, startX, slotIds }) =>
    slotIds.map((slotId, i) => ({ slotId, row, x: startX + i, w: 1, h: 1 })),
  ),
};
