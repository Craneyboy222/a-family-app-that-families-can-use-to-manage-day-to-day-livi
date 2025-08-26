import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Example route
app.get('/api/status', (req, res) => res.send({ status: 'ok' }));

export default app;