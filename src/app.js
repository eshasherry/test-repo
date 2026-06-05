const express = require('express');
const authRoutes = require('./authRoutes');

function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/auth', authRoutes);

  return app;
}

module.exports = { createApp };
