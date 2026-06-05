import { describe, it, expect } from 'vitest';
import { validateEmail, validatePassword, authenticate } from '../utils/auth.js';

// ─── validateEmail ────────────────────────────────────────────────────────

describe('validateEmail', () => {
  it('returns error for empty string', () => {
    expect(validateEmail('')).toBe('Email is required.');
  });

  it('returns error for whitespace-only string', () => {
    expect(validateEmail('   ')).toBe('Email is required.');
  });

  it('returns error for missing @ symbol', () => {
    expect(validateEmail('notanemail')).toBe('Please enter a valid email address.');
  });

  it('returns error for missing domain', () => {
    expect(validateEmail('user@')).toBe('Please enter a valid email address.');
  });

  it('returns empty string for valid email', () => {
    expect(validateEmail('user@example.com')).toBe('');
  });

  it('trims whitespace before validating', () => {
    expect(validateEmail('  user@example.com  ')).toBe('');
  });
});

// ─── validatePassword ─────────────────────────────────────────────────────

describe('validatePassword', () => {
  it('returns error for empty password', () => {
    expect(validatePassword('')).toBe('Password is required.');
  });

  it('returns error when shorter than 8 characters', () => {
    expect(validatePassword('Ab1!')).toBe('Password must be at least 8 characters.');
  });

  it('returns error when no uppercase letter', () => {
    expect(validatePassword('password1!')).toBe('Password must contain at least one uppercase letter.');
  });

  it('returns error when no lowercase letter', () => {
    expect(validatePassword('PASSWORD1!')).toBe('Password must contain at least one lowercase letter.');
  });

  it('returns error when no digit', () => {
    expect(validatePassword('Password!')).toBe('Password must contain at least one number.');
  });

  it('returns error when no special character', () => {
    expect(validatePassword('Password1')).toBe('Password must contain at least one special character.');
  });

  it('returns empty string for a valid password', () => {
    expect(validatePassword('Password1!')).toBe('');
  });
});

// ─── authenticate ─────────────────────────────────────────────────────────

describe('authenticate', () => {
  it('returns success for valid demo credentials', () => {
    const result = authenticate('user@example.com', 'Password1!');
    expect(result.success).toBe(true);
    expect(result.email).toBe('user@example.com');
  });

  it('is case-insensitive for email', () => {
    const result = authenticate('USER@EXAMPLE.COM', 'Password1!');
    expect(result.success).toBe(true);
  });

  it('returns failure for wrong password', () => {
    const result = authenticate('user@example.com', 'WrongPass1!');
    expect(result.success).toBe(false);
    expect(result.error).toBe('Invalid email or password.');
  });

  it('returns failure for unknown email', () => {
    const result = authenticate('unknown@example.com', 'Password1!');
    expect(result.success).toBe(false);
    expect(result.error).toBe('Invalid email or password.');
  });

  it('returns validation error for invalid email format', () => {
    const result = authenticate('bademail', 'Password1!');
    expect(result.success).toBe(false);
    expect(result.error).toBe('Please enter a valid email address.');
  });

  it('returns validation error for weak password', () => {
    const result = authenticate('user@example.com', 'weak');
    expect(result.success).toBe(false);
  });
});
