import { STAGGERED_SHAPE } from '../shapes/staggered.js';

export const qwerty = {
  id: 'qwerty',
  name: 'QWERTY',
  accent: '#7c8cff',
  shape: STAGGERED_SHAPE,
  keyMap: {
    q: 'Q', w: 'W', e: 'E', r: 'R', t: 'T', y: 'Y', u: 'U', i: 'I', o: 'O', p: 'P',
    lbracket: '[', rbracket: ']',
    a: 'A', s: 'S', d: 'D', f: 'F', g: 'G', h: 'H', j: 'J', k: 'K', l: 'L',
    semicolon: ';', quote: "'",
    z: 'Z', x: 'X', c: 'C', v: 'V', b: 'B', n: 'N', m: 'M',
    comma: ',', period: '.', slash: '/',
  },
};
