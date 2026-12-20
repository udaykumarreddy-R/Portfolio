import React from 'react';

/* Lightweight SVG formation shown in low-motion mode or while WebGL loads */
export default function StaticVyuhaBlueprint({ project, activeLayer, onSelectLayer }) {
  const layers = project.architecture || [];
  return (
    <div className="vyuha-svg-fallback" role="img" aria-label={`${project.vyuhaCode} geometric architecture diagram`}>
      <svg viewBox="0 0 360 320" className="vyuha-blueprint-svg" focusable="false">
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={`axis-${deg}`}
            x1="180"
            y1="22"
            x2="180"
            y2="298"
            stroke="#d4af37"
            strokeOpacity="0.18"
            transform={`rotate(${deg} 180 160)`}
          />
        ))}

        {layers.map((layer, idx) => {
          const r = 124 - idx * 22;
          const isSelected = activeLayer === idx;
          return (
            <g key={layer.node} onClick={() => onSelectLayer(idx)} style={{ cursor: 'pointer' }}>
              <circle
                cx="180"
                cy="160"
                r={r}
                fill="none"
                stroke={isSelected ? '#e8c85a' : '#8c6239'}
                strokeWidth={isSelected ? '3' : '1.4'}
                strokeOpacity={isSelected ? '1' : '0.7'}
                strokeDasharray="120 20"
                transform={`rotate(${idx * 38} 180 160)`}
              />
            </g>
          );
        })}

        <polygon
          points="180,136 204,160 180,184 156,160"
          fill="rgba(212, 175, 55, 0.25)"
          stroke="#e8c85a"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}
