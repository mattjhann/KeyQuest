const OPTIONS = [
  { label: 'Learning', mode: { kind: 'learning' } },
  { label: 'Endless', mode: { kind: 'endless' } },
];

export function ModePicker({ value, onChange }) {
  return (
    <div className="mode-picker">
      <span className="field-label">Mode</span>
      <div className="mode-picker__options">
        {OPTIONS.map((option) => (
          <button
            key={option.label}
            type="button"
            className={`pill ${value.kind === option.mode.kind ? 'pill--selected' : ''}`}
            onClick={() => onChange(option.mode)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
