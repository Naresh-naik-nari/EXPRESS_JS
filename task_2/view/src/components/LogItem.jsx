import React, { useState } from 'react';
import './Auth.css';

const LogItem = ({ log, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    yesterday: log.yesterday,
    today: log.today,
    blockers: log.blockers
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      yesterday: log.yesterday,
      today: log.today,
      blockers: log.blockers
    });
  };

  const handleSave = async () => {
    await onUpdate(log._id, editData);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this log?')) {
      await onDelete(log._id);
    }
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isEditing) {
    return (
      <div className="log-item editing">
        <div className="log-header">
          <h3>{formatDate(log.date)}</h3>
        </div>
        <div className="log-content">
          <div className="form-group">
            <label>Yesterday:</label>
            <textarea
              name="yesterday"
              value={editData.yesterday}
              onChange={handleChange}
              rows="3"
            />
          </div>
          <div className="form-group">
            <label>Today:</label>
            <textarea
              name="today"
              value={editData.today}
              onChange={handleChange}
              rows="3"
            />
          </div>
          <div className="form-group">
            <label>Blockers:</label>
            <textarea
              name="blockers"
              value={editData.blockers}
              onChange={handleChange}
              rows="2"
            />
          </div>
          <div className="log-actions">
            <button onClick={handleSave} className="save-button">Save</button>
            <button onClick={handleCancel} className="cancel-button">Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="log-item">
      <div className="log-header">
        <h3>{formatDate(log.date)}</h3>
        <div className="log-actions">
          <button onClick={handleEdit} className="edit-button">Edit</button>
          <button onClick={handleDelete} className="delete-button">Delete</button>
        </div>
      </div>
      <div className="log-content">
        <div className="log-section">
          <h4>Yesterday:</h4>
          <p>{log.yesterday}</p>
        </div>
        <div className="log-section">
          <h4>Today:</h4>
          <p>{log.today}</p>
        </div>
        {log.blockers && (
          <div className="log-section">
            <h4>Blockers:</h4>
            <p>{log.blockers}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LogItem;
