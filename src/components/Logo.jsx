import React from 'react';
import './Logo.css';

const Logo = () => {
  return (
    <div className="logo-container">
      <svg
        width="50"
        height="50"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        {/* Main Laddu Circle */}
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="url(#ladduGradient)"
        />

        {/* Texture dots on laddu */}
        <circle cx="40" cy="35" r="2" fill="#E67E22" opacity="0.6" />
        <circle cx="55" cy="30" r="2.5" fill="#D68910" opacity="0.5" />
        <circle cx="45" cy="45" r="2" fill="#E67E22" opacity="0.6" />
        <circle cx="60" cy="40" r="2" fill="#D68910" opacity="0.5" />
        <circle cx="50" cy="55" r="2.5" fill="#E67E22" opacity="0.6" />
        <circle cx="35" cy="50" r="2" fill="#D68910" opacity="0.5" />
        <circle cx="65" cy="55" r="2" fill="#E67E22" opacity="0.6" />

        {/* Surrounding seeds/nuts */}
        {/* Flax seed */}
        <ellipse cx="20" cy="25" rx="6" ry="3" fill="#8B4513" transform="rotate(-30 20 25)" />

        {/* Sesame */}
        <ellipse cx="80" cy="30" rx="4" ry="2" fill="#F5DEB3" transform="rotate(45 80 30)" />

        {/* Pumpkin seed */}
        <ellipse cx="85" cy="60" rx="7" ry="4" fill="#556B2F" transform="rotate(60 85 60)" />

        {/* Sunflower seed */}
        <ellipse cx="70" cy="80" rx="5" ry="3" fill="#FFD700" transform="rotate(-45 70 80)" />

        {/* Groundnut */}
        <path d="M 15 70 Q 10 65 15 60 Q 20 65 15 70" fill="#D2691E" />

        {/* Coconut piece */}
        <path d="M 30 80 L 35 85 L 40 80 L 35 75 Z" fill="#F5F5DC" />

        {/* Gradient definitions */}
        <defs>
          <linearGradient id="ladduGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F39C12" />
            <stop offset="100%" stopColor="#E67E22" />
          </linearGradient>
        </defs>
      </svg>

      <div className="logo-text">
        <h1 className="logo-title">Sattva Bites</h1>
        <p className="logo-tagline">Wholesome Energy in Every Bite</p>
      </div>
    </div>
  );
};

export default Logo;