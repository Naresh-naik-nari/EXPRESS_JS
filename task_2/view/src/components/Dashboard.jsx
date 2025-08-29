import React from 'react';
import DailyStandup from './DailyStandup';
import './Auth.css';
import './DailyStandup.css';

const Dashboard = ({ user, onLogout }) => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome to the Dashboard, {user.username}!</h1>
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </div>
      <div className="user-info">
        <h3>Your Information:</h3>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
      <DailyStandup user={user} />
    </div>
  );
};

export default Dashboard;
