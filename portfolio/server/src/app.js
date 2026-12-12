// Express app, separated from index.js so tests can import it without
// connecting to a real database or opening a port.
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const projectRoutes = require('./routes/projects');
const contactRoutes = require('./routes/contact');
const authRoutes = require('./routes/auth');
const { CLIENT_URL, NODE_ENV } = require('./config/env');

const app = express();

app.use(cors({ origin: CLIENT_URL }));
app.use(helmet());
app.use(express.json());
if (NODE_ENV !== 'test') {
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100, message: 'Too many requests, please try again later.' }));
}

app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/auth', authRoutes);

// Unknown API routes
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  console.error(err.stack);
  res.status(500).json({ error: 'Something broke!' });
});

module.exports = app;
