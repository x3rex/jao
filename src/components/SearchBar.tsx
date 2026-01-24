import React, { useState } from 'react';
import { SearchIcon } from './Icons';

interface SearchFormData {
    location: string;
    date: string;
    guests: number;
}

export const SearchBar: React.FC = () => {
    const [formData, setFormData] = useState<SearchFormData>({
        location: '',
        date: '',
        guests: 1
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Search submitted:', formData);
        // Add your search logic here
    };

    const handleInputChange = (field: keyof SearchFormData, value: string | number) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{
                display: 'flex',
                padding: '16px',
                gap: '0',
                margin: '48px 0 0 0',
                flexWrap: 'wrap',
                alignItems: 'center',
                maxWidth: '680px',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(60, 110, 113, 0.1)',
                borderRadius: '60px',
                boxShadow: '0 10px 40px rgba(60, 110, 113, 0.15), 0 4px 12px rgba(60, 110, 113, 0.08)'
            }}>
                {/* Location Input */}
                <div style={{
                    flex: '1 1 180px',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 20px',
                    minWidth: '180px'
                }}>
                    <label style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--color-text-muted)',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.8px'
                    }}>
                        Location
                    </label>
                    <input
                        type="text"
                        placeholder="Where to?"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text)',
                            fontSize: '0.9rem',
                            outline: 'none',
                            width: '100%',
                            fontWeight: 400
                        }}
                    />
                </div>

                <div style={{ width: '1px', height: '40px', background: 'rgba(60, 110, 113, 0.15)' }} />

                {/* Date Input */}
                <div style={{
                    flex: '1 1 160px',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 20px',
                    minWidth: '160px'
                }}>
                    <label style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--color-text-muted)',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.8px'
                    }}>
                        Date
                    </label>
                    <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text)',
                            fontSize: '0.9rem',
                            outline: 'none',
                            width: '100%',
                            fontWeight: 400,
                            cursor: 'pointer',
                            colorScheme: 'light'
                        }}
                    />
                </div>

                <div style={{ width: '1px', height: '40px', background: 'rgba(60, 110, 113, 0.15)' }} />

                {/* Guests Dropdown */}
                <div style={{
                    flex: '0 1 140px',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 20px',
                    minWidth: '140px'
                }}>
                    <label style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--color-text-muted)',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.8px'
                    }}>
                        Guests
                    </label>
                    <select
                        value={formData.guests}
                        onChange={(e) => handleInputChange('guests', parseInt(e.target.value))}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text)',
                            fontSize: '0.9rem',
                            outline: 'none',
                            width: '100%',
                            cursor: 'pointer',
                            fontWeight: 400,
                            WebkitAppearance: 'none',
                            MozAppearance: 'none',
                            appearance: 'none',
                            paddingRight: '20px',
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%236b7280' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right center'
                        }}
                    >
                        <option value="1">1 Person</option>
                        <option value="2">2 Persons</option>
                        <option value="3">3 Persons</option>
                        <option value="4">4 Persons</option>
                        <option value="5">5+ Persons</option>
                    </select>
                </div>

                {/* Search Button */}
                <button
                    type="submit"
                    style={{
                        padding: '18px 36px',
                        margin: '4px',
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        minWidth: '130px',
                        background: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        boxShadow: '0 6px 20px rgba(60, 110, 113, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.3s ease',
                        fontFamily: 'var(--font-main)'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.background = 'var(--color-primary-hover)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(60, 110, 113, 0.35)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.background = 'var(--color-primary)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(60, 110, 113, 0.3)';
                    }}
                >
                    <SearchIcon size={18} color="white" />
                    Search
                </button>
            </div>
        </form>
    );
};
