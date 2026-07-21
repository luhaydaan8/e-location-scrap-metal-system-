import React from 'react';
import { FiMapPin, FiInfo, FiLayers, FiZoomIn, FiZoomOut } from 'react-icons/fi';
import { mockLocations } from '../../data/mockData';
import './Map.css';

export default function MapPage() {
  return (
    <div className="map-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">Scrap Metal GIS Map</h1>
          <p className="page-subtitle">Real-time geographic distribution of scrap metal listings</p>
        </div>
        <div className="badge badge-yellow" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
          Tanzania GIS Integration Pending
        </div>
      </div>

      <div className="map-container">
        {/* Mock Map UI */}
        <div className="mock-map-view">
          <div className="map-overlay-message">
            <FiMapPin className="map-overlay-icon" />
            <h2>Interactive Map Unavailable</h2>
            <p>
              The real Tanzania GIS map with live region and district boundaries will be integrated in Phase 2. 
              Currently viewing placeholder layout.
            </p>
          </div>
          
          <div className="map-controls">
            <button className="map-control-btn" title="Zoom In"><FiZoomIn /></button>
            <button className="map-control-btn" title="Zoom Out"><FiZoomOut /></button>
            <button className="map-control-btn" title="Layers"><FiLayers /></button>
          </div>
        </div>

        {/* Sidebar Locations */}
        <div className="map-sidebar card">
          <div className="card-header border-bottom">
            <h3 className="card-title">Key Hubs</h3>
            <span className="text-xs text-muted">{mockLocations.length} locations</span>
          </div>
          
          <div className="location-list">
            {mockLocations.map(loc => (
              <div key={loc.id} className="location-card">
                <div className="location-icon">
                  <FiMapPin />
                </div>
                <div className="location-details">
                  <h4 className="location-name">{loc.name}</h4>
                  <p className="location-region">{loc.district}, {loc.region}</p>
                  
                  <div className="location-stats">
                    <span className="badge badge-gray">{loc.listings} Listings</span>
                    <span className="badge badge-copper">{loc.sellers} Sellers</span>
                  </div>
                  
                  <div className="location-coords text-muted text-xs mt-2">
                    Lat: {loc.lat} | Lng: {loc.lng}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
