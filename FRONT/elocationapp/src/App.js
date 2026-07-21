import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PrivateRoute, RoleRoute } from './routes/ProtectedRoute';

import AppLayout from './layouts/AppLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/dashboard/Dashboard';
import Placeholder from './components/Placeholder';
import BrowseScraps from './pages/buyer/BrowseScraps';
import ManageScraps from './pages/seller/ManageScraps';
import ScrapDetails from './pages/buyer/ScrapDetails';
import BuyerRequests from './pages/buyer/BuyerRequests';
import BuyerFavorites from './pages/buyer/BuyerFavorites';
import SellerRequests from './pages/seller/SellerRequests';
import SellerPickups from './pages/seller/SellerPickups';
import SellerReports from './pages/seller/SellerReports';
import AdminUsers from './pages/admin/AdminUsers';
import AdminScraps from './pages/admin/AdminScraps';
import AdminTransactions from './pages/admin/AdminTransactions';
import AdminReports from './pages/admin/AdminReports';
import AdminSettings from './pages/admin/AdminSettings';
import Notifications from './components/Notifications';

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
            <Route path="/admin/users" element={<RoleRoute roles={['Admin']}><AdminUsers /></RoleRoute>} />
            <Route path="/admin/scraps" element={<RoleRoute roles={['Admin']}><AdminScraps /></RoleRoute>} />
            <Route path="/admin/transactions" element={<RoleRoute roles={['Admin']}><AdminTransactions /></RoleRoute>} />
            <Route path="/admin/reports" element={<RoleRoute roles={['Admin']}><AdminReports /></RoleRoute>} />
            <Route path="/admin/settings" element={<RoleRoute roles={['Admin']}><AdminSettings /></RoleRoute>} />

            {/* Seller Routes */}
            <Route path="/seller/dashboard" element={<RoleRoute roles={['Seller']}><Dashboard /></RoleRoute>} />
            <Route path="/seller/scraps" element={<RoleRoute roles={['Seller']}><ManageScraps /></RoleRoute>} />
            <Route path="/seller/requests" element={<RoleRoute roles={['Seller']}><SellerRequests /></RoleRoute>} />
            <Route path="/seller/pickups" element={<RoleRoute roles={['Seller']}><SellerPickups /></RoleRoute>} />
            <Route path="/seller/reports" element={<RoleRoute roles={['Seller']}><SellerReports /></RoleRoute>} />

            {/* Buyer Routes */}
            <Route path="/buyer/dashboard" element={<RoleRoute roles={['Buyer']}><Dashboard /></RoleRoute>} />
            <Route path="/buyer/browse" element={<RoleRoute roles={['Buyer']}><BrowseScraps /></RoleRoute>} />
            <Route path="/buyer/scraps/:id" element={<RoleRoute roles={['Buyer']}><ScrapDetails /></RoleRoute>} />
            <Route path="/buyer/requests" element={<RoleRoute roles={['Buyer']}><BuyerRequests /></RoleRoute>} />
            <Route path="/buyer/favorites" element={<RoleRoute roles={['Buyer']}><BuyerFavorites /></RoleRoute>} />

            {/* Shared */}
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Placeholder title="Profile" />} />
          </Route>

          <Route path="*" element={<Placeholder title="404 Not Found" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
export default App;
