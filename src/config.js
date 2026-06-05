/**
 * Central configuration.
 * In production, set JWT_SECRET via an environment variable.
 */
module.exports = {
  JWT_SECRET: process.env.JWT_SECRET || 'change-me-in-production',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
  BCRYPT_ROUNDS: 10,
};
