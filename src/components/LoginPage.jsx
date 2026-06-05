import React, { useState } from 'react';
import { validateEmail, validatePassword, authenticate } from '../utils/auth.js';
import './LoginPage.css';

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '', form: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleEmailChange(e) {
    const value = e.target.value;
    setEmail(value);
    setErrors((prev) => ({ ...prev, email: validateEmail(value), form: '' }));
  }

  function handlePasswordChange(e) {
    const value = e.target.value;
    setPassword(value);
    setErrors((prev) => ({ ...prev, password: validatePassword(value), form: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError, form: '' });
      return;
    }

    setIsSubmitting(true);

    // Simulate async network delay
    setTimeout(() => {
      const result = authenticate(email, password);
      setIsSubmitting(false);

      if (result.success) {
        onLoginSuccess(result.email);
      } else {
        setErrors({ email: '', password: '', form: result.error });
      }
    }, 600);
  }

  const isFormValid =
    email.trim() !== '' &&
    password !== '' &&
    errors.email === '' &&
    errors.password === '';

  return (
    <div className="login-wrapper">
      <div className="login-card">
        {/* Logo / Brand */}
        <div className="login-brand">
          <div className="login-logo" aria-hidden="true">🔐</div>
          <h1 className="login-title">Welcome back</h1>
          <p className="login-subtitle">Sign in to your account</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {/* Form-level error */}
          {errors.form && (
            <div className="alert alert-error" role="alert">
              {errors.form}
            </div>
          )}

          {/* Email field */}
          <div className="field-group">
            <label htmlFor="email" className="field-label">
              Email address
            </label>
            <input
              id="email"
              type="email"
              className={`field-input ${errors.email ? 'field-input--error' : ''}`}
              value={email}
              onChange={handleEmailChange}
              placeholder="you@example.com"
              autoComplete="email"
              aria-describedby={errors.email ? 'email-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.email && (
              <span id="email-error" className="field-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          {/* Password field */}
          <div className="field-group">
            <label htmlFor="password" className="field-label">
              Password
            </label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className={`field-input ${errors.password ? 'field-input--error' : ''}`}
                value={password}
                onChange={handlePasswordChange}
                placeholder="••••••••"
                autoComplete="current-password"
                aria-describedby={errors.password ? 'password-error' : undefined}
                disabled={isSubmitting}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                tabIndex={-1}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password && (
              <span id="password-error" className="field-error" role="alert">
                {errors.password}
              </span>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-primary"
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? (
              <span className="spinner" aria-label="Signing in…" />
            ) : (
              'Sign in'
            )}
          </button>
        </form>

        {/* Demo hint */}
        <p className="login-hint">
          Demo credentials: <strong>user@example.com</strong> / <strong>Password1!</strong>
        </p>
      </div>
    </div>
  );
}
