import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { forgotPasswordRequest, resetPasswordRequest } from '../services/api';
import './Login.css';

const ForgotPassword: React.FC = () => {
    const navigate = useNavigate();

    const [step, setStep] = useState<1 | 2>(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [infoMessage, setInfoMessage] = useState('');

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setInfoMessage('');
        setSubmitting(true);
        try {
            const response = await forgotPasswordRequest(email);
            setStep(2);
            setInfoMessage(response.message);
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to send verification code.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await resetPasswordRequest({ email, otp, newPassword });
            navigate('/login', { state: { message: 'Password reset successfully. Please login.' } });
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to reset password.');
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
                        <ShieldCheck size={16} />
                        Account Recovery
                    </div>
                    <h1>Secure Password Reset</h1>
                    <p>Don't worry, it happens to the best of us. We'll help you get back into your account in no time.</p>
                </div>
            </div>
            <div className="login-form-container">
                {step === 1 ? (
                    <form className="login-card glass-panel" onSubmit={handleSendOtp}>
                        <Link to="/login" className="back-button" style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', textDecoration: 'none' }}>
                            <ArrowLeft size={16} /> Back to Login
                        </Link>

                        <div className="brand">
                            <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                                <KeyRound size={24} color="white" />
                            </div>
                            <div>
                                <p className="brand-label">Recovery</p>
                                <h2>Forgot Password?</h2>
                            </div>
                        </div>

                        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
                            Enter your email address and we'll send you a verification code to reset your password.
                        </p>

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

                        {error && <div className="error-message">{error}</div>}

                        <button className="btn-primary large" type="submit" disabled={submitting}>
                            {submitting ? 'Sending Code...' : 'Send Verification Code'}
                            <ArrowRight size={18} />
                        </button>
                    </form>
                ) : (
                    <form className="login-card glass-panel" onSubmit={handleResetPassword}>
                        <button
                            type="button"
                            className="back-button"
                            onClick={() => setStep(1)}
                            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}
                        >
                            <ArrowLeft size={16} /> Back
                        </button>

                        <div className="brand">
                            <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                                <KeyRound size={24} color="white" />
                            </div>
                            <div>
                                <p className="brand-label">Step 2 of 2</p>
                                <h2>Reset Password</h2>
                            </div>
                        </div>

                        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
                            We sent a code to <strong>{email}</strong>.
                            <br />
                            <small>(Check server terminal for link)</small>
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

                        <div className="input-group">
                            <label htmlFor="newPassword">New Password</label>
                            <div className="input-wrapper password-wrapper">
                                <Lock size={18} />
                                <input
                                    id="newPassword"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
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
                        {infoMessage && <div className="info-message" style={{ color: '#38bdf8', background: 'rgba(56, 189, 248, 0.1)', padding: '0.75rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.9rem' }}>{infoMessage}</div>}

                        <button className="btn-primary large" type="submit" disabled={submitting}>
                            {submitting ? 'Resetting...' : 'Reset Password'}
                            <ArrowRight size={18} />
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ForgotPassword;
