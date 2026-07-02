import { STREAK_TARGET } from '../lib/progress.js';

export function SectionProgress({ unlockedChunks, totalChunks, streak, justUnlocked, onViewMap }) {
  const sectionsComplete = unlockedChunks >= totalChunks;

  return (
    <div className="section-progress">
      <div className="section-progress__row">
        <span className="section-progress__label">
          {sectionsComplete ? 'All sections unlocked' : `Section ${unlockedChunks} of ${totalChunks}`}
        </span>
        <button type="button" className="map-button" onClick={onViewMap}>
          View layout
        </button>
      </div>
      {!sectionsComplete && (
        <div className="streak-bar" aria-label={`Streak ${streak} of ${STREAK_TARGET}`}>
          <div className="streak-bar__fill" style={{ width: `${(streak / STREAK_TARGET) * 100}%` }} />
          <span className="streak-bar__count">
            {streak} / {STREAK_TARGET}
          </span>
        </div>
      )}
      {justUnlocked && <p className="section-progress__toast">Section unlocked!</p>}
    </div>
  );
}
