import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 120000, // 2 min – text gen can be slow
});

export const analyzeSentiment = (text, model) =>
  api.post('/predict-sentiment', { text, model });

export const predictNextWord = (text, temperature = 0.8) =>
  api.post('/predict-next-word', { text, temperature });

export const generateText = (seed_text, dataset, length, temperature) =>
  api.post('/generate-text', { seed_text, dataset, length, temperature });
