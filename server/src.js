import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import politicianRoutes from './routes/politicians.js';
import constituencyRoutes from './routes/constituencies.js';
import metricRoutes from './routes/metrics.js';
import projectRoutes from './routes/projects.js';
import sourceRoutes from './routes/sources.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true, app: 'HamaraNeta' }));
app.use('/api/politicians', politicianRoutes);
app.use('/api/constituencies', constituencyRoutes);
app.use('/api/metrics', metricRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/sources', sourceRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong.' });
});

async function start() {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('MongoDB connected');
    } else {
      console.warn('MONGODB_URI not set; API is running without DB connection.');
    }
    app.listen(port, () => console.log(`API listening on ${port}`));
  } catch (error) {
    console.error('Startup failed:', error);
    process.exit(1);
  }
}

start();
