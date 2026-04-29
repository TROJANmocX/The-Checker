import { useState, useEffect } from 'react';
import Login from './components/Login';
import Landing from './components/Landing';
import Intake from './components/Intake';
import Quiz from './components/Quiz';
import Analyzing from './components/Analyzing';
import Result from './components/Result';
import questions from './data/questions.json';

function App() {
  // Views: 'login' | 'landing' | 'intake' | 'quiz' | 'analyzing' | 'result'
  const [view, setView] = useState(() => {
    const token = localStorage.getItem('checker_token');
    if (!token) return 'login';
    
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

  const handleLogin = () => {
    setView('landing');
  };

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
      const fetchResult = async () => {
        try {
          const response = await fetch('/api/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, dob, answers }),
          });

          if (!response.ok) {
            throw new Error('Failed to calculate result');
          }

          const result = await response.json();
          setFinalResult(result);
          setView('result');
        } catch (error) {
          console.error("Error calculating result:", error);
          // In a real app, handle error state
          setView('landing'); // Fallback on error
        }
      };

      fetchResult();
    }
  }, [view, answers, dob, name]);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4">

      {view === 'login' && <Login onLogin={handleLogin} />}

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
