import React, { useState } from 'react';

const PALETTES = [
  ['#134e4a', '#2dd4bf', '#fef3c7'],
  ['#7c2d12', '#fb923c', '#ffedd5'],
  ['#1e3a8a', '#60a5fa', '#dbeafe'],
  ['#3f6212', '#a3e635', '#ecfccb'],
];

export default function SmartPropertyImage({ src, alt, id = 1, className = '' }) {
  const [failed, setFailed] = useState(false);
  const [bg, accent, warm] = PALETTES[Number(id) % PALETTES.length];

  if (!src || failed) {
    return (
      <div
        className={`property-fallback-art ${className}`}
        style={{
          background: `linear-gradient(135deg, ${bg} 0%, #0f172a 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="255" cy="48" r="24" fill={warm} fillOpacity="0.85" />
          <path d="M40 165L130 78L220 165H40Z" fill={accent} fillOpacity="0.28" />
          <rect x="85" y="96" width="150" height="80" rx="6" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <path d="M72 102L160 44L248 102" stroke={warm} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="110" y="118" width="28" height="28" rx="4" fill={warm} fillOpacity="0.85" />
          <rect x="182" y="118" width="28" height="28" rx="4" fill={warm} fillOpacity="0.85" />
          <rect x="146" y="132" width="28" height="44" rx="4" fill={accent} fillOpacity="0.9" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
