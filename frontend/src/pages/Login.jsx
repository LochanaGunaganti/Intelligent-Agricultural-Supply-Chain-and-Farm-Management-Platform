import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, Leaf } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, authError, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || null;

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Password is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
    if (authError) clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }

    setIsLoading(true);
    try {
      const user = await login({ email: form.email, password: form.password });
      const REDIRECTS = {
        FARMER: '/farmer/dashboard',
        BUYER: '/buyer/dashboard',
        TRANSPORTER: '/transporter/dashboard',
        WAREHOUSE_OWNER: '/warehouse/dashboard',
        ADMIN: '/admin/dashboard',
      };
      navigate(from || REDIRECTS[user.role] || '/', { replace: true });
    } catch {
      // authError is set inside context
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left visual panel */}
      <div className="auth-visual">
        <div className="auth-visual__pattern" />
        <Link to="/" className="auth-visual__logo">
          <div className="auth-visual__logo-icon"><Leaf size={22} /></div>
          <span className="auth-visual__logo-text">AgriChain</span>
        </Link>
        <h2 className="auth-visual__title">
          Welcome Back to the <span>Future of Farming</span>
        </h2>
        <p className="auth-visual__desc">
          Log in to access your personalized dashboard, manage crops, track orders,
          and harness the power of AI-driven agricultural insights.
        </p>
        <div className="auth-visual__stats">
          {[{ v: '50K+', l: 'Farmers' }, { v: '₹120Cr', l: 'Traded' }, { v: '98%', l: 'Uptime' }].map(s => (
            <div key={s.l} className="auth-visual__stat">
              <div className="auth-visual__stat-value">{s.v}</div>
              <div className="auth-visual__stat-label">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-panel">
        <div className="auth-form-box">
          <h1 className="auth-form-box__title">Sign in to your account</h1>
          <p className="auth-form-box__sub">
            Don't have an account?{' '}
            <Link to="/register">Create one for free</Link>
          </p>

          {authError && (
            <div className="alert alert--error">
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Email */}
              <div className="form-group">
                <label className="form-label form-label--required" htmlFor="login-email">Email Address</label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={`form-input${errors.email ? ' form-input--error' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              {/* Password */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="form-label form-label--required" htmlFor="login-password">Password</label>
                  <a href="#" style={{ fontSize: '0.8rem', color: 'var(--color-primary)' }}>Forgot password?</a>
                </div>
                <div className="form-input-wrapper">
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    className={`form-input${errors.password ? ' form-input--error' : ''}`}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="form-input-icon"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              {/* Remember me */}
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={form.rememberMe}
                  onChange={handleChange}
                  style={{ width: 16, height: 16, accentColor: 'var(--color-primary)' }}
                />
                Remember me for 30 days
              </label>

              <button
                id="login-submit"
                type="submit"
                className="btn btn--primary btn--full btn--lg"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--color-gray-400)', marginTop: '1.5rem' }}>
            By signing in, you agree to our{' '}
            <a href="#" style={{ color: 'var(--color-primary)' }}>Terms of Service</a>{' '}
            and{' '}
            <a href="#" style={{ color: 'var(--color-primary)' }}>Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
