import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Shield } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login: React.FC = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [email, setEmail] = useState('muteeb@example.com');
    const [password, setPassword] = useState('password123');
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await login(email, password);
            const redirectPath = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/';
            navigate(redirectPath, { replace: true });
        } catch (err) {
            console.error(err);
            setError('Invalid email or password. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-hero">
                <div className="hero-overlay" />
                <div className="hero-content">
                    <div className="badge">
                        <Shield size={16} />
                        Secure Personal Finance OS
                    </div>
                    <h1>Shift your finances into focus</h1>
                    <p>Beautiful dashboards, live insights, and smart planning tools designed to keep you ahead of every goal.</p>
                    <ul>
                        <li>✨ Unified income, expenses & saving goals</li>
                        <li>🔐 Enterprise-grade security with JWT & HTTPS-ready APIs</li>
                        <li>⚡ Real-time progress tracking and budgeting alerts</li>
                    </ul>
                </div>
            </div>
            <div className="login-form-container">
                <form className="login-card glass-panel" onSubmit={handleSubmit}>
                    <div className="brand">
                        <div className="brand-icon">FS</div>
                        <div>
                            <p className="brand-label">Welcome back</p>
                            <h2>Sign in to FinSight</h2>
                        </div>
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <div className="input-wrapper">
                            <Mail size={18} />
                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <div className="input-wrapper password-wrapper">
                            <Lock size={18} />
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
                            <Link to="/forgot-password" style={{ fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'none' }}>Forgot Password?</Link>
                        </div>
                    </div>
                    {error && <div className="error-message">{error}</div>}
                    <button className="btn-primary large" type="submit" disabled={submitting}>
                        {submitting ? 'Signing in...' : 'Access Dashboard'}
                        <ArrowRight size={18} />
                    </button>
                    <p className="helper-text">
                        Don't have an account? <Link to="/signup"><strong>Sign up</strong></Link>
                    </p>

                </form>
            </div>
        </div>
    );
};

export default Login;

