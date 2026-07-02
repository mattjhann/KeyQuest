import { getHardestKeys } from '../lib/stats.js';
import { getLayoutProgress, STREAK_TARGET } from '../lib/progress.js';
import { getChunks } from '../lib/chunks.js';

export function StatsScreen({ layout, mode, attempts, onPlayAgain, onChangeLayout }) {
  const total = attempts.length;
  const correct = attempts.filter((a) => a.correct).length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const hardestKeys = getHardestKeys(layout.id);

  const showLearningProgress = mode.kind === 'learning';
  const progress = showLearningProgress ? getLayoutProgress(layout.id) : null;
  const totalChunks = showLearningProgress ? getChunks(layout).length : null;
  const sectionsComplete = showLearningProgress && progress.unlockedChunks >= totalChunks;

  return (
    <div className="stats-screen" style={{ '--accent': layout.accent }}>
      <h1>Session complete</h1>
      <p className="stats-screen__layout">{layout.name}</p>

      {showLearningProgress && (
        <p className="stats-screen__section-progress">
          {sectionsComplete
            ? 'All sections unlocked'
            : `Section ${progress.unlockedChunks} of ${totalChunks} · streak ${progress.streak}/${STREAK_TARGET}`}
        </p>
      )}

      <div className="stats-screen__summary">
        <div className="stat-card">
          <span className="stat-card__value">{accuracy}%</span>
          <span className="stat-card__label">Accuracy</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">
            {correct} / {total}
          </span>
          <span className="stat-card__label">Correct</span>
        </div>
      </div>

      <section className="hardest-keys">
        <h2>Hardest keys (all-time)</h2>
        {hardestKeys.length === 0 ? (
          <p className="hardest-keys__empty">Not enough attempts yet — keep practicing.</p>
        ) : (
          <ol>
            {hardestKeys.map((entry) => (
              <li key={entry.letter}>
                <span className="hardest-keys__letter">{entry.letter}</span>
                <span className="hardest-keys__accuracy">
                  {Math.round(entry.accuracy * 100)}% ({entry.correct}/{entry.attempts})
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <div className="stats-screen__actions">
        <button type="button" className="primary-button" onClick={onPlayAgain}>
          Play again
        </button>
        <button type="button" className="secondary-button" onClick={onChangeLayout}>
          Change layout
        </button>
      </div>
    </div>
  );
}
