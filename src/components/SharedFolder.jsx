import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePhoto } from '../context/PhotoContext';
import { Download, Share2, Grid } from 'lucide-react';

const SharedFolder = () => {
    const { id } = useParams();
    const { getFolderById, getFolderImages } = usePhoto();

    // With the current simulate context implementation, we can just fetch the data.
    // In a real backend, this would hit a public endpoint.
    const folder = getFolderById(id);
    const images = getFolderImages(id);

    if (!folder) return <div style={{ paddingTop: '6rem', textAlign: 'center' }}>Shared folder not found.</div>;

    const handleDownload = (url, name) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div style={{ paddingTop: '6rem', minHeight: '100vh', paddingBottom: '3rem' }} className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: '600', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Shared Gallery
                </p>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--color-text)', marginBottom: '1rem' }}>
                    {folder.name}
                </h1>
                <p style={{ color: 'var(--color-text-light)' }}>
                    {images.length} Photos • Hosted on PixShare
                </p>
            </div>

            {images.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <p>This folder is empty.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {images.map(img => (
                        <div key={img.id} style={{
                            borderRadius: '1rem', overflow: 'hidden', boxShadow: 'var(--shadow-md)',
                            background: 'var(--color-bg)', border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                            <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                                <img src={img.url} alt={img.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                />
                            </div>
                            <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '150px' }}>
                                    {img.name}
                                </span>
                                <button
                                    onClick={() => handleDownload(img.url, img.name)}
                                    className="btn btn-ghost"
                                    style={{ padding: '0.5rem' }}
                                    title="Download"
                                >
                                    <Download size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div style={{ marginTop: '4rem', textAlign: 'center', opacity: 0.7 }}>
                <Link to="/" style={{ fontSize: '0.9rem', color: 'var(--color-text)' }}>
                    Create your own free gallery at <span style={{ fontWeight: 'bold' }}>PixShare</span>
                </Link>
            </div>
        </div>
    );
};

export default SharedFolder;
