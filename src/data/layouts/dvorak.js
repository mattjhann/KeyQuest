import { STAGGERED_SHAPE } from '../shapes/staggered.js';

export const dvorak = {
  id: 'dvorak',
  name: 'Dvorak',
  accent: '#ff9f5b',
  shape: STAGGERED_SHAPE,
  keyMap: {
    q: "'", w: ',', e: '.', r: 'P', t: 'Y', y: 'F', u: 'G', i: 'C', o: 'R', p: 'L',
    lbracket: '/', rbracket: '=',
    a: 'A', s: 'O', d: 'E', f: 'U', g: 'I', h: 'D', j: 'H', k: 'T', l: 'N',
    semicolon: 'S', quote: '-',
    z: ';', x: 'Q', c: 'J', v: 'K', b: 'X', n: 'B', m: 'M',
    comma: 'W', period: 'V', slash: 'Z',
  },
};
