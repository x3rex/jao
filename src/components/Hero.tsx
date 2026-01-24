import React from 'react';
import { SearchBar } from './SearchBar';
import { PlaneIcon } from './Icons';


export const Hero: React.FC = () => {
    return (
        <section style={{
            minHeight: '85vh',
            padding: '120px 0 60px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center'
            }}>
                {/* Left Content */}
                <div style={{ textAlign: 'left' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '6px 16px',
                        background: 'var(--color-surface)',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        color: 'var(--color-primary)',
                        marginBottom: '24px'
                    }}>
                        Book Now
                    </div>
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: 800,
                        marginBottom: '24px',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.1,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px'
                    }}>
                        <span>Let's Enjoy Your Trip</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            With <span style={{ color: 'var(--color-primary)' }}>jao</span>
                            <PlaneIcon size={48} color="var(--color-primary)" />
                        </span>
                    </h1>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: '32px',
                        lineHeight: 1.6
                    }}>
                        Discover the hidden gems of Bangladesh. From the hills of Bandarban to the serene beaches of Chittagong, explore breathtaking destinations with your loved ones at the best prices.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                        <button className="btn btn-primary" style={{ padding: '14px 36px' }}>
                            Start Now
                        </button>
                    </div>

                    <SearchBar />
                </div>

                {/* Right Side - Circular Overlapping Images */}
                <div style={{ position: 'relative', height: '500px' }}>
                    {/* Large circle - Mountain */}
                    <div style={{
                        position: 'absolute',
                        top: '0',
                        left: '0',
                        width: '320px',
                        height: '320px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '4px solid var(--color-bg)',
                        boxShadow: '0 12px 35px rgba(60, 110, 113, 0.2)'
                    }}>
                        <img
                            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop"
                            alt="Mountain landscape"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    {/* Medium circle - Resort/Pool */}
                    <div style={{
                        position: 'absolute',
                        bottom: '120px',
                        left: '80px',
                        width: '250px',
                        height: '250px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '4px solid var(--color-bg)',
                        boxShadow: '0 12px 35px rgba(40, 75, 99, 0.25)',
                        zIndex: 2
                    }}>
                        <img
                            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=400&fit=crop"
                            alt="Resort pool"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    {/* Decorative gradient circle */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle, rgba(60, 110, 113, 0.12) 0%, transparent 70%)',
                        zIndex: -1,
                        pointerEvents: 'none'
                    }} />
                </div>
            </div>
        </section>
    );
};
