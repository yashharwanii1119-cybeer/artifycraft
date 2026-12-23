import React from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, ExternalLink, Layers, Ruler, ShoppingBag, Sliders } from 'lucide-react';
import {
  ACRYLIC_PRINTING_SUBCATEGORIES,
  CLOCK_ACCESSORIES_SUBCATEGORIES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  MDF_ACRYLIC_SUBCATEGORIES,
  MDF_CLOCK_BASE_SHAPES,
  NAMEPLATE_SUBCATEGORIES,
} from '../data/studioData';
import { getProductPageHref, getCollectionsPageHref, getHomeHref } from '../utils/productRoute';

export function formatGalleryPrice(item) {
  return item.showDecimals || item.compareAtPrice
    ? `₹${item.price.toFixed(2)}`
    : `₹${item.price.toLocaleString('en-IN')}`;
}

const SUBCATEGORY_CONFIG = {
  'Acrylic Cutouts': {
    allLabel: 'All Acrylic',
    items: MDF_ACRYLIC_SUBCATEGORIES.filter((s) => s.slug.startsWith('acrylic-')),
  },
  'MDF Cutouts': {
    allLabel: null,
    items: [{ slug: 'round', label: 'Round' }, { slug: 'square', label: 'Square' }],
  },
  'Clock Accessories': {
    allLabel: 'All Clock Parts',
    items: CLOCK_ACCESSORIES_SUBCATEGORIES,
  },
  'UV Printing': {
    allLabel: null,
    items: [
      { slug: 'acrylic', label: 'Acrylic' },
      { slug: 'metal', label: 'Metal' },
      { slug: 'uv-sticker', label: 'UV Sticker' },
      { slug: 'glass', label: 'Glass' },
    ],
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

export function MotifArtwork({ item }) {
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

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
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

  const productHref = getProductPageHref(item.id);

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        if (
          item.subcategory === 'wooden-nameplate' &&
          onUnderProcess
        ) {
          onUnderProcess(item);
          return;
        }
        window.location.hash = `#/product/${item.id}`;
      }}
      className="group relative rounded-3xl bg-white border border-[#EAE6DF] hover:border-[#B59449]/60 p-5 sm:p-6 flex flex-col cursor-pointer transition-colors duration-300 shadow-sm hover:shadow-md"
    >
      {/* Artwork Stage — Minimal Closed Header Visual */}
      <button
        type="button"
        aria-label={`Toggle details for ${item.title}`}
        className="relative w-full aspect-[4/3] rounded-2xl bg-[#F8F7F4] border border-[#EAE6DF] overflow-hidden flex items-center justify-center p-4 mb-4 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(34,197,94,0.08),transparent_65%)]"
        />
        <div className="w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              className="max-h-full max-w-full object-contain drop-shadow-[0_12px_20px_rgba(15,31,23,0.14)]"
            />
          ) : (
            <MotifArtwork item={item} />
          )}
        </div>
        {item.dimensions && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#D1E3D8] text-[10px] font-medium text-[#14532D]">
            {item.dimensions}
          </span>
        )}
      </button>

      {/* Compact Closed Card Title & Price Row */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-lg sm:text-xl text-[#0F1F17] group-hover:text-[#14532D] transition-colors leading-snug">
          {item.title}
        </h3>
        {item.compareAtPrice ? (
          <div className="text-right shrink-0">
            <span className="font-serif text-lg font-semibold text-[#14532D] block leading-tight">
              {formatGalleryPrice(item)}
            </span>
            <span className="text-xs text-[#475569] line-through block">
              ₹{item.compareAtPrice.toFixed(2)}
            </span>
          </div>
        ) : (
          <span className="font-serif text-lg font-semibold text-[#14532D] shrink-0">
            {formatGalleryPrice(item)}
          </span>
        )}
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
  limit = null,
  isFullCatalog = false,
}) {
  const [underProcessItem, setUnderProcessItem] = React.useState(null);
  const [activeDeity, setActiveDeity] = React.useState(null);
  const [activeMdfSub, setActiveMdfSub] = React.useState(null);

  React.useEffect(() => {
    if (!underProcessItem) return;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setUnderProcessItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [underProcessItem]);

  const DISPLAY_CATEGORIES = ['Acrylic Cutouts', 'MDF Cutouts', ...GALLERY_CATEGORIES.filter((c) => c !== 'MDF & Acrylic Cutouts').map((c) => (c === 'Acrylic Printing' ? 'UV Printing' : c))];
  const safeCategory = DISPLAY_CATEGORIES.includes(activeCategory)
    ? activeCategory
    : (activeCategory === 'MDF & Acrylic Cutouts' ? 'Acrylic Cutouts' : activeCategory === 'Acrylic Printing' ? 'UV Printing' : DISPLAY_CATEGORIES[0]);
  const subConfig = SUBCATEGORY_CONFIG[safeCategory] || null;

  const isClockBaseShape = MDF_CLOCK_BASE_SHAPES.some((s) => s.slug === activeSubcategory);
  const showClockBaseShapes =
    (safeCategory === 'MDF Cutouts' || safeCategory === 'MDF & Acrylic Cutouts' || safeCategory === 'Clock Accessories') &&
    (activeSubcategory === 'mdf-clock-base' || isClockBaseShape);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchesCategory =
      safeCategory === 'Acrylic Cutouts'
        ? item.category === 'MDF & Acrylic Cutouts' && String(item.subcategory || '').startsWith('acrylic-')
        : safeCategory === 'MDF Cutouts'
          ? item.category === 'MDF & Acrylic Cutouts' && !String(item.subcategory || '').startsWith('acrylic-')
          : safeCategory === 'UV Printing'
            ? item.category === 'Acrylic Printing' || item.category === 'UV Printing'
            : item.category === safeCategory || item.extraCategories?.includes(safeCategory);
    if (!matchesCategory) return false;
    if (safeCategory === 'UV Printing') {
      const sub = activeSubcategory || 'acrylic';
      if (sub === 'glass' || sub === 'metal' || sub === 'uv-sticker') return false;
      if (sub !== 'acrylic') {
        return (item.category === 'Acrylic Printing' || item.category === 'UV Printing') && item.subcategory === sub;
      }
      if (activeDeity) {
        return (item.category === 'Acrylic Printing' || item.category === 'UV Printing') && item.subcategory === activeDeity;
      }
      return item.category === 'Acrylic Printing' || item.category === 'UV Printing';
    }
    if (safeCategory === 'MDF Cutouts') {
      const shape = activeSubcategory === 'square' ? 'square' : 'round';
      const t = (item.title || '').toLowerCase();
      if (/octagon|hexagon|oval|heart|star/.test(t)) return false;
      const matchesShape = shape === 'square' ? t.includes('square') : (t.includes('round') || !t.includes('square'));
      if (!matchesShape) return false;
      if (activeMdfSub) {
        return item.subcategory === activeMdfSub;
      }
      return true;
    }
    if (subConfig && activeSubcategory) {
      return item.subcategory === activeSubcategory || item.parentSubcategory === activeSubcategory;
    }
    return true;
  });
  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <section
      id="gallery"
      className={`relative ${isFullCatalog ? "pt-28 sm:pt-32 pb-20 sm:pb-28" : "py-20 sm:py-28"} bg-white`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B59449] mb-3">
              CURATED COLLECTIONS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1E1E1E] tracking-tight">
              Architectural Wall Art &amp; Signage
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#66635E] max-w-md">
            Hover to inspect the 3D relief angle, or load any silhouette straight into Name Studio
            to personalize the typography and mirror finish.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-4 scrollbar-none">
          {DISPLAY_CATEGORIES.map((category) => {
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
                    ? 'bg-[linear-gradient(135deg,#E8C86B_0%,#CFA239_55%,#B08423_100%)] text-[#14261B] font-semibold border-[#F6E29E] shadow-[0_4px_16px_rgba(212,175,55,0.32)]'
                    : 'bg-[linear-gradient(135deg,rgba(16,42,28,0.92),rgba(24,58,38,0.88))] backdrop-blur-[10px] border-[#D4AF37]/35 text-[#F3E2A6] hover:border-[#E6C770]/70 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(22,56,38,0.95),rgba(32,76,50,0.92))]'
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
              {subConfig.allLabel && (
              <button
                type="button"
                onClick={() => onChangeSubcategory(null)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider border transition-all duration-300 ease-out ${
                  !activeSubcategory
                    ? 'bg-[linear-gradient(135deg,#E8C86B_0%,#CFA239_55%,#B08423_100%)] text-[#14261B] font-semibold border-[#F6E29E] shadow-[0_4px_16px_rgba(212,175,55,0.32)]'
                    : 'bg-[linear-gradient(135deg,rgba(16,42,28,0.92),rgba(24,58,38,0.88))] backdrop-blur-[10px] border-[#D4AF37]/35 text-[#F3E2A6] hover:border-[#E6C770]/70 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(22,56,38,0.95),rgba(32,76,50,0.92))]'
                }`}
              >
                {subConfig.allLabel}
              </button>
              )}
              {subConfig.items.map((sub, idx) => {
                const selected =
                  activeSubcategory === sub.slug ||
                  (!subConfig.allLabel && !activeSubcategory && idx === 0) ||
                  (sub.slug === 'mdf-clock-base' && isClockBaseShape);
                return (
                  <button
                    key={sub.slug}
                    type="button"
                    onClick={() => onChangeSubcategory(sub.slug)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider border transition-all duration-300 ease-out ${
                      selected
                        ? 'bg-[linear-gradient(135deg,#E8C86B_0%,#CFA239_55%,#B08423_100%)] text-[#14261B] font-semibold border-[#F6E29E] shadow-[0_4px_16px_rgba(212,175,55,0.32)]'
                        : 'bg-[linear-gradient(135deg,rgba(16,42,28,0.92),rgba(24,58,38,0.88))] backdrop-blur-[10px] border-[#D4AF37]/35 text-[#F3E2A6] hover:border-[#E6C770]/70 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(22,56,38,0.95),rgba(32,76,50,0.92))]'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {/* Row 3: Deity Sub-Class Pills under UV Printing -> Acrylic */}
            {safeCategory === 'UV Printing' && (!activeSubcategory || activeSubcategory === 'acrylic') && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveDeity(null)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider border transition-all duration-200 ${
                    !activeDeity
                      ? 'bg-[linear-gradient(135deg,#E8C86B_0%,#CFA239_55%,#B08423_100%)] text-[#14261B] font-semibold border-[#F6E29E] shadow-[0_4px_16px_rgba(212,175,55,0.32)]'
                      : 'bg-[#F8F7F4] border-[#EAE6DF] text-[#1E1E1E] hover:border-[#B59449]'
                  }`}
                >
                  All
                </button>
                {ACRYLIC_PRINTING_SUBCATEGORIES.map((deity) => {
                  const isSel = activeDeity === deity.slug;
                  return (
                    <button
                      key={deity.slug}
                      type="button"
                      onClick={() => setActiveDeity(deity.slug)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider border transition-all duration-200 ${
                        isSel
                          ? 'bg-[linear-gradient(135deg,#E8C86B_0%,#CFA239_55%,#B08423_100%)] text-[#14261B] font-semibold border-[#F6E29E] shadow-[0_4px_16px_rgba(212,175,55,0.32)]'
                          : 'bg-[#F8F7F4] border-[#EAE6DF] text-[#1E1E1E] hover:border-[#B59449]'
                      }`}
                    >
                      {deity.label}
                    </button>
                  );
                })}
              </div>
            )}

            {showClockBaseShapes && (
              <div
                data-testid="mdf-clock-base-shapes"
                className="flex flex-wrap items-center gap-2 pt-2 "
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#14532D] mr-1">
                  MDF Clock Base Shapes:
                </span>
                <button
                  type="button"
                  onClick={() => onChangeSubcategory('mdf-clock-base')}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                    activeSubcategory === 'mdf-clock-base'
                      ? 'bg-[linear-gradient(135deg,#E8C86B_0%,#CFA239_55%,#B08423_100%)] text-[#14261B] font-semibold border-[#F6E29E] shadow-[0_4px_16px_rgba(212,175,55,0.32)]'
                      : 'bg-[linear-gradient(135deg,rgba(16,42,28,0.92),rgba(24,58,38,0.88))] backdrop-blur-[10px] border-[#D4AF37]/35 text-[#F3E2A6] hover:border-[#E6C770]/70 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(22,56,38,0.95),rgba(32,76,50,0.92))]'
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
                          ? 'bg-[linear-gradient(135deg,#E8C86B_0%,#CFA239_55%,#B08423_100%)] text-[#14261B] font-semibold border-[#F6E29E] shadow-[0_4px_16px_rgba(212,175,55,0.32)]'
                          : 'bg-[linear-gradient(135deg,rgba(16,42,28,0.92),rgba(24,58,38,0.88))] backdrop-blur-[10px] border-[#D4AF37]/35 text-[#F3E2A6] hover:border-[#E6C770]/70 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(22,56,38,0.95),rgba(32,76,50,0.92))]'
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
          className="grid md:grid-cols-2 lg:grid-cols-3 items-start gap-6 lg:gap-7"
          style={{ perspective: 1100 }}
        >
          {visibleItems.map((item) => (
            <TiltGalleryCard
              key={item.id}
              item={item}
              onCustomizeInStudio={onCustomizeInStudio}
              onAddGalleryItem={onAddGalleryItem}
            />
          ))}
        </div>

        {limit && (
          <div className="mt-10 flex justify-center">
            <a
              href={getCollectionsPageHref()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="explore-all-collection"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#14532D] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base border border-[#D4AF37]/50 shadow-[0_12px_30px_rgba(15,31,23,0.18)] transition-all duration-300"
            >
              <span>Explore All Collection</span>
              <ExternalLink className="w-4 h-4 text-[#E6C770]" />
            </a>
          </div>
        )}

        {isFullCatalog && (
          <div className="mt-10 flex justify-center">
            <a
              href={getHomeHref('#gallery')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/85 hover:bg-white text-[#14532D] font-semibold text-sm border border-[#D1E3D8] shadow-sm transition-all"
            >
              Back to Home
            </a>
          </div>
        )}
      </div>
      {underProcessItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setUnderProcessItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-transparent p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto w-full max-w-md rounded-2xl bg-[#0B2016]/95 border border-[#D4AF37]/50 text-[#F5F1E8] shadow-2xl px-7 py-6 text-center"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E6C25F] mb-2">
              Under Process
            </p>
            <h3 className="font-serif text-xl sm:text-2xl text-[#FAF5E4] mb-2">
              {underProcessItem.title}
            </h3>
            <p className="text-sm text-[#F5F1E8]/85 leading-relaxed mb-6">
              This collection is currently being prepared in the ArtifyCraftz studio.
            </p>
            <button
              type="button"
              onClick={() => setUnderProcessItem(null)}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E8C86B] via-[#CFA239] to-[#B08423] text-[#0B1712] text-xs sm:text-sm font-semibold shadow-md hover:brightness-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
