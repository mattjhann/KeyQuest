import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildCharIndex, shuffle } from '../lib/layout.js';
import { recordAttempt, recordSessionComplete } from '../lib/stats.js';

const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

// A "pass" is one shuffled trip through the full alphabet. Fixed-length
// sessions concatenate whole passes and slice to length; endless sessions
// just append a fresh pass whenever the queue runs out.
const buildPass = () => shuffle(ALPHABET);

function buildFixedQueue(roundCount) {
  let letters = [];
  while (letters.length < roundCount) letters = letters.concat(buildPass());
  return letters.slice(0, roundCount);
}

const FULL_FLASH_MS = 550;
const REDUCED_FLASH_MS = 220;

// mode: { kind: 'fixed', roundCount } | { kind: 'endless' }
export function useQuiz(layout, mode, reducedMotion) {
  const charIndex = useMemo(() => buildCharIndex(layout), [layout]);
  const [queue, setQueue] = useState(() =>
    mode.kind === 'endless' ? buildPass() : buildFixedQueue(mode.roundCount),
  );
  const [index, setIndex] = useState(0);
  const [attempts, setAttempts] = useState([]);
  const [status, setStatus] = useState('active');
  const [keyState, setKeyState] = useState({}); // slotId -> 'correct' | 'incorrect' | 'reveal'
  const [locked, setLocked] = useState(false); // ignore taps while a flash is showing
  const timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const currentTarget = status === 'active' ? queue[index] : null;

  const finish = useCallback(() => {
    clearTimeout(timeoutRef.current);
    setStatus('finished');
    recordSessionComplete(layout.id);
  }, [layout.id]);

  const submitAnswer = useCallback(
    (chosenSlotId) => {
      if (status !== 'active' || locked) return;
      const letter = currentTarget;
      const correctSlotId = charIndex[letter];
      const correct = chosenSlotId === correctSlotId;

      setLocked(true);
      setAttempts((prev) => [...prev, { letter, correctSlotId, chosenSlotId, correct }]);
      recordAttempt(layout.id, letter, correct);

      setKeyState(() => {
        const next = { [chosenSlotId]: correct ? 'correct' : 'incorrect' };
        if (!correct) next[correctSlotId] = 'reveal';
        return next;
      });

      const delay = reducedMotion ? REDUCED_FLASH_MS : FULL_FLASH_MS;
      timeoutRef.current = setTimeout(() => {
        const nextIndex = index + 1;
        if (mode.kind === 'fixed' && nextIndex >= queue.length) {
          finish();
          return;
        }
        if (mode.kind === 'endless' && nextIndex >= queue.length) {
          setQueue((prev) => [...prev, ...buildPass()]);
        }
        setKeyState({});
        setIndex(nextIndex);
        setLocked(false);
      }, delay);
    },
    [status, locked, currentTarget, charIndex, layout.id, reducedMotion, index, mode, queue.length, finish],
  );

  return {
    status,
    currentTarget,
    keyState,
    locked,
    attempts,
    correctCount: attempts.filter((a) => a.correct).length,
    roundIndex: index,
    roundTotal: mode.kind === 'fixed' ? mode.roundCount : null,
    submitAnswer,
    finish,
  };
}
