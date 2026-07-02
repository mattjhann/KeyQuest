import { useState } from 'react';
import { LAYOUTS } from './data/layouts/registry.js';
import { loadSettings, saveSettings } from './lib/stats.js';
import { resetLayoutProgress } from './lib/progress.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { LayoutPicker } from './components/LayoutPicker.jsx';
import { ModePicker } from './components/ModePicker.jsx';
import { QuizScreen } from './components/QuizScreen.jsx';
import { StatsScreen } from './components/StatsScreen.jsx';

const DEFAULT_MODE = { kind: 'learning' };
const settings = loadSettings();

function findLayout(id) {
  return LAYOUTS.find((l) => l.id === id) ?? LAYOUTS[0];
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [screen, setScreen] = useState('pick');
  const [layoutId, setLayoutId] = useState(settings.lastLayoutId ?? LAYOUTS[0].id);
  const [mode, setMode] = useState(settings.lastMode ?? DEFAULT_MODE);
  const [attempts, setAttempts] = useState([]);
  const [quizRunId, setQuizRunId] = useState(0);

  const layout = findLayout(layoutId);

  const startQuiz = () => {
    saveSettings({ lastLayoutId: layoutId, lastMode: mode });
    setQuizRunId((n) => n + 1);
    setScreen('quiz');
  };

  const handleComplete = (finishedAttempts) => {
    setAttempts(finishedAttempts);
    setScreen('stats');
  };

  const handleResetProgress = () => {
    const confirmed = window.confirm(
      `Reset your learning progress for ${layout.name}? This rewinds you to the first section and clears your streak, but keeps your accuracy history.`,
    );
    if (confirmed) resetLayoutProgress(layout.id);
  };

  return (
    <div className="app">
      {screen === 'pick' && (
        <div className="pick-screen">
          <h1>KeyQuest</h1>
          <p className="pick-screen__tagline">Learn where the letters live.</p>
          <LayoutPicker value={layoutId} onChange={setLayoutId} />
          <ModePicker value={mode} onChange={setMode} />
          <button type="button" className="primary-button" onClick={startQuiz}>
            Start
          </button>
          {mode.kind === 'learning' && (
            <button type="button" className="text-button" onClick={handleResetProgress}>
              Reset progress for {layout.name}
            </button>
          )}
        </div>
      )}

      {screen === 'quiz' && (
        <QuizScreen
          key={quizRunId}
          layout={layout}
          mode={mode}
          reducedMotion={reducedMotion}
          onComplete={handleComplete}
        />
      )}

      {screen === 'stats' && (
        <StatsScreen
          layout={layout}
          mode={mode}
          attempts={attempts}
          onPlayAgain={startQuiz}
          onChangeLayout={() => setScreen('pick')}
        />
      )}
    </div>
  );
}
