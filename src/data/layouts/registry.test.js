import { describe, it, expect } from 'vitest';
import { LAYOUTS } from './registry.js';

const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

describe('layout registry', () => {
  it.each(LAYOUTS)('$name maps exactly A-Z with no duplicates or gaps', (layout) => {
    const letters = Object.values(layout.keyMap).filter((ch) => /^[A-Z]$/.test(ch));
    expect(new Set(letters).size).toBe(letters.length); // no duplicates
    expect([...letters].sort()).toEqual(ALPHABET); // no gaps, nothing extra
  });

  it('every keyMap slotId exists in its shape', () => {
    for (const layout of LAYOUTS) {
      const slotIds = new Set(layout.shape.slots.map((s) => s.slotId));
      for (const slotId of Object.keys(layout.keyMap)) {
        expect(slotIds.has(slotId)).toBe(true);
      }
    }
  });
});
