import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '2rem 0 3rem',
            textAlign: 'center',
            color: 'var(--color-text-light)',
            borderTop: '1px solid rgba(226, 232, 240, 0.2)'
        }}>
            <div className="container">
                <p>© 2025 PixShare. Built with love for photographers and event organizers.</p>
            </div>
        </footer>
    );
};

export default Footer;
