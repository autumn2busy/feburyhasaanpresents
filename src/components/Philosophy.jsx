import React from 'react';

const Philosophy = () => {
    return (
        <section className="section philosophy-section" style={{ backgroundColor: 'var(--color-bg)', padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-lg)', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Design from the Inside Out</h2>
                        <p>
                            Her work in event curation goes far beyond aesthetics. Febury designs experiences from the inside out. She conceptualizes themes, develops run-of-show timelines, manages vendor strategy, creates guest flow, directs brand voice, oversees content capture, and ensures every touchpoint aligns with the intended emotional outcome.
                        </p>
                        <p>
                            Whether it’s an intimate brunch, a rooftop experience, a wellness-forward gathering, or a large-scale social event, her experiences are known for feeling <strong>intentional, elevated, and deeply human</strong>.
                        </p>
                    </div>
                    <div style={{ backgroundColor: 'var(--color-secondary)', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-lg)', color: 'var(--color-text-main)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>The Signature Approach</h3>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>✓ Thoughtfully Curated</li>
                            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>✓ Culturally Aware</li>
                            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>✓ Emotionally Intelligent</li>
                            <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>✓ Unapologetically Engaging</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Philosophy;
