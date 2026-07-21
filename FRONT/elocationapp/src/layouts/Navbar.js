import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiBell, FiSearch, FiMenu, FiX, FiChevronDown, FiLogOut, FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { mockNotifications } from '../data/mockData';
import './Navbar.css';

export default function Navbar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const unread = mockNotifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.full_name
    ? user.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <header className="navbar">
      {/* Left */}
      <div className="navbar-left">
        <button
          className="navbar-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
        <div className="navbar-search">
          <FiSearch className="navbar-search-icon" />
          <input type="text" placeholder="Search listings, users…" className="navbar-search-input" />
        </div>
      </div>

      {/* Right */}
      <div className="navbar-right">
        {/* Notifications */}
        <div className="navbar-icon-btn" onClick={() => { setShowNotifs(!showNotifs); setShowProfile(false); }}>
          <FiBell />
          {unread > 0 && <span className="notif-badge">{unread}</span>}
          {showNotifs && (
            <div className="notif-dropdown">
              <div className="notif-header">
                <span>Notifications</span>
                <span className="notif-unread-count">{unread} new</span>
              </div>
              {mockNotifications.map((n) => (
                <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                  <div className={`notif-dot ${n.type}`}></div>
                  <div>
                    <p className="notif-msg">{n.message}</p>
                    <span className="notif-time">{n.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="navbar-profile" onClick={() => { setShowProfile(!showProfile); setShowNotifs(false); }}>
          <div className="avatar-placeholder" style={{ width: 36, height: 36, fontSize: '0.8rem' }}>
            {initials}
          </div>
          <div className="navbar-profile-info">
            <span className="navbar-profile-name">{user?.full_name}</span>
            <span className="navbar-profile-role">{user?.role}</span>
          </div>
          <FiChevronDown className={`profile-chevron ${showProfile ? 'rotated' : ''}`} />

          {showProfile && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-header">
                <div className="avatar-placeholder" style={{ width: 44, height: 44, fontSize: '0.9rem' }}>{initials}</div>
                <div>
                  <p className="pd-name">{user?.full_name}</p>
                  <p className="pd-email">{user?.email}</p>
                </div>
              </div>
              <div className="profile-dropdown-divider"></div>
              <Link to="/profile" className="profile-dropdown-item">
                <FiUser /> My Profile
              </Link>
              <button className="profile-dropdown-item danger" onClick={handleLogout}>
                <FiLogOut /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
