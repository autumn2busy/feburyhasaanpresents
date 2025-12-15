import React from 'react';

const Hero = () => {
    return (
        <section className="section hero-section" style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="container">
                <h2 style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 'var(--spacing-md)', fontWeight: '400' }}>Founder, Creative Director & Experiential Architect</h2>
                <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: '1.1', marginBottom: 'var(--spacing-md)', color: 'var(--color-primary)' }}>
                    Febury Hassan<br />Presents
                </h1>
                <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', marginBottom: 'var(--spacing-lg)' }}>
                    Environments, conversations, and moments that move people.
                </p>
                <button className="btn">Explore the Ecosystem</button>
            </div>
        </section>
    );
};

export default Hero;
