import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Shield, User, ArrowLeft, KeyRound } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Signup: React.FC = () => {
    const { initSignup, completeSignup } = useAuth();
    const navigate = useNavigate();

    const [step, setStep] = useState<1 | 2>(1);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [infoMessage, setInfoMessage] = useState('');

    const handleInitSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setInfoMessage('');
        setSubmitting(true);
        try {
            await initSignup(email);
            setStep(2);
            setInfoMessage('Verification code sent to your email.');
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to send verification code.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleCompleteSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await completeSignup(name, email, password, otp);
            navigate('/', { replace: true });
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Invalid code or registration failed.');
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
                    <h1>Join the financial revolution</h1>
                    <p>Create your account to start tracking, planning, and growing your wealth today.</p>
                    <ul>
                        <li>✨ Unified income, expenses & saving goals</li>
                        <li>🔐 Enterprise-grade security with JWT & HTTPS-ready APIs</li>
                        <li>⚡ Real-time progress tracking and budgeting alerts</li>
                    </ul>
                </div>
            </div>
            <div className="login-form-container">
                {step === 1 ? (
                    <form className="login-card glass-panel" onSubmit={handleInitSignup}>
                        <div className="brand">
                            <div className="brand-icon">FS</div>
                            <div>
                                <p className="brand-label">Get started</p>
                                <h2>Create your account</h2>
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="name">Full Name</label>
                            <div className="input-wrapper">
                                <User size={18} />
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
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
                                    minLength={6}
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
                        </div>

                        {error && <div className="error-message">{error}</div>}

                        <button className="btn-primary large" type="submit" disabled={submitting}>
                            {submitting ? 'Sending Code...' : 'Next: Verify Email'}
                            <ArrowRight size={18} />
                        </button>

                        <p className="helper-text">
                            Already have an account? <Link to="/login"><strong>Sign in</strong></Link>
                        </p>
                    </form>
                ) : (
                    <form className="login-card glass-panel" onSubmit={handleCompleteSignup}>
                        <button
                            type="button"
                            className="back-button"
                            onClick={() => setStep(1)}
                            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}
                        >
                            <ArrowLeft size={16} /> Back
                        </button>

                        <div className="brand">
                            <div className="brand-icon">FS</div>
                            <div>
                                <p className="brand-label">Step 2 of 2</p>
                                <h2>Verify Email</h2>
                            </div>
                        </div>

                        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
                            We sent a 6-digit code to <strong>{email}</strong>.
                            <br />
                            <small>(Check the server terminal for the Ethereal Email link)</small>
                        </p>

                        <div className="input-group">
                            <label htmlFor="otp">Verification Code</label>
                            <div className="input-wrapper">
                                <KeyRound size={18} />
                                <input
                                    id="otp"
                                    type="text"
                                    placeholder="123456"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    required
                                    maxLength={6}
                                    style={{ letterSpacing: '0.5em', fontWeight: 'bold' }}
                                />
                            </div>
                        </div>

                        {error && <div className="error-message">{error}</div>}
                        {infoMessage && <div className="info-message" style={{ color: '#38bdf8', background: 'rgba(56, 189, 248, 0.1)', padding: '0.75rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.9rem' }}>{infoMessage}</div>}

                        <button className="btn-primary large" type="submit" disabled={submitting}>
                            {submitting ? 'Verifying...' : 'Create Account'}
                            <ArrowRight size={18} />
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Signup;
