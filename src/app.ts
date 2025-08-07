import express from 'express';
import cors from 'cors';
import { json, urlencoded } from 'body-parser';

const app = express();

// Middleware
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

// Routes
// Example route
app.get('/api/status', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

export default app;
