import React from 'react';

export const Statistics: React.FC = () => {
    const stats = [
        { value: '10M+', label: 'Happy Travellers' },
        { value: '100', label: 'Destinations' },
        { value: '5k+', label: 'Hotels' },
        { value: '16', label: 'Years Experience' }
    ];

    return (
        <section className="container" style={{ margin: '80px auto' }}>
            <div className="glass-panel" style={{
                padding: '60px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '40px',
                textAlign: 'center'
            }}>
                {stats.map((stat, index) => (
                    <div key={index}>
                        <div style={{
                            fontSize: '2.5rem',
                            fontWeight: 800,
                            color: 'var(--color-primary)',
                            marginBottom: '8px'
                        }}>
                            {stat.value}
                        </div>
                        <div style={{
                            fontSize: '1rem',
                            color: 'var(--color-text-muted)',
                            fontWeight: 500
                        }}>
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
