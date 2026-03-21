import React from 'react';

interface AppLogoProps {
  size?: number; // size in pixels for width and height
  className?: string;
}

export default function AppLogo({ size = 96, className = '' }: AppLogoProps) {
  return (
    <div
      className={`flex items-center justify-center bg-[#1c1c1e] rounded-[22px] shadow-lg shadow-black/50 ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Inline SVG: white location pin with trash bin inside */}
      <svg
        width={size * 0.55}
        height={size * 0.62}
        viewBox="0 0 55 62"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Location pin outer shape */}
        <path
          d="M27.5 1C13.97 1 3 11.97 3 25.5C3 42.5 27.5 61 27.5 61C27.5 61 52 42.5 52 25.5C52 11.97 41.03 1 27.5 1Z"
          fill="white"
        />
        {/* Trash can body */}
        <rect x="18" y="22" width="19" height="13" rx="1.5" fill="#1c1c1e" />
        {/* Trash can lid */}
        <rect x="16" y="18.5" width="23" height="3.5" rx="1.5" fill="#1c1c1e" />
        {/* Handle */}
        <rect x="22" y="15" width="11" height="3.5" rx="1.5" fill="#1c1c1e" />
        {/* Vertical lines inside bin */}
        <line x1="23" y1="24" x2="23" y2="33" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="27.5" y1="24" x2="27.5" y2="33" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="32" y1="24" x2="32" y2="33" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  );
}
