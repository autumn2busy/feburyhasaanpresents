import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: 'var(--spacing-xl) 0', textAlign: 'center' }}>
            <div className="container">
                <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)', color: 'white' }}>Febury Hassan Presents</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', marginBottom: 'var(--spacing-lg)', fontSize: '1.1rem' }}>
                    It is a creative ecosystem where lifestyle, conversation, community, and experience meet with purpose. Everything Febury builds is designed to leave people feeling seen, inspired, and more connected to themselves and each other.
                </p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: 'var(--spacing-md)', marginTop: 'var(--spacing-lg)' }}>
                    <p style={{ fontStyle: 'italic', fontSize: '1.25rem' }}>
                        This is where vision meets execution.<br />
                        This is where culture meets care.<br />
                        This is Febury Hassan Presents.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
