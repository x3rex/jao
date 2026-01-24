import React, { useState } from 'react';
import { PlaneIcon } from './Icons';
import { AnimatedBird } from './AnimatedBird';

export const ComingSoon: React.FC = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Email submitted:', email);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div id="main-container" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            padding: '20px'
        }}>
            {/* Animated Bird */}
            <AnimatedBird />

            {/* Background gradient */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '800px',
                height: '800px',
                background: 'radial-gradient(circle, rgba(60, 110, 113, 0.08) 0%, transparent 70%)',
                zIndex: -1,
                pointerEvents: 'none'
            }} />

            {/* Content */}
            <div style={{
                textAlign: 'center',
                maxWidth: '600px',
                width: '100%'
            }}>
                {/* Logo */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    marginBottom: '48px'
                }} id="perch-logo">
                    <PlaneIcon size={56} color="var(--color-primary)" />
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        color: 'var(--color-text)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1
                    }}>
                        jao
                    </h1>
                </div>

                {/* Intro Text */}
                <p style={{
                    fontSize: '1.3rem',
                    color: 'var(--color-text)',
                    marginBottom: '12px',
                    fontWeight: 500,
                    lineHeight: 1.6
                }}>
                    হ্যাঁ ভাই<br />
                    ডোমেইনটা আমিই কিনেছি।
                </p>

                {/* Main Message */}
                <h2 id="perch-title" style={{
                    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                    fontWeight: 800,
                    color: 'var(--color-primary)',
                    marginBottom: '32px',
                    marginTop: '48px',
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em'
                }}>
                    "যাও" আসছে...
                </h2>

                {/* Description */}
                <div style={{
                    fontSize: '1.4rem',
                    color: 'var(--color-text)',
                    marginBottom: '48px',
                    lineHeight: 1.8,
                    fontWeight: 500
                }}>
                    <p style={{ marginBottom: '8px' }}>এখন না।</p>
                    <p style={{ marginBottom: '8px' }}>ঈদের পরে।</p>
                    <p style={{ color: 'var(--color-primary)', fontWeight: 600 }}>কোন ঈদ সেটা পরে জানাবো।</p>
                </div>

                {/* Email Subscription */}
                <form onSubmit={handleSubmit} style={{ marginBottom: '48px' }}>
                    <div style={{
                        display: 'flex',
                        gap: '12px',
                        maxWidth: '500px',
                        margin: '0 auto',
                        flexWrap: 'wrap',
                        justifyContent: 'center'
                    }}>
                        <input
                            type="email"
                            placeholder="ইমেইল দিয়ে লাভ নাই"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="coming-soon-email"
                            style={{
                                flex: '1 1 280px',
                                padding: '16px 24px',
                                borderRadius: '50px',
                                border: '2px solid var(--color-border)',
                                fontSize: '0.95rem',
                                outline: 'none',
                                background: 'var(--color-bg)',
                                color: 'var(--color-text)',
                                transition: 'all 0.3s ease',
                                fontFamily: 'var(--font-main)'
                            }}
                            onFocus={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color-primary)';
                            }}
                            onBlur={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color-border)';
                            }}
                        />
                        <button
                            type="submit"
                            disabled={submitted}
                            style={{
                                padding: '16px 36px',
                                borderRadius: '50px',
                                border: 'none',
                                background: submitted ? 'var(--color-accent)' : 'var(--color-primary)',
                                color: 'white',
                                fontSize: '0.95rem',
                                fontWeight: 600,
                                cursor: submitted ? 'default' : 'pointer',
                                transition: 'all 0.3s ease',
                                fontFamily: 'var(--font-main)',
                                boxShadow: '0 6px 20px rgba(60, 110, 113, 0.25)'
                            }}
                            onMouseOver={(e) => {
                                if (!submitted) {
                                    e.currentTarget.style.background = 'var(--color-primary-hover)';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(60, 110, 113, 0.35)';
                                }
                            }}
                            onMouseOut={(e) => {
                                if (!submitted) {
                                    e.currentTarget.style.background = 'var(--color-primary)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(60, 110, 113, 0.25)';
                                }
                            }}
                        >
                            {submitted ? 'ধন্যবাদ!' : 'বাটন কাজ করে না'}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
};
