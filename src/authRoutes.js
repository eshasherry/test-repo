const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { JWT_SECRET, JWT_EXPIRES_IN, BCRYPT_ROUNDS } = require('./config');
const userStore = require('./userStore');
const { authenticate } = require('./authMiddleware');

const router = express.Router();

/**
 * POST /auth/register
 * Body: { "username": "alice", "password": "s3cr3t" }
 * Creates a new user account.
 */
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || typeof username !== 'string' || username.trim() === '') {
    return res.status(400).json({ error: 'username is required' });
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ error: 'password must be at least 6 characters' });
  }

  const trimmed = username.trim();
  if (userStore.findByUsername(trimmed)) {
    return res.status(409).json({ error: 'Username already taken' });
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  userStore.create(trimmed, passwordHash);

  return res.status(201).json({ message: 'User registered successfully' });
});

/**
 * POST /auth/login
 * Body: { "username": "alice", "password": "s3cr3t" }
 * Returns a signed JWT on success.
 */
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'username and password are required' });
  }

  const user = userStore.findByUsername(username.trim());
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ username: user.username }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

  return res.status(200).json({ token });
});

/**
 * GET /auth/me
 * Protected route — requires a valid Bearer token.
 * Returns the authenticated user's profile.
 */
router.get('/me', authenticate, (req, res) => {
  return res.status(200).json({ username: req.user.username });
});

module.exports = router;
