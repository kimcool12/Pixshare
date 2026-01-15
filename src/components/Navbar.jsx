import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useTheme } from '../App';
import { usePhoto } from '../context/PhotoContext';

const Navbar = () => {
    const { isDark, toggleTheme } = useTheme();
    const { currentUser, logout } = usePhoto();
    const navigate = useNavigate();

    const handleAuthAction = () => {
        if (currentUser) {
            navigate('/dashboard');
        } else {
            navigate('/login');
        }
    };

    return (
        <nav className="glass" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50 }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>
                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '700', fontSize: '1.25rem' }}>
                    <Logo />
                    {/* ... Same Logo Text ... */}
                    <span style={{
                        color: isDark ? '#f8fafc' : '#1e293b',
                        letterSpacing: '-0.02em',
                        fontSize: '1.35rem',
                        background: isDark ? 'linear-gradient(to right, #fff, #94a3b8)' : 'linear-gradient(to right, #1e293b, #475569)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>PixShare</span>
                </Link>

                {/* Right Section */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                        onClick={toggleTheme}
                        className="btn-ghost"
                        style={{ padding: '0.5rem', color: isDark ? '#f8fafc' : 'inherit' }}
                        aria-label="Toggle Dark Mode"
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    {currentUser ? (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="btn btn-primary"
                                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                            >
                                Dashboard
                            </button>
                            <button
                                onClick={() => navigate('/settings')}
                                className="btn btn-ghost"
                                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                            >
                                Settings
                            </button>
                            <button
                                onClick={() => { logout(); navigate('/'); }}
                                className="btn btn-outline"
                                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => navigate('/login')}
                            className="btn btn-primary"
                            style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                        >
                            Login
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
