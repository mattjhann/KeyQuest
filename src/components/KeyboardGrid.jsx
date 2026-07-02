import { getBounds, isLetter } from '../lib/layout.js';
import { Key } from './Key.jsx';

// Rendering only ever reads row/x/w/h off the shape — it doesn't care
// whether it's drawing the staggered ANSI block or a uniform grid.
export function KeyboardGrid({ layout, keyState, onKeyPress, disabled, forceReveal, lockedSlotIds }) {
  const bounds = getBounds(layout.shape);
  const cols = bounds.maxX - bounds.minX;
  const rows = bounds.maxRow - bounds.minRow;

  return (
    <div
      className="keyboard-grid"
      style={{
        '--key-size': `clamp(36px, calc(92vw / ${cols}), 56px)`,
        width: `calc(${cols} * var(--key-size))`,
        height: `calc(${rows} * var(--key-size))`,
      }}
    >
      {layout.shape.slots.map((slot) => {
        const char = layout.keyMap[slot.slotId];
        const state = keyState[slot.slotId] ?? 'idle';
        return (
          <Key
            key={slot.slotId}
            slotId={slot.slotId}
            char={char}
            state={state}
            blank={isLetter(char) && !forceReveal}
            locked={lockedSlotIds?.has(slot.slotId) ?? false}
            onPress={disabled ? undefined : onKeyPress}
            style={{
              left: `calc(${slot.x - bounds.minX} * var(--key-size))`,
              top: `calc(${slot.row - bounds.minRow} * var(--key-size))`,
              width: `calc(${slot.w} * var(--key-size) - var(--key-gap))`,
              height: `calc(${slot.h} * var(--key-size) - var(--key-gap))`,
            }}
          />
        );
      })}
    </div>
  );
}
