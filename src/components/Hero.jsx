import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Hero = () => {
    return (
        <section style={{
            paddingTop: '8rem',
            paddingBottom: '5rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background decorations - optional blobs */}
            <div style={{
                position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
                width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, rgba(248,250,252,0) 70%)',
                zIndex: -1, pointerEvents: 'none'
            }}></div>

            <div className="container">
                {/* Floating Icon Animation */}
                <div style={{
                    display: 'inline-flex',
                    marginBottom: '2rem',
                    animation: 'float 6s ease-in-out infinite'
                }}>
                    <div style={{
                        background: 'var(--color-bg)',
                        padding: '1.5rem',
                        borderRadius: '1.5rem',
                        boxShadow: 'var(--shadow-lg)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        transform: 'scale(1.5)'
                    }}>
                        <Logo />
                    </div>
                </div>

                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    letterSpacing: '-0.02em',
                    marginBottom: '1.5rem',
                    color: 'var(--color-text)'
                }}>
                    Share Event Photos <br />
                    <span className="text-gradient">Beautifully</span>
                </h1>

                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--color-text-light)',
                    maxWidth: '600px',
                    margin: '0 auto 2.5rem',
                    lineHeight: '1.6'
                }}>
                    The modern way to organize, host, and share event photos. Create folders, upload images, and share public links instantly.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/signup" className="btn btn-primary">
                        Get Started Free
                        <ArrowRight size={18} />
                    </Link>
                    <Link to="/login" className="btn btn-outline">
                        Login
                    </Link>
                </div>
            </div>

            {/* Animation Styles */}
            <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
        </section>
    );
};

export default Hero;
