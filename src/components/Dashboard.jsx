import React from 'react';
import './Dashboard.css';

export default function Dashboard({ email, onLogout }) {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        <div className="dashboard-icon" aria-hidden="true">✅</div>
        <h1 className="dashboard-title">You're logged in!</h1>
        <p className="dashboard-email">{email}</p>
        <button className="btn-secondary" onClick={onLogout}>
          Sign out
        </button>
      </div>
    </div>
  );
}
