import { useEffect, useState } from 'react';
import { useQuiz } from '../hooks/useQuiz.js';
import { KeyboardGrid } from './KeyboardGrid.jsx';
import { TargetBanner } from './TargetBanner.jsx';
import { SectionProgress } from './SectionProgress.jsx';
import { LayoutMapOverlay } from './LayoutMapOverlay.jsx';

export function QuizScreen({ layout, mode, reducedMotion, onComplete }) {
  const quiz = useQuiz(layout, mode, reducedMotion);
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    if (quiz.status === 'finished') onComplete(quiz.attempts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.status]);

  if (quiz.status !== 'active') return null;

  const openMap = () => {
    quiz.peekMap();
    setMapOpen(true);
  };

  return (
    <div className="quiz-screen" style={{ '--accent': layout.accent }}>
      {mode.kind === 'learning' && (
        <SectionProgress
          unlockedChunks={quiz.unlockedChunks}
          totalChunks={quiz.totalChunks}
          streak={quiz.streak}
          justUnlocked={quiz.justUnlocked}
          onViewMap={openMap}
        />
      )}

      <TargetBanner
        target={quiz.currentTarget}
        attemptCount={quiz.attempts.length}
        correctCount={quiz.correctCount}
      />

      <KeyboardGrid
        layout={layout}
        keyState={quiz.keyState}
        onKeyPress={quiz.submitAnswer}
        disabled={quiz.locked}
        lockedSlotIds={quiz.lockedSlotIds}
      />

      <button type="button" className="finish-button" onClick={quiz.finish}>
        Finish
      </button>

      {mapOpen && <LayoutMapOverlay layout={layout} onClose={() => setMapOpen(false)} />}
    </div>
  );
}
