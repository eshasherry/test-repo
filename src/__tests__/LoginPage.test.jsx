import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '../components/LoginPage.jsx';

function setup() {
  const onLoginSuccess = vi.fn();
  render(<LoginPage onLoginSuccess={onLoginSuccess} />);
  return { onLoginSuccess };
}

describe('LoginPage', () => {
  it('renders email and password fields', () => {
    setup();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    // Use exact label text to avoid matching the "Show password" toggle button
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
  });

  it('submit button is disabled when fields are empty', () => {
    setup();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeDisabled();
  });

  it('shows email validation error on blur with bad email', async () => {
    setup();
    const emailInput = screen.getByLabelText(/email address/i);
    await userEvent.type(emailInput, 'notvalid');
    fireEvent.change(emailInput, { target: { value: 'notvalid' } });
    expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
  });

  it('shows password validation error for weak password', async () => {
    setup();
    const passwordInput = screen.getByLabelText('Password');
    await userEvent.type(passwordInput, 'weak');
    expect(await screen.findByText(/at least 8 characters/i)).toBeInTheDocument();
  });

  it('shows form-level error for wrong credentials', async () => {
    setup();
    await userEvent.type(screen.getByLabelText(/email address/i), 'user@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'WrongPass1!');
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }).closest('form'));
    expect(await screen.findByText(/invalid email or password/i)).toBeInTheDocument();
  });

  it('calls onLoginSuccess with email on valid credentials', async () => {
    const { onLoginSuccess } = setup();
    await userEvent.type(screen.getByLabelText(/email address/i), 'user@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'Password1!');
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }).closest('form'));
    await waitFor(() => expect(onLoginSuccess).toHaveBeenCalledWith('user@example.com'), {
      timeout: 2000,
    });
  });

  it('toggles password visibility', async () => {
    setup();
    const passwordInput = screen.getByLabelText('Password');
    expect(passwordInput).toHaveAttribute('type', 'password');
    const toggleBtn = screen.getByRole('button', { name: /show password/i });
    await userEvent.click(toggleBtn);
    expect(passwordInput).toHaveAttribute('type', 'text');
    await userEvent.click(screen.getByRole('button', { name: /hide password/i }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
