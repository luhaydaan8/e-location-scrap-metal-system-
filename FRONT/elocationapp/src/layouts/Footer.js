import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-logo">⚙ E-Location</span>
          <span className="footer-tagline">Scrap Metal Marketplace — Tanzania</span>
        </div>
        <div className="footer-links">
          <a href="/maps">Map</a>
          <a href="/contracts">Contracts</a>
          <a href="/reports">Reports</a>
        </div>
        <div className="footer-copy">
          © {new Date().getFullYear()} E-Location Systems Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
