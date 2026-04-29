import express from 'express';
import cors from 'cors';
import { determineCoreType } from './utils/engine.js';
import { calculateLifePath, NUMEROLOGY_MEANINGS } from './utils/numerology.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Dummy Login Endpoint
// Credentials: admin / password
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'password') {
    res.json({ success: true, token: 'dummy_token_12345' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});

// Calculate Personality Result Endpoint
app.post('/api/calculate', (req, res) => {
  try {
    const { name, dob, answers } = req.body;

    if (!name || !dob || !answers) {
      return res.status(400).json({ error: 'Missing required fields: name, dob, answers' });
    }

    const analysis = determineCoreType(answers);
    const lifePath = calculateLifePath(dob);

    const result = {
      name,
      ...analysis,
      lifePath: {
        number: lifePath,
        meaning: NUMEROLOGY_MEANINGS[lifePath] || 'Unknown Path',
      },
      id: Date.now().toString().slice(-6),
    };

    // Simulate a brief processing delay for UX effect
    setTimeout(() => {
      res.json(result);
    }, 2500);
  } catch (error) {
    console.error('Calculation error:', error);
    res.status(500).json({ error: 'Server error during calculation', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
