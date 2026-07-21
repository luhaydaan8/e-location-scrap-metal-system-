import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    const result = await login(form.email, form.password);
    if (result.success) {
      const role = result.user.role;
      if (role === 'Admin') navigate('/admin/dashboard');
      else if (role === 'Seller') navigate('/seller/dashboard');
      else navigate('/buyer/dashboard');
    } else {
      setError(result.error);
    }
  };

  const fillDemo = (role) => {
    const creds = {
      admin: { email: 'harith@gmail.com', password: '12345' },
      seller: { email: 'seller@example.com', password: 'Seller123' },
      buyer: { email: 'buyer@example.com', password: 'Buyer123' },
    };
    setForm((f) => ({ ...f, ...creds[role] }));
  };

  return (
    <div className="auth-page">
      {/* Background */}
      <div className="auth-bg">
        <div className="auth-bg-grid"></div>
        <div className="auth-bg-glow"></div>
      </div>

      <div className="auth-container">
        {/* Left Panel */}
        <div className="auth-hero">
          <div className="auth-hero-content">
            <div className="auth-brand">
              <div className="auth-brand-icon">⚙</div>
              <div>
                <h1 className="auth-brand-name">E-Location</h1>
                <p className="auth-brand-tagline">Scrap Metal Marketplace</p>
              </div>
            </div>
            <h2 className="auth-hero-title">Tanzania's Premier Scrap Metal Platform</h2>
            <p className="auth-hero-desc">
              Connect buyers and sellers of scrap metal across all regions of Tanzania.
              Streamlined contracts, verified profiles, and real-time pricing.
            </p>
            <div className="auth-hero-stats">
              <div className="auth-stat">
                <span className="auth-stat-val">1,400+</span>
                <span className="auth-stat-lbl">Listings</span>
              </div>
              <div className="auth-stat">
                <span className="auth-stat-val">340+</span>
                <span className="auth-stat-lbl">Members</span>
              </div>
              <div className="auth-stat">
                <span className="auth-stat-val">12</span>
                <span className="auth-stat-lbl">Regions</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel — Form */}
        <div className="auth-form-panel">
          <div className="auth-form-card">
            <div className="auth-form-header">
              <h2 className="auth-form-title">Welcome Back</h2>
              <p className="auth-form-sub">Sign in to your E-Location account</p>
            </div>

            {/* Demo quick-fill */}
            <div className="demo-pills">
              <span className="demo-label">Demo:</span>
              <button type="button" className="demo-pill admin" onClick={() => fillDemo('admin')}>Admin</button>
              <button type="button" className="demo-pill seller" onClick={() => fillDemo('seller')}>Seller</button>
              <button type="button" className="demo-pill buyer" onClick={() => fillDemo('buyer')}>Buyer</button>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {error && (
                <div className="auth-error">
                  <FiAlertCircle />
                  <span>{error}</span>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-icon-wrapper">
                  <FiMail className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    className="form-input with-icon"
                    placeholder="you@elocation.tz"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-icon-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    className="form-input with-icon"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="input-icon-right"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="auth-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={form.remember}
                    onChange={handleChange}
                    className="checkbox-input"
                  />
                  <span className="checkbox-custom"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="auth-link">Forgot password?</Link>
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-full auth-submit" disabled={loading}>
                {loading ? (
                  <span className="auth-loading"><span className="spinner"></span> Signing in…</span>
                ) : 'Sign In'}
              </button>
            </form>

            <p className="auth-footer-text">
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
