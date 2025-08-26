import express from 'express';
import { cacheMiddleware } from '../services/cache';

const app = express();

// Apply caching middleware
app.use(cacheMiddleware);

// Apply Gzip compression
app.use(require('compression')());

// Apply response time monitoring
app.use(require('response-time')());

export default app;