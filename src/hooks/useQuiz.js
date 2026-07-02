import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildCharIndex, shuffle } from '../lib/layout.js';
import { recordAttempt, recordSessionComplete } from '../lib/stats.js';
import { getChunks, getLockedSlotIds } from '../lib/chunks.js';
import { getLayoutProgress, recordLearningAttempt, resetStreakOnPeek } from '../lib/progress.js';

const ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

const buildPass = (pool) => shuffle(pool);

const FULL_FLASH_MS = 550;
const REDUCED_FLASH_MS = 220;
const UNLOCK_TOAST_MS = 2200;

// mode: { kind: 'learning' } | { kind: 'endless' }
//
// 'endless' quizzes the full alphabet forever. 'learning' quizzes only the
// letters in currently-unlocked chunks (cumulative), and getting a 20-answer
// streak unlocks the next chunk. Both run indefinitely — there's no fixed
// round count; the session ends only when the user hits Finish.
export function useQuiz(layout, mode, reducedMotion) {
  const charIndex = useMemo(() => buildCharIndex(layout), [layout]);
  const chunks = useMemo(() => getChunks(layout), [layout]);
  const totalChunks = chunks.length;

  const initialProgress = useMemo(() => getLayoutProgress(layout.id), [layout.id]);
  const [unlockedChunks, setUnlockedChunks] = useState(initialProgress.unlockedChunks);
  const [streak, setStreak] = useState(initialProgress.streak);
  const [justUnlocked, setJustUnlocked] = useState(false);

  const pool = useMemo(() => {
    if (mode.kind === 'endless') return ALPHABET;
    return chunks.slice(0, unlockedChunks).flatMap((c) => c.letters);
  }, [mode.kind, chunks, unlockedChunks]);

  const lockedSlotIds = useMemo(() => {
    if (mode.kind === 'endless') return new Set();
    return getLockedSlotIds(layout, chunks, unlockedChunks);
  }, [mode.kind, layout, chunks, unlockedChunks]);

  const [queue, setQueue] = useState(() => buildPass(pool));
  const [index, setIndex] = useState(0);
  const [attempts, setAttempts] = useState([]);
  const [status, setStatus] = useState('active');
  const [keyState, setKeyState] = useState({}); // slotId -> 'correct' | 'incorrect' | 'reveal'
  const [locked, setLocked] = useState(false); // ignore taps while a flash is showing
  const flashTimeoutRef = useRef(null);
  const unlockTimeoutRef = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(flashTimeoutRef.current);
      clearTimeout(unlockTimeoutRef.current);
    },
    [],
  );

  const currentTarget = status === 'active' ? queue[index] : null;

  const finish = useCallback(() => {
    clearTimeout(flashTimeoutRef.current);
    setStatus('finished');
    recordSessionComplete(layout.id);
  }, [layout.id]);

  const peekMap = useCallback(() => {
    if (mode.kind !== 'learning') return;
    const updated = resetStreakOnPeek(layout.id);
    setStreak(updated.streak);
  }, [mode.kind, layout.id]);

  const submitAnswer = useCallback(
    (chosenSlotId) => {
      if (status !== 'active' || locked) return;
      const letter = currentTarget;
      const correctSlotId = charIndex[letter];
      const correct = chosenSlotId === correctSlotId;

      setLocked(true);
      setAttempts((prev) => [...prev, { letter, correctSlotId, chosenSlotId, correct }]);
      recordAttempt(layout.id, letter, correct);

      // Decide the next pool synchronously (not in the timeout below) so an
      // unlock that happens on this exact answer can't race with the
      // delayed flash-clear that advances the queue.
      let nextPool = pool;
      if (mode.kind === 'learning') {
        const updated = recordLearningAttempt(layout.id, correct, totalChunks);
        setUnlockedChunks(updated.unlockedChunks);
        setStreak(updated.streak);
        if (updated.justUnlocked) {
          setJustUnlocked(true);
          clearTimeout(unlockTimeoutRef.current);
          unlockTimeoutRef.current = setTimeout(() => setJustUnlocked(false), UNLOCK_TOAST_MS);
        }
        nextPool = chunks.slice(0, updated.unlockedChunks).flatMap((c) => c.letters);
      }

      const poolGrew = nextPool.length !== pool.length;
      const nextIndex = index + 1;
      const needsNewPass = poolGrew || nextIndex >= queue.length;
      const nextQueue = needsNewPass ? buildPass(nextPool) : queue;
      const committedIndex = needsNewPass ? 0 : nextIndex;

      setKeyState(() => {
        const next = { [chosenSlotId]: correct ? 'correct' : 'incorrect' };
        if (!correct) next[correctSlotId] = 'reveal';
        return next;
      });

      const delay = reducedMotion ? REDUCED_FLASH_MS : FULL_FLASH_MS;
      flashTimeoutRef.current = setTimeout(() => {
        setKeyState({});
        setQueue(nextQueue);
        setIndex(committedIndex);
        setLocked(false);
      }, delay);
    },
    [
      status,
      locked,
      currentTarget,
      charIndex,
      layout.id,
      reducedMotion,
      mode.kind,
      totalChunks,
      pool,
      chunks,
      index,
      queue,
    ],
  );

  return {
    status,
    currentTarget,
    keyState,
    locked,
    attempts,
    correctCount: attempts.filter((a) => a.correct).length,
    submitAnswer,
    finish,
    peekMap,
    lockedSlotIds,
    unlockedChunks,
    totalChunks,
    streak,
    justUnlocked,
  };
}
