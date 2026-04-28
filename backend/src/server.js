require('dotenv').config();

const express = require('express');
const cors = require('cors');
const sampleRoutes = require('./sample.routes');
const authRoutes = require('./auth.routes');
const emissionsRoutes = require('./emissions.routes');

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

app.listen(PORT, () => {
  console.log(`Sample backend running on http://localhost:${PORT}`);
});
