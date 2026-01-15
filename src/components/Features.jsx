import React from 'react';
import { FolderHeart, Share2, Download } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
    <div style={{
        background: 'var(--color-bg)',
        padding: '2rem',
        borderRadius: '1rem',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--color-text-light)',
        borderColor: 'rgba(226, 232, 240, 0.2)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'default'
    }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        }}
    >
        <div style={{
            width: '48px', height: '48px',
            background: 'rgba(99, 102, 241, 0.1)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '1.5rem',
            color: 'var(--color-primary)'
        }}>
            <Icon size={24} />
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem', color: 'var(--color-text)' }}>
            {title}
        </h3>
        <p style={{ color: 'var(--color-text-light)', lineHeight: '1.6' }}>
            {description}
        </p>
    </div>
);

const Features = () => {
    const features = [
        {
            icon: FolderHeart,
            title: "Organize with Folders",
            description: "Keep your memories structured. Create unlimited folders for different events, trips, or categories."
        },
        {
            icon: Share2,
            title: "Share Instantly",
            description: "Generate public links for any folder or image. Perfect for sharing event galleries with guests."
        },
        {
            icon: Download,
            title: "Download Easily",
            description: "Let your guests download their favorite shots. Enable single photo or full gallery zip downloads."
        }
    ];

    return (
        <section style={{ padding: '5rem 0' }}>
            <div className="container">
                <div className="grid-cols-3">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
