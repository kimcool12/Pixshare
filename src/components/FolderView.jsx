import React, { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePhoto } from '../context/PhotoContext';
import { Upload, Share2, Trash2, ArrowLeft, Image as ImageIcon, X, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useTheme } from '../App';

const FolderView = () => {
    const { id } = useParams();
    const { getFolderById, getFolderImages, uploadImage, deleteImage, currentUser } = usePhoto();
    const { isDark } = useTheme();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const folder = getFolderById(id);
    const images = getFolderImages(id);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState('');
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    if (!folder) return <div style={{ paddingTop: '6rem', textAlign: 'center' }}>Folder not found.</div>;

    // Security check (Simulation)
    if (currentUser?.id !== folder.ownerId) {
        return <div style={{ paddingTop: '6rem', textAlign: 'center' }}>Access Denied.</div>;
    }

    const handleFileChange = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        setUploading(true);
        setMessage('');

        // Simulate upload delay per file
        let successCount = 0;

        for (const file of files) {
            // Check limits first
            if (images.length + successCount >= 900) {
                setMessage('Limit reached: Cannot upload more than 900 images.');
                break;
            }

            // Create fake URL for local preview (persist logic handled in global context slightly diff in real app)
            // Ideally we'd convert to Base64 to store in LocalStorage, but storage limits apply.
            // For simulation, we'll use a placeholder or Blob URL (Blob URL dies on refresh).
            // Let's use a placeholder service for stability OR base64 small images.
            // Using a mock URL for reliability in this demo context.

            const reader = new FileReader();
            reader.readAsDataURL(file);

            await new Promise(resolve => {
                reader.onloadend = () => {
                    const result = uploadImage(id, reader.result, file.name);
                    if (result.success) successCount++;
                    else setMessage(result.message);
                    resolve();
                };
            });
        }

        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const copyShareLink = () => {
        const link = `${window.location.origin}/share/${id}`;
        navigator.clipboard.writeText(link);
        setMessage('Public link copied to clipboard!');
        setTimeout(() => setMessage(''), 3000);
    };

    // --- Navigation Logic ---
    const handlePrev = (e) => {
        e?.stopPropagation();
        setSelectedImageIndex(prev => (prev > 0 ? prev - 1 : images.length - 1));
    };

    const handleNext = (e) => {
        e?.stopPropagation();
        setSelectedImageIndex(prev => (prev < images.length - 1 ? prev + 1 : 0));
    };

    const handleKeyDown = (e) => {
        if (selectedImageIndex === null) return;
        if (e.key === 'ArrowLeft') handlePrev();
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'Escape') setSelectedImageIndex(null);
    };

    React.useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedImageIndex, images.length]);

    // --- Swipe Logic ---
    const minSwipeDistance = 50;
    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };
    const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;
        if (isLeftSwipe) handleNext();
        if (isRightSwipe) handlePrev();
    };

    // --- Actions ---
    const handleDownload = async () => {
        if (selectedImageIndex === null) return;
        const img = images[selectedImageIndex];
        try {
            const response = await fetch(img.url);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = img.name || `photo-${img.id}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            // Fallback for simple direct links if fetch fails (CORS etc)
            const link = document.createElement('a');
            link.href = img.url;
            link.download = img.name || `photo-${img.id}.jpg`;
            link.target = "_blank";
            link.click();
        }
    };

    const handleDeleteCurrent = () => {
        if (selectedImageIndex === null) return;
        const img = images[selectedImageIndex];
        if (window.confirm('Are you sure you want to delete this photo?')) {
            deleteImage(img.id);
            if (images.length === 1) {
                setSelectedImageIndex(null);
            } else if (selectedImageIndex >= images.length - 1) {
                setSelectedImageIndex(images.length - 2);
            }
            // else stay on same index (which becomes the next photo)
        }
    };

    return (
        <div style={{ paddingTop: '6rem', minHeight: '100vh', paddingBottom: '3rem' }} className="container">
            <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-light)', marginBottom: '1rem' }}>
                <ArrowLeft size={18} /> Back to Dashboard
            </Link>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '0.25rem' }}>
                        {folder.name}
                    </h1>
                    <p style={{ color: 'var(--color-text-light)' }}>
                        {images.length} / 900 images
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={copyShareLink} className="btn btn-outline">
                        <Share2 size={18} /> Share
                    </button>
                    <button onClick={() => fileInputRef.current.click()} className="btn btn-primary" disabled={uploading || images.length >= 900}>
                        <Upload size={18} /> {uploading ? 'Uploading...' : 'Upload Photos'}
                    </button>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        onChange={handleFileChange}
                    />
                </div>
            </div>

            {message && (
                <div style={{
                    padding: '1rem', marginBottom: '1.5rem', borderRadius: '0.5rem',
                    background: message.includes('Limit') ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
                    color: message.includes('Limit') ? '#ef4444' : '#10b981',
                    display: 'flex', justifyContent: 'center'
                }}>
                    {message}
                </div>
            )}

            {images.length === 0 ? (
                <div style={{
                    textAlign: 'center', padding: '4rem',
                    background: 'var(--color-bg)', border: '2px dashed var(--color-text-light)', borderRadius: '1rem', opacity: 0.7
                }}>
                    <ImageIcon size={48} style={{ color: 'var(--color-text-light)', marginBottom: '1rem' }} />
                    <p>No photos yet. Click Upload to add some memories.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '1rem'
                }}>
                    {images.map((img, index) => (
                        <div
                            key={img.id}
                            className="glass"
                            style={{
                                position: 'relative', borderRadius: '0.75rem', overflow: 'hidden', aspectRatio: '1/1',
                                border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer'
                            }}
                            onClick={() => setSelectedImageIndex(index)}
                        >
                            <img src={img.url} alt={img.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    ))}
                </div>
            )}

            {/* --- Image Viewer Modal --- */}
            {selectedImageIndex !== null && images[selectedImageIndex] && (
                <div
                    style={{
                        position: 'fixed', inset: 0, zIndex: 1000,
                        backgroundColor: 'rgba(0, 0, 0, 0.95)',
                        backdropFilter: 'blur(10px)',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                    }}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                >
                    {/* Top Controls */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, padding: '1.5rem',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        color: 'white', zIndex: 10
                    }}>
                        <div style={{ marginLeft: '1rem' }}>
                            {selectedImageIndex + 1} / {images.length}
                        </div>
                        <button
                            onClick={() => setSelectedImageIndex(null)}
                            className="btn btn-ghost"
                            style={{ color: 'white', borderRadius: '50%', padding: '0.5rem' }}
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Main Image */}
                    <div style={{
                        flex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        position: 'relative', overflow: 'hidden', padding: '1rem' // prevent overlap with controls
                    }}>
                        {/* Left Arrow (Desktop) */}
                        <button
                            onClick={handlePrev}
                            className="btn-nav"
                            style={{
                                position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                                background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white',
                                borderRadius: '50%', padding: '1rem', cursor: 'pointer', zIndex: 20,
                                display: window.innerWidth > 768 ? 'flex' : 'none' // Hide on mobile (use swipe)
                            }}
                        >
                            <ChevronLeft size={32} />
                        </button>

                        <img
                            src={images[selectedImageIndex].url}
                            alt={images[selectedImageIndex].name}
                            style={{
                                maxHeight: '80vh', maxWidth: '100%', objectFit: 'contain',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                            }}
                        />

                        {/* Right Arrow (Desktop) */}
                        <button
                            onClick={handleNext}
                            className="btn-nav"
                            style={{
                                position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)',
                                background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white',
                                borderRadius: '50%', padding: '1rem', cursor: 'pointer', zIndex: 20,
                                display: window.innerWidth > 768 ? 'flex' : 'none'
                            }}
                        >
                            <ChevronRight size={32} />
                        </button>
                    </div>

                    {/* Bottom Controls */}
                    <div style={{
                        padding: '1.5rem', width: '100%',
                        display: 'flex', justifyContent: 'center', gap: '2rem',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
                    }}>
                        <button
                            onClick={handleDownload}
                            className="btn"
                            style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem',
                                color: 'white', background: 'transparent', border: 'none', fontSize: '0.8rem'
                            }}
                        >
                            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                                <Download size={20} />
                            </div>
                            Download
                        </button>

                        <button
                            onClick={handleDeleteCurrent}
                            className="btn"
                            style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem',
                                color: '#ef4444', background: 'transparent', border: 'none', fontSize: '0.8rem'
                            }}
                        >
                            <div style={{ background: 'rgba(239,68,68,0.1)', padding: '0.75rem', borderRadius: '50%' }}>
                                <Trash2 size={20} />
                            </div>
                            Delete
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FolderView;
