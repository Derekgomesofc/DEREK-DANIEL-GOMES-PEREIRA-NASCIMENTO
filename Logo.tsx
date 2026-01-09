
import React from 'react';

interface LogoProps {
    className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
    return (
        <svg
            viewBox="0 0 491.13 491.13"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Frame Code Studio Logo"
        >
            <defs>
                <linearGradient id="logo-gradient" x1="491.13" y1="245.57" x2="0" y2="245.57" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stop-color="#7336b2"/>
                    <stop offset="1" stop-color="#3b7cf0"/>
                </linearGradient>
            </defs>
            <path d="M491.13,109.11V0H167.31L0,167.31V491.13h161.4V330.34h124.93v-97.55H161.4V168.1h220.61v-58.99Z" fill="url(#logo-gradient)"/>
        </svg>
    );
};

export default Logo;
