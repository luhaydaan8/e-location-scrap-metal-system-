import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, FiMapPin } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './Login.css';
import './Register.css';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    phone: '', city: '', role: 'buyer', terms: false,
  });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email format';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.terms) e.terms = 'You must agree to terms';
    return e;
  };

  const { register, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    
    // Map role to backend expected case (Buyer, Seller)
    const backendRole = form.role === 'buyer' ? 'Buyer' : 'Seller';

    const result = await register({
      email: form.email,
      password: form.password,
      role: backendRole,
      full_name: form.name,
      phone_number: form.phone,
    });
    
    if (result.success) {
      // Redirect to specific dashboard based on role
      if (backendRole === 'Buyer') navigate('/buyer/dashboard');
      else navigate('/seller/dashboard');
    } else {
      setErrors({ email: result.error });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-bg-grid"></div>
        <div className="auth-bg-glow" style={{ right: '-200px', left: 'auto', top: '-100px' }}></div>
      </div>

      <div className="auth-container">
        <div className="auth-hero">
          <div className="auth-hero-content">
            <div className="auth-brand">
              <div className="auth-brand-icon">⚙</div>
              <div>
                <h1 className="auth-brand-name">E-Location</h1>
                <p className="auth-brand-tagline">Scrap Metal Marketplace</p>
              </div>
            </div>
            <h2 className="auth-hero-title">Join Tanzania's Scrap Metal Ecosystem</h2>
            <p className="auth-hero-desc">
              Create your account to start buying or selling scrap metal across all regions of Tanzania.
            </p>
            <div className="register-roles">
              <div className="register-role-card">
                <span className="register-role-icon">🏭</span>
                <div>
                  <p className="register-role-name">Seller</p>
                  <p className="register-role-desc">List your scrap metal inventory</p>
                </div>
              </div>
              <div className="register-role-card">
                <span className="register-role-icon">🛒</span>
                <div>
                  <p className="register-role-name">Buyer</p>
                  <p className="register-role-desc">Browse and purchase scrap metal</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-form-card">
            <div className="auth-form-header">
              <h2 className="auth-form-title">Create Account</h2>
              <p className="auth-form-sub">Fill in your details to get started</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {/* Role selector */}
              <div className="role-selector">
                {['buyer', 'seller'].map((r) => (
                  <label key={r} className={`role-option ${form.role === r ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="role"
                      value={r}
                      checked={form.role === r}
                      onChange={handleChange}
                      className="hidden-radio"
                    />
                    <span>{r === 'buyer' ? '🛒 Buyer' : '🏭 Seller'}</span>
                  </label>
                ))}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="input-icon-wrapper">
                    <FiUser className="input-icon" />
                    <input name="name" type="text" className={`form-input with-icon ${errors.name ? 'error' : ''}`} placeholder="Your full name" value={form.name} onChange={handleChange} />
                  </div>
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <div className="input-icon-wrapper">
                    <FiPhone className="input-icon" />
                    <input name="phone" type="tel" className={`form-input with-icon ${errors.phone ? 'error' : ''}`} placeholder="+255 7XX XXX XXX" value={form.phone} onChange={handleChange} />
                  </div>
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-icon-wrapper">
                  <FiMail className="input-icon" />
                  <input name="email" type="email" className={`form-input with-icon ${errors.email ? 'error' : ''}`} placeholder="you@example.com" value={form.email} onChange={handleChange} />
                </div>
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">City</label>
                <div className="input-icon-wrapper">
                  <FiMapPin className="input-icon" />
                  <input name="city" type="text" className="form-input with-icon" placeholder="Your city" value={form.city} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <div className="input-icon-wrapper">
                    <FiLock className="input-icon" />
                    <input name="password" type={showPass ? 'text' : 'password'} className={`form-input with-icon ${errors.password ? 'error' : ''}`} placeholder="Min. 6 chars" value={form.password} onChange={handleChange} />
                    <button type="button" className="input-icon-right" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                  {errors.password && <span className="form-error">{errors.password}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <div className="input-icon-wrapper">
                    <FiLock className="input-icon" />
                    <input name="confirmPassword" type={showPass ? 'text' : 'password'} className={`form-input with-icon ${errors.confirmPassword ? 'error' : ''}`} placeholder="Repeat password" value={form.confirmPassword} onChange={handleChange} />
                  </div>
                  {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
                </div>
              </div>

              <label className="checkbox-label">
                <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} className="checkbox-input" />
                <span className="checkbox-custom"></span>
                I agree to the <span className="auth-link" style={{cursor:'pointer', marginLeft:'4px'}}>Terms & Conditions</span>
              </label>
              {errors.terms && <span className="form-error" style={{marginTop:'-0.5rem'}}>{errors.terms}</span>}

              <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
                {loading ? <span className="auth-loading"><span className="spinner"></span> Creating account…</span> : 'Create Account'}
              </button>
            </form>

            <p className="auth-footer-text">
              Already have an account?{' '}
              <Link to="/login" className="auth-link">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
