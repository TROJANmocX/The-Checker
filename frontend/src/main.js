import './index.css';

// Import View Modules
import { renderLogin } from './views/login.js';
import { renderLanding } from './views/landing.js';
import { renderIntake } from './views/intake.js';
import { renderQuiz } from './views/quiz.js';
import { renderAnalyzing } from './views/analyzing.js';
import { renderResult } from './views/result.js';

// Import Data (Assuming we copy questions.json into questions.js or we can fetch it, since it's just an array, let's fetch it or import it if the bundler supports it)
// Vite supports importing JSON files natively in JS.
import questionsData from './data/questions.json';

// App State
const state = {
  view: 'login', // 'login', 'landing', 'intake', 'quiz', 'analyzing', 'result'
  isAuthenticated: false,
  name: '',
  dob: '',
  currentQuestionIndex: 0,
  answers: {},
  finalResult: null,
  cleanupFn: null // for things like intervals
};

// Elements
const appContainer = document.getElementById('root');

// Main render function based on state
function render() {
  // Clear previous cleanup if any
  if (state.cleanupFn) {
    state.cleanupFn();
    state.cleanupFn = null;
  }

  // Clear container
  appContainer.innerHTML = '';
  // Set up container styling based on view
  appContainer.className = 'w-full max-w-4xl min-h-screen mx-auto flex flex-col items-center justify-center p-6';

  if (!state.isAuthenticated && state.view !== 'login') {
    state.view = 'login';
  }

  switch (state.view) {
    case 'login':
      renderLogin(appContainer, {
        onLogin: () => {
          state.isAuthenticated = true;
          state.view = 'landing';
          render();
        }
      });
      break;

    case 'landing':
      renderLanding(appContainer, {
        onStart: () => {
          state.view = 'intake';
          render();
        }
      });
      break;

    case 'intake':
      renderIntake(appContainer, {
        name: state.name,
        dob: state.dob,
        onSubmit: ({ name, dob }) => {
          state.name = name;
          state.dob = dob;
          state.view = 'quiz';
          state.currentQuestionIndex = 0;
          state.answers = {};
          render();
        }
      });
      break;

    case 'quiz':
      // Show top 50 questions
      const subset = questionsData.slice(0, 50);
      renderQuiz(appContainer, {
        currentQuestionIndex: state.currentQuestionIndex,
        totalQuestions: subset.length,
        question: subset[state.currentQuestionIndex],
        onAnswer: (score) => {
          const currentQ = subset[state.currentQuestionIndex];
          state.answers[currentQ.id] = score;

          if (state.currentQuestionIndex < subset.length - 1) {
            state.currentQuestionIndex++;
            render();
          } else {
            // Done with quiz
            state.view = 'analyzing';
            render();
            fetchResult();
          }
        }
      });
      break;

    case 'analyzing':
      state.cleanupFn = renderAnalyzing(appContainer);
      break;

    case 'result':
      renderResult(appContainer, {
        result: state.finalResult,
        onRetake: () => {
          localStorage.removeItem('checker_result');
          state.finalResult = null;
          state.view = 'landing';
          render();
        }
      });
      break;
  }
}

// Data fetching function
async function fetchResult() {
  try {
    const response = await fetch('/api/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: state.name,
        dob: state.dob,
        answers: state.answers
      })
    });
    
    if (response.ok) {
      const result = await response.json();
      state.finalResult = result;
      // Save locally
      localStorage.setItem('checker_result', JSON.stringify(result));
      state.view = 'result';
      render();
    } else {
      console.error('Failed to calculate result');
      alert("Error analyzing results. Please try again.");
      state.view = 'quiz';
      render();
    }
  } catch (error) {
    console.error('API Error:', error);
    alert("Connection error. Is the backend running?");
    state.view = 'quiz';
    render();
  }
}

// Initialization
function init() {
  const token = localStorage.getItem('checker_token');
  if (token) {
    state.isAuthenticated = true;
    
    // Check if we have a saved result
    const savedResult = localStorage.getItem('checker_result');
    if (savedResult) {
      state.finalResult = JSON.parse(savedResult);
      state.view = 'result';
    } else {
      state.view = 'landing';
    }
  } else {
    state.view = 'login';
  }
  
  render();
}

// Start app
init();
