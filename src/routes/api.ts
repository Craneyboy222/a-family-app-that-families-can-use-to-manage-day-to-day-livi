import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "A family app that families can use to manage day to day living for the parents and children", description: "Modern A family app that families can use to manage day to day living for the parents and children app with enterprise quality.", quality: 'enterprise' });
});
export default api;
