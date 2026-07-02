import { STAGGERED_SHAPE } from '../shapes/staggered.js';

export const colemak = {
  id: 'colemak',
  name: 'Colemak',
  accent: '#5bd8ff',
  shape: STAGGERED_SHAPE,
  keyMap: {
    q: 'Q', w: 'W', e: 'F', r: 'P', t: 'G', y: 'J', u: 'L', i: 'U', o: 'Y', p: ';',
    lbracket: '[', rbracket: ']',
    a: 'A', s: 'R', d: 'S', f: 'T', g: 'D', h: 'H', j: 'N', k: 'E', l: 'I',
    semicolon: 'O', quote: "'",
    z: 'Z', x: 'X', c: 'C', v: 'V', b: 'B', n: 'K', m: 'M',
    comma: ',', period: '.', slash: '/',
  },
};
