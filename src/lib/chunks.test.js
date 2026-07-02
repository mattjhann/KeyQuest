import { describe, it, expect } from 'vitest';
import { LAYOUTS } from '../data/layouts/registry.js';
import { getChunks } from './chunks.js';

const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

describe('chunks', () => {
  it.each(LAYOUTS)('$name chunks cover exactly A-Z with no duplicates or gaps', (layout) => {
    const letters = getChunks(layout).flatMap((c) => c.letters);
    expect(new Set(letters).size).toBe(letters.length);
    expect([...letters].sort()).toEqual(ALPHABET);
  });

  it.each(LAYOUTS)('$name chunks start at the shape home row', (layout) => {
    const [firstChunk] = getChunks(layout);
    expect(firstChunk.row).toBe(layout.shape.homeRow);
  });
});
