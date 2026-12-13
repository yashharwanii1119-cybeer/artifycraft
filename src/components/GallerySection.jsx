import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sliders, ShoppingBag, Layers } from 'lucide-react';
import {
  CLOCK_ACCESSORIES_SUBCATEGORIES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  MDF_ACRYLIC_SUBCATEGORIES,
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
};

function MotifArtwork({ item }) {
  const accent = item.accent || '#D4AF37';

  switch (item.motif) {
    case 'mandala':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="48%" stopColor={accent} />
              <stop offset="100%" stopColor="#6E5216" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="70" r="52" fill="#0B1613" stroke={accent} strokeWidth="1.2" strokeOpacity="0.45" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <ellipse
              key={deg}
              cx="100"
              cy="70"
              rx="46"
              ry="16"
              fill="none"
              stroke={`url(#grad-${item.id})`}
              strokeWidth="1.6"
              transform={`rotate(${deg} 100 70)`}
            />
          ))}
          <circle cx="100" cy="70" r="18" fill={`url(#grad-${item.id})`} fillOpacity="0.9" />
          <circle cx="100" cy="70" r="8" fill="#0D1F1A" />
        </svg>
      );

    case 'calligraphy':
    case 'arch':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6D5015" />
            </linearGradient>
          </defs>
          <path
            d="M52 122 V65 Q52 22 100 16 Q148 22 148 65 V122 Z"
            fill="#0A1512"
            stroke={`url(#grad-${item.id})`}
            strokeWidth="2.4"
          />
          <path
            d="M62 114 V68 Q62 34 100 28 Q138 34 138 68 V114 Z"
            fill="none"
            stroke={accent}
            strokeWidth="0.9"
            strokeOpacity="0.55"
          />
          <text
            x="100"
            y="78"
            textAnchor="middle"
            fill={`url(#grad-${item.id})`}
            fontFamily="Cormorant Garamond, serif"
            fontStyle="italic"
            fontSize="20"
            fontWeight="600"
          >
            {item.preset.text}
          </text>
        </svg>
      );

    case 'lotus':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#6E5216" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="70" r="50" fill="none" stroke={`url(#grad-${item.id})`} strokeWidth="2" />
          {[-45, -22, 0, 22, 45].map((rot) => (
            <path
              key={rot}
              d="M100 32 Q115 62 100 94 Q85 62 100 32 Z"
              fill="none"
              stroke={`url(#grad-${item.id})`}
              strokeWidth="1.6"
              transform={`rotate(${rot} 100 84)`}
            />
          ))}
          <text
            x="100"
            y="76"
            textAnchor="middle"
            fill={`url(#grad-${item.id})`}
            fontFamily="Noto Sans Devanagari, sans-serif"
            fontSize="22"
            fontWeight="700"
          >
            ॐ
          </text>
        </svg>
      );

    case 'triptych':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#4F5861" />
            </linearGradient>
          </defs>
          {[32, 78, 124].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y={idx === 1 ? 18 : 26}
                width="40"
                height={idx === 1 ? 104 : 88}
                rx="4"
                fill="#0A1412"
                stroke={`url(#grad-${item.id})`}
                strokeWidth="1.8"
              />
              <line
                x1={x + 8}
                y1={idx === 1 ? 30 : 38}
                x2={x + 32}
                y2={idx === 1 ? 110 : 102}
                stroke={accent}
                strokeWidth="1.2"
                strokeOpacity="0.7"
              />
              <circle cx={x + 20} cy="70" r="10" fill="none" stroke={accent} strokeWidth="1.3" />
            </g>
          ))}
        </svg>
      );

    case 'wedding':
      return (
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]">
          <defs>
            <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C7" />
              <stop offset="50%" stopColor={accent} />
              <stop offset="100%" stopColor="#775716" />
            </linearGradient>
          </defs>
          <rect x="44" y="16" width="112" height="108" rx="56" fill="#132923" stroke={`url(#grad-${item.id})`} strokeWidth="2.2" />
          <text
            x="100"
            y="66"
            textAnchor="middle"
            fill={`url(#grad-${item.id})`}
            fontFamily="Great Vibes, cursive"
            fontSize="24"
          >
            {item.preset.text}
          </text>
          <text
            x="100"
            y="88"
            textAnchor="middle"
            fill="#9EB3AC"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="8"
            letterSpacing="2"
          >
            WELCOME TO OUR FOREVER
          </text>
        </svg>
      );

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
      className="group relative rounded-3xl bg-[#153029]/75 border border-[#26493F] hover:border-[#D4AF37]/60 p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 shadow-atelier"
    >
      {/* Artwork Stage */}
      <div>
        <div
          style={{ transform: 'translateZ(20px)' }}
          className="relative h-48 rounded-2xl bg-gradient-to-br from-[#0E241E] to-[#081411] border border-[#26493F]/80 overflow-hidden flex items-center justify-center p-4 mb-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(212,175,55,0.12),transparent_65%)]"
          />
          <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
            <MotifArtwork item={item} />
          </div>
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0D1F1A]/85 border border-[#26493F] text-[10px] font-medium text-[#E6C775]">
            {item.dimensions}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-serif text-xl text-[#F7F3EB] group-hover:text-[#E6C775] transition-colors">
            {item.title}
          </h3>
          <span className="font-serif text-lg font-semibold text-[#D4AF37] shrink-0">
            ₹{item.price.toLocaleString('en-IN')}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#9EB3AC] leading-relaxed mb-4">
          {item.subtitle}
        </p>
      </div>

      <div className="space-y-4 pt-3 border-t border-[#26493F]/70">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9EB3AC]">
          <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{item.material}</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onCustomizeInStudio(item.preset)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0D1F1A] border border-[#26493F] hover:border-[#D4AF37] text-[#F7F3EB] text-xs font-medium transition-all"
          >
            <Sliders className="w-3.5 h-3.5 text-[#D4AF37]" />
            Customize
          </button>

          <button
            type="button"
            onClick={() => onAddGalleryItem(item)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#0D1F1A] text-xs font-bold hover:brightness-110 transition-all"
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
  activeCategory,
  onChangeCategory,
  activeSubcategory,
  onChangeSubcategory,
  onCustomizeInStudio,
  onAddGalleryItem,
}) {
  const subConfig = SUBCATEGORY_CONFIG[activeCategory] || null;

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (item.category !== activeCategory) return false;
    if (subConfig && activeSubcategory) {
      return item.subcategory === activeSubcategory;
    }
    return true;
  });

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 border-t border-[#26493F]/50 bg-[#0B1B16]/55"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37] mb-3">
              3D CURATED COLLECTIONS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F7F3EB] tracking-tight">
              Architectural Wall Art &amp; Signage
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9EB3AC] max-w-md">
            Hover to inspect the 3D relief angle, or load any silhouette straight into Name Studio
            to personalize the typography and mirror finish.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-4 scrollbar-none">
          {GALLERY_CATEGORIES.map((category) => {
            const active = category === activeCategory;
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
                    ? 'bg-[#D4AF37] text-[#0D1F1A] border-[#E6C775] font-semibold shadow-gold-glow'
                    : 'bg-[#153029]/70 text-[#9EB3AC] border-[#26493F] hover:text-[#F7F3EB] hover:border-[#C5A059]/60'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Subcategory Chips (MDF & Acrylic Cutouts / Clock Accessories) */}
        {subConfig ? (
          <div className="flex flex-wrap items-center gap-2 mb-8 pt-2">
            <button
              type="button"
              onClick={() => onChangeSubcategory(null)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                !activeSubcategory
                  ? 'bg-[#F7F3EB] text-[#0D1F1A] border-[#F7F3EB]'
                  : 'bg-[#0D1F1A]/75 text-[#9EB3AC] border-[#26493F] hover:text-[#F7F3EB] hover:border-[#D4AF37]/50'
              }`}
            >
              {subConfig.allLabel}
            </button>
            {subConfig.items.map((sub) => {
              const selected = activeSubcategory === sub.slug;
              return (
                <button
                  key={sub.slug}
                  type="button"
                  onClick={() => onChangeSubcategory(sub.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    selected
                      ? 'bg-[#F7F3EB] text-[#0D1F1A] border-[#F7F3EB] font-semibold'
                      : 'bg-[#0D1F1A]/75 text-[#9EB3AC] border-[#26493F] hover:text-[#F7F3EB] hover:border-[#D4AF37]/50'
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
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
