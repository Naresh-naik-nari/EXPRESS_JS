import React, { useState, useEffect } from 'react';
import LogForm from './LogForm';
import LogList from './LogList';
import './Auth.css';
import { useNavigate } from 'react-router-dom';

const DailyStandup = ({ user }) => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch logs on component mount
  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async (dateFilter = '') => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const url = dateFilter 
        ? `http://localhost:5000/api/logs?date=${dateFilter}`
        : 'http://localhost:5000/api/logs';
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        navigate('/login');
      } else {
        throw new Error('Failed to fetch logs');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLog = async (logData) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(logData)
      });

      if (response.ok) {
        const newLog = await response.json();
        setLogs([newLog, ...logs]);
        setShowForm(false);
      } else {
        throw new Error('Failed to create log');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateLog = async (logId, updateData) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/logs/${logId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
      });

      if (response.ok) {
        const updatedLog = await response.json();
        setLogs(logs.map(log => log._id === logId ? updatedLog : log));
      } else {
        throw new Error('Failed to update log');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteLog = async (logId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/logs/${logId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setLogs(logs.filter(log => log._id !== logId));
      } else {
        throw new Error('Failed to delete log');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFilter = (date) => {
    fetchLogs(date);
  };

  if (loading) {
    return <div className="loading">Loading logs...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="daily-standup">
      <div className="standup-header">
        <h1>Daily Standup Log</h1>
        <p>Welcome, {user.username}! Track your daily progress here.</p>
      </div>

      <div className="standup-actions">
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="create-log-button"
        >
          {showForm ? 'Cancel' : 'Create New Log'}
        </button>
      </div>

      {showForm && (
        <LogForm 
          onSubmit={handleCreateLog} 
          onCancel={() => setShowForm(false)}
        />
      )}

      <LogList 
        logs={logs}
        onUpdate={handleUpdateLog}
        onDelete={handleDeleteLog}
        onFilter={handleFilter}
      />
    </div>
  );
};

export default DailyStandup;
