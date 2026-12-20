import React from 'react';
import './Royal.css';

const LAMP_X = [250, 330, 410, 490, 570, 650, 730, 810, 890, 970, 1050, 1130, 1210, 1290, 1370];

/* Original vector illustration: the monumental gateway of Hastinapur at dusk.
   Symmetrical, carved pillars, multifoil arch, jali lattice walls, steps and diyas. */
export default function PalaceGate() {
  return (
    <div className="palace-gate" aria-hidden="true">
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMax slice"
        className="palace-gate-svg"
        focusable="false"
      >
        <defs>
          <linearGradient id="pg-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a1124" />
            <stop offset="0.55" stopColor="#101c35" />
            <stop offset="1" stopColor="#4a1018" />
          </linearGradient>
          <linearGradient id="pg-stone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1b110b" />
            <stop offset="0.5" stopColor="#3a2415" />
            <stop offset="1" stopColor="#1b110b" />
          </linearGradient>
          <linearGradient id="pg-pillar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1a100a" />
            <stop offset="0.35" stopColor="#4b2f1b" />
            <stop offset="0.6" stopColor="#3a2414" />
            <stop offset="1" stopColor="#170e08" />
          </linearGradient>
          <radialGradient id="pg-glow" cx="0.5" cy="1" r="0.9">
            <stop offset="0" stopColor="#f3c86a" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#d4af37" stopOpacity="0.5" />
            <stop offset="1" stopColor="#4a1018" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pg-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3d27a" />
            <stop offset="0.5" stopColor="#d4af37" />
            <stop offset="1" stopColor="#8c6239" />
          </linearGradient>
          <pattern id="pg-jali" width="26" height="26" patternUnits="userSpaceOnUse">
            <rect width="26" height="26" fill="#1c110a" />
            <path d="M13 2 L24 13 L13 24 L2 13 Z" fill="none" stroke="#d4af37" strokeOpacity="0.38" strokeWidth="1" />
            <circle cx="13" cy="13" r="2.2" fill="#d4af37" fillOpacity="0.4" />
          </pattern>
        </defs>

        {/* Sky */}
        <rect width="1600" height="900" fill="url(#pg-sky)" />
        {Array.from({ length: 46 }, (_, i) => (
          <circle
            key={`star-${i}`}
            cx={(i * 337) % 1600}
            cy={(i * 91) % 300}
            r={i % 5 === 0 ? 1.7 : 1}
            fill="#f5e9d0"
            opacity={0.25 + ((i * 7) % 6) / 12}
          />
        ))}

        {/* Distant palace skyline: shikhara towers */}
        <g fill="#150d12" opacity="0.92">
          <path d="M70 640 V470 L100 420 L130 470 V640Z" />
          <path d="M180 640 V380 L222 300 L264 380 V640Z" />
          <path d="M1336 640 V380 L1378 300 L1420 380 V640Z" />
          <path d="M1470 640 V470 L1500 420 L1530 470 V640Z" />
          <path d="M300 640 V520 L330 480 L360 520 V640Z" />
          <path d="M1240 640 V520 L1270 480 L1300 520 V640Z" />
        </g>
        <g fill="#d4af37" opacity="0.7">
          <circle cx="222" cy="296" r="4" />
          <circle cx="1378" cy="296" r="4" />
          <circle cx="100" cy="416" r="3" />
          <circle cx="1500" cy="416" r="3" />
        </g>

        {/* Left and right jali curtain walls */}
        <rect x="0" y="470" width="470" height="430" fill="url(#pg-jali)" />
        <rect x="1130" y="470" width="470" height="430" fill="url(#pg-jali)" />
        <rect x="0" y="456" width="470" height="14" fill="url(#pg-stone)" />
        <rect x="1130" y="456" width="470" height="14" fill="url(#pg-stone)" />
        <g fill="#d4af37" opacity="0.8">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`crenL-${i}`} d={`M${16 + i * 52} 456 l12 -20 l12 20Z`} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`crenR-${i}`} d={`M${1146 + i * 52} 456 l12 -20 l12 20Z`} />
          ))}
        </g>

        {/* Gateway body */}
        <rect x="470" y="150" width="660" height="750" fill="url(#pg-stone)" />
        <rect x="470" y="150" width="660" height="750" fill="none" stroke="#d4af37" strokeOpacity="0.35" strokeWidth="2" />

        {/* Warm light spilling out of the gate */}
        <path
          d="M560 900 V420 C560 310 690 222 800 170 C910 222 1040 310 1040 420 V900Z"
          fill="#1a0b0e"
        />
        <path
          d="M560 900 V420 C560 310 690 222 800 170 C910 222 1040 310 1040 420 V900Z"
          fill="url(#pg-glow)"
          className="pg-gate-glow"
        />
        {/* Multifoil arch frame */}
        <path
          d="M540 900 V420 C540 292 680 200 800 140 C920 200 1060 292 1060 420 V900"
          fill="none"
          stroke="url(#pg-gold)"
          strokeWidth="9"
        />
        <path
          d="M566 900 V424 C566 310 690 226 800 172 C910 226 1034 310 1034 424 V900"
          fill="none"
          stroke="#d4af37"
          strokeOpacity="0.55"
          strokeWidth="2.4"
        />
        {/* Scalloped inner arch ornament */}
        <g fill="none" stroke="#e8c85a" strokeOpacity="0.7" strokeWidth="2">
          {Array.from({ length: 9 }, (_, i) => {
            const a = Math.PI + (Math.PI * (i + 0.5)) / 9;
            const cx = 800 + Math.cos(a) * 214;
            const cy = 420 + Math.sin(a) * 236;
            return <circle key={`foil-${i}`} cx={cx} cy={cy} r="13" />;
          })}
        </g>
        {/* Gate crest: sun disc */}
        <g transform="translate(800 118)">
          <circle r="26" fill="#4a1018" stroke="url(#pg-gold)" strokeWidth="4" />
          {Array.from({ length: 16 }, (_, i) => (
            <line
              key={`ray-${i}`}
              x1="0"
              y1="-31"
              x2="0"
              y2="-44"
              stroke="#e8c85a"
              strokeWidth="3"
              transform={`rotate(${i * 22.5})`}
            />
          ))}
          <circle r="9" fill="#d4af37" />
        </g>

        {/* Hanging maroon banners */}
        <g>
          <path d="M600 190 H664 V420 L632 388 L600 420Z" fill="#4a1018" stroke="#d4af37" strokeOpacity="0.7" />
          <path d="M936 190 H1000 V420 L968 388 L936 420Z" fill="#4a1018" stroke="#d4af37" strokeOpacity="0.7" />
          <path d="M616 210 H648 M616 232 H648 M952 210 H984 M952 232 H984" stroke="#d4af37" strokeWidth="2" />
        </g>

        {/* Monumental carved pillars */}
        {[
          { x: 430, key: 'pl-a' },
          { x: 1090, key: 'pl-b' },
        ].map((p) => (
          <g key={p.key}>
            <rect x={p.x} y="190" width="80" height="710" fill="url(#pg-pillar)" stroke="#d4af37" strokeOpacity="0.4" />
            <rect x={p.x - 14} y="170" width="108" height="30" fill="url(#pg-gold)" opacity="0.9" />
            <rect x={p.x - 6} y="200" width="92" height="14" fill="#8c6239" />
            <path d={`M${p.x + 10} 214 q30 -40 60 0`} fill="none" stroke="#e8c85a" strokeWidth="2" />
            {Array.from({ length: 8 }, (_, i) => (
              <g key={`${p.key}-band-${i}`}>
                <rect x={p.x + 6} y={250 + i * 78} width="68" height="8" fill="#d4af37" opacity="0.5" />
                <path
                  d={`M${p.x + 40} ${262 + i * 78} l10 14 l-10 14 l-10 -14Z`}
                  fill="none"
                  stroke="#e8c85a"
                  strokeOpacity="0.65"
                />
              </g>
            ))}
            <rect x={p.x - 16} y="860" width="112" height="40" fill="url(#pg-gold)" opacity="0.8" />
          </g>
        ))}

        {/* Stepped plinth */}
        <rect x="330" y="838" width="940" height="22" fill="#2a1a10" stroke="#d4af37" strokeOpacity="0.4" />
        <rect x="260" y="860" width="1080" height="22" fill="#34200f" stroke="#d4af37" strokeOpacity="0.3" />
        <rect x="190" y="882" width="1220" height="30" fill="#2a1a10" />

        {/* Rows of diyas on the steps */}
        {LAMP_X.map((x, i) => (
          <g key={`lamp-${x}`} transform={`translate(${x} ${i % 2 === 0 ? 874 : 852})`}>
            <ellipse cx="0" cy="8" rx="11" ry="4" fill="#8c6239" />
            <path d="M-9 8 Q0 -2 9 8Z" fill="#6b4421" />
            <ellipse
              className="pg-flame"
              style={{ animationDelay: `${(i % 6) * 0.35}s` }}
              cx="0"
              cy="-2"
              rx="3.4"
              ry="8"
              fill="#f7d36b"
            />
            <circle cx="0" cy="-4" r="16" fill="#d4af37" opacity="0.14" className="pg-lamp-halo" />
          </g>
        ))}
      </svg>
      <div className="palace-gate-shade" />
    </div>
  );
}
