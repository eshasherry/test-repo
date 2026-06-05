import React, { useState } from 'react';
import LoginPage from './components/LoginPage.jsx';
import Dashboard from './components/Dashboard.jsx';

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);

  function handleLoginSuccess(email) {
    setLoggedInUser(email);
  }

  function handleLogout() {
    setLoggedInUser(null);
  }

  return loggedInUser ? (
    <Dashboard email={loggedInUser} onLogout={handleLogout} />
  ) : (
    <LoginPage onLoginSuccess={handleLoginSuccess} />
  );
}
