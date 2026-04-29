import mongoose from 'mongoose';

const ResultSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  dob: {
    type: Date,
    required: true,
  },
  answers: {
    type: Map,
    of: Number,
    required: true,
  },
  core: {
    name: String,
    desc: String,
    direction: String,
  },
  secondary: String,
  shadow: {
    mode: String,
    desc: String,
    trigger: String,
  },
  lifePath: {
    number: Number,
    meaning: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Result', ResultSchema);
