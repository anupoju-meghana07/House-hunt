import React, { useState } from 'react';
import {
  Home,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { authApi } from '../api/housesApi';

export default function AuthPage({
  initialMode = 'login',
  onAuthSuccess,
  onBackToExplore,
}) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Tenant',
    password: '',
    confirmPassword: '',
  });

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await authApi.login(loginForm);
      onAuthSuccess(user, `Welcome back, ${user.name.split(' ')[0]}!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (registerForm.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await authApi.register(registerForm);
      onAuthSuccess(
        user,
        `Account created! Welcome to HouseHunt, ${user.name.split(' ')[0]}.`
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoUser = () => {
    setError('');
    setLoginForm({
      email: 'aarav@househunt.in',
      password: 'password123',
    });
  };

  return (
    <section className="auth-page container">
      <button
        type="button"
        className="auth-back-link"
        onClick={onBackToExplore}
      >
        <ArrowLeft size={16} />
        <span>Back to listings</span>
      </button>

      <div className="auth-shell">
        <aside className="auth-showcase">
          <div className="auth-showcase-bg" aria-hidden="true">
            <span className="orb orb-1" />
            <span className="orb orb-2" />
          </div>

          <div className="auth-showcase-content">
            <div className="auth-brand-badge">
              <Home size={18} />
              <span>HouseHunt Member Access</span>
            </div>

            <h2>
              {mode === 'login'
                ? 'Welcome back to your home search.'
                : 'Create your HouseHunt account.'}
            </h2>

            <p className="auth-showcase-lead">
              {mode === 'login'
                ? 'Sign in to manage your shortlisted homes, track scheduled property visits, and list rentals in seconds.'
                : 'Join tenants and verified property owners discovering modern rentals with zero brokerage.'}
            </p>

            <ul className="auth-perks">
              <li>
                <ShieldCheck size={18} />
                <span>Verified properties &amp; direct owner connections</span>
              </li>
              <li>
                <CalendarCheck size={18} />
                <span>One-click tour scheduling &amp; visit history</span>
              </li>
              <li>
                <Sparkles size={18} />
                <span>Sync your saved shortlist across sessions</span>
              </li>
            </ul>
          </div>
        </aside>

        <div className="auth-card">
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => switchMode('register')}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {mode === 'login' ? (
            <form className="auth-form" onSubmit={handleLoginSubmit}>
              <label>
                Email Address
                <div className="input-with-icon">
                  <Mail size={16} />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={loginForm.email}
                    onChange={(e) =>
                      setLoginForm({ ...loginForm, email: e.target.value })
                    }
                  />
                </div>
              </label>

              <label>
                Password
                <div className="input-with-icon">
                  <Lock size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter your password"
                    value={loginForm.password}
                    onChange={(e) =>
                      setLoginForm({ ...loginForm, password: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    className="pwd-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={submitting}
              >
                {submitting ? 'Signing In...' : 'Sign In'}
              </button>

              <div className="auth-demo-box">
                <span>Want to try quickly?</span>
                <button
                  type="button"
                  className="demo-fill-btn"
                  onClick={fillDemoUser}
                >
                  Use Demo Account (aarav@househunt.in)
                </button>
              </div>

              <p className="auth-switch-hint">
                New to HouseHunt?{' '}
                <button
                  type="button"
                  className="inline-link"
                  onClick={() => switchMode('register')}
                >
                  Create a free account
                </button>
              </p>
            </form>
          ) : (
            <form className="auth-form" onSubmit={handleRegisterSubmit}>
              <div className="form-grid-2">
                <label className="span-2">
                  Full Name
                  <div className="input-with-icon">
                    <User size={16} />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Riya Sharma"
                      value={registerForm.name}
                      onChange={(e) =>
                        setRegisterForm({
                          ...registerForm,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>
                </label>

                <label>
                  Email Address
                  <div className="input-with-icon">
                    <Mail size={16} />
                    <input
                      type="email"
                      required
                      placeholder="riya@example.com"
                      value={registerForm.email}
                      onChange={(e) =>
                        setRegisterForm({
                          ...registerForm,
                          email: e.target.value,
                        })
                      }
                    />
                  </div>
                </label>

                <label>
                  Phone Number
                  <div className="input-with-icon">
                    <Phone size={16} />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={registerForm.phone}
                      onChange={(e) =>
                        setRegisterForm({
                          ...registerForm,
                          phone: e.target.value,
                        })
                      }
                    />
                  </div>
                </label>

                <div className="span-2">
                  <span className="field-label-sm">I am joining as a</span>
                  <div className="role-toggle-row">
                    {['Tenant', 'Property Owner'].map((roleOpt) => (
                      <button
                        key={roleOpt}
                        type="button"
                        className={`role-pill ${
                          registerForm.role === roleOpt ? 'active' : ''
                        }`}
                        onClick={() =>
                          setRegisterForm({ ...registerForm, role: roleOpt })
                        }
                      >
                        {roleOpt}
                      </button>
                    ))}
                  </div>
                </div>

                <label>
                  Password
                  <div className="input-with-icon">
                    <Lock size={16} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      placeholder="Min 6 characters"
                      value={registerForm.password}
                      onChange={(e) =>
                        setRegisterForm({
                          ...registerForm,
                          password: e.target.value,
                        })
                      }
                    />
                    <button
                      type="button"
                      className="pwd-toggle"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </label>

                <label>
                  Confirm Password
                  <div className="input-with-icon">
                    <Lock size={16} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Re-enter password"
                      value={registerForm.confirmPassword}
                      onChange={(e) =>
                        setRegisterForm({
                          ...registerForm,
                          confirmPassword: e.target.value,
                        })
                      }
                    />
                  </div>
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-accent btn-full"
                disabled={submitting}
              >
                {submitting ? 'Creating Account...' : 'Create Account'}
              </button>

              <p className="auth-switch-hint">
                Already have an account?{' '}
                <button
                  type="button"
                  className="inline-link"
                  onClick={() => switchMode('login')}
                >
                  Sign in here
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
