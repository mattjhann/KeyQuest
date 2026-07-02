export function TargetBanner({ target, roundIndex, roundTotal, correctCount }) {
  const progress = roundTotal != null ? `${roundIndex + 1} / ${roundTotal}` : `${roundIndex + 1}`;

  return (
    <div className="target-banner">
      <span className="target-banner__progress">
        {progress} · {correctCount} correct
      </span>
      <span className="target-banner__target">{target}</span>
      <span className="target-banner__hint">Tap the key</span>
    </div>
  );
}
