export function TargetBanner({ target, attemptCount, correctCount }) {
  return (
    <div className="target-banner">
      <span className="target-banner__progress">
        {attemptCount} attempted · {correctCount} correct
      </span>
      <span className="target-banner__target">{target}</span>
      <span className="target-banner__hint">Tap the key</span>
    </div>
  );
}
