import React from 'react';

const Portfolio = () => {
    const brands = [
        { title: "The Peach Society", category: "Brand" },
        { title: "Brunch & Beauties", category: "Event Series" },
        { title: "Atlanta Rooftop Tours", category: "Experience" }
    ];

    const relations = [
        { title: "Would You Marry You?", category: "Personal Development" },
        { title: "30 Days to a Healthy Relationship", category: "Guide" },
        { title: "Singles Remix", category: "Event" },
        { title: "Sex, Shenanigans, & Debauchery", category: "Card Game" }
    ];

    const itemStyle = {
        backgroundColor: 'var(--color-surface)',
        padding: 'var(--spacing-md)',
        borderRadius: 'var(--radius-md)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        transition: 'transform var(--transition-fast)'
    };

    return (
        <section className="section portfolio-section" style={{ backgroundColor: 'var(--color-primary-light)' }}>
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>The Ecosystem</h2>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-md)', borderBottom: '2px solid var(--color-primary)', display: 'inline-block' }}>Brands & Platforms</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-md)' }}>
                        {brands.map((item, index) => (
                            <div key={index} style={itemStyle}>
                                <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{item.category}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 style={{ marginBottom: 'var(--spacing-md)', borderBottom: '2px solid var(--color-primary)', display: 'inline-block' }}>Relationship & Development</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-md)' }}>
                        {relations.map((item, index) => (
                            <div key={index} style={itemStyle}>
                                <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{item.category}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Portfolio;
