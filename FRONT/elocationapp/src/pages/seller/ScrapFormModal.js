import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { FiX, FiMapPin } from 'react-icons/fi';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './ScrapFormModal.css';
import { toast } from 'react-toastify';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const TANZANIA_BOUNDS = [[-11.76, 29.32], [-0.98, 40.44]];
const TANZANIA_CENTER = [-6.3690, 34.8888];

function LocationMarker({ position, setPosition, setLocationName }) {
  useMapEvents({
    click(e) {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      // Validate Tanzania bounds (simple box check including Zanzibar)
      if (lat < -11.76 || lat > -0.98 || lng < 29.32 || lng > 40.44) {
        toast.error("Please select a location inside Tanzania.");
        return;
      }
      
      setPosition(e.latlng);
      fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.latlng.lat}&lon=${e.latlng.lng}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.display_name) {
            setLocationName(data.display_name);
          }
        })
        .catch(err => console.error('Geocoding error:', err));
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  )
}

export default function ScrapFormModal({ isOpen, onClose, scrap, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    quantity: 1,
    unit: 'kg',
    price: 0,
    condition: 'good',
    availability_status: 'available',
    location_name: '',
    latitude: 0,
    longitude: 0,
    image: null,
  });

  const [showMap, setShowMap] = useState(false);
  const [mapPosition, setMapPosition] = useState(null);

  useEffect(() => {
    if (scrap) {
      setFormData({
        title: scrap.title || '',
        description: scrap.description || '',
        category: scrap.category || '',
        quantity: scrap.quantity || 1,
        unit: scrap.unit || 'kg',
        price: scrap.price || 0,
        condition: scrap.condition || 'good',
        availability_status: scrap.availability_status || 'available',
        location_name: scrap.location_name || '',
        latitude: scrap.latitude || 0,
        longitude: scrap.longitude || 0,
        image: null,
      });
      if (scrap.latitude && scrap.longitude) {
        setMapPosition({ lat: scrap.latitude, lng: scrap.longitude });
      } else {
        setMapPosition(null);
      }
    } else {
      setFormData({
        title: '',
        description: '',
        category: '',
        quantity: 1,
        unit: 'kg',
        price: 0,
        condition: 'good',
        availability_status: 'available',
        location_name: '',
        latitude: 0,
        longitude: 0,
        image: null,
      });
      setMapPosition(null);
    }
    setShowMap(false);
  }, [scrap, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleMapPositionChange = (pos) => {
    setMapPosition(pos);
    setFormData(prev => ({ 
      ...prev, 
      latitude: pos.lat, 
      longitude: pos.lng 
    }));
  };

  const handleLocationNameChange = (name) => {
    setFormData(prev => ({ ...prev, location_name: name }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.latitude || !formData.longitude) {
      toast.error('Please select a location on the map.');
      return;
    }
    const data = new FormData();
    for (const key in formData) {
      if (formData[key] !== null) {
        data.append(key, formData[key]);
      }
    }

    console.log("SCRAP FORM DATA");
    for (let pair of data.entries()) {
      console.log(pair[0], pair[1]);
    }

    try {
      if (scrap) {
        await api.patch(`scraps/${scrap.id}/`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Scrap updated successfully!');
      } else {
        await api.post('scraps/', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Scrap added successfully!');
      }
      onSuccess();
      onClose();
    } catch (err) {
      console.error('=== REQUEST FAILED ===');
      console.error('Status:', err.response?.status);
      console.error('Error data:', err.response?.data);
      console.error('Error message:', err.message);
      const errorMsg = err.response?.data
        ? JSON.stringify(err.response.data)
        : err.message;
      toast.error(`Failed: ${errorMsg}`);
    }
  };

  const categories = ['Copper', 'Aluminum', 'Steel', 'Iron', 'Brass', 'Electronics', 'Other'];

  const hasLocation = formData.latitude !== 0 && formData.longitude !== 0;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}><FiX /></button>
        <h2>{scrap ? 'Edit Scrap' : 'Add New Scrap'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required></textarea>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                {categories.map(c => <option key={c} value={c.toLowerCase()}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Condition</label>
              <select name="condition" value={formData.condition} onChange={handleChange}>
                <option value="new">New</option>
                <option value="like_new">Like New</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Quantity</label>
              <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="1" required />
            </div>
            <div className="form-group">
              <label>Unit</label>
              <select name="unit" value={formData.unit} onChange={handleChange}>
                <option value="kg">KG</option>
                <option value="ton">Ton</option>
                <option value="piece">Piece</option>
              </select>
            </div>
            <div className="form-group">
              <label>Price</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} min="0" step="0.01" required />
            </div>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="availability_status" value={formData.availability_status} onChange={handleChange}>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </div>

          <hr style={{ margin: '1.5rem 0', borderColor: '#e5e7eb' }} />
          <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '1rem', color: '#000' }}>Select Scrap Location</h3>

          {!showMap ? (
            <div style={{ marginBottom: '1rem' }}>
              <button 
                type="button" 
                className="btn btn-secondary w-100"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onClick={() => setShowMap(true)}
              >
                <FiMapPin style={{ marginRight: '0.5rem' }} /> {hasLocation ? 'Edit Location on Map' : 'Select Location on Map'}
              </button>
            </div>
          ) : (
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ height: '300px', width: '100%', marginBottom: '1rem', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
                <MapContainer 
                  center={mapPosition || TANZANIA_CENTER} 
                  zoom={6} 
                  minZoom={5}
                  maxZoom={18}
                  maxBounds={TANZANIA_BOUNDS}
                  maxBoundsViscosity={1.0}
                  scrollWheelZoom={true}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <LocationMarker 
                    position={mapPosition} 
                    setPosition={handleMapPositionChange} 
                    setLocationName={handleLocationNameChange}
                  />
                </MapContainer>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '0.5rem' }}>Click on the map to place a marker.</p>
              
              <div className="form-group">
                <label>Location Name (Address)</label>
                <input type="text" name="location_name" value={formData.location_name} onChange={handleChange} required placeholder="Click on map to auto-fill or type manually" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Latitude</label>
                  <input type="number" name="latitude" value={formData.latitude} onChange={handleChange} step="0.000001" required readOnly />
                </div>
                <div className="form-group">
                  <label>Longitude</label>
                  <input type="number" name="longitude" value={formData.longitude} onChange={handleChange} step="0.000001" required readOnly />
                </div>
              </div>
              
              <button 
                type="button" 
                className="btn btn-primary w-100"
                style={{ marginTop: '0.5rem' }}
                onClick={() => setShowMap(false)}
              >
                Confirm Location
              </button>
            </div>
          )}

          {hasLocation && !showMap && (
             <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f3f4f6', borderRadius: '0.25rem' }}>
                <p style={{ margin: 0 }}><strong>Selected Location:</strong> {formData.location_name}</p>
                <p style={{ margin: 0, fontSize: '0.875rem', marginTop: '0.25rem' }}>Lat: {formData.latitude}, Lng: {formData.longitude}</p>
             </div>
          )}

          <hr style={{ margin: '1.5rem 0', borderColor: '#e5e7eb' }} />
          <div className="form-group">
            <label>Upload Image</label>
            <input type="file" name="image" onChange={handleChange} accept="image/*" />
          </div>
          <button type="submit" className="btn btn-primary w-100">{scrap ? 'Update Scrap' : 'Save Scrap'}</button>
        </form>
      </div>
    </div>
  );
}
