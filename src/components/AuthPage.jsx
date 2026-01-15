import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePhoto } from '../context/PhotoContext';
import Logo from './Logo';

const AuthPage = ({ type }) => {
    const isLogin = type === 'login';
    const navigate = useNavigate();
    const { login, signup } = usePhoto();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Form State
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        setTimeout(() => {
            const result = isLogin
                ? login(email, password)
                : signup(name, email, password);

            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.message);
                setLoading(false);
            }
        }, 800);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            background: 'var(--color-bg)'
        }}>
            <div className="glass" style={{
                padding: '3rem',
                borderRadius: '1.5rem',
                width: '100%',
                maxWidth: '420px',
                boxShadow: 'var(--shadow-xl)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-block', marginBottom: '1rem' }}>
                        <Logo />
                    </div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '0.5rem' }}>
                        {isLogin ? 'Welcome Back' : 'Create an Account'}
                    </h2>
                    <p style={{ color: 'var(--color-text-light)' }}>
                        {isLogin ? 'Enter your details to access your photos.' : 'Start sharing your moments beautifully.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {error && <div style={{ color: '#ef4444', textAlign: 'center', fontSize: '0.9rem', background: 'rgba(239,68,68,0.1)', padding: '0.5rem', borderRadius: '0.5rem' }}>{error}</div>}

                    {!isLogin && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--color-text)' }}>Full Name</label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={{
                                    padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--color-text-light)', opacity: 0.8,
                                    background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                                }} />
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--color-text)' }}>Email Address</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--color-text-light)', opacity: 0.8,
                                background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                            }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--color-text)' }}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--color-text-light)', opacity: 0.8,
                                background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                            }} />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', justifyContent: 'center' }} disabled={loading}>
                        {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--color-text-light)' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <Link to={isLogin ? '/signup' : '/login'} style={{ color: 'var(--color-primary)', fontWeight: '600' }}>
                        {isLogin ? 'Sign Up' : 'Login'}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
