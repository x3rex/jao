import React from 'react';
import type { Destination } from '../data/destinations';

interface DestinationCardProps {
    destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
    return (
        <div className="glass-panel" style={{
            overflow: 'hidden',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            cursor: 'pointer'
        }}
        onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
        }}
        onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
        }}
        >
            <div style={{
                height: '240px',
                overflow: 'hidden',
                position: 'relative'
            }}>
                <img
                    src={destination.imageUrl}
                    alt={destination.title}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                />
                <div style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    background: 'rgba(40, 75, 99, 0.85)',
                    backdropFilter: 'blur(8px)',
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: '#ffffff'
                }}>
                    {destination.location}
                </div>
            </div>

            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px' }}>{destination.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px', flex: 1 }}>
                    {destination.description}
                </p>

                <a
                    href={destination.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                >
                    View Details
                </a>
            </div>
        </div>
    );
};
