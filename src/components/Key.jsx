export function Key({ slotId, char, state, blank, locked, style, onPress }) {
  const showChar = !blank || state !== 'idle';

  return (
    <button
      type="button"
      className={`key key--${state}${locked ? ' key--locked' : ''}`}
      style={style}
      data-state={state}
      onClick={onPress ? () => onPress(slotId) : undefined}
      disabled={!onPress}
      aria-label={blank && state === 'idle' ? 'blank key' : char}
    >
      {showChar ? char : ''}
    </button>
  );
}
