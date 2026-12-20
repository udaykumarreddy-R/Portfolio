import React from 'react';
import './Royal.css';

/* Reusable royal ornaments */
export function LotusMark({ className = '' }) {
  return (
    <svg viewBox="0 0 68 40" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M34 4 C40 12 40 24 34 34 C28 24 28 12 34 4Z" />
        <path d="M34 34 C26 30 18 22 16 10 C24 14 30 22 34 34Z" opacity="0.8" />
        <path d="M34 34 C42 30 50 22 52 10 C44 14 38 22 34 34Z" opacity="0.8" />
        <path d="M34 36 C20 36 8 30 2 20 C14 20 26 26 34 36Z" opacity="0.55" />
        <path d="M34 36 C48 36 60 30 66 20 C54 20 42 26 34 36Z" opacity="0.55" />
      </g>
    </svg>
  );
}

export function RoyalDivider() {
  return (
    <div className="royal-divider" aria-hidden="true">
      <span className="rd-line" />
      <LotusMark className="rd-lotus" />
      <span className="rd-line" />
    </div>
  );
}
