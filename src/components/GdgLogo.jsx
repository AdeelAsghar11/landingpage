import React from 'react';

export default function GdgLogo({ size = 28, className = '' }) {
  return (
    <div className={`gdg-brand-logo ${className}`}>
      <svg width={size * 1.3} height={size} viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e1e" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          {/* Left Bracket - Blue & Red Pills */}
          {/* Blue bottom pill */}
          <rect x="18" y="48" width="56" height="26" rx="13" transform="rotate(-40 18 48)" fill="#4285F4" />
          {/* Red top pill */}
          <rect x="26" y="16" width="56" height="26" rx="13" transform="rotate(40 26 16)" fill="#EA4335" />

          {/* Right Bracket - Green & Yellow Pills */}
          {/* Green top pill */}
          <rect x="68" y="52" width="56" height="26" rx="13" transform="rotate(-40 68 52)" fill="#34A853" />
          {/* Yellow bottom pill */}
          <rect x="58" y="80" width="56" height="26" rx="13" transform="rotate(40 58 80)" fill="#FBBC04" />
        </g>
      </svg>
      <span className="gdg-brand-text">Google Developer Groups</span>
    </div>
  );
}
