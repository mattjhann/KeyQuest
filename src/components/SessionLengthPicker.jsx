const OPTIONS = [
  { label: '13', mode: { kind: 'fixed', roundCount: 13 } },
  { label: '26', mode: { kind: 'fixed', roundCount: 26 } },
  { label: '52', mode: { kind: 'fixed', roundCount: 52 } },
  { label: 'Endless', mode: { kind: 'endless' } },
];

const modeKey = (mode) => (mode.kind === 'fixed' ? `fixed-${mode.roundCount}` : 'endless');

export function SessionLengthPicker({ value, onChange }) {
  const selectedKey = modeKey(value);

  return (
    <div className="session-length-picker">
      <span className="field-label">Session length</span>
      <div className="session-length-picker__options">
        {OPTIONS.map((option) => (
          <button
            key={option.label}
            type="button"
            className={`pill ${modeKey(option.mode) === selectedKey ? 'pill--selected' : ''}`}
            onClick={() => onChange(option.mode)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
