import React from 'react';

const About = () => {
    return (
        <section className="section about-section" style={{ backgroundColor: 'var(--color-bg)' }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>A Systems Thinker with Soul</h2>
                    <p className="lead" style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-sm)' }}>
                        Febury Hassan is a multidisciplinary creator, strategist, and experiential architect who designs environments, conversations, and moments that move people.
                    </p>
                    <p>
                        As the founder and creative force behind <strong>Febury Hassan Presents</strong>, she operates at the intersection of lifestyle, culture, wellness, and human connection. With a foundation rooted in healthcare operations and systems-based thinking, Febury brings a rare level of structure, precision, and execution to creative work.
                    </p>
                    <p>
                        Her professional background sharpened her ability to manage logistics, timelines, compliance, and people at scale. She applies that same operational rigor to every brand, event, and experience she builds, ensuring beauty never exists without strategy behind it.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
