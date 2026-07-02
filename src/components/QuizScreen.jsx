import { useEffect } from 'react';
import { useQuiz } from '../hooks/useQuiz.js';
import { KeyboardGrid } from './KeyboardGrid.jsx';
import { TargetBanner } from './TargetBanner.jsx';

export function QuizScreen({ layout, mode, reducedMotion, onComplete }) {
  const quiz = useQuiz(layout, mode, reducedMotion);

  useEffect(() => {
    if (quiz.status === 'finished') onComplete(quiz.attempts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.status]);

  if (quiz.status !== 'active') return null;

  return (
    <div className="quiz-screen" style={{ '--accent': layout.accent }}>
      <TargetBanner
        target={quiz.currentTarget}
        roundIndex={quiz.roundIndex}
        roundTotal={quiz.roundTotal}
        correctCount={quiz.correctCount}
      />
      <KeyboardGrid
        layout={layout}
        keyState={quiz.keyState}
        onKeyPress={quiz.submitAnswer}
        disabled={quiz.locked}
      />
      <button type="button" className="finish-button" onClick={quiz.finish}>
        Finish
      </button>
    </div>
  );
}
