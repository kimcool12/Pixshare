import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePhoto } from '../context/PhotoContext';
import { FolderPlus, Folder, ArrowRight } from 'lucide-react';
import { useTheme } from '../App';

const Dashboard = () => {
    const { currentUser, createFolder, getMyFolders } = usePhoto();
    const { isDark } = useTheme();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');

    if (!currentUser) {
        return (
            <div style={{ paddingTop: '6rem', textAlign: 'center' }}>
                <p>Please login to view dashboard.</p>
                <Link to="/login" className="btn btn-primary" style={{ marginTop: '1rem' }}>Login</Link>
            </div>
        );
    }

    const myFolders = getMyFolders();

    const handleCreateFolder = (e) => {
        e.preventDefault();
        if (newFolderName.trim()) {
            createFolder(newFolderName);
            setNewFolderName('');
            setIsModalOpen(false);
        }
    };

    const totalFolders = myFolders.length;

    return (
        <div style={{ paddingTop: '6rem', minHeight: '100vh', paddingBottom: '3rem' }} className="container">
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '0.5rem' }}>
                    Welcome back, {currentUser.name}
                </h1>
                <p style={{ color: 'var(--color-text-light)' }}>
                    Here's what's happening in your gallery.
                </p>

                {/* Stats Cards */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem',
                    marginTop: '1.5rem', marginBottom: '2.5rem'
                }}>
                    <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Folders</div>
                        <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-primary)' }}>{totalFolders}</div>
                    </div>
                    {/* Placeholder for Total Photos if we can't get it easily yet */}
                    <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Account Type</div>
                        <div style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981' }}>Free</div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--color-text)' }}>Recent Folders</h2>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="btn btn-primary"
                    >
                        <FolderPlus size={20} />
                        New Folder
                    </button>
                </div>
            </div>

            {myFolders.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '4rem',
                    background: 'var(--color-bg)',
                    border: '2px dashed var(--color-text-light)',
                    borderRadius: '1rem',
                    opacity: 0.7
                }}>
                    <Folder size={48} style={{ color: 'var(--color-text-light)', marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>No folders yet</h3>
                    <p style={{ color: 'var(--color-text-light)' }}>Create your first folder to start uploading photos.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {myFolders.map(folder => (
                        <Link to={`/folder/${folder.id}`} key={folder.id} className="glass" style={{
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                            textDecoration: 'none',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            border: '1px solid rgba(255,255,255,0.1)',
                            boxShadow: 'var(--shadow-sm)'
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                            }}
                        >
                            <div style={{
                                width: '40px', height: '40px',
                                background: 'rgba(99, 102, 241, 0.1)',
                                borderRadius: '8px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--color-primary)'
                            }}>
                                <Folder size={20} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--color-text)', marginBottom: '0.25rem' }}>{folder.name}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-light)' }}>
                                    {new Date(folder.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: '500' }}>
                                View Folder <ArrowRight size={16} />
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {/* Simple Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
                    backdropFilter: 'blur(4px)'
                }}>
                    <div className="glass" style={{
                        padding: '2rem',
                        borderRadius: '1rem',
                        width: '90%',
                        maxWidth: '400px',
                        background: isDark ? '#1e293b' : 'white'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-text)' }}>Create New Folder</h2>
                        <form onSubmit={handleCreateFolder}>
                            <input
                                autoFocus
                                type="text"
                                placeholder="Folder Name (e.g., Summer Trip)"
                                value={newFolderName}
                                onChange={e => setNewFolderName(e.target.value)}
                                style={{
                                    width: '100%', padding: '0.75rem', borderRadius: '0.5rem',
                                    border: '1px solid var(--color-text-light)', marginBottom: '1.5rem',
                                    background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none'
                                }}
                            />
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-ghost">Cancel</button>
                                <button type="submit" className="btn btn-primary">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
