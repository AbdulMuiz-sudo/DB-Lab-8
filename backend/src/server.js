const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const sampleRoutes = require('./sample.routes');
const authRoutes = require('./auth.routes');
const emissionsRoutes = require('./emissions.routes');
const { getPool } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api', sampleRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/emissions', emissionsRoutes);

app.get('/', (_req, res) => {
  res.send('Basic sample backend is running.');
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const server = app.listen(PORT, () => {
  console.log(`Sample backend running on http://localhost:${PORT}`);
});

server.on('close', () => {
  console.log('HTTP server closed.');
});

server.on('error', (error) => {
  console.error('HTTP server error:', error.message);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught exception:', error.message);
});

process.on('unhandledRejection', (reason) => {
  const message = reason instanceof Error ? reason.message : String(reason);
  console.error('Unhandled rejection:', message);
});

process.on('SIGINT', () => {
  console.log('Received SIGINT. Closing server.');
  server.close(() => process.exit(0));
});

process.on('SIGTERM', () => {
  console.log('Received SIGTERM. Closing server.');
  server.close(() => process.exit(0));
});

(async () => {
  try {
    await getPool();
    console.log('Database connection established.');
  } catch (error) {
    console.error('Database connection failed:', error.message);
  }
})();
