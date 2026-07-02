import { KeyboardGrid } from './KeyboardGrid.jsx';

export function LayoutMapOverlay({ layout, onClose }) {
  return (
    <div className="map-overlay" role="dialog" aria-label={`${layout.name} layout map`}>
      <div className="map-overlay__panel" style={{ '--accent': layout.accent }}>
        <h2>{layout.name}</h2>
        <KeyboardGrid layout={layout} keyState={{}} disabled forceReveal />
        <button type="button" className="primary-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
