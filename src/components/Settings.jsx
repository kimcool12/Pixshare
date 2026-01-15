import React, { useState } from 'react';
import { usePhoto } from '../context/PhotoContext';
import { useTheme } from '../App';
import { User, Mail, Lock, Moon, Sun, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
    const { currentUser, updateUserProfile } = usePhoto();
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        currentPassword: '',
        newPassword: ''
    });
    const [message, setMessage] = useState('');

    React.useEffect(() => {
        if (!currentUser) navigate('/login');
    }, [currentUser, navigate]);

    if (!currentUser) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');

        // Basic validation
        if (!formData.name || !formData.email) {
            setMessage({ type: 'error', text: 'Name and Email are required.' });
            return;
        }

        // In a real app, verify current password before changing it
        const updates = {
            name: formData.name,
            email: formData.email
        };

        if (formData.newPassword) {
            updates.password = formData.newPassword;
        }

        const result = updateUserProfile(currentUser.id, updates);
        if (result.success) {
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '' }));
        } else {
            setMessage({ type: 'error', text: 'Failed to update user.' });
        }
    };

    return (
        <div style={{ paddingTop: '6rem', minHeight: '100vh', paddingBottom: '3rem' }} className="container">
            <h1 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '2rem' }}>
                Account Settings
            </h1>

            <div className="glass" style={{
                maxWidth: '600px',
                padding: '2rem',
                borderRadius: '1rem',
                border: '1px solid rgba(255,255,255,0.1)'
            }}>
                {message && (
                    <div style={{
                        padding: '1rem', marginBottom: '1.5rem', borderRadius: '0.5rem',
                        background: message.type === 'error' ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
                        color: message.type === 'error' ? '#ef4444' : '#10b981'
                    }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Personal Info */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={18} /> Personal Information
                        </h2>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', color: 'var(--color-text-light)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Full Name</label>
                            <input
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                style={{
                                    width: '100%', padding: '0.75rem', borderRadius: '0.5rem',
                                    border: '1px solid var(--color-text-light)',
                                    background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', color: 'var(--color-text-light)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%', padding: '0.75rem', paddingLeft: '2.5rem', borderRadius: '0.5rem',
                                        border: '1px solid var(--color-text-light)',
                                        background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Security */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Lock size={18} /> Security
                        </h2>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', color: 'var(--color-text-light)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>New Password</label>
                            <input
                                name="newPassword"
                                type="password"
                                placeholder="Leave blank to keep current"
                                value={formData.newPassword}
                                onChange={handleChange}
                                style={{
                                    width: '100%', padding: '0.75rem', borderRadius: '0.5rem',
                                    border: '1px solid var(--color-text-light)',
                                    background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    {/* Preferences */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-text)', marginBottom: '1rem' }}>Appearance</h2>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                {isDark ? <Moon size={20} /> : <Sun size={20} />}
                                <span style={{ color: 'var(--color-text)' }}>Dark Mode</span>
                            </div>
                            <button
                                type="button"
                                onClick={toggleTheme}
                                className={`btn ${isDark ? 'btn-primary' : 'btn-outline'}`}
                                style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                            >
                                {isDark ? 'On' : 'Off'}
                            </button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Save size={18} /> Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Settings;
