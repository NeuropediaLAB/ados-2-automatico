import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getModules = () => api.get('/modules');
export const getModule = (moduleId) => api.get(`/modules/${moduleId}`);
export const getEvaluationAreas = () => api.get('/evaluation-areas');

export const getEvaluations = () => api.get('/evaluations');
export const getEvaluation = (id) => api.get(`/evaluations/${id}`);
export const createEvaluation = (data) => api.post('/evaluations', data);
export const updateEvaluation = (id, data) => api.put(`/evaluations/${id}`, data);
export const calculateScore = (id) => api.post(`/evaluations/${id}/calculate`);
export const generateReport = (id) => api.get(`/evaluations/${id}/report`);

export default api;
