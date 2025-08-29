import React, { useState, useEffect } from 'react';
import LogItem from './LogItem';
import './Auth.css';

const LogList = ({ logs, onUpdate, onDelete, onFilter }) => {
  const [filterDate, setFilterDate] = useState('');

  const handleFilterChange = (e) => {
    setFilterDate(e.target.value);
    onFilter(e.target.value);
  };

  const clearFilter = () => {
    setFilterDate('');
    onFilter('');
  };

  return (
    <div className="log-list">
      <div className="log-list-header">
        <h2>Daily Standup Logs</h2>
        <div className="filter-section">
          <input
            type="date"
            value={filterDate}
            onChange={handleFilterChange}
            placeholder="Filter by date"
            className="filter-input"
          />
          {filterDate && (
            <button onClick={clearFilter} className="clear-filter-button">
              Clear Filter
            </button>
          )}
        </div>
      </div>
      
      {logs.length === 0 ? (
        <div className="no-logs">
          <p>No logs found. Create your first daily standup log!</p>
        </div>
      ) : (
        <div className="logs-container">
          {logs.map(log => (
            <LogItem
              key={log._id}
              log={log}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default LogList;
