import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sliders, ShoppingBag, Layers } from 'lucide-react';
import {
  ACRYLIC_PRINTING_SUBCATEGORIES,
  CLOCK_ACCESSORIES_SUBCATEGORIES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  MDF_ACRYLIC_SUBCATEGORIES,
  MDF_CLOCK_BASE_SHAPES,
  NAMEPLATE_SUBCATEGORIES,
} from '../data/studioData';

const SUBCATEGORY_CONFIG = {
  'MDF & Acrylic Cutouts': {
    allLabel: 'All Cutouts',
    items: MDF_ACRYLIC_SUBCATEGORIES,
  },
  'Clock Accessories': {
    allLabel: 'All Clock Parts',
    items: CLOCK_ACCESSORIES_SUBCATEGORIES,
  },
  'Acrylic Printing': {
    allLabel: 'All Prints',
    items: ACRYLIC_PRINTING_SUBCATEGORIES,
  },
  Nameplates: {
    allLabel: 'All Nameplates',
    items: NAMEPLATE_SUBCATEGORIES,
  },
};

function PrintFrame({ item, bgTint, children }) {
  const accent = item.accent || '#D4AF37';
  const gradId = `grad-${item.id}`;
  return (
    <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF4C7" />
          <stop offset="50%" stopColor={accent} />
          <stop offset="100%" stopColor="#6D5015" />
        </linearGradient>
      </defs>
      {/* UV Cast Acrylic Plaque Frame with Corner Brass Standoffs */}
      <rect x="46" y="12" width="108" height="116" rx="12" fill={bgTint} stroke={`url(#${gradId})`} strokeWidth="2.2" />
      <rect x="53" y="19" width="94" height="102" rx="8" fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="54" cy="20" r="2.2" fill={accent} />
      <circle cx="146" cy="20" r="2.2" fill={accent} />
      <circle cx="54" cy="120" r="2.2" fill={accent} />
      <circle cx="146" cy="120" r="2.2" fill={accent} />
      {children(gradId, accent)}
    </svg>
  );
}

const FINISH_GRADIENT_STOPS = {
  Gold: { c0: '#FFF4C7', c1: '#D4AF37', c2: '#6D5015', accent: '#E6C775' },
  Silver: { c0: '#FFFFFF', c1: '#C4CCD4', c2: '#5B646E', accent: '#D8E0E8' },
  Black: { c0: '#495054', c1: '#1E2224', c2: '#090B0C', accent: '#6C757B' },
  White: { c0: '#FFFFFF', c1: '#F1EFE9', c2: '#C8C3B8', accent: '#F8F6F0' },
};

function ClockFaceSvg({ item, selectedFinish }) {
  const num = Number((item.motif || 'cf-01').replace('cf-', '')) || 1;
  const stops = FINISH_GRADIENT_STOPS[selectedFinish] || FINISH_GRADIENT_STOPS.Gold;
  const gradId = `cf-grad-${item.id}-${selectedFinish || 'Gold'}`;
  const roman = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  const degs12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const degs8 = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={stops.c0} />
          <stop offset="50%" stopColor={stops.c1} />
          <stop offset="100%" stopColor={stops.c2} />
        </linearGradient>
      </defs>

      {/* Outer laser-cut bezel */}
      <circle cx="100" cy="70" r="54" fill="none" stroke={`url(#${gradId})`} strokeWidth="2.4" />
      <circle cx="100" cy="70" r="49" fill="none" stroke={`url(#${gradId})`} strokeWidth="0.9" strokeOpacity="0.55" />

      {num === 1 && (
        <>
          <circle cx="100" cy="70" r="35" fill="none" stroke={`url(#${gradId})`} strokeWidth="2" />
          {degs12.map((d, i) => {
            const rad = ((d - 90) * Math.PI) / 180;
            const tx = 100 + Math.cos(rad) * 42;
            const ty = 70 + Math.sin(rad) * 42 + 2.5;
            return (
              <text key={d} x={tx} y={ty} textAnchor="middle" fill={`url(#${gradId})`} fontFamily="Cinzel, serif" fontSize="7" fontWeight="700">
                {roman[i]}
              </text>
            );
          })}
        </>
      )}

      {num === 2 && (
        <>
          <circle cx="100" cy="70" r="18" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          {degs12.map((d) => (
            <g key={d} transform={`rotate(${d} 100 70)`}>
              <path d="M100 21 Q107 35 100 50 Q93 35 100 21 Z" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.4" />
              <circle cx="100" cy="24" r="1.8" fill={`url(#${gradId})`} />
            </g>
          ))}
        </>
      )}

      {num === 3 && (
        <>
          <circle cx="100" cy="70" r="28" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          {degs12.map((d) => (
            <g key={d} transform={`rotate(${d} 100 70)`}>
              <path d="M100 19 C106 27 106 36 100 42 C94 36 94 27 100 19 Z" fill={`url(#${gradId})`} fillOpacity="0.85" />
            </g>
          ))}
        </>
      )}

      {num === 4 && (
        <>
          <circle cx="100" cy="70" r="10" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          {degs12.map((d, i) => {
            if (i % 3 === 0) {
              const rad = ((d - 90) * Math.PI) / 180;
              return (
                <text key={d} x={100 + Math.cos(rad) * 41} y={70 + Math.sin(rad) * 41 + 3} textAnchor="middle" fill={`url(#${gradId})`} fontFamily="Cinzel, serif" fontSize="9.5" fontWeight="700">
                  {roman[i]}
                </text>
              );
            }
            return <line key={d} x1="100" y1="22" x2="100" y2="33" stroke={`url(#${gradId})`} strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${d} 100 70)`} />;
          })}
        </>
      )}

      {num === 5 && (
        <>
          {[0, 36].map((rot) => (
            <polygon
              key={rot}
              points="100,20 147,54 129,110 71,110 53,54"
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="2"
              transform={`rotate(${rot} 100 70)`}
            />
          ))}
          <circle cx="100" cy="70" r="16" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.4" />
        </>
      )}

      {num === 6 && (
        <>
          {degs12.map((d) => (
            <path key={d} d="M100 22 Q112 45 100 66 Q88 45 100 22 Z" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.5" transform={`rotate(${d} 100 70)`} />
          ))}
          <circle cx="100" cy="70" r="12" fill={`url(#${gradId})`} fillOpacity="0.25" stroke={`url(#${gradId})`} strokeWidth="1.5" />
        </>
      )}

      {num === 7 && (
        <>
          <path d="M100 118 V62 M100 84 Q82 72 72 52 M100 80 Q118 68 128 50 M100 68 Q88 52 84 34 M100 66 Q112 50 116 34 M100 62 V30" fill="none" stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M84 118 Q100 108 116 118" fill="none" stroke={`url(#${gradId})`} strokeWidth="2" />
          {[-26, -12, 0, 12, 26].map((dx) => (
            <circle key={dx} cx={100 + dx} cy={38 + Math.abs(dx) * 0.45} r="4.5" fill={`url(#${gradId})`} fillOpacity="0.75" />
          ))}
        </>
      )}

      {num === 8 && (
        <>
          <circle cx="100" cy="70" r="32" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.3" strokeDasharray="3 3" />
          {degs12.map((d) => (
            <path key={d} d="M100 18 L105 34 L100 44 L95 34 Z" fill={`url(#${gradId})`} transform={`rotate(${d} 100 70)`} />
          ))}
        </>
      )}

      {num === 9 && (
        <>
          <circle cx="100" cy="70" r="10" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          {Array.from({ length: 12 }, (_, i) => {
            const rad = ((i * 30 - 90) * Math.PI) / 180;
            const r = i % 2 === 0 ? 41 : 33;
            return (
              <text key={i} x={100 + Math.cos(rad) * r} y={70 + Math.sin(rad) * r + 3} textAnchor="middle" fill={`url(#${gradId})`} fontFamily="Montserrat, sans-serif" fontSize={i % 2 === 0 ? '9' : '7.5'} fontWeight="700">
                {i === 0 ? 12 : i}
              </text>
            );
          })}
        </>
      )}

      {num === 10 && (
        <>
          <rect x="64" y="34" width="72" height="72" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          <rect x="64" y="34" width="72" height="72" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.6" transform="rotate(45 100 70)" />
          <circle cx="100" cy="70" r="24" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.4" />
        </>
      )}

      {num === 11 && (
        <>
          {Array.from({ length: 16 }, (_, i) => (
            <line key={i} x1="100" y1="18" x2="100" y2={i % 2 === 0 ? 48 : 36} stroke={`url(#${gradId})`} strokeWidth={i % 2 === 0 ? '2' : '1.3'} transform={`rotate(${i * 22.5} 100 70)`} />
          ))}
          <circle cx="100" cy="70" r="14" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.8" />
        </>
      )}

      {num === 12 && (
        <>
          {degs12.map((d) => (
            <path key={d} d="M100 20 Q112 36 100 52" fill="none" stroke={`url(#${gradId})`} strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${d} 100 70)`} />
          ))}
          <circle cx="100" cy="70" r="18" fill={`url(#${gradId})`} fillOpacity="0.22" stroke={`url(#${gradId})`} strokeWidth="2" />
        </>
      )}

      {num === 13 && (
        <>
          {degs8.map((d, idx) => (
            <polygon key={d} points={idx % 2 === 0 ? '100,18 106,64 100,70 94,64' : '100,30 104,64 100,70 96,64'} fill={`url(#${gradId})`} transform={`rotate(${d} 100 70)`} />
          ))}
        </>
      )}

      {num === 14 && (
        <>
          <circle cx="100" cy="70" r="36" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.4" />
          {degs12.map((d) => (
            <path key={d} d="M90 22 A50 50 0 0 1 110 22 L103 44 L97 44 Z" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.4" transform={`rotate(${d} 100 70)`} />
          ))}
        </>
      )}

      {num === 15 && (
        <>
          {degs8.map((d) => (
            <polygon key={d} points="100,18 108,44 100,56 92,44" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.8" transform={`rotate(${d} 100 70)`} />
          ))}
          <circle cx="100" cy="70" r="14" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.8" />
        </>
      )}

      {num === 16 && (
        <>
          <polygon points="100,26 138,48 138,92 100,114 62,92 62,48" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          <polygon points="100,40 126,55 126,85 100,100 74,85 74,55" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          {degs8.map((d) => (
            <line key={d} x1="100" y1="40" x2="100" y2="20" stroke={`url(#${gradId})`} strokeWidth="1.3" transform={`rotate(${d} 100 70)`} />
          ))}
        </>
      )}

      {num === 17 && (
        <>
          {degs12.map((d) => (
            <g key={d} transform={`rotate(${d} 100 70)`}>
              <ellipse cx="100" cy="29" rx="5.5" ry="9" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.5" />
              <circle cx="100" cy="27" r="2.2" fill={`url(#${gradId})`} />
            </g>
          ))}
          <circle cx="100" cy="70" r="24" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.6" />
        </>
      )}

      {num === 18 && (
        <>
          <polygon points="100,20 143,45 143,95 100,120 57,95 57,45" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          <polygon points="100,20 143,45 143,95 100,120 57,95 57,45" fill="none" stroke={`url(#${gradId})`} strokeWidth="1.3" transform="rotate(30 100 70)" />
          {degs12.map((d) => (
            <line key={d} x1="100" y1="20" x2="100" y2="58" stroke={`url(#${gradId})`} strokeWidth="1.1" strokeOpacity="0.7" transform={`rotate(${d} 100 70)`} />
          ))}
        </>
      )}

      {/* Center spindle bore */}
      <circle cx="100" cy="70" r="4" fill="#0B1110" stroke={`url(#${gradId})`} strokeWidth="1.6" />
    </svg>
  );
}

function MotifArtwork({ item, selectedFinish }) {
  if (item.motif?.startsWith('cf-')) {
    return <ClockFaceSvg item={item} selectedFinish={selectedFinish} />;
  }
  const accent = item.accent || '#D4AF37';

  switch (item.motif) {
    case 'desk':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <polygon points="36,108 164,108 152,92 48,92" fill="#08120F" stroke={accent} strokeWidth="1.2" />
          <rect x="48" y="34" width="104" height="58" rx="6" fill="#0F201B" stroke={`url(#grad-${item.id})`} strokeWidth="1.8" />
          <text
            x="100"
            y="68"
            textAnchor="middle"
            fill={`url(#grad-${item.id})`}
            fontFamily="Cinzel, serif"
            fontSize="14"
            fontWeight="600"
            letterSpacing="1.5"
          >
            {item.preset.text}
          </text>
        </svg>
      );

    case 'clock-ring':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="70" r="50" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="10" />
          <circle cx="100" cy="70" r="44" fill="none" stroke="#08120F" strokeWidth="1.2" />
          <text x="100" y="29" textAnchor="middle" fill="#08120F" fontFamily="Cinzel, serif" fontSize="8" fontWeight="700">XII</text>
          <text x="144" y="73" textAnchor="middle" fill="#08120F" fontFamily="Cinzel, serif" fontSize="8" fontWeight="700">III</text>
          <text x="100" y="117" textAnchor="middle" fill="#08120F" fontFamily="Cinzel, serif" fontSize="8" fontWeight="700">VI</text>
          <text x="56" y="73" textAnchor="middle" fill="#08120F" fontFamily="Cinzel, serif" fontSize="8" fontWeight="700">IX</text>
        </svg>
      );

    case 'corner':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <path d="M36 22 H112 V34 H48 V98 H36 Z" fill={`url(#grad-${item.id})`} />
          <path d="M164 118 H88 V106 H152 V42 H164 Z" fill={`url(#grad-${item.id})`} />
          <circle cx="64" cy="50" r="10" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="2.2" />
          <circle cx="136" cy="90" r="10" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="2.2" />
        </svg>
      );

    case 'clock-hands':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="80" r="46" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="4 4" />
          <polygon points="100,24 106,78 100,92 94,78" fill={`url(#grad-${item.id})`} />
          <polygon points="142,54 105,83 94,81 101,75" fill={`url(#grad-${item.id})`} />
          <circle cx="100" cy="80" r="6" fill="#FFF4C7" stroke="#6D5015" strokeWidth="1.5" />
        </svg>
      );

    case 'mdf-base':
    case 'mdf-paint':
    case 'pre-marked':
    case 'printed-mdf':
    case 'mdf-cutout':
    case 'acrylic-cutout':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <circle
            cx="100"
            cy="70"
            r="48"
            fill={item.motif.startsWith('mdf') || item.motif === 'pre-marked' || item.motif === 'printed-mdf' ? '#2A2118' : '#0B1714'}
            stroke={`url(#grad-${item.id})`}
            strokeWidth="2.4"
          />
          {item.motif === 'pre-marked' && (
            <>
              <circle cx="100" cy="70" r="34" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="100" cy="70" r="20" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="2 3" />
            </>
          )}
          {item.motif === 'mdf-base' && (
            <circle cx="100" cy="70" r="5" fill="#0B1714" stroke={accent} strokeWidth="1.5" />
          )}
          {(item.motif === 'mdf-cutout' || item.motif === 'acrylic-cutout' || item.motif === 'printed-mdf' || item.motif === 'mdf-paint') && (
            <text
              x="100"
              y="76"
              textAnchor="middle"
              fill={`url(#grad-${item.id})`}
              fontFamily="Great Vibes, cursive"
              fontSize="22"
            >
              {item.preset.text}
            </text>
          )}
        </svg>
      );

    case 'clock-numbers':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="70" r="50" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />
          <text x="100" y="32" textAnchor="middle" fill={`url(#grad-${item.id})`} fontFamily="Cinzel, serif" fontSize="16" fontWeight="700">XII</text>
          <text x="142" y="75" textAnchor="middle" fill={`url(#grad-${item.id})`} fontFamily="Cinzel, serif" fontSize="16" fontWeight="700">III</text>
          <text x="100" y="118" textAnchor="middle" fill={`url(#grad-${item.id})`} fontFamily="Cinzel, serif" fontSize="16" fontWeight="700">VI</text>
          <text x="58" y="75" textAnchor="middle" fill={`url(#grad-${item.id})`} fontFamily="Cinzel, serif" fontSize="16" fontWeight="700">IX</text>
        </svg>
      );

    case 'clock-face':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="70" r="50" fill="#0B1613" stroke={`url(#grad-${item.id})`} strokeWidth="2.4" />
          <circle cx="100" cy="70" r="41" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 5" />
          <circle cx="100" cy="70" r="18" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="1.2" />
          <text x="100" y="54" textAnchor="middle" fill={accent} fontFamily="Montserrat, sans-serif" fontSize="7" letterSpacing="2">ARTIFYCRAFT</text>
          <circle cx="100" cy="70" r="4" fill={`url(#grad-${item.id})`} />
        </svg>
      );

    case 'clock-machine':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <rect x="64" y="34" width="72" height="72" rx="8" fill="#101816" stroke={`url(#grad-${item.id})`} strokeWidth="2" />
          <rect x="74" y="44" width="52" height="24" rx="4" fill="#09110F" stroke={accent} strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="100" cy="86" r="11" fill={`url(#grad-${item.id})`} />
          <circle cx="100" cy="86" r="4" fill="#0D1F1A" />
          <rect x="93" y="24" width="14" height="10" rx="2" fill={`url(#grad-${item.id})`} />
        </svg>
      );

    case 'metal-clock-hands':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#4F5861" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="78" r="46" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1.2" />
          <polygon points="100,20 105,76 100,90 95,76" fill={`url(#grad-${item.id})`} />
          <polygon points="56,52 103,76 100,82 95,79" fill={`url(#grad-${item.id})`} />
          <line x1="100" y1="96" x2="134" y2="44" stroke="#D4AF37" strokeWidth="1.8" />
          <circle cx="100" cy="78" r="6" fill="#D4AF37" stroke="#111" strokeWidth="1.5" />
        </svg>
      );

    case 'clock-tools':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <polygon points="72,34 88,34 94,48 80,62 66,48" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="2.2" />
          <line x1="80" y1="62" x2="80" y2="108" stroke={`url(#grad-${item.id})`} strokeWidth="5" strokeLinecap="round" />
          <circle cx="128" cy="54" r="14" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="3" />
          <circle cx="128" cy="54" r="5" fill={`url(#grad-${item.id})`} />
          <polygon points="128,80 140,87 140,101 128,108 116,101 116,87" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="2.2" />
        </svg>
      );

    case 'clock-hanging':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <rect x="66" y="26" width="68" height="88" rx="10" fill="#0B1613" stroke={`url(#grad-${item.id})`} strokeWidth="2.2" />
          <circle cx="100" cy="54" r="11" fill={`url(#grad-${item.id})`} />
          <rect x="95" y="60" width="10" height="24" rx="5" fill={`url(#grad-${item.id})`} />
          <circle cx="80" cy="40" r="3" fill={accent} />
          <circle cx="120" cy="40" r="3" fill={accent} />
          <circle cx="80" cy="100" r="3" fill={accent} />
          <circle cx="120" cy="100" r="3" fill={accent} />
        </svg>
      );

    case 'print-ganapati':
      return (
        <PrintFrame item={item} bgTint="#16140F">
          {(g, a) => (
            <>
              <circle cx="100" cy="68" r="32" fill="none" stroke={`url(#${g})`} strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M100 32 Q118 52 100 72 Q82 52 100 32 Z" fill="none" stroke={`url(#${g})`} strokeWidth="1.6" />
              <text x="100" y="76" textAnchor="middle" fill={`url(#${g})`} fontFamily="Noto Sans Devanagari, sans-serif" fontSize="24" fontWeight="700">ॐ</text>
              <line x1="88" y1="98" x2="112" y2="98" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
            </>
          )}
        </PrintFrame>
      );

    case 'print-goddess':
      return (
        <PrintFrame item={item} bgTint="#1B1014">
          {(g, a) => (
            <>
              <polygon points="100,36 126,84 74,84" fill="none" stroke={`url(#${g})`} strokeWidth="1.7" />
              <polygon points="100,94 126,46 74,46" fill="none" stroke={`url(#${g})`} strokeWidth="1.7" />
              <circle cx="100" cy="65" r="5" fill={`url(#${g})`} />
              <path d="M76 102 Q100 90 124 102" fill="none" stroke={a} strokeWidth="1.6" />
            </>
          )}
        </PrintFrame>
      );

    case 'print-hanuman':
      return (
        <PrintFrame item={item} bgTint="#1A120D">
          {(g, a) => (
            <>
              <circle cx="100" cy="56" r="22" fill="none" stroke={`url(#${g})`} strokeWidth="1.8" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="100"
                  y1="28"
                  x2="100"
                  y2="34"
                  stroke={a}
                  strokeWidth="1.6"
                  transform={`rotate(${deg} 100 56)`}
                />
              ))}
              <circle cx="100" cy="84" r="10" fill={`url(#${g})`} />
              <line x1="100" y1="54" x2="100" y2="106" stroke={`url(#${g})`} strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}
        </PrintFrame>
      );

    case 'print-jagannath':
      return (
        <PrintFrame item={item} bgTint="#14130E">
          {(g, a) => (
            <>
              <circle cx="100" cy="66" r="30" fill="none" stroke={`url(#${g})`} strokeWidth="2.2" />
              {[0, 45, 90, 135].map((deg) => (
                <line key={deg} x1="100" y1="36" x2="100" y2="96" stroke={a} strokeOpacity="0.6" strokeWidth="1.3" transform={`rotate(${deg} 100 66)`} />
              ))}
              <circle cx="88" cy="62" r="6" fill="#0B1613" stroke={`url(#${g})`} strokeWidth="1.8" />
              <circle cx="112" cy="62" r="6" fill="#0B1613" stroke={`url(#${g})`} strokeWidth="1.8" />
              <path d="M84 78 Q100 88 116 78" fill="none" stroke={`url(#${g})`} strokeWidth="1.8" />
            </>
          )}
        </PrintFrame>
      );

    case 'print-krishna':
      return (
        <PrintFrame item={item} bgTint="#0E1B18">
          {(g, a) => (
            <>
              <ellipse cx="100" cy="48" rx="13" ry="19" fill="none" stroke={`url(#${g})`} strokeWidth="1.8" />
              <circle cx="100" cy="46" r="6" fill={`url(#${g})`} />
              <line x1="66" y1="92" x2="134" y2="74" stroke={`url(#${g})`} strokeWidth="3.4" strokeLinecap="round" />
              {[84, 94, 104, 114].map((x, idx) => (
                <circle key={x} cx={x} cy={87 - idx * 2.6} r="1.4" fill="#0B1613" />
              ))}
              <path d="M86 106 Q100 98 114 106" fill="none" stroke={a} strokeWidth="1.4" />
            </>
          )}
        </PrintFrame>
      );

    case 'print-ram':
      return (
        <PrintFrame item={item} bgTint="#16140F">
          {(g, a) => (
            <>
              <path d="M82 36 Q126 70 82 104" fill="none" stroke={`url(#${g})`} strokeWidth="2.4" />
              <line x1="82" y1="36" x2="82" y2="104" stroke={a} strokeOpacity="0.7" strokeWidth="1.2" />
              <line x1="72" y1="70" x2="132" y2="70" stroke={`url(#${g})`} strokeWidth="2" />
              <polygon points="132,70 124,66 124,74" fill={`url(#${g})`} />
              <circle cx="100" cy="34" r="6" fill="none" stroke={a} strokeWidth="1.3" />
            </>
          )}
        </PrintFrame>
      );

    case 'print-shreenath':
      return (
        <PrintFrame item={item} bgTint="#171214">
          {(g, a) => (
            <>
              <path d="M68 102 V60 Q68 34 100 28 Q132 34 132 60 V102" fill="none" stroke={`url(#${g})`} strokeWidth="1.8" />
              <path d="M93 48 V64 Q100 70 107 64 V48" fill="none" stroke={`url(#${g})`} strokeWidth="2" />
              <circle cx="100" cy="54" r="2.4" fill={a} />
              <path d="M80 96 Q100 84 120 96" fill="none" stroke={`url(#${g})`} strokeWidth="1.6" />
            </>
          )}
        </PrintFrame>
      );

    case 'print-shiva':
      return (
        <PrintFrame item={item} bgTint="#0D1418">
          {(g, a) => (
            <>
              <line x1="100" y1="30" x2="100" y2="104" stroke={`url(#${g})`} strokeWidth="2.2" strokeLinecap="round" />
              <path d="M84 36 Q84 58 100 58 Q116 58 116 36" fill="none" stroke={`url(#${g})`} strokeWidth="2" strokeLinecap="round" />
              <path d="M116 32 A10 10 0 1 0 124 44 A8 8 0 1 1 116 32 Z" fill={a} />
              {[76, 82, 88].map((y) => (
                <line key={y} x1="88" y1={y} x2="112" y2={y} stroke={a} strokeWidth="1.8" strokeLinecap="round" />
              ))}
            </>
          )}
        </PrintFrame>
      );

    case 'print-vishnu':
      return (
        <PrintFrame item={item} bgTint="#0E1714">
          {(g, a) => (
            <>
              <circle cx="100" cy="60" r="22" fill="none" stroke={`url(#${g})`} strokeWidth="2" />
              {[0, 30, 60, 90, 120, 150].map((deg) => (
                <line key={deg} x1="100" y1="34" x2="100" y2="86" stroke={a} strokeOpacity="0.45" strokeWidth="1.2" transform={`rotate(${deg} 100 60)`} />
              ))}
              <circle cx="100" cy="60" r="6" fill={`url(#${g})`} />
              <path d="M88 94 Q100 104 112 94 Q100 88 88 94 Z" fill="none" stroke={`url(#${g})`} strokeWidth="1.6" />
            </>
          )}
        </PrintFrame>
      );

    case 'wooden-nameplate':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
            <linearGradient id={`wood-${item.id}`} x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#4A2B18" />
              <stop offset="50%" stopColor="#351E11" />
              <stop offset="100%" stopColor="#26140A" />
            </linearGradient>
          </defs>
          <rect
            x="20"
            y="34"
            width="160"
            height="72"
            rx="10"
            fill={`url(#wood-${item.id})`}
            stroke={`url(#grad-${item.id})`}
            strokeWidth="2"
          />
          {[46, 58, 70, 82, 94].map((y) => (
            <line
              key={y}
              x1="24"
              y1={y}
              x2="176"
              y2={y}
              stroke="#1B0D06"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
          ))}
          <rect
            x="27"
            y="41"
            width="146"
            height="58"
            rx="6"
            fill="none"
            stroke={accent}
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle cx="33" cy="47" r="2.4" fill={accent} />
          <circle cx="167" cy="47" r="2.4" fill={accent} />
          <circle cx="33" cy="93" r="2.4" fill={accent} />
          <circle cx="167" cy="93" r="2.4" fill={accent} />
          <text
            x="100"
            y="75"
            textAnchor="middle"
            fill={`url(#grad-${item.id})`}
            fontFamily={
              /[\u0900-\u097F]/.test(item.preset.text)
                ? 'Noto Sans Devanagari, sans-serif'
                : 'Cinzel, serif'
            }
            fontSize={/[\u0900-\u097F]/.test(item.preset.text) ? '17' : '15'}
            fontWeight="600"
          >
            {item.preset.text}
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <rect
            x="24"
            y="38"
            width="152"
            height="64"
            rx="12"
            fill="#0A1713"
            stroke={`url(#grad-${item.id})`}
            strokeWidth="1.6"
          />
          <circle cx="34" cy="48" r="2.5" fill={accent} />
          <circle cx="166" cy="48" r="2.5" fill={accent} />
          <circle cx="34" cy="92" r="2.5" fill={accent} />
          <circle cx="166" cy="92" r="2.5" fill={accent} />
          <text
            x="100"
            y="77"
            textAnchor="middle"
            fill={`url(#grad-${item.id})`}
            fontFamily={
              item.motif === 'devanagari'
                ? 'Noto Sans Devanagari, sans-serif'
                : 'Great Vibes, cursive'
            }
            fontSize={item.motif === 'devanagari' ? '20' : '28'}
          >
            {item.preset.text}
          </text>
        </svg>
      );
  }
}

function TiltGalleryCard({ item, onCustomizeInStudio, onAddGalleryItem }) {
  const [selectedFinish, setSelectedFinish] = React.useState(item.finishes?.[0] || null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="group relative rounded-3xl bg-[#0F1816]/50 backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/35 p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 shadow-atelier"
    >
      {/* Artwork Stage */}
      <div>
        <div
          style={{ transform: 'translateZ(20px)' }}
          className="relative h-48 rounded-2xl bg-gradient-to-br from-[#0F1816]/85 to-[#090F0E]/90 border border-white/10 overflow-hidden flex items-center justify-center p-4 mb-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(212,175,55,0.12),transparent_65%)]"
          />
          <div className="w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className="max-h-full max-w-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)]"
              />
            ) : (
              <MotifArtwork item={item} selectedFinish={selectedFinish} />
            )}
          </div>
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0B1110]/70 backdrop-blur-md border border-white/15 text-[10px] font-medium text-[#E5C158]">
            {item.dimensions}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-serif text-xl text-[#F8F6F0] group-hover:text-[#E5C158] transition-colors">
            {item.title}
          </h3>
          {item.compareAtPrice ? (
            <div className="text-right shrink-0">
              <span className="font-serif text-lg font-semibold text-[#D4AF37] block leading-tight">
                ₹{item.price.toFixed(2)}
              </span>
              <span className="text-xs text-[#949E98] line-through block">
                ₹{item.compareAtPrice.toFixed(2)}
              </span>
            </div>
          ) : (
            <span className="font-serif text-lg font-semibold text-[#D4AF37] shrink-0">
              {item.showDecimals ? `₹${item.price.toFixed(2)}` : `₹${item.price.toLocaleString('en-IN')}`}
            </span>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#C8CEC9] leading-relaxed mb-4">
          {item.subtitle}
        </p>
      </div>

      <div className="space-y-4 pt-3 border-t border-white/10">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#949E98]">
          <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{item.material}</span>
        </div>

        {item.finishes && item.finishes.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {item.finishes.map((finish) => {
              const active = selectedFinish === finish;
              return (
                <button
                  key={finish}
                  type="button"
                  onClick={() => setSelectedFinish(finish)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all ${
                    active
                      ? 'bg-[#D4AF37] text-[#0B1110] border-[#E5C158] font-semibold'
                      : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#C8CEC9] border-white/[0.12]'
                  }`}
                >
                  {finish}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onCustomizeInStudio(item.preset)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-[#D4AF37]/45 text-[#F8F6F0] text-xs font-medium transition-all"
          >
            <Sliders className="w-3.5 h-3.5 text-[#D4AF37]" />
            Customize
          </button>

          <button
            type="button"
            onClick={() => onAddGalleryItem(item, selectedFinish)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#0B1110] text-xs font-bold hover:brightness-110 transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add Piece
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function GallerySection({
  activeCategory = GALLERY_CATEGORIES[0],
  onChangeCategory,
  activeSubcategory,
  onChangeSubcategory,
  onCustomizeInStudio,
  onAddGalleryItem,
}) {
  const safeCategory = GALLERY_CATEGORIES.includes(activeCategory)
    ? activeCategory
    : GALLERY_CATEGORIES[0];
  const subConfig = SUBCATEGORY_CONFIG[safeCategory] || null;

  const isClockBaseShape = MDF_CLOCK_BASE_SHAPES.some((s) => s.slug === activeSubcategory);
  const showClockBaseShapes =
    (safeCategory === 'MDF & Acrylic Cutouts' || safeCategory === 'Clock Accessories') &&
    (activeSubcategory === 'mdf-clock-base' || isClockBaseShape);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchesCategory =
      item.category === safeCategory || item.extraCategories?.includes(safeCategory);
    if (!matchesCategory) return false;
    if (subConfig && activeSubcategory) {
      return item.subcategory === activeSubcategory || item.parentSubcategory === activeSubcategory;
    }
    return true;
  });

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 border-t border-white/10 bg-[#0F1615]/35 backdrop-blur-[2px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37] mb-3">
              3D CURATED COLLECTIONS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F8F6F0] tracking-tight">
              Architectural Wall Art &amp; Signage
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#C8CEC9] max-w-md">
            Hover to inspect the 3D relief angle, or load any silhouette straight into Name Studio
            to personalize the typography and mirror finish.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-4 scrollbar-none">
          {GALLERY_CATEGORIES.map((category) => {
            const active = category === safeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  onChangeCategory(category);
                  if (!SUBCATEGORY_CONFIG[category]) {
                    onChangeSubcategory(null);
                  }
                }}
                className={`whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                  active
                    ? 'bg-[#D4AF37] text-[#0B1110] border-[#E5C158] font-semibold shadow-gold-glow'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#C8CEC9] border-white/[0.12] hover:text-[#F8F6F0] hover:border-[#D4AF37]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Subcategory Chips (MDF & Acrylic Cutouts / Clock Accessories) */}
        {subConfig ? (
          <div className="space-y-3 mb-8 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onChangeSubcategory(null)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  !activeSubcategory
                    ? 'bg-[#F5F3EE] text-[#0B1110] border-[#F5F3EE] font-semibold'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#C8CEC9] border-white/[0.12] hover:text-[#F8F6F0] hover:border-[#D4AF37]/40'
                }`}
              >
                {subConfig.allLabel}
              </button>
              {subConfig.items.map((sub) => {
                const selected =
                  activeSubcategory === sub.slug ||
                  (sub.slug === 'mdf-clock-base' && isClockBaseShape);
                return (
                  <button
                    key={sub.slug}
                    type="button"
                    onClick={() => onChangeSubcategory(sub.slug)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      selected
                        ? 'bg-[#F5F3EE] text-[#0B1110] border-[#F5F3EE] font-semibold'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#C8CEC9] border-white/[0.12] hover:text-[#F8F6F0] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {showClockBaseShapes && (
              <div
                data-testid="mdf-clock-base-shapes"
                className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10"
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37] mr-1">
                  MDF Clock Base Shapes:
                </span>
                <button
                  type="button"
                  onClick={() => onChangeSubcategory('mdf-clock-base')}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                    activeSubcategory === 'mdf-clock-base'
                      ? 'bg-[#D4AF37] text-[#0B1110] border-[#E5C158] font-semibold'
                      : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#C8CEC9] border-white/[0.12] hover:text-[#F8F6F0]'
                  }`}
                >
                  All 4 Shapes
                </button>
                {MDF_CLOCK_BASE_SHAPES.map((shape) => {
                  const selected = activeSubcategory === shape.slug;
                  return (
                    <button
                      key={shape.slug}
                      type="button"
                      onClick={() => onChangeSubcategory(shape.slug)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                        selected
                          ? 'bg-[#D4AF37] text-[#0B1110] border-[#E5C158] font-semibold'
                          : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#C8CEC9] border-white/[0.12] hover:text-[#F8F6F0]'
                      }`}
                    >
                      {shape.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="mb-6" />
        )}

        {/* 3D Tilt Cards Grid */}
        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          style={{ perspective: 1100 }}
        >
          {filteredItems.map((item) => (
            <TiltGalleryCard
              key={item.id}
              item={item}
              onCustomizeInStudio={onCustomizeInStudio}
              onAddGalleryItem={onAddGalleryItem}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
