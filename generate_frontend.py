import os

frontend_dir = "/home/tukuf-jr/E-LOCATION/FRONT/elocationapp"

def write_file(filepath, content):
    full_path = os.path.join(frontend_dir, filepath)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w") as f:
        f.write(content)

sidebar_js = """import React from 'react';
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
"""

write_file("src/layouts/Sidebar.js", sidebar_js)

app_js = """import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PrivateRoute, RoleRoute } from './routes/ProtectedRoute';

import AppLayout from './layouts/AppLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/dashboard/Dashboard';
import Placeholder from './components/Placeholder';

// We map out all required routes based on requirements
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route element={<PrivateRoute><AppLayout><Outlet /></AppLayout></PrivateRoute>}>
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<RoleRoute roles={['Admin']}><Dashboard /></RoleRoute>} />
            <Route path="/admin/users" element={<RoleRoute roles={['Admin']}><Placeholder title="Manage Users" /></RoleRoute>} />
            <Route path="/admin/scraps" element={<RoleRoute roles={['Admin']}><Placeholder title="Manage Scraps" /></RoleRoute>} />
            <Route path="/admin/transactions" element={<RoleRoute roles={['Admin']}><Placeholder title="Transactions" /></RoleRoute>} />
            <Route path="/admin/reports" element={<RoleRoute roles={['Admin']}><Placeholder title="Analytics" /></RoleRoute>} />
            <Route path="/admin/settings" element={<RoleRoute roles={['Admin']}><Placeholder title="Settings" /></RoleRoute>} />

            {/* Seller Routes */}
            <Route path="/seller/dashboard" element={<RoleRoute roles={['Seller']}><Dashboard /></RoleRoute>} />
            <Route path="/seller/scraps" element={<RoleRoute roles={['Seller']}><Placeholder title="Manage Scraps" /></RoleRoute>} />
            <Route path="/seller/requests" element={<RoleRoute roles={['Seller']}><Placeholder title="Buyer Requests" /></RoleRoute>} />
            <Route path="/seller/pickups" element={<RoleRoute roles={['Seller']}><Placeholder title="Pickup Scheduling" /></RoleRoute>} />
            <Route path="/seller/reports" element={<RoleRoute roles={['Seller']}><Placeholder title="Reports" /></RoleRoute>} />

            {/* Buyer Routes */}
            <Route path="/buyer/dashboard" element={<RoleRoute roles={['Buyer']}><Dashboard /></RoleRoute>} />
            <Route path="/buyer/browse" element={<RoleRoute roles={['Buyer']}><Placeholder title="Browse Scraps" /></RoleRoute>} />
            <Route path="/buyer/requests" element={<RoleRoute roles={['Buyer']}><Placeholder title="My Requests" /></RoleRoute>} />
            <Route path="/buyer/favorites" element={<RoleRoute roles={['Buyer']}><Placeholder title="Favorites" /></RoleRoute>} />

            {/* Shared */}
            <Route path="/notifications" element={<Placeholder title="Notifications" />} />
            <Route path="/profile" element={<Placeholder title="Profile" />} />
          </Route>

          <Route path="*" element={<Placeholder title="404 Not Found" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
export default App;
"""
write_file("src/App.js", app_js)

print("Scaffolded Sidebar and Routes!")
