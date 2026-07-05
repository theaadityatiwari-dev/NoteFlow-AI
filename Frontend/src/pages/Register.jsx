import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LuUser, LuMail, LuLock, LuEye, LuEyeOff, LuCircleAlert } from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';
import '../styles/login.css';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="auth-brand__mark" />
          <span className="auth-brand__name">NoteFlow AI</span>
        </div>

        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">Start organising your thoughts with AI superpowers</p>

        {error && (
          <div className="auth-error" role="alert">
            <LuCircleAlert size={16} />
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label className="auth-label" htmlFor="reg-name">Full name</label>
            <div className="auth-input-wrap">
              <LuUser size={16} className="auth-input-icon" />
              <input id="reg-name" type="text" name="name" autoComplete="name"
                placeholder="Alex Rivera" className="auth-input"
                value={form.name} onChange={handleChange} required />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="reg-email">Email address</label>
            <div className="auth-input-wrap">
              <LuMail size={16} className="auth-input-icon" />
              <input id="reg-email" type="email" name="email" autoComplete="email"
                placeholder="you@example.com" className="auth-input"
                value={form.email} onChange={handleChange} required />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="reg-password">Password</label>
            <div className="auth-input-wrap">
              <LuLock size={16} className="auth-input-icon" />
              <input id="reg-password" type={showPass ? 'text' : 'password'}
                name="password" autoComplete="new-password"
                placeholder="Min. 6 characters" className="auth-input"
                value={form.password} onChange={handleChange} required />
              <button type="button" className="auth-input-toggle"
                aria-label={showPass ? 'Hide password' : 'Show password'}
                onClick={() => setShowPass((p) => !p)}>
                {showPass ? <LuEyeOff size={16} /> : <LuEye size={16} />}
              </button>
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="reg-confirm">Confirm password</label>
            <div className="auth-input-wrap">
              <LuLock size={16} className="auth-input-icon" />
              <input id="reg-confirm" type={showPass ? 'text' : 'password'}
                name="confirm" autoComplete="new-password"
                placeholder="Repeat password" className="auth-input"
                value={form.confirm} onChange={handleChange} required />
            </div>
          </div>

          <button type="submit" className="auth-submit" disabled={loading} id="register-submit-btn">
            {loading ? (
              <span className="auth-submit__loader">
                <span className="auth-submit__spinner" />
                Creating account…
              </span>
            ) : 'Create account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}