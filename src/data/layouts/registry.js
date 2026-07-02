import { qwerty } from './qwerty.js';
import { dvorak } from './dvorak.js';
import { colemak } from './colemak.js';
import { kasroz } from './kasroz.js';
import { clearflow } from './clearflow.js';

// Single source of truth: the layout picker and everything downstream derive
// from this array. Add a layout by adding a data file + one line here.
export const LAYOUTS = [qwerty, dvorak, colemak, kasroz, clearflow];
