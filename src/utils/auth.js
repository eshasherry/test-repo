/**
 * Mock user store – in a real app this would be replaced by an API call.
 * Passwords are stored in plain text here only for demo purposes.
 */
const MOCK_USERS = [
  { email: 'user@example.com', password: 'Password1!' },
  { email: 'admin@example.com', password: 'Admin@2024' },
];

// ─── Validation helpers ────────────────────────────────────────────────────

/**
 * Returns an error string if the email is invalid, otherwise an empty string.
 */
export function validateEmail(email) {
  if (!email || email.trim() === '') return 'Email is required.';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) return 'Please enter a valid email address.';
  return '';
}

/**
 * Returns an error string if the password is invalid, otherwise an empty string.
 * Rules: at least 8 chars, one uppercase, one lowercase, one digit, one special char.
 */
export function validatePassword(password) {
  if (!password || password === '') return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter.';
  if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter.';
  if (!/[0-9]/.test(password)) return 'Password must contain at least one number.';
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password must contain at least one special character.';
  return '';
}

/**
 * Validates credentials against the mock user store.
 * Returns { success: true, email } on match, or { success: false, error } on failure.
 */
export function authenticate(email, password) {
  const emailError = validateEmail(email);
  if (emailError) return { success: false, error: emailError };

  const passwordError = validatePassword(password);
  if (passwordError) return { success: false, error: passwordError };

  const user = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );

  if (!user) {
    return { success: false, error: 'Invalid email or password.' };
  }

  return { success: true, email: user.email };
}
