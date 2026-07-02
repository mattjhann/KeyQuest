import { useState } from 'react';
import { LAYOUTS } from './data/layouts/registry.js';
import { loadSettings, saveSettings } from './lib/stats.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { LayoutPicker } from './components/LayoutPicker.jsx';
import { SessionLengthPicker } from './components/SessionLengthPicker.jsx';
import { QuizScreen } from './components/QuizScreen.jsx';
import { StatsScreen } from './components/StatsScreen.jsx';

const DEFAULT_MODE = { kind: 'fixed', roundCount: 26 };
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

  return (
    <div className="app">
      {screen === 'pick' && (
        <div className="pick-screen">
          <h1>KeyQuest</h1>
          <p className="pick-screen__tagline">Learn where the letters live.</p>
          <LayoutPicker value={layoutId} onChange={setLayoutId} />
          <SessionLengthPicker value={mode} onChange={setMode} />
          <button type="button" className="primary-button" onClick={startQuiz}>
            Start
          </button>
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
          attempts={attempts}
          onPlayAgain={startQuiz}
          onChangeLayout={() => setScreen('pick')}
        />
      )}
    </div>
  );
}
