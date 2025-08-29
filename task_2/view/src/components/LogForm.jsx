import React, { useState } from 'react';
import './Auth.css';

const LogForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [formData, setFormData] = useState({
    yesterday: initialData?.yesterday || '',
    today: initialData?.today || '',
    blockers: initialData?.blockers || '',
    date: initialData?.date || new Date().toISOString().split('T')[0]
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="log-form">
      <h2>{initialData ? 'Edit Log Entry' : 'Create New Log Entry'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>What did you do yesterday?</label>
          <textarea
            name="yesterday"
            value={formData.yesterday}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Describe what you accomplished yesterday..."
          />
        </div>
        
        <div className="form-group">
          <label>What will you do today?</label>
          <textarea
            name="today"
            value={formData.today}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Describe your plans for today..."
          />
        </div>
        
        <div className="form-group">
          <label>Any blockers?</label>
          <textarea
            name="blockers"
            value={formData.blockers}
            onChange={handleChange}
            rows="2"
            placeholder="Any obstacles or blockers you're facing..."
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="submit-button">
            {initialData ? 'Update Log' : 'Create Log'}
          </button>
          {onCancel && (
            <button type="button" className="cancel-button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default LogForm;
