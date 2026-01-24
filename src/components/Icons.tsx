import React from 'react';

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

export const AirplaneIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
);

export const SunIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
);

export const PlaneIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={color}
        className={className}
    >
        <path d="M20.56 3.44a1 1 0 0 0-1.12 0L12 8.61l-4.88-2.61a1 1 0 0 0-1.27.32l-1.5 2.2a1 1 0 0 0 .48 1.51l5.09 1.7-3.63 3.63-2.67-.89a1 1 0 0 0-1.06.32l-.98 1.15a1 1 0 0 0 .22 1.45l3.35 2.23 2.23 3.35a1 1 0 0 0 1.45.22l1.15-.98a1 1 0 0 0 .32-1.06l-.89-2.67 3.63-3.63 1.7 5.09a1 1 0 0 0 1.51.48l2.2-1.5a1 1 0 0 0 .32-1.27L15.39 12l5.17-7.44a1 1 0 0 0 0-1.12z" />
    </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 20, color = 'currentColor', className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

export const BirdIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className = '' }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={color}
        className={className}
    >
        <path d="M12 2c-1.5 0-2.5 1.5-3.5 2.5L7 6C5.5 7.5 4 9 4 11c0 1 .5 2 1.5 2.5L4 15l1 1 1.5-1.5c.5.5 1.5 1 2.5 1h1c1 0 2-.5 2.5-1.5L14 16l1-1-1.5-1.5c1-.5 1.5-1.5 1.5-2.5 0-2-1.5-3.5-3-5l-1.5-1.5C9.5 3.5 8.5 2 7 2c-.5 0-1 .5-1 1s.5 1 1 1c.5 0 1 .5 1.5 1L10 6.5C11.5 8 13 9.5 13 11c0 .5-.5 1-1 1h-1c-.5 0-1-.5-1-1V9.5L8.5 8C8 7.5 7.5 7 7 7s-1 .5-1 1c0 1 1 2 2 3l1 1v1c0 1.5 1 3 2.5 3.5L13 18l3-3-1.5-1.5c1.5-.5 2.5-2 2.5-3.5 0-2.5-2-4.5-3.5-6.5L12 2z" />
        <circle cx="10.5" cy="9.5" r="1" fill="white" />
    </svg>
);
