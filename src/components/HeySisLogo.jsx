import React from 'react';

export const HeySisLogo = ({ className = 'w-9 h-9', rounded = 'rounded-xl' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${rounded} shadow-xs shrink-0 select-none`}
    aria-label="HeySis"
    draggable="false"
  >
    <defs>
      <linearGradient id="heysis-bg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8965DF"/>
        <stop offset="52%" stopColor="#B78AF2"/>
        <stop offset="100%" stopColor="#46C6A3"/>
      </linearGradient>
      <radialGradient id="peachGlow" cx="85%" cy="18%" r="55%">
        <stop offset="0%" stopColor="#FFB89C" stopOpacity="0.72"/>
        <stop offset="100%" stopColor="#FFB89C" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="heart" x1="36" y1="36" x2="84" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8965DF"/>
        <stop offset="55%" stopColor="#C96EE8"/>
        <stop offset="100%" stopColor="#FF8D69"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="30" fill="url(#heysis-bg)"/>
    <rect width="120" height="120" rx="30" fill="url(#peachGlow)"/>
    <path d="M26 52C26 35.4 39.4 22 56 22H64C80.6 22 94 35.4 94 52V64C94 80.6 80.6 94 64 94H34C29.6 94 26 90.4 26 86V52Z" fill="#FFFFFF" fillOpacity="0.97"/>
    <path d="M60 80.5C60 80.5 39 67.3 39 52.1C39 44.6 44.9 39 52 39C56 39 58.8 41 60 43.5C61.2 41 64 39 68 39C75.1 39 81 44.6 81 52.1C81 67.3 60 80.5 60 80.5Z" fill="url(#heart)"/>
    <path d="M60 51C60 51 62.1 56.2 66.6 58.1C62.1 60 60 65.2 60 65.2C60 65.2 57.9 60 53.4 58.1C57.9 56.2 60 51 60 51Z" fill="#FFFFFF" fillOpacity="0.96"/>
  </svg>
);

