import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  FiUser, FiPhone, FiMapPin, FiMail, FiEdit2, FiShield,
  FiCheckCircle, FiGlobe, FiCalendar, FiCamera
} from 'react-icons/fi';
import './Profile.css';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...user });

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1 className="page-title">My Profile</h1>
        <p className="page-subtitle">Manage your personal information and account settings</p>
      </div>

      <div className="profile-grid">
        {/* Profile Card */}
        <div className="profile-card card">
          <div className="profile-avatar-section">
            <div className="profile-avatar-wrapper">
              <div className="avatar-placeholder profile-avatar-lg">{initials}</div>
              <button className="avatar-camera-btn" title="Change photo">
                <FiCamera />
              </button>
            </div>
            <h2 className="profile-name">{user?.name}</h2>
            <p className="profile-email">{user?.email}</p>

            <div className="profile-badges">
              <span className={`badge badge-copper role-badge`}>
                {user?.role}
              </span>
              {user?.verified && (
                <span className="badge badge-green">
                  <FiCheckCircle /> Verified
                </span>
              )}
            </div>
          </div>

          <div className="divider"></div>

          <div className="profile-meta">
            <div className="profile-meta-item">
              <FiPhone className="pm-icon" />
              <div>
                <p className="pm-label">Phone</p>
                <p className="pm-value">{user?.phone || '—'}</p>
              </div>
            </div>
            <div className="profile-meta-item">
              <FiMapPin className="pm-icon" />
              <div>
                <p className="pm-label">City / Region</p>
                <p className="pm-value">{user?.city || '—'}, {user?.region || '—'}</p>
              </div>
            </div>
            <div className="profile-meta-item">
              <FiGlobe className="pm-icon" />
              <div>
                <p className="pm-label">Country</p>
                <p className="pm-value">{user?.country || 'Tanzania'}</p>
              </div>
            </div>
            <div className="profile-meta-item">
              <FiCalendar className="pm-icon" />
              <div>
                <p className="pm-label">Member Since</p>
                <p className="pm-value">January 2025</p>
              </div>
            </div>
          </div>

          <div className="divider"></div>

          <div className="profile-bio">
            <p className="pm-label">Biography</p>
            <p className="profile-bio-text">{user?.bio || 'No biography added yet.'}</p>
          </div>

          {!editing && (
            <button className="btn btn-outline w-full" style={{ marginTop: '1rem', justifyContent: 'center' }} onClick={() => setEditing(true)}>
              <FiEdit2 /> Edit Profile
            </button>
          )}
        </div>

        {/* Edit / Detail Panel */}
        <div className="profile-details">
          {editing ? (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Edit Profile</h3>
              </div>
              <div className="edit-form">
                <div className="form-row-profile">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input name="name" type="text" className="form-input" value={form.name} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input name="phone" type="tel" className="form-input" value={form.phone} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-row-profile">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input name="city" type="text" className="form-input" value={form.city} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Region</label>
                    <input name="region" type="text" className="form-input" value={form.region} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input name="address" type="text" className="form-input" value={form.address} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Biography</label>
                  <textarea name="bio" className="form-input" rows={4} value={form.bio} onChange={handleChange} />
                </div>
                <div className="edit-actions">
                  <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
                  <button className="btn btn-secondary" onClick={() => { setEditing(false); setForm({ ...user }); }}>Cancel</button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Account Details</h3>
                  <span className={`badge ${user?.verified ? 'badge-green' : 'badge-yellow'}`}>
                    {user?.verified ? 'Verified' : 'Unverified'}
                  </span>
                </div>
                <div className="account-details-grid">
                  <div className="account-detail-item">
                    <span className="ad-label">Email</span>
                    <span className="ad-value">{user?.email}</span>
                  </div>
                  <div className="account-detail-item">
                    <span className="ad-label">Role</span>
                    <span className="ad-value" style={{ textTransform: 'capitalize' }}>{user?.role}</span>
                  </div>
                  <div className="account-detail-item">
                    <span className="ad-label">Phone</span>
                    <span className="ad-value">{user?.phone || '—'}</span>
                  </div>
                  <div className="account-detail-item">
                    <span className="ad-label">Address</span>
                    <span className="ad-value">{user?.address || '—'}</span>
                  </div>
                  <div className="account-detail-item">
                    <span className="ad-label">City</span>
                    <span className="ad-value">{user?.city || '—'}</span>
                  </div>
                  <div className="account-detail-item">
                    <span className="ad-label">Region</span>
                    <span className="ad-value">{user?.region || '—'}</span>
                  </div>
                  <div className="account-detail-item">
                    <span className="ad-label">Country</span>
                    <span className="ad-value">{user?.country || 'Tanzania'}</span>
                  </div>
                  <div className="account-detail-item">
                    <span className="ad-label">Profile Type</span>
                    <span className={`badge badge-copper`} style={{ textTransform: 'capitalize' }}>{user?.role}</span>
                  </div>
                </div>
              </div>

              <div className="card" style={{ marginTop: '1.25rem' }}>
                <div className="card-header">
                  <h3 className="card-title">Security</h3>
                  <FiShield style={{ color: 'var(--color-green)' }} />
                </div>
                <div className="security-items">
                  <div className="security-item">
                    <div>
                      <p className="ad-value">Password</p>
                      <p className="ad-label">Last changed 30 days ago</p>
                    </div>
                    <button className="btn btn-secondary btn-sm">Change</button>
                  </div>
                  <div className="security-item">
                    <div>
                      <p className="ad-value">Two-Factor Authentication</p>
                      <p className="ad-label">Add an extra layer of security</p>
                    </div>
                    <button className="btn btn-outline btn-sm">Enable</button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
