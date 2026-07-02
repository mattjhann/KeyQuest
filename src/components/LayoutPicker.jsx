import { LAYOUTS } from '../data/layouts/registry.js';

export function LayoutPicker({ value, onChange }) {
  return (
    <label className="layout-picker">
      <span className="field-label">Layout</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {LAYOUTS.map((layout) => (
          <option key={layout.id} value={layout.id}>
            {layout.name}
          </option>
        ))}
      </select>
    </label>
  );
}
