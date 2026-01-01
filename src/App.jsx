import { useState, useEffect } from 'react';
import Landing from './components/Landing';
import Intake from './components/Intake';
import Quiz from './components/Quiz';
import Analyzing from './components/Analyzing';
import Result from './components/Result';
import questions from './data/questions.json';
import {
  determineCoreType
} from './utils/engine';
import { calculateLifePath, NUMEROLOGY_MEANINGS } from './utils/numerology';

function App() {
  // Views: 'landing' | 'intake' | 'quiz' | 'analyzing' | 'result'
  const [view, setView] = useState(() => {
    const saved = localStorage.getItem('checker_result');
    return saved ? 'result' : 'landing';
  });

  // Intake State
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');

  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  // Result State
  // Initialize from localStorage if available
  const [finalResult, setFinalResult] = useState(() => {
    const saved = localStorage.getItem('checker_result');
    return saved ? JSON.parse(saved) : null;
  });


  // Save result when it changes
  useEffect(() => {
    if (finalResult) {
      localStorage.setItem('checker_result', JSON.stringify(finalResult));
    }
  }, [finalResult]);

  const handleStart = () => {
    setView('intake');
  };

  const handleIntakeSubmit = (e) => {
    e.preventDefault();
    if (name && dob) {
      setView('quiz');
    }
  };

  const handleAnswer = (score) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestionIndex].id]: score
    }));

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setView('analyzing');
    }
  };

  const handleRetake = () => {
    localStorage.removeItem('checker_result');
    setFinalResult(null);
    setName('');
    setDob('');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setView('landing');
  };

  useEffect(() => {
    if (view === 'analyzing') {
      // Simulate calculation time for dopamine
      const timer = setTimeout(() => {
        // Calculate results using the new engine
        const analysis = determineCoreType(answers);
        const lifePath = calculateLifePath(dob);

        setFinalResult({
          name,
          ...analysis, // Spreads core, secondary, shadow, description, etc.
          lifePath: {
            number: lifePath,
            meaning: NUMEROLOGY_MEANINGS[lifePath] || "Unknown Path"
          },
          id: Date.now().toString().slice(-6)
        });
        setView('result');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [view, answers, dob, name]);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4">

      {view === 'landing' && <Landing onStart={handleStart} />}

      {view === 'intake' && (
        <Intake
          name={name}
          setName={setName}
          dob={dob}
          setDob={setDob}
          onSubmit={handleIntakeSubmit}
        />
      )}

      {view === 'quiz' && (
        <Quiz
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          question={questions[currentQuestionIndex]}
          onAnswer={handleAnswer}
        />
      )}

      {view === 'analyzing' && <Analyzing />}

      {view === 'result' && finalResult && (
        <Result result={finalResult} onRetake={handleRetake} />
      )}

    </div>
  );
}

export default App;
