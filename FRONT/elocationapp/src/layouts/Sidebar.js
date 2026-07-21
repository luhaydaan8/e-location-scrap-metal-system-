import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiHome, FiChevronLeft, FiChevronRight, FiLogOut, FiUser,
  FiBox, FiInbox, FiTruck, FiBell, FiBarChart2, FiSearch, FiHeart,
  FiUsers, FiDollarSign, FiSettings
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const NAV_LINKS = {
  admin: [
    { to: '/admin/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { to: '/admin/users', icon: <FiUsers />, label: 'Manage Users' },
    { to: '/admin/scraps', icon: <FiBox />, label: 'Manage Scraps' },
    { to: '/admin/transactions', icon: <FiDollarSign />, label: 'Transactions' },
    { to: '/admin/reports', icon: <FiBarChart2 />, label: 'Analytics' },
    { to: '/admin/settings', icon: <FiSettings />, label: 'Settings' },
    { to: '/notifications', icon: <FiBell />, label: 'Notifications' },
    { to: '/profile', icon: <FiUser />, label: 'Profile' },
  ],
  seller: [
    { to: '/seller/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { to: '/seller/scraps', icon: <FiBox />, label: 'Manage Scraps' },
    { to: '/seller/requests', icon: <FiInbox />, label: 'Buyer Requests' },
    { to: '/seller/pickups', icon: <FiTruck />, label: 'Pickup Scheduling' },
    { to: '/notifications', icon: <FiBell />, label: 'Notifications' },
    { to: '/seller/reports', icon: <FiBarChart2 />, label: 'Reports' },
    { to: '/profile', icon: <FiUser />, label: 'Profile' },
  ],
  buyer: [
    { to: '/buyer/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { to: '/buyer/browse', icon: <FiSearch />, label: 'Browse Scraps' },
    { to: '/buyer/requests', icon: <FiInbox />, label: 'My Requests' },
    { to: '/buyer/favorites', icon: <FiHeart />, label: 'Favorites' },
    { to: '/notifications', icon: <FiBell />, label: 'Notifications' },
    { to: '/profile', icon: <FiUser />, label: 'Profile' },
  ],
};

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role?.toLowerCase() || '';
  const links = NAV_LINKS[role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">⚙</div>
        {!collapsed && (
          <div className="logo-text">
            <span className="logo-name">E-Location</span>
            <span className="logo-sub">Scrap Metal</span>
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="sidebar-role-badge">
          <span className={`role-pill role-${user?.role?.toLowerCase()}`}>
            {user?.role?.toUpperCase()}
          </span>
        </div>
      )}

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            title={collapsed ? link.label : ''}
          >
            <span className="sidebar-link-icon">{link.icon}</span>
            {!collapsed && <span className="sidebar-link-label">{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <button className="sidebar-link logout-btn" onClick={handleLogout}>
          <span className="sidebar-link-icon"><FiLogOut /></span>
          {!collapsed && <span className="sidebar-link-label">Logout</span>}
        </button>
      </div>

      <button
        className="sidebar-collapse-btn"
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? 'Expand' : 'Collapse'}
      >
        {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
      </button>
    </aside>
  );
}
