import axios from 'axios';

// Prefer environment variable; if not set, fall back to empty string to use CRA proxy
// Set REACT_APP_API_URL (e.g., http://localhost:8000) to override.
const API_BASE_URL = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Health check
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

// Generate synthetic data
export const generateData = async (numSamples = 1000) => {
  const response = await api.post('/generate-data', {
    num_samples: numSamples
  });
  return response.data;
};

// Train model
export const trainModel = async () => {
  const response = await api.post('/train-model');
  return response.data;
};

// Make health prediction
export const predictHealth = async (healthData) => {
  const response = await api.post('/predict', healthData);
  return response.data;
};

// Get model performance
export const getModelPerformance = async () => {
  const response = await api.get('/model-performance');
  return response.data;
};

export default api;
