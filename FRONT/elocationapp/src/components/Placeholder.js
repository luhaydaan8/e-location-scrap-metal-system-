import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiActivity, FiLayers } from 'react-icons/fi';
import './Placeholder.css';

export default function Placeholder({ title, subtitle = "This module is currently under development." }) {
  const navigate = useNavigate();

  return (
    <div className="placeholder-container">
      <div className="placeholder-content">
        <div className="placeholder-icon-wrapper">
          <FiLayers className="placeholder-icon" />
          <div className="placeholder-pulse"></div>
        </div>
        <h1 className="placeholder-title">{title}</h1>
        <p className="placeholder-subtitle">{subtitle}</p>
        
        <div className="placeholder-stats">
          <div className="stat-card">
            <FiActivity className="stat-icon" />
            <div className="stat-info">
              <span className="stat-value">System Active</span>
              <span className="stat-label">Module integrating</span>
            </div>
          </div>
        </div>

        <button className="placeholder-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Go Back
        </button>
      </div>
    </div>
  );
}
