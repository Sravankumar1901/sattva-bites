import React from 'react';

export const FlaxSeedIcon = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50)">
      {/* Multiple flax seeds */}
      <ellipse cx="-10" cy="-10" rx="12" ry="6" fill="#8B4513" transform="rotate(-30)" />
      <ellipse cx="10" cy="5" rx="10" ry="5" fill="#A0522D" transform="rotate(45)" />
      <ellipse cx="-5" cy="10" rx="11" ry="5.5" fill="#964B00" transform="rotate(-60)" />

      {/* Shine effect */}
      <ellipse cx="-10" cy="-10" rx="8" ry="3" fill="#A0522D" opacity="0.5" transform="rotate(-30)" />
      <ellipse cx="10" cy="5" rx="6" ry="2" fill="#BC9A6A" opacity="0.5" transform="rotate(45)" />
    </g>
  </svg>
);

export const PumpkinSeedIcon = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50)">
      {/* Main pumpkin seed shape */}
      <ellipse cx="0" cy="0" rx="25" ry="15" fill="#556B2F" />
      <ellipse cx="0" cy="0" rx="25" ry="15" fill="#6B8E23" opacity="0.7" />

      {/* Center line */}
      <line x1="-20" y1="0" x2="20" y2="0" stroke="#4A5F27" strokeWidth="1.5" />

      {/* Texture lines */}
      <path d="M -15,-5 Q 0,-3 15,-5" stroke="#4A5F27" strokeWidth="0.5" fill="none" />
      <path d="M -15,5 Q 0,3 15,5" stroke="#4A5F27" strokeWidth="0.5" fill="none" />

      {/* Highlight */}
      <ellipse cx="-5" cy="-5" rx="8" ry="4" fill="#8FBC8F" opacity="0.4" />
    </g>
  </svg>
);

export const GroundnutIcon = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50)">
      {/* Peanut shell texture */}
      <path
        d="M -15,-10 Q -20,0 -15,10 L -5,15 L 5,15 L 15,10 Q 20,0 15,-10 L 5,-15 L -5,-15 Z"
        fill="#D2691E"
      />

      {/* Shell pattern */}
      <circle cx="-8" cy="-5" r="3" fill="#BC5F2C" opacity="0.5" />
      <circle cx="8" cy="-5" r="3" fill="#BC5F2C" opacity="0.5" />
      <circle cx="-8" cy="5" r="3" fill="#BC5F2C" opacity="0.5" />
      <circle cx="8" cy="5" r="3" fill="#BC5F2C" opacity="0.5" />
      <circle cx="0" cy="0" r="3" fill="#BC5F2C" opacity="0.5" />

      {/* Highlight */}
      <ellipse cx="-3" cy="-8" rx="6" ry="3" fill="#DEB887" opacity="0.4" />
    </g>
  </svg>
);

export const SesameIcon = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50)">
      {/* Multiple sesame seeds scattered */}
      <ellipse cx="-10" cy="-10" rx="5" ry="3" fill="#F5DEB3" transform="rotate(-20)" />
      <ellipse cx="10" cy="-5" rx="4" ry="2.5" fill="#FAEBD7" transform="rotate(30)" />
      <ellipse cx="-5" cy="8" rx="4.5" ry="2.8" fill="#F5DEB3" transform="rotate(-45)" />
      <ellipse cx="8" cy="10" rx="5" ry="3" fill="#FAEBD7" transform="rotate(60)" />
      <ellipse cx="0" cy="0" rx="5" ry="3" fill="#F5DEB3" />

      {/* More seeds for fullness */}
      <ellipse cx="-15" cy="3" rx="4" ry="2.5" fill="#FAEBD7" transform="rotate(15)" />
      <ellipse cx="15" cy="3" rx="4" ry="2.5" fill="#F5DEB3" transform="rotate(-15)" />

      {/* Subtle shadows */}
      <ellipse cx="0" cy="1" rx="4" ry="2" fill="#E6D4A3" opacity="0.5" />
    </g>
  </svg>
);

export const SunflowerSeedIcon = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50)">
      {/* Sunflower seed shape - teardrop */}
      <path
        d="M 0,-20 Q -10,-10 -10,5 Q -10,15 0,20 Q 10,15 10,5 Q 10,-10 0,-20"
        fill="#2C2C2C"
      />

      {/* White stripes characteristic of sunflower seeds */}
      <path d="M 0,-20 L 0,20" stroke="#E0E0E0" strokeWidth="2" />
      <path d="M -5,-15 L -5,15" stroke="#E0E0E0" strokeWidth="1.5" opacity="0.7" />
      <path d="M 5,-15 L 5,15" stroke="#E0E0E0" strokeWidth="1.5" opacity="0.7" />

      {/* Highlight */}
      <ellipse cx="-2" cy="-8" rx="4" ry="6" fill="#4A4A4A" opacity="0.4" />
    </g>
  </svg>
);

export const CoconutIcon = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50)">
      {/* Coconut pieces */}
      <path
        d="M -15,-15 L -5,-20 L 5,-20 L 15,-15 L 15,-5 L 10,10 L -10,10 L -15,-5 Z"
        fill="#F5F5DC"
      />

      {/* Brown skin edge */}
      <path
        d="M -15,-15 L -5,-20 L 5,-20 L 15,-15"
        stroke="#8B4513"
        strokeWidth="3"
        fill="none"
      />

      {/* Coconut meat texture */}
      <circle cx="0" cy="-5" r="1" fill="#FFFAF0" opacity="0.8" />
      <circle cx="-5" cy="0" r="1" fill="#FFFAF0" opacity="0.8" />
      <circle cx="5" cy="0" r="1" fill="#FFFAF0" opacity="0.8" />
      <circle cx="0" cy="5" r="1" fill="#FFFAF0" opacity="0.8" />

      {/* Shading */}
      <ellipse cx="0" cy="0" rx="10" ry="8" fill="#E8E8E8" opacity="0.2" />
    </g>
  </svg>
);

export const JaggeryIcon = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50)">
      {/* Jaggery cube/block */}
      <rect x="-20" y="-20" width="40" height="40" rx="5" fill="#8B4513" />
      <rect x="-20" y="-20" width="40" height="40" rx="5" fill="url(#jaggeryGradient)" />

      {/* Crystalline texture */}
      <rect x="-10" y="-10" width="8" height="8" fill="#A0522D" opacity="0.6" />
      <rect x="2" y="-10" width="8" height="8" fill="#CD853F" opacity="0.5" />
      <rect x="-10" y="2" width="8" height="8" fill="#CD853F" opacity="0.5" />
      <rect x="2" y="2" width="8" height="8" fill="#A0522D" opacity="0.6" />

      {/* Shine effect */}
      <ellipse cx="-8" cy="-8" rx="10" ry="5" fill="#DEB887" opacity="0.4" />
    </g>

    <defs>
      <linearGradient id="jaggeryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#A0522D" />
        <stop offset="100%" stopColor="#8B4513" />
      </linearGradient>
    </defs>
  </svg>
);