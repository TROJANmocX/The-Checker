import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { determineCoreType } from './utils/engine.js';
import { calculateLifePath, NUMEROLOGY_MEANINGS } from './utils/numerology.js';
import Result from './models/Result.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/thechecker';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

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
app.post('/api/calculate', async (req, res) => {
  try {
    const { name, dob, answers } = req.body;

    if (!name || !dob || !answers) {
      return res.status(400).json({ error: 'Missing required fields: name, dob, answers' });
    }

    const analysis = determineCoreType(answers);
    const lifePath = calculateLifePath(dob);

    // Save result to MongoDB
    const newResult = new Result({
      name,
      dob: new Date(dob),
      answers,
      core: analysis.core,
      secondary: analysis.secondary,
      shadow: analysis.shadow,
      lifePath: {
        number: lifePath,
        meaning: NUMEROLOGY_MEANINGS[lifePath] || 'Unknown Path',
      }
    });

    const savedResult = await newResult.save();

    const resultPayload = {
      name,
      ...analysis,
      lifePath: {
        number: lifePath,
        meaning: NUMEROLOGY_MEANINGS[lifePath] || 'Unknown Path',
      },
      id: savedResult._id.toString(), // Use the MongoDB ID
    };

    // Simulate a brief processing delay for UX effect
    setTimeout(() => {
      res.json(resultPayload);
    }, 2500);
  } catch (error) {
    console.error('Calculation error:', error);
    res.status(500).json({ error: 'Server error during calculation', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
