import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, CheckCircle, Leaf } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { CROP_CATEGORIES } from '../utils/constants';
import toast from 'react-hot-toast';

const ROLES = [
  { value: 'FARMER', label: 'Farmer', desc: 'Sell your crops directly to buyers' },
  { value: 'BUYER', label: 'Buyer', desc: 'Purchase fresh produce from farmers' },
  { value: 'TRANSPORTER', label: 'Transporter', desc: 'Provide logistics and delivery services' },
  { value: 'WAREHOUSE_OWNER', label: 'Warehouse Owner', desc: 'Offer storage facilities to farmers' },
];

const getPasswordStrength = (pw) => {
  if (!pw) return { score: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { label: '', color: '' },
    { label: 'Weak', color: '#ef4444' },
    { label: 'Fair', color: '#f59e0b' },
    { label: 'Good', color: '#3b82f6' },
    { label: 'Strong', color: '#10b981' },
  ];
  return { score, ...levels[score] };
};

const Register = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '', role: '',
  });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { register, authError, clearError } = useAuth();
  const navigate = useNavigate();

  const pwStrength = getPasswordStrength(form.password);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^\+?[0-9]{10,15}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid phone number';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (!form.confirmPassword) e.confirmPassword = 'Please confirm your password';
    else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (!form.role) e.role = 'Please select your role';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
    if (authError) clearError();
  };

  const handleRoleSelect = (role) => {
    setForm((p) => ({ ...p, role }));
    if (errors.role) setErrors((p) => ({ ...p, role: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }

    setIsLoading(true);
    try {
      await register({ name: form.name, email: form.email, phone: form.phone, password: form.password, role: form.role });
      setSuccess(true);
      toast.success('Account created! Please log in.');
      setTimeout(() => navigate('/login'), 2000);
    } catch {
      // authError set in context
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left visual */}
      <div className="auth-visual">
        <div className="auth-visual__pattern" />
        <Link to="/" className="auth-visual__logo">
          <div className="auth-visual__logo-icon"><Leaf size={22} /></div>
          <span className="auth-visual__logo-text">AgriChain</span>
        </Link>
        <h2 className="auth-visual__title">
          Join India's Largest <span>Agricultural Marketplace</span>
        </h2>
        <p className="auth-visual__desc">
          Register today and connect directly with buyers, transporters, and
          warehouse partners across the country. No middlemen, maximum profit.
        </p>
        <div className="auth-visual__stats">
          {[{ v: '50K+', l: 'Farmers' }, { v: '8K+', l: 'Buyers' }, { v: '1.2K+', l: 'Warehouses' }].map(s => (
            <div key={s.l} className="auth-visual__stat">
              <div className="auth-visual__stat-value">{s.v}</div>
              <div className="auth-visual__stat-label">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div className="auth-form-panel">
        <div className="auth-form-box" style={{ maxWidth: 500 }}>
          <h1 className="auth-form-box__title">Create your account</h1>
          <p className="auth-form-box__sub">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          {success && (
            <div className="alert alert--success">
              <CheckCircle size={16} />
              <span>Account created successfully! Redirecting to login…</span>
            </div>
          )}

          {authError && (
            <div className="alert alert--error">
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Full Name */}
              <div className="form-group">
                <label className="form-label form-label--required" htmlFor="reg-name">Full Name</label>
                <input id="reg-name" name="name" type="text" autoComplete="name" className={`form-input${errors.name ? ' form-input--error' : ''}`} placeholder="Ramesh Kumar" value={form.name} onChange={handleChange} />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              {/* Email + Phone grid */}
              <div className="form-grid form-grid--2">
                <div className="form-group">
                  <label className="form-label form-label--required" htmlFor="reg-email">Email</label>
                  <input id="reg-email" name="email" type="email" autoComplete="email" className={`form-input${errors.email ? ' form-input--error' : ''}`} placeholder="you@example.com" value={form.email} onChange={handleChange} />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label form-label--required" htmlFor="reg-phone">Phone</label>
                  <input id="reg-phone" name="phone" type="tel" autoComplete="tel" className={`form-input${errors.phone ? ' form-input--error' : ''}`} placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              {/* Password */}
              <div className="form-group">
                <label className="form-label form-label--required" htmlFor="reg-password">Password</label>
                <div className="form-input-wrapper">
                  <input id="reg-password" name="password" type={showPw ? 'text' : 'password'} className={`form-input${errors.password ? ' form-input--error' : ''}`} placeholder="Min 8 characters" value={form.password} onChange={handleChange} />
                  <button type="button" className="form-input-icon" onClick={() => setShowPw(p => !p)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                </div>
                {form.password && (
                  <div className="password-strength">
                    <div className="password-strength__bar">
                      <div className="password-strength__fill" style={{ width: `${(pwStrength.score / 4) * 100}%`, background: pwStrength.color }} />
                    </div>
                    <p className="password-strength__label" style={{ color: pwStrength.color }}>{pwStrength.label}</p>
                  </div>
                )}
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label className="form-label form-label--required" htmlFor="reg-confirm">Confirm Password</label>
                <div className="form-input-wrapper">
                  <input id="reg-confirm" name="confirmPassword" type={showCpw ? 'text' : 'password'} className={`form-input${errors.confirmPassword ? ' form-input--error' : ''}`} placeholder="Re-enter your password" value={form.confirmPassword} onChange={handleChange} />
                  <button type="button" className="form-input-icon" onClick={() => setShowCpw(p => !p)}>{showCpw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                </div>
                {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
              </div>

              {/* Role selector */}
              <div className="form-group">
                <label className="form-label form-label--required">I am a…</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {ROLES.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => handleRoleSelect(r.value)}
                      style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: `2px solid ${form.role === r.value ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                        background: form.role === r.value ? 'var(--color-primary-subtle)' : '#fff',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s',
                      }}
                    >
                      <div style={{ fontWeight: 600, fontSize: '0.875rem', color: form.role === r.value ? 'var(--color-primary-dark)' : 'var(--color-gray-800)' }}>{r.label}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', marginTop: 2 }}>{r.desc}</div>
                    </button>
                  ))}
                </div>
                {errors.role && <span className="form-error">{errors.role}</span>}
              </div>

              <button id="register-submit" type="submit" className="btn btn--primary btn--full btn--lg" disabled={isLoading || success}>
                {isLoading ? 'Creating account…' : 'Create Account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
