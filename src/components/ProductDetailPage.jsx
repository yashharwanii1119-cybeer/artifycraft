import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import NameStudio from './NameStudio';
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { GALLERY_ITEMS, STUDIO_FONTS, WHATSAPP_NUMBER } from '../data/studioData';
import { MotifArtwork, formatGalleryPrice } from './GallerySection';
import { getHomeHref, getProductPageHref } from '../utils/productRoute';

function AutoFitText({
  text,
  maxFontPx = 28,
  minFontPx = 10,
  className = '',
  style = {},
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const fit = () => {
      let size = maxFontPx;
      el.style.fontSize = `${size}px`;
      const maxW = parent.clientWidth - 4;
      const maxH = parent.clientHeight - 2;
      while ((el.scrollWidth > maxW || (maxH > 0 && el.scrollHeight > maxH)) && size > minFontPx) {
        size -= 0.5;
        el.style.fontSize = `${size}px`;
      }
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, [text, maxFontPx, minFontPx]);

  return (
    <span ref={ref} style={style} className={`whitespace-nowrap ${className}`}>
      {text}
    </span>
  );
}

export default function ProductDetailPage({
  productSlug,
  onAddGalleryItem,
  onCustomizeInStudio,
  onNavigateCatalog,
}) {
  const item = useMemo(
    () => GALLERY_ITEMS.find((entry) => entry.id === productSlug) || null,
    [productSlug]
  );

  const [selectedFinish, setSelectedFinish] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [previewMode, setPreviewMode] = useState('customizer'); // 'customizer' | 'photo'
  const [openLineTool, setOpenLineTool] = useState('line1');
  const [lines, setLines] = useState({
    line1: { label: 'Line 1 — Primary Title', text: '', visible: true, fontId: 'cinzel', x: 0, y: 0, size: 28 },
    line2: { label: 'Line 2 — Second Title', text: '', visible: true, fontId: 'cinzel', x: 0, y: 0, size: 22 },
    line3: { label: 'Line 3 — Family Member Names', text: '', visible: true, fontId: 'great-vibes', x: 0, y: 0, size: 17 },
    line4: { label: 'Line 4 — House / Flat Number', text: '', visible: true, fontId: 'montserrat', x: 0, y: 0, size: 13 },
  });

  const isNameplate = item?.category === 'Nameplates';
  const isApartmentDirectory = item?.id === 'np-atelier-02';
  const isGaneshaMarble = item?.id === 'np-atelier-03';
  const isSnakePlantMarble = item?.id === 'np-atelier-04';
  const isSukhSagarDirectory = item?.id === 'np-ritwikas-05';
  const isAuspiciousCircular = item?.id === 'np-ritwikas-06';
  const isFloralTealHorizontal = item?.id === 'np-ritwikas-07';
  const isGaneshaRoofSquare = item?.id === 'np-ritwikas-08';
  const isRadhaKrishnaHorizontal = item?.id === 'np-ritwikas-09';
  const isMarbleChevron = item?.id === 'np-ritwikas-10';
  const isCustomAcrylicNameCutout = /custom\s*acrylic\s*name\s*cutout/i.test(item?.title || item?.name || '');
  const [studioConfig, setStudioConfig] = useState({
    text: 'Aarohi',
    fontId: 'great-vibes',
    finishId: 'mirror-gold',
    widthInches: 12,
  });
  const WA_PLATE_CONFIGS = {
    'np-ritwikas-11': {
      layoutName: 'Black & Rose-Gold Copper Plaque Layout',
      fields: [
        { key: 'topText', label: 'Top Mantra / Prefix', placeholder: 'e.g., || जय श्री श्याम ||', maxLength: 24 },
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., KRISHNA\nNIWAS', maxLength: 24, multiline: true },
        { key: 'subNames', label: 'Family / Couple Names', placeholder: 'e.g., KISHAN & MADHU', maxLength: 28 },
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-204', maxLength: 10 },
      ],
      zones: {
        topText: { left: '16%', top: '12%', width: '35%', height: '9%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 600, color: '#E8C5B0', maxFontPx: 14, minFontPx: 8 },
        mainTitle: { left: '14%', top: '24%', width: '39%', height: '38%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#F5E6DC', maxFontPx: 30, minFontPx: 12, uppercase: true, tracking: '0.03em' },
        subNames: { left: '16%', top: '67%', width: '35%', height: '12%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#E8C5B0', maxFontPx: 15, minFontPx: 8, uppercase: true },
        flatNo: { left: '61%', top: '39%', width: '27%', height: '22%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#181412', maxFontPx: 26, minFontPx: 11 },
      },
    },
    'np-ritwikas-13': {
      layoutName: 'Circular Ganesha Side-Medallion Layout',
      fields: [
        { key: 'topText', label: 'Greeting / Prefix', placeholder: 'e.g., Welcome to our', maxLength: 22 },
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., Happy\nPlace', maxLength: 24, multiline: true },
        { key: 'subNames', label: 'Family / Couple Names', placeholder: 'e.g., RAVI\nKAVITA', maxLength: 28, multiline: true },
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-204', maxLength: 10 },
      ],
      zones: {
        topText: { left: '22%', top: '25%', width: '36%', height: '7%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 500, color: '#E8C476', maxFontPx: 15, minFontPx: 9 },
        mainTitle: { left: '18%', top: '33%', width: '44%', height: '26%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#E6B84C', maxFontPx: 34, minFontPx: 14 },
        subNames: { left: '22%', top: '63%', width: '36%', height: '18%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#F3E2B3', maxFontPx: 18, minFontPx: 9, uppercase: true },
        flatNo: { left: '65%', top: '43%', width: '21%', height: '14%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#1A1510', maxFontPx: 20, minFontPx: 9 },
      },
    },
    'np-ritwikas-12': {
      layoutName: 'Imperial Crest Round Marble & Gold Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., Shreeji\nKrupa', maxLength: 24, multiline: true },
        { key: 'subNames', label: 'Subtitle / Family Line', placeholder: 'e.g., SHARMA FAMILY', maxLength: 28 },
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-204', maxLength: 10 },
      ],
      zones: {
        mainTitle: { left: '24%', top: '21%', width: '52%', height: '28%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#F2CE79', maxFontPx: 42, minFontPx: 15 },
        subNames: { left: '27%', top: '46%', width: '46%', height: '7.5%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#D9AE4E', maxFontPx: 16, minFontPx: 9, uppercase: true },
        flatNo: { left: '38.5%', top: '65.5%', width: '23%', height: '16.5%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#1D140B', maxFontPx: 22, minFontPx: 10 },
      },
    },
    'np-ritwikas-14': {
      layoutName: 'Panchmukhi Hanuman & Golden Flute Layout',
      fields: [
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., 422', maxLength: 10 },
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., Hanumat Kripa', maxLength: 22 },
        { key: 'subNames', label: 'Family / Surname', placeholder: "e.g., Sharma's", maxLength: 22 },
      ],
      zones: {
        flatNo: { left: '72%', top: '19%', width: '18%', height: '14%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#4A2C11', maxFontPx: 24, minFontPx: 11 },
        mainTitle: { left: '50%', top: '48%', width: '43%', height: '19%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#4A2C11', maxFontPx: 26, minFontPx: 12 },
        subNames: { left: '54%', top: '69%', width: '36%', height: '13%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#4A2C11', maxFontPx: 24, minFontPx: 11 },
      },
    },
    'np-ritwikas-15': {
      layoutName: 'Cream & Walnut Pendant-Lamp Layout',
      fields: [
        { key: 'topText', label: 'Greeting / Prefix', placeholder: 'e.g., Welcome to our', maxLength: 22 },
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., Happy Place', maxLength: 24 },
        { key: 'subNames', label: 'Family / Couple Names', placeholder: 'e.g., RAHUL & PRIYA SHARMA', maxLength: 32 },
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-204', maxLength: 10 },
      ],
      zones: {
        topText: { left: '34%', top: '23%', width: '36%', height: '9%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 500, color: '#4A2E14', maxFontPx: 18, minFontPx: 10 },
        mainTitle: { left: '30%', top: '34%', width: '44%', height: '20%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#3E240D', maxFontPx: 34, minFontPx: 14 },
        subNames: { left: '30%', top: '57%', width: '44%', height: '11%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#2B1B0E', maxFontPx: 15, minFontPx: 8, uppercase: true },
        flatNo: { left: '41%', top: '74%', width: '22%', height: '10%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#2A1D12', maxFontPx: 20, minFontPx: 10 },
      },
    },
    'np-ritwikas-16': {
      layoutName: 'Mountain Lake & Lantern Scenic Layout',
      fields: [
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., 201', maxLength: 10 },
        { key: 'topText', label: 'Greeting / Prefix', placeholder: 'e.g., Welcome to', maxLength: 20 },
        { key: 'mainTitle', label: 'Main Family / Residence Title', placeholder: "e.g., YOGI'S", maxLength: 18 },
        { key: 'subNames', label: 'Tagline / Subtitle', placeholder: 'e.g., Every Family\nhas a story', maxLength: 30, multiline: true },
      ],
      zones: {
        flatNo: { left: '38%', top: '11%', width: '24%', height: '9%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#1E293B', maxFontPx: 18, minFontPx: 10 },
        topText: { left: '28%', top: '32%', width: '44%', height: '10%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#5A3410', maxFontPx: 22, minFontPx: 11 },
        mainTitle: { left: '22%', top: '42%', width: '56%', height: '16%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#1E293B', maxFontPx: 32, minFontPx: 14, uppercase: true },
        subNames: { left: '28%', top: '59%', width: '44%', height: '16%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 700, color: '#7F1D1D', maxFontPx: 16, minFontPx: 9 },
      },
    },
    'np-ritwikas-17': {
      layoutName: 'Krishna Peacock Feather & Flute Layout',
      fields: [
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., 3', maxLength: 10 },
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., कृष्णाय', maxLength: 22 },
        { key: 'subNames', label: 'Family / Surname', placeholder: "e.g., Jain's", maxLength: 22 },
      ],
      zones: {
        flatNo: { left: '72%', top: '19%', width: '18%', height: '14%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#3E240D', maxFontPx: 24, minFontPx: 11 },
        mainTitle: { left: '50%', top: '50%', width: '43%', height: '19%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#3E240D', maxFontPx: 28, minFontPx: 12 },
        subNames: { left: '54%', top: '71%', width: '36%', height: '13%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#3E240D', maxFontPx: 24, minFontPx: 11 },
      },
    },
    'np-ritwikas-18': {
      layoutName: 'Wooden Temple Bell & Diya Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: "e.g., JAIN'S", maxLength: 20 },
        { key: 'subNames', label: 'Family / Couple Names', placeholder: 'e.g., Kishan & Madhu', maxLength: 28 },
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-204', maxLength: 10 },
      ],
      zones: {
        mainTitle: { left: '47%', top: '20%', width: '43%', height: '24%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#2B180A', maxFontPx: 32, minFontPx: 14, uppercase: true },
        subNames: { left: '47%', top: '56%', width: '43%', height: '14%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#3A210F', maxFontPx: 22, minFontPx: 10 },
        flatNo: { left: '54%', top: '72%', width: '29%', height: '11%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#2B180A', maxFontPx: 18, minFontPx: 9 },
      },
    },
    'np-ritwikas-19': {
      layoutName: 'Square Marble House & Heart Divider Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: "e.g., Aru's Home", maxLength: 22 },
        { key: 'subNames', label: 'Family / Couple Names', placeholder: 'e.g., Kishan & Madhu', maxLength: 28 },
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., 302', maxLength: 10 },
      ],
      zones: {
        mainTitle: { left: '16%', top: '43%', width: '68%', height: '15%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#181512', maxFontPx: 30, minFontPx: 12 },
        subNames: { left: '20%', top: '65%', width: '60%', height: '12%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#2A2118', maxFontPx: 24, minFontPx: 11 },
        flatNo: { left: '34%', top: '79%', width: '32%', height: '10%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#181512', maxFontPx: 20, minFontPx: 10 },
      },
    },
    'np-ritwikas-20': {
      layoutName: 'Dark Wood Peacock & Floral Layout',
      fields: [
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-201', maxLength: 10 },
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., Vrindavan', maxLength: 22 },
        { key: 'subNames', label: 'Family / Couple Names', placeholder: 'e.g., Sonu & Neeta', maxLength: 28 },
      ],
      zones: {
        flatNo: { left: '72%', top: '13%', width: '18%', height: '9%', align: 'right', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#F3E2B3', maxFontPx: 16, minFontPx: 9 },
        mainTitle: { left: '46%', top: '24%', width: '44%', height: '24%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#E6B84C', maxFontPx: 34, minFontPx: 14 },
        subNames: { left: '46%', top: '62%', width: '44%', height: '15%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 700, color: '#E6B84C', maxFontPx: 20, minFontPx: 10 },
      },
    },
    'np-ritwikas-21': {
      layoutName: 'Wooden Om & Stone Wall Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., SHIV DHAM', maxLength: 22, multiline: true },
        { key: 'subNames', label: 'Family / Couple Names', placeholder: 'e.g., Kishan & Madhu', maxLength: 28 },
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-204', maxLength: 10 },
      ],
      zones: {
        mainTitle: { left: '39.5%', top: '17%', width: '50.5%', height: '23%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#2C1406', maxFontPx: 42, minFontPx: 15, uppercase: true },
        subNames: { left: '40%', top: '63.5%', width: '48%', height: '9.5%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#3B1E0B', maxFontPx: 26, minFontPx: 12 },
        flatNo: { left: '52%', top: '73%', width: '26%', height: '8.5%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#2C1406', maxFontPx: 21, minFontPx: 10 },
      },
    },
    'np-ritwikas-wooden-01': {
      layoutName: 'Vertical 3D Wooden Raised White Panel Layout',
      fields: [
        { key: 'flatNo', label: 'House / Flat Number', placeholder: 'e.g., B-204', maxLength: 12 },
        { key: 'mainTitle', label: 'Main Residence Title', placeholder: 'e.g., SHARMA\nNIWAS', maxLength: 24, multiline: true },
        { key: 'subNames', label: 'Family / Member Names', placeholder: 'e.g., Ravi & Madhu', maxLength: 36, multiline: true },
      ],
      zones: {
        flatNo: { left: '36%', top: '20%', width: '53%', height: '11%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#1F1916', maxFontPx: 22, minFontPx: 10 },
        mainTitle: { left: '36%', top: '33%', width: '53%', height: '22%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#1C1512', maxFontPx: 28, minFontPx: 12, uppercase: true },
        subNames: { left: '36%', top: '57%', width: '53%', height: '17%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#3B1E0B', maxFontPx: 22, minFontPx: 10 },
      },
    },
    'np-ritwikas-wooden-02': {
      layoutName: 'Live-Edge Organic Wood Slab Layout',
      fields: [
        { key: 'topText', label: 'Top Greeting / Prefix', placeholder: 'e.g., Welcome to', maxLength: 22 },
        { key: 'mainTitle', label: 'Main Residence / Family Title', placeholder: 'e.g., SHARMA\nFARM HOUSE', maxLength: 26, multiline: true },
        { key: 'subNames', label: 'Family Member Names', placeholder: 'e.g., Ravi & Madhu', maxLength: 36, multiline: true },
        { key: 'flatNo', label: 'Flat / Plot Number', placeholder: 'e.g., PLOT 24', maxLength: 12 },
      ],
      zones: {
        topText: { left: '25%', top: '24%', width: '48%', height: '11%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#F5D58E', maxFontPx: 20, minFontPx: 10 },
        mainTitle: { left: '18%', top: '36%', width: '62%', height: '24%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 700, color: '#F7D994', maxFontPx: 30, minFontPx: 12, uppercase: true },
        subNames: { left: '22%', top: '61%', width: '54%', height: '14%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#FCEBC7', maxFontPx: 22, minFontPx: 10 },
        flatNo: { left: '34%', top: '75%', width: '30%', height: '10%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#F5D58E', maxFontPx: 20, minFontPx: 10 },
      },
    },
    'np-ritwikas-wooden-03': {
      layoutName: 'Krishna Face Outline Wooden Layout',
      fields: [
        { key: 'flatNo', label: 'Top Greeting / House No.', placeholder: 'e.g., B-204', maxLength: 16 },
        { key: 'mainTitle', label: 'Main Residence / Family Title', placeholder: 'e.g., KRISHNA\nNIWAS', maxLength: 26, multiline: true },
        { key: 'subNames', label: 'Family Member Names', placeholder: 'e.g., Kishan & Madhu', maxLength: 36, multiline: true },
      ],
      zones: {
        flatNo: { left: '37%', top: '21%', width: '55%', height: '12%', align: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: '#3A1D0E', maxFontPx: 20, minFontPx: 10 },
        mainTitle: { left: '36%', top: '35%', width: '57%', height: '25%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 700, color: '#24130A', maxFontPx: 30, minFontPx: 12, uppercase: true },
        subNames: { left: '37%', top: '62%', width: '55%', height: '18%', align: 'center', fontFamily: "'Great Vibes', cursive", fontWeight: 600, color: '#4A2613', maxFontPx: 22, minFontPx: 10 },
      },
    },
    'np-ritwikas-wooden-04': {
      layoutName: 'CA Monogram & White Divider Bar Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Title', placeholder: 'e.g., CA RAVI\nSHARMA', maxLength: 28, multiline: true },
        { key: 'subNames', label: 'Subtitle / Designation', placeholder: 'e.g., CHARTERED ACCOUNTANT', maxLength: 34, multiline: true },
      ],
      zones: {
        mainTitle: { left: '16%', top: '44%', width: '68%', height: '24%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#FFFFFF', maxFontPx: 30, minFontPx: 12, uppercase: true },
        subNames: { left: '20%', top: '77%', width: '60%', height: '13%', align: 'center', fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: '#F8F4EE', maxFontPx: 16, minFontPx: 9, uppercase: true },
      },
    },
    'np-ritwikas-wooden-07': {
      layoutName: 'Horizontal Wood & Lower White Bar Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Residence / Family Title', placeholder: 'e.g., SHARMA\nNIWAS', maxLength: 28, multiline: true },
        { key: 'subNames', label: 'Names / House No.', placeholder: 'e.g., Ravi & Madhu • B-204', maxLength: 36, multiline: true },
      ],
      zones: {
        mainTitle: { left: '14%', top: '23%', width: '72%', height: '33%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#FFFFFF', maxFontPx: 34, minFontPx: 13, uppercase: true },
        subNames: { left: '18%', top: '68%', width: '64%', height: '20%', align: 'center', fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: '#F8F4EE', maxFontPx: 18, minFontPx: 9 },
      },
    },
    'np-ritwikas-wooden-08': {
      layoutName: 'Layered Wood & Triangle Cutout Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Residence / Family Title', placeholder: 'e.g., VERMA\nRESIDENCE', maxLength: 28, multiline: true },
        { key: 'subNames', label: 'Family Names / Flat No.', placeholder: 'e.g., B-204 • Vikas & Sunita', maxLength: 36, multiline: true },
      ],
      zones: {
        mainTitle: { left: '15%', top: '28%', width: '70%', height: '24%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#FFFFFF', maxFontPx: 32, minFontPx: 12, uppercase: true },
        subNames: { left: '18%', top: '52%', width: '64%', height: '12%', align: 'center', fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: '#FAF5EC', maxFontPx: 17, minFontPx: 9 },
      },
    },
    'np-ritwikas-wooden-09': {
      layoutName: 'WaveCut Dual-Tone White & Wood Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Residence / Family Title', placeholder: 'e.g., SHARMA\nVILLA', maxLength: 26, multiline: true },
        { key: 'subNames', label: 'Family Names / House No.', placeholder: 'e.g., Ravi & Madhu\nB-204', maxLength: 36, multiline: true },
      ],
      zones: {
        mainTitle: { left: '10%', top: '13%', width: '54%', height: '30%', align: 'left', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#24130A', maxFontPx: 28, minFontPx: 12, uppercase: true },
        subNames: { left: '34%', top: '57%', width: '58%', height: '25%', align: 'right', fontFamily: "'Montserrat', sans-serif", fontWeight: 700, color: '#FFFFFF', maxFontPx: 20, minFontPx: 10 },
      },
    },
    'np-ritwikas-wooden-11': {
      layoutName: 'Geometric Floral Lattice Wood & White Layout',
      fields: [
        { key: 'mainTitle', label: 'Main Title', placeholder: 'e.g., SHARMA\nRESIDENCE', maxLength: 26, multiline: true },
        { key: 'subNames', label: 'Family Names / House No.', placeholder: 'e.g., B-204 • Ravi & Madhu', maxLength: 34, multiline: true },
      ],
      zones: {
        mainTitle: { left: '13%', top: '54%', width: '74%', height: '21%', align: 'center', fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#24130A', maxFontPx: 28, minFontPx: 12, uppercase: true },
        subNames: { left: '15%', top: '81%', width: '70%', height: '14%', align: 'center', fontFamily: "'Montserrat', sans-serif", fontWeight: 700, color: '#FFFFFF', maxFontPx: 18, minFontPx: 9 },
      },
    },
  };
  const waPlateConfig = WA_PLATE_CONFIGS[item?.id] || null;
  const LINE_MAX_CHARS = { line1: 16, line2: 16, line3: 48, line4: 12 };
  const APT_ROW_PLACEHOLDERS = [
    'e.g., 101 - RAVI THAKUR',
    'e.g., 102 - DEV SHARMA',
    'e.g., 203 - ANIL VERMA',
    'e.g., 204 - SUNITA PATEL',
    'e.g., 305 - ROHIT MEHTA',
    'e.g., 306 - PRIYA NAIR',
    'e.g., 407 - VIKAS GUPTA',
    'e.g., 408 - MADHU RAJ',
  ];
  const makeEmptyAptData = () => ({
    plaqueLetter: '',
    plaqueNumber: '',
    buildingName: '',
    buildingSubtitle: '',
    rows: Array.from({ length: 8 }, () => ({
      text: '',
      visible: true,
      fontId: 'montserrat',
      color: 'text-white',
      x: 0,
      y: 0,
      size: 10,
    })),
  });
  const [aptData, setAptData] = useState(makeEmptyAptData);
  const [openAptRow, setOpenAptRow] = useState(null);
  const GANESHA_PLACEHOLDERS = [
    'e.g., RAVI SHARMA',
    'e.g., HEMANT SHARMA',
    'e.g., VIKAS SHARMA',
    'e.g., MADHU SHARMA',
  ];
  const makeEmptyGaneshaData = () => ({
    line1: '',
    line2: '',
    flatNo: '',
    members: Array.from({ length: 4 }, () => ({ text: '', visible: true })),
  });
  const [ganeshaData, setGaneshaData] = useState(makeEmptyGaneshaData);
  const SNAKE_PLACEHOLDERS = ['e.g., Kishan', 'e.g., Madhu', 'e.g., Anurag', 'e.g., Abhi'];
  const makeEmptySnakeData = () => ({
    flatNo: '',
    line1: '',
    line2: '',
    members: Array.from({ length: 4 }, () => ({ text: '', visible: true })),
  });
  const [snakeData, setSnakeData] = useState(makeEmptySnakeData);
  const makeEmptySukhData = () => ({
    line1: '',
    line2: '',
    subtitle: '',
    blockNo: '',
    rows: Array.from({ length: 8 }, () => ({ text: '', visible: true })),
  });
  const [sukhData, setSukhData] = useState(makeEmptySukhData);
  const makeEmptyAuspiciousData = () => ({
    title: '',
    couple1: '',
    couple2: '',
    flatNo: '',
  });
  const [auspiciousData, setAuspiciousData] = useState(makeEmptyAuspiciousData);
  const makeEmptyFloralTealData = () => ({
    flatNo: '',
    greeting: '',
    mainTitle: '',
    members: '',
  });
  const [floralTealData, setFloralTealData] = useState(makeEmptyFloralTealData);
  const makeEmptyRoofData = () => ({
    residence: '',
    primaryNames: '',
    secondaryNames: '',
    flatNo: '',
  });
  const [roofData, setRoofData] = useState(makeEmptyRoofData);
  const makeEmptyRkData = () => ({
    houseName: '',
    members: '',
    flatNo: '',
  });
  const [rkData, setRkData] = useState(makeEmptyRkData);
  const makeEmptyChevronData = () => ({
    header: '',
    members: ['', '', '', ''],
    flatNo: '',
  });
  const [chevronData, setChevronData] = useState(makeEmptyChevronData);
  const makeEmptyWaLayoutData = () => ({
    topText: '',
    mainTitle: '',
    subNames: '',
    flatNo: '',
  });
  const [waLayoutData, setWaLayoutData] = useState(makeEmptyWaLayoutData);
  const getFontObj = (id) => STUDIO_FONTS.find((f) => f.id === id) || STUDIO_FONTS[0];
  const updateLine = (key, patch) => {
    setLines((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
    setPreviewMode('customizer');
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setQuantity(1);
    setPreviewMode('customizer');
    setAptData(makeEmptyAptData());
    setOpenAptRow(null);
    setGaneshaData(makeEmptyGaneshaData());
    setSnakeData(makeEmptySnakeData());
    setSukhData(makeEmptySukhData());
    setAuspiciousData(makeEmptyAuspiciousData());
    setFloralTealData(makeEmptyFloralTealData());
    setRoofData(makeEmptyRoofData());
    setRkData(makeEmptyRkData());
    setChevronData(makeEmptyChevronData());
    setWaLayoutData(makeEmptyWaLayoutData());
    setLines({
      line1: { label: 'Line 1 — Primary Title', text: '', visible: true, fontId: 'cinzel', x: 0, y: 0, size: 28 },
      line2: { label: 'Line 2 — Second Title', text: '', visible: true, fontId: 'cinzel', x: 0, y: 0, size: 22 },
      line3: { label: 'Line 3 — Family Member Names', text: '', visible: true, fontId: 'great-vibes', x: 0, y: 0, size: 17 },
      line4: { label: 'Line 4 — House / Flat Number', text: '', visible: true, fontId: 'montserrat', x: 0, y: 0, size: 13 },
    });
    if (item) {
      setSelectedFinish(item.finishes?.[0] || null);
      document.title = `${item.title} — ArtifyCraftz Atelier`;
    } else {
      document.title = 'Piece Not Found — ArtifyCraftz Atelier';
    }
    return () => {
      document.title = 'ArtifyCraftz — Bespoke Laser-Cut Acrylic Art & Custom Name Signage';
    };
  }, [item]);

  const relatedItems = useMemo(() => {
    if (!item) return [];
    const sameSub = GALLERY_ITEMS.filter(
      (candidate) =>
        candidate.id !== item.id &&
        candidate.subcategory &&
        candidate.subcategory === item.subcategory
    );
    const sameCat = GALLERY_ITEMS.filter(
      (candidate) =>
        candidate.id !== item.id &&
        candidate.category === item.category &&
        !sameSub.includes(candidate)
    );
    return [...sameSub, ...sameCat].slice(0, 3);
  }, [item]);

  if (!item) {
    return (
      <section className="relative min-h-[75vh] pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-lg w-full rounded-3xl bg-white/95 backdrop-blur-xl border border-[#D1E3D8] p-8 sm:p-10 text-center space-y-5 shadow-[0_20px_50px_rgba(15,31,23,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#14532D]">
            ATELIER ARCHIVE
          </p>
          <h1 className="font-serif text-3xl text-[#0F1F17]">Piece Not Found</h1>
          <p className="text-sm text-[#374151] leading-relaxed">
            The requested design could not be matched in our current curated collection. Return to
            the catalog or open Name Studio to commission a custom laser-cut piece.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={getHomeHref('#gallery')}
              onClick={(e) => {
                if (onNavigateCatalog) {
                  e.preventDefault();
                  onNavigateCatalog();
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14532D] hover:bg-[#15803D] text-white text-sm font-bold shadow-sm transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Catalog
            </a>
          </div>
        </div>
      </section>
    );
  }

  const totalPrice = item.price * quantity;
  const formattedTotal =
    item.showDecimals || item.compareAtPrice
      ? totalPrice.toFixed(2)
      : totalPrice.toLocaleString('en-IN');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    [
      'Hello ArtifyCraftz Atelier,',
      `I would like to inquire/order: ${item.title}`,
      `Category: ${item.category}`,
      selectedFinish ? `Finish: ${selectedFinish}` : null,
      `Dimensions: ${item.dimensions}`,
      `Quantity: ${quantity}`,
      `Estimated Price: ₹${formattedTotal}`,
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  return (
    <section
      data-testid="product-detail-page"
      className="relative pt-28 sm:pt-32 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#0B1E14]/80 px-4 py-2 backdrop-blur-md shadow-sm mb-8"
        >
          <a
            href={getHomeHref('#gallery')}
            onClick={(e) => {
              if (onNavigateCatalog) {
                e.preventDefault();
                onNavigateCatalog(item.category, null);
              }
            }}
            className="inline-flex items-center gap-1.5 text-[#F4EFE6]/90 hover:text-[#E5C158] transition-colors font-medium text-xs sm:text-sm tracking-wide"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Catalog
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]/75" />
          <a
            href={getHomeHref('#gallery')}
            onClick={(e) => {
              if (onNavigateCatalog) {
                e.preventDefault();
                onNavigateCatalog(item.category, item.subcategory || null);
              }
            }}
            className="text-[#F4EFE6]/90 hover:text-[#E5C158] transition-colors font-medium text-xs sm:text-sm tracking-wide"
          >
            {item.category}
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]/75" />
          <span className="text-[#E6C25F] font-semibold text-xs sm:text-sm tracking-wide truncate max-w-[240px] sm:max-w-md">
            {item.title}
          </span>
        </nav>

        {/* Main 2-Column Product Detail Frame */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 lg:self-start">
            <div className="relative min-h-[22rem] sm:h-[460px] rounded-3xl bg-white/95 border border-[#D1E3D8] p-5 sm:p-8 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(15,31,23,0.07)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(34,197,94,0.08),transparent_65%)]"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4">
                {selectedFinish ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F6F2] border border-[#14532D]/20 text-[11px] font-semibold text-[#14532D]">
                    <Sparkles className="w-3 h-3" />
                    {selectedFinish}
                  </span>
                ) : (
                  <span />
                )}

                {item.dimensions && (
                  <span className="px-3 py-1 rounded-full bg-[#F7FAF8] border border-[#D1E3D8] text-[11px] font-medium text-[#374151]">
                    {item.dimensions}
                  </span>
                )}
              </div>

              <div className="relative z-10 flex-1 min-h-[15rem] flex items-center justify-center">
                {isNameplate ? (
                  <div
                    data-testid="live-nameplate-plate"
                    className="relative inline-block max-w-full rounded-xl overflow-hidden shadow-xl bg-white"
                  >
                    {(item.blankImage || item.image) && (
                      <img
                        src={item.blankImage || item.image}
                        alt={item.title}
                        onError={(e) => {
                          if (item.image && e.currentTarget.src !== item.image) {
                            e.currentTarget.src = item.image;
                          }
                        }}
                        className="block max-w-full max-h-[340px] sm:max-h-[390px] lg:max-h-[420px] w-auto h-auto object-contain rounded-xl select-none"
                      />
                    )}

                    {isApartmentDirectory ? (
                      <>
                        {/* Zone 1: Top-Left Gold Plaque */}
                        <div
                          style={{ left: '14.5%', width: '27.5%', top: '20%', height: '17%' }}
                          className="absolute z-10 flex flex-col items-center justify-center text-center pointer-events-none px-1 overflow-hidden"
                        >
                          {aptData.plaqueLetter && (
                            <span className="text-[clamp(0.95rem,2.2vw,1.25rem)] font-extrabold text-[#111827] leading-none">
                              {aptData.plaqueLetter}
                            </span>
                          )}
                          {aptData.plaqueNumber && (
                            <span className="text-[clamp(0.75rem,1.8vw,1rem)] font-bold text-[#111827] leading-tight mt-0.5">
                              {aptData.plaqueNumber}
                            </span>
                          )}
                        </div>

                        {/* Zone 2: Top-Right Building Title */}
                        <div
                          style={{ left: '43%', width: '50%', top: '8%', height: '28%' }}
                          className="absolute z-10 flex flex-col items-center justify-center text-center pointer-events-none px-1 overflow-hidden"
                        >
                          {aptData.buildingName && (
                            <span
                              style={{ fontFamily: "'Great Vibes', cursive" }}
                              className={`${
                                aptData.buildingName.length > 9
                                  ? 'text-[clamp(1rem,2.3vw,1.45rem)]'
                                  : 'text-[clamp(1.25rem,3vw,1.875rem)]'
                              } text-[#E6C27A] leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)] max-w-full whitespace-nowrap`}
                            >
                              {aptData.buildingName}
                            </span>
                          )}
                          {aptData.buildingSubtitle && (
                            <span
                              className={`${
                                aptData.buildingSubtitle.length > 10
                                  ? 'text-[clamp(0.48rem,1.05vw,0.64rem)] tracking-[0.06em]'
                                  : 'text-[clamp(0.58rem,1.25vw,0.75rem)] tracking-[0.08em]'
                              } font-bold uppercase text-[#E6C27A] leading-tight mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] max-w-full whitespace-nowrap`}
                            >
                              {aptData.buildingSubtitle}
                            </span>
                          )}
                        </div>

                        {/* Zone 3: Lower-Right Directory Column */}
                        <div
                          style={{ left: '45%', width: '47%', top: '43%', height: '45%' }}
                          className="absolute z-10 flex flex-col items-start justify-start text-left pointer-events-none px-1 space-y-0.5 overflow-hidden"
                        >
                          {aptData.rows.map((row, idx) => {
                            if (!row.visible || !row.text.trim()) return null;
                            const rFont = getFontObj(row.fontId);
                            const autoSize =
                              row.text.length > 18 ? Math.max(7.5, row.size - 2) : row.size;
                            return (
                              <span
                                key={idx}
                                style={{
                                  fontFamily: rFont.family,
                                  fontSize: `${autoSize}px`,
                                  transform: `translate(${row.x}px, ${row.y}px)`,
                                }}
                                className={`font-bold tracking-tight leading-tight whitespace-nowrap w-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] ${row.color}`}
                              >
                                {row.text}
                              </span>
                            );
                          })}
                        </div>
                      </>
                    ) : isGaneshaMarble ? (
                      <>
                        {/* Zone 1: Top-Left Marble Residence Title */}
                        <div
                          style={{ left: '13%', width: '56%', top: '10%', height: '18%' }}
                          className="absolute z-10 flex flex-col items-start justify-center text-left pointer-events-none overflow-hidden"
                        >
                          {ganeshaData.line1 && (
                            <span className="text-[clamp(0.95rem,2.3vw,1.35rem)] font-medium tracking-[0.06em] text-[#6B4E23] leading-tight whitespace-nowrap">
                              {ganeshaData.line1}
                            </span>
                          )}
                          {ganeshaData.line2 && (
                            <span className="text-[clamp(0.85rem,2vw,1.15rem)] font-normal tracking-[0.08em] text-[#6B4E23] leading-tight whitespace-nowrap">
                              {ganeshaData.line2}
                            </span>
                          )}
                          {(ganeshaData.line1 ||
                            ganeshaData.line2 ||
                            ganeshaData.members.some((m) => m.visible && m.text.trim())) && (
                            <div className="w-3/4 h-[1px] bg-[#8C6D3F] mt-1.5" />
                          )}
                        </div>

                        {/* Zone 2: Middle-Left Family Member Names */}
                        <div
                          style={{ left: '13%', width: '60%', top: '32%', height: '26%' }}
                          className="absolute z-10 flex flex-col items-start justify-start text-left pointer-events-none space-y-0.5 overflow-hidden"
                        >
                          {ganeshaData.members.map((m, idx) => {
                            if (!m.visible || !m.text.trim()) return null;
                            return (
                              <span
                                key={idx}
                                className={`${
                                  m.text.length > 16
                                    ? 'text-[clamp(0.55rem,1.2vw,0.72rem)]'
                                    : 'text-[clamp(0.65rem,1.4vw,0.82rem)]'
                                } font-bold text-[#1F1B16] leading-snug whitespace-nowrap`}
                              >
                                {m.text}
                              </span>
                            );
                          })}
                        </div>

                        {/* Zone 3: Bottom-Right Black & Gold Ganesha Medallion */}
                        <div
                          style={{ left: '36%', width: '52%', top: '76%', height: '13%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {ganeshaData.flatNo && (
                            <span className="text-[clamp(0.75rem,1.8vw,1rem)] font-bold tracking-[0.12em] text-white whitespace-nowrap">
                              {ganeshaData.flatNo}
                            </span>
                          )}
                        </div>
                      </>
                    ) : isSnakePlantMarble ? (
                      <>
                        {/* Zone 1: Top-Left Flat / House Number */}
                        <div
                          style={{ left: '12%', width: '46%', top: '9%', height: '7%' }}
                          className="absolute z-10 flex items-center justify-start text-left pointer-events-none overflow-hidden"
                        >
                          {snakeData.flatNo && (
                            <span className="text-[clamp(0.7rem,1.6vw,0.95rem)] font-bold text-[#111827] whitespace-nowrap">
                              {snakeData.flatNo}
                            </span>
                          )}
                        </div>

                        {/* Zone 2: Upper-Left Main Family / Home Title */}
                        <div
                          style={{ left: '11%', width: '48%', top: '16%', height: '21%' }}
                          className="absolute z-10 flex flex-col items-start justify-center text-left pointer-events-none overflow-hidden"
                        >
                          {snakeData.line1 && (
                            <span className="text-[clamp(0.95rem,2.3vw,1.35rem)] font-bold text-[#141414] leading-tight whitespace-nowrap">
                              {snakeData.line1}
                            </span>
                          )}
                          {snakeData.line2 && (
                            <span className="text-[clamp(0.85rem,2vw,1.15rem)] font-bold text-[#141414] leading-tight whitespace-nowrap">
                              {snakeData.line2}
                            </span>
                          )}
                          {(snakeData.line1 ||
                            snakeData.line2 ||
                            snakeData.members.some((m) => m.visible && m.text.trim())) && (
                            <div className="w-3/4 h-[1px] bg-[#8C6D3F] mt-1.5" />
                          )}
                        </div>

                        {/* Zone 3: Lower-Left Family Member Names */}
                        <div
                          style={{ left: '11%', width: '46%', top: '42%', height: '36%' }}
                          className="absolute z-10 flex flex-col items-start justify-start text-left pointer-events-none space-y-0.5 overflow-hidden"
                        >
                          {snakeData.members.map((m, idx) => {
                            if (!m.visible || !m.text.trim()) return null;
                            return (
                              <span
                                key={idx}
                                className="text-[clamp(0.65rem,1.4vw,0.85rem)] font-semibold text-[#111827] leading-snug whitespace-nowrap"
                              >
                                {m.text}
                              </span>
                            );
                          })}
                        </div>
                      </>
                    ) : isSukhSagarDirectory ? (
                      <>
                        {/* Zone 1: Upper-Left Building / Society Title */}
                        <div
                          style={{ left: '11%', width: '45%', top: '10%', height: '22%' }}
                          className="absolute z-10 flex flex-col items-start justify-center text-left pointer-events-none overflow-hidden"
                        >
                          {sukhData.line1 && (
                            <span className="text-[clamp(0.95rem,2.3vw,1.35rem)] font-bold text-[#E5C17B] leading-tight whitespace-nowrap">
                              {sukhData.line1}
                            </span>
                          )}
                          {sukhData.line2 && (
                            <span className="text-[clamp(0.95rem,2.3vw,1.35rem)] font-bold text-[#E5C17B] leading-tight whitespace-nowrap">
                              {sukhData.line2}
                            </span>
                          )}
                          {sukhData.subtitle && (
                            <span className="text-[clamp(0.55rem,1.2vw,0.72rem)] font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] leading-tight mt-0.5 whitespace-nowrap">
                              {sukhData.subtitle}
                            </span>
                          )}
                          {(sukhData.line1 ||
                            sukhData.line2 ||
                            sukhData.subtitle ||
                            sukhData.rows.some((r) => r.visible && r.text.trim())) && (
                            <div className="w-4/5 h-[1px] bg-[#E5C17B]/70 mt-1.5" />
                          )}
                        </div>

                        {/* Zone 2: Top-Right Brushed Gold Plaque */}
                        <div
                          style={{ left: '62%', width: '22%', top: '10.5%', height: '19.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {sukhData.blockNo && (
                            <span className="text-[clamp(0.85rem,2vw,1.15rem)] font-extrabold text-[#141414] whitespace-nowrap">
                              {sukhData.blockNo}
                            </span>
                          )}
                        </div>

                        {/* Zone 3: Lower-Left Multi-Unit Directory Rows */}
                        <div
                          style={{ left: '11%', width: '53%', top: '36%', height: '51%' }}
                          className="absolute z-10 flex flex-col items-start justify-start text-left pointer-events-none space-y-0.5 overflow-hidden"
                        >
                          {sukhData.rows.map((r, idx) => {
                            if (!r.visible || !r.text.trim()) return null;
                            return (
                              <span
                                key={idx}
                                className={`${
                                  r.text.length > 18
                                    ? 'text-[clamp(0.46rem,1vw,0.62rem)]'
                                    : 'text-[clamp(0.54rem,1.2vw,0.72rem)]'
                                } font-bold text-white tracking-tight leading-snug whitespace-nowrap`}
                              >
                                {r.text}
                              </span>
                            );
                          })}
                        </div>
                      </>
                    ) : isAuspiciousCircular ? (
                      <>
                        {/* Zone 1: Upper Main Residence / Family Title */}
                        <div
                          style={{ left: '20%', width: '60%', top: '21%', height: '15.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {auspiciousData.title && (
                            <span
                              style={{ fontFamily: "'Cinzel', 'Noto Sans Devanagari', serif" }}
                              className={`${
                                auspiciousData.title.length > 12
                                  ? 'text-[clamp(0.85rem,2vw,1.2rem)]'
                                  : 'text-[clamp(1.05rem,2.6vw,1.5rem)]'
                              } font-bold text-[#B8862D] leading-tight whitespace-nowrap`}
                            >
                              {auspiciousData.title}
                            </span>
                          )}
                        </div>

                        {/* Zone 2: Upper Couple / Elder Names Line */}
                        <div
                          style={{ left: '18%', width: '64%', top: '44.5%', height: '7%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {auspiciousData.couple1 && (
                            <span
                              style={{ fontFamily: "'Great Vibes', cursive" }}
                              className={`${
                                auspiciousData.couple1.length > 18
                                  ? 'text-[clamp(0.75rem,1.7vw,1rem)]'
                                  : 'text-[clamp(0.9rem,2.1vw,1.25rem)]'
                              } text-[#A67524] leading-tight whitespace-nowrap`}
                            >
                              {auspiciousData.couple1}
                            </span>
                          )}
                        </div>

                        {/* Zone 3: Lower Family / Next-Generation Names Line */}
                        <div
                          style={{ left: '18%', width: '64%', top: '51.5%', height: '7%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {auspiciousData.couple2 && (
                            <span
                              style={{ fontFamily: "'Great Vibes', cursive" }}
                              className={`${
                                auspiciousData.couple2.length > 18
                                  ? 'text-[clamp(0.7rem,1.6vw,0.95rem)]'
                                  : 'text-[clamp(0.85rem,2vw,1.15rem)]'
                              } text-[#A67524] leading-tight whitespace-nowrap`}
                            >
                              {auspiciousData.couple2}
                            </span>
                          )}
                        </div>

                        {/* Zone 4: Bottom Center House / Flat Number */}
                        <div
                          style={{ left: '30%', width: '40%', top: '59%', height: '7.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {auspiciousData.flatNo && (
                            <span className="text-[clamp(0.8rem,1.9vw,1.05rem)] font-bold tracking-[0.1em] text-[#B8862D] whitespace-nowrap">
                              {auspiciousData.flatNo}
                            </span>
                          )}
                        </div>
                      </>
                    ) : isFloralTealHorizontal ? (
                      <>
                        {/* Zone 1: Top Center Flat / House Number */}
                        <div
                          style={{ left: '14%', width: '70%', top: '6.5%', height: '9%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {floralTealData.flatNo && (
                            <span className="text-[clamp(18px,3.2vw,30px)] font-extrabold tracking-[0.03em] text-[#111827] whitespace-nowrap">
                              {floralTealData.flatNo}
                            </span>
                          )}
                        </div>

                        {/* Zone 2: Upper-Middle Greeting / Prefix Line */}
                        <div
                          style={{ left: '14%', width: '70%', top: '16.5%', height: '9.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {floralTealData.greeting && (
                            <span
                              style={{
                                fontFamily: "'Great Vibes', cursive",
                                WebkitTextStroke: '0.3px currentColor',
                              }}
                              className="text-[clamp(16px,2.7vw,26px)] text-[#111827] leading-tight whitespace-nowrap"
                            >
                              {floralTealData.greeting}
                            </span>
                          )}
                        </div>

                        {/* Zone 3: Center Main Residence / Family Title */}
                        <div
                          style={{ left: '14%', width: '70%', top: '26.5%', height: '29%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {floralTealData.mainTitle && (
                            <span
                              style={{
                                fontFamily: "'Great Vibes', cursive",
                                WebkitTextStroke: '0.6px currentColor',
                                textShadow: '0 1px 1px rgba(14,77,78,0.18)',
                              }}
                              className={`${
                                floralTealData.mainTitle.length > 14
                                  ? 'text-[clamp(28px,5.2vw,52px)]'
                                  : 'text-[clamp(42px,7.6vw,76px)]'
                              } text-[#0E4D4E] leading-tight whitespace-nowrap`}
                            >
                              {floralTealData.mainTitle}
                            </span>
                          )}
                        </div>

                        {/* Zone 4: Bottom Center Family Member Names Row */}
                        <div
                          style={{ left: '22%', width: '56%', top: '65.5%', height: '11.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {floralTealData.members && (
                            <AutoFitText
                              text={floralTealData.members.replace(/\s*\|\s*/g, ' | ')}
                              maxFontPx={22}
                              minFontPx={10}
                              className="font-bold tracking-[0.02em] text-[#0F172A]"
                            />
                          )}
                        </div>
                      </>
                    ) : isGaneshaRoofSquare ? (
                      <>
                        {/* Zone 1: Upper-Right Residence / House Title */}
                        <div
                          style={{ left: '49.5%', width: '32.5%', top: '8.5%', height: '25%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {roofData.residence && (
                            <span
                              style={{ fontFamily: "'Great Vibes', cursive" }}
                              className={`${
                                roofData.residence.length > 14
                                  ? 'text-[clamp(0.95rem,2.1vw,1.35rem)]'
                                  : 'text-[clamp(1.25rem,2.8vw,1.8rem)]'
                              } text-[#5A3410] leading-[1.08] whitespace-pre-line text-center`}
                            >
                              {roofData.residence}
                            </span>
                          )}
                        </div>

                        {/* Zone 2: Center Primary Names Banner */}
                        <div
                          style={{ left: '25%', width: '50%', top: '47.5%', height: '9.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {roofData.primaryNames && (
                            <AutoFitText
                              text={roofData.primaryNames}
                              maxFontPx={22}
                              minFontPx={10}
                              style={{ fontFamily: "'Oswald', 'Barlow Condensed', sans-serif" }}
                              className="font-extrabold text-[#F2C96B] leading-tight tracking-[0.02em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                            />
                          )}
                        </div>

                        {/* Zone 3: Lower Wood Sub-Band Names Line */}
                        <div
                          style={{ left: '25%', width: '50%', top: '56.5%', height: '7.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {roofData.secondaryNames && (
                            <AutoFitText
                              text={roofData.secondaryNames}
                              maxFontPx={18}
                              minFontPx={9}
                              style={{ fontFamily: "'Oswald', 'Barlow Condensed', sans-serif" }}
                              className="font-bold text-[#E6B84C] leading-tight tracking-[0.02em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
                            />
                          )}
                        </div>

                        {/* Zone 4: Bottom Center House / Flat Number */}
                        <div
                          style={{ left: '30%', width: '40%', top: '74%', height: '10%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {roofData.flatNo && (
                            <AutoFitText
                              text={roofData.flatNo}
                              maxFontPx={24}
                              minFontPx={11}
                              style={{ fontFamily: "'Oswald', 'Barlow Condensed', sans-serif" }}
                              className="font-extrabold tracking-[0.06em] text-[#2A2118] leading-none"
                            />
                          )}
                        </div>
                      </>
                    ) : isRadhaKrishnaHorizontal ? (
                      <>
                        {/* Zone 1: Upper Main Residence / House Name */}
                        <div
                          style={{ left: '47%', width: '41%', top: '21%', height: '27%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {rkData.houseName && (
                            <span
                              style={{ fontFamily: "'Great Vibes', cursive" }}
                              className={`${
                                rkData.houseName.length > 14
                                  ? 'text-[clamp(18px,3.2vw,32px)]'
                                  : 'text-[clamp(24px,4.4vw,46px)]'
                              } text-[#5C3812] leading-[1.12] whitespace-pre-line text-center`}
                            >
                              {rkData.houseName}
                            </span>
                          )}
                        </div>

                        {/* Zone 2: Lower Family / Member Names Row */}
                        <div
                          style={{ left: '48%', width: '41%', top: '60%', height: '11%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {rkData.members && (
                            <AutoFitText
                              text={rkData.members.replace(/\s*\|\s*/g, ' | ')}
                              maxFontPx={21}
                              minFontPx={10}
                              className="font-bold tracking-[0.03em] text-[#23180D]"
                            />
                          )}
                        </div>

                        {/* Zone 3: Bottom Center House / Flat Number */}
                        <div
                          style={{ left: '55%', width: '27%', top: '72.5%', height: '9.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {rkData.flatNo && (
                            <AutoFitText
                              text={rkData.flatNo}
                              maxFontPx={19}
                              minFontPx={10}
                              className="font-bold tracking-[0.04em] text-[#23180D]"
                            />
                          )}
                        </div>
                      </>
                    ) : isMarbleChevron ? (
                      <>
                        {/* Zone 1: Upper-Left Residence / Family Header */}
                        <div
                          style={{ left: '14.5%', width: '41.5%', top: '17.5%', height: '10.5%' }}
                          className="absolute z-10 flex items-center justify-start text-left pointer-events-none overflow-hidden"
                        >
                          {chevronData.header && (
                            <AutoFitText
                              text={chevronData.header.toUpperCase()}
                              maxFontPx={20}
                              minFontPx={9}
                              style={{ fontFamily: "'Oswald', 'Barlow Condensed', sans-serif" }}
                              className="font-bold uppercase tracking-[0.04em] text-[#8F6320] leading-none"
                            />
                          )}
                        </div>

                        {/* Thin Brushed-Gold Divider */}
                        {(chevronData.header ||
                          chevronData.members.some((m) => m.trim()) ||
                          chevronData.flatNo) && (
                          <div
                            style={{ left: '14.5%', width: '39%', top: '29.5%' }}
                            className="absolute z-10 flex items-center gap-1.5 pointer-events-none"
                          >
                            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-[#8F6320] via-[#C59B38] to-transparent opacity-80" />
                            <span className="text-[9px] text-[#8F6320] leading-none">◆</span>
                            <span className="h-[1.5px] flex-1 bg-gradient-to-l from-[#8F6320] via-[#C59B38] to-transparent opacity-80" />
                          </div>
                        )}

                        {/* Zone 2: Left-Aligned 4-Row Family Member List */}
                        <div
                          style={{ left: '14.5%', width: '40.5%', top: '34%', height: '49%' }}
                          className="absolute z-10 flex flex-col justify-between items-start text-left pointer-events-none overflow-hidden"
                        >
                          {chevronData.members.map((member, idx) => (
                            <div key={idx} className="w-full h-[22%] flex items-center justify-start">
                              {member && (
                                <AutoFitText
                                  text={member}
                                  maxFontPx={19}
                                  minFontPx={9}
                                  style={{ fontFamily: "'Oswald', 'Barlow Condensed', sans-serif" }}
                                  className="font-extrabold text-[#181512] leading-none tracking-[0.02em]"
                                />
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Zone 3: Right Brushed-Gold Chevron Plaque */}
                        <div
                          style={{ left: '61.5%', width: '26%', top: '47%', height: '18.5%' }}
                          className="absolute z-10 flex items-center justify-center text-center pointer-events-none overflow-hidden"
                        >
                          {chevronData.flatNo && (
                            <AutoFitText
                              text={chevronData.flatNo}
                              maxFontPx={24}
                              minFontPx={10}
                              style={{ fontFamily: "'Oswald', 'Barlow Condensed', sans-serif" }}
                              className="font-extrabold text-[#141210] leading-none tracking-[0.04em]"
                            />
                          )}
                        </div>
                      </>
                    ) : waPlateConfig ? (
                      <>
                        {waPlateConfig.fields.map((field) => {
                          const z = waPlateConfig.zones[field.key];
                          const val = waLayoutData[field.key];
                          if (!z || !val) return null;
                          const displayVal = z.uppercase ? val.toUpperCase() : val;
                          return (
                            <div
                              key={field.key}
                              style={{
                                left: z.left,
                                top: z.top,
                                width: z.width,
                                height: z.height,
                                justifyContent:
                                  z.align === 'left'
                                    ? 'flex-start'
                                    : z.align === 'right'
                                      ? 'flex-end'
                                      : 'center',
                                textAlign: z.align || 'center',
                              }}
                              className="absolute z-10 flex items-center pointer-events-none overflow-hidden"
                            >
                              {field.multiline || displayVal.includes('\n') ? (
                                <span
                                  style={{
                                    fontFamily: z.fontFamily,
                                    fontWeight: z.fontWeight,
                                    color: z.color,
                                    letterSpacing: z.tracking || 'normal',
                                  }}
                                  className="leading-[1.08] whitespace-pre-line w-full"
                                >
                                  <AutoFitText
                                    text={displayVal}
                                    maxFontPx={z.maxFontPx}
                                    minFontPx={z.minFontPx}
                                    style={{
                                      fontFamily: z.fontFamily,
                                      fontWeight: z.fontWeight,
                                      color: z.color,
                                      letterSpacing: z.tracking || 'normal',
                                    }}
                                    className="leading-[1.08] whitespace-pre-line"
                                  />
                                </span>
                              ) : (
                                <AutoFitText
                                  text={displayVal}
                                  maxFontPx={z.maxFontPx}
                                  minFontPx={z.minFontPx}
                                  style={{
                                    fontFamily: z.fontFamily,
                                    fontWeight: z.fontWeight,
                                    color: z.color,
                                    letterSpacing: z.tracking || 'normal',
                                  }}
                                  className="leading-none"
                                />
                              )}
                            </div>
                          );
                        })}
                      </>
                    ) : (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-8 py-6 pointer-events-none">
                      <div className="w-full space-y-1">
                        {(['line1', 'line2', 'line3', 'line4']).map((key) => {
                          const ln = lines[key];
                          if (!ln.visible || !ln.text.trim()) return null;
                          const fontObj = getFontObj(ln.fontId);
                          const finishColor =
                            selectedFinish === 'Mirror Silver'
                              ? 'text-[#475569]'
                              : selectedFinish === 'Rose Gold'
                                ? 'text-[#9F4A54]'
                                : selectedFinish === 'Matte Black'
                                  ? 'text-[#111827]'
                                  : 'text-[#8C6214]';
                          return (
                            <React.Fragment key={key}>
                              {key === 'line3' &&
                                (lines.line1.text.trim() || lines.line2.text.trim()) && (
                                <div className="flex items-center justify-center gap-2 py-0.5 opacity-80">
                                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                                  <span className="text-[10px] text-[#D4AF37]">◆</span>
                                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
                                </div>
                              )}
                              <div
                                style={{
                                  transform: `translate(${ln.x}px, ${ln.y}px)`,
                                  fontFamily: fontObj.family,
                                  fontWeight: ln.bold ? 700 : (fontObj.fontWeight || 600),
                                  fontStyle: ln.italic ? 'italic' : 'normal',
                                  letterSpacing: `${ln.tracking ?? 0}em`,
                                  textAlign: ln.align || 'center',
                                  fontSize: `${ln.size}px`,
                                }}
                                className={`w-full leading-snug whitespace-pre-line break-words drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)] ${
                                  ln.color || finishColor
                                }`}
                              >
                                {ln.text}
                              </div>
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                    )}
                  </div>
                ) : item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-64 sm:max-h-80 max-w-full object-contain drop-shadow-[0_14px_24px_rgba(15,31,23,0.16)]"
                  />
                ) : (
                  <div className="w-full max-w-md h-60 sm:h-72">
                    <MotifArtwork item={item} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Specifications & Purchase Panel */}
          <div className="lg:col-span-6 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#D1E3D8] p-6 sm:p-8 lg:p-10 space-y-6 shadow-[0_20px_50px_rgba(15,31,23,0.07)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#14532D] mb-2">
                {item.category}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#0F1F17] tracking-tight leading-tight">
                {item.title}
              </h1>

              <div className="flex items-baseline gap-3 mt-4">
                <span className="font-serif text-3xl font-semibold text-[#14532D]">
                  {formatGalleryPrice(item)}
                </span>
                {item.compareAtPrice && (
                  <span className="text-base text-[#475569] line-through">
                    ₹{item.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
              {item.subtitle}
            </p>

            {/* Technical Specs Grid */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#475569]">
                  <Layers className="w-3.5 h-3.5 text-[#14532D]" />
                  Material
                </span>
                <p className="text-sm font-medium text-[#0F1F17]">{item.material}</p>
              </div>

              <div className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#475569]">
                  <Ruler className="w-3.5 h-3.5 text-[#14532D]" />
                  Dimensions
                </span>
                <p className="text-sm font-medium text-[#0F1F17]">{item.dimensions}</p>
              </div>
            </div>

            {/* Finish Variant Selector */}
            {item.finishes && item.finishes.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.16em] text-[#475569]">
                    Select Finish
                  </span>
                  <span className="text-[#14532D] font-semibold">{selectedFinish}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.finishes.map((finish) => {
                    const active = selectedFinish === finish;
                    return (
                      <button
                        key={finish}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all ${
                          active
                            ? 'bg-[#14532D] text-white border-[#14532D] font-semibold shadow-sm'
                            : 'bg-[#F7FAF8] hover:bg-[#F0F6F2] text-[#374151] border-[#D1E3D8]'
                        }`}
                      >
                        {finish}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Personalize Your Nameplate (Nameplates Category Only) */}
            {isNameplate && isApartmentDirectory ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Apartment Directory Layout
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Wing / Block</span>
                      <span className="text-[10px] text-[#475569]">{aptData.plaqueLetter.length}/4</span>
                    </div>
                    <input
                      type="text"
                      maxLength={4}
                      value={aptData.plaqueLetter}
                      onChange={(e) =>
                        setAptData((p) => ({ ...p, plaqueLetter: e.target.value.slice(0, 4) }))
                      }
                      placeholder="e.g., G"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Plaque No.</span>
                      <span className="text-[10px] text-[#475569]">{aptData.plaqueNumber.length}/6</span>
                    </div>
                    <input
                      type="text"
                      maxLength={6}
                      value={aptData.plaqueNumber}
                      onChange={(e) =>
                        setAptData((p) => ({ ...p, plaqueNumber: e.target.value.slice(0, 6) }))
                      }
                      placeholder="e.g., 204"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Building Name</span>
                      <span className="text-[10px] text-[#475569]">{aptData.buildingName.length}/14</span>
                    </div>
                    <input
                      type="text"
                      maxLength={14}
                      value={aptData.buildingName}
                      onChange={(e) =>
                        setAptData((p) => ({ ...p, buildingName: e.target.value.slice(0, 14) }))
                      }
                      placeholder="e.g., Om"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Subtitle</span>
                      <span className="text-[10px] text-[#475569]">{aptData.buildingSubtitle.length}/16</span>
                    </div>
                    <input
                      type="text"
                      maxLength={16}
                      value={aptData.buildingSubtitle}
                      onChange={(e) =>
                        setAptData((p) => ({ ...p, buildingSubtitle: e.target.value.slice(0, 16) }))
                      }
                      placeholder="e.g., APARTMENT"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {aptData.rows.map((row, idx) => (
                    <div key={idx} className="rounded-xl bg-white border border-[#D1E3D8] p-2.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#0F1F17]">
                          Row {idx + 1} ({row.text.length}/24)
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setAptData((p) => ({
                                ...p,
                                rows: p.rows.map((r, i) => (i === idx ? { ...r, visible: !r.visible } : r)),
                              }))
                            }
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                              row.visible
                                ? 'bg-[#14532D] text-white border-[#14532D]'
                                : 'bg-[#F7FAF8] text-[#475569] border-[#D1E3D8]'
                            }`}
                          >
                            {row.visible ? 'Show' : 'Hide'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setOpenAptRow(openAptRow === idx ? null : idx)}
                            className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#F7FAF8] text-[#14532D] border border-[#D1E3D8]"
                          >
                            {openAptRow === idx ? 'Done' : 'Style'}
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        maxLength={24}
                        value={row.text}
                        placeholder={APT_ROW_PLACEHOLDERS[idx]}
                        onChange={(e) =>
                          setAptData((p) => ({
                            ...p,
                            rows: p.rows.map((r, i) =>
                              i === idx ? { ...r, text: e.target.value.slice(0, 24) } : r
                            ),
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-xs text-[#0F1F17]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : isNameplate && isGaneshaMarble ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Marble &amp; Ganesha Nameplate
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Line 1</span>
                      <span className="text-[10px] text-[#475569]">{ganeshaData.line1.length}/16</span>
                    </div>
                    <input
                      type="text"
                      maxLength={16}
                      value={ganeshaData.line1}
                      onChange={(e) =>
                        setGaneshaData((p) => ({ ...p, line1: e.target.value.slice(0, 16) }))
                      }
                      placeholder="e.g., SHARMA"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Line 2</span>
                      <span className="text-[10px] text-[#475569]">{ganeshaData.line2.length}/16</span>
                    </div>
                    <input
                      type="text"
                      maxLength={16}
                      value={ganeshaData.line2}
                      onChange={(e) =>
                        setGaneshaData((p) => ({ ...p, line2: e.target.value.slice(0, 16) }))
                      }
                      placeholder="e.g., RESIDENCE"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {ganeshaData.members.map((m, idx) => (
                    <div key={idx} className="rounded-xl bg-white border border-[#D1E3D8] p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#0F1F17]">
                          Member {idx + 1} ({m.text.length}/22)
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setGaneshaData((p) => ({
                              ...p,
                              members: p.members.map((item, i) =>
                                i === idx ? { ...item, visible: !item.visible } : item
                              ),
                            }))
                          }
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            m.visible
                              ? 'bg-[#14532D] text-white border-[#14532D]'
                              : 'bg-[#F7FAF8] text-[#475569] border-[#D1E3D8]'
                          }`}
                        >
                          {m.visible ? 'Show' : 'Hide'}
                        </button>
                      </div>
                      <input
                        type="text"
                        maxLength={22}
                        value={m.text}
                        placeholder={GANESHA_PLACEHOLDERS[idx]}
                        onChange={(e) =>
                          setGaneshaData((p) => ({
                            ...p,
                            members: p.members.map((item, i) =>
                              i === idx ? { ...item, text: e.target.value.slice(0, 22) } : item
                            ),
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-xs text-[#0F1F17]"
                      />
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">House / Flat No. (Medallion)</span>
                    <span className="text-[10px] text-[#475569]">{ganeshaData.flatNo.length}/10</span>
                  </div>
                  <input
                    type="text"
                    maxLength={10}
                    value={ganeshaData.flatNo}
                    onChange={(e) =>
                      setGaneshaData((p) => ({ ...p, flatNo: e.target.value.slice(0, 10) }))
                    }
                    placeholder="e.g., B-204"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>
              </div>
            ) : isNameplate && isSnakePlantMarble ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Marble &amp; Snake-Plant Nameplate
                </span>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Flat / House Number</span>
                    <span className="text-[10px] text-[#475569]">{snakeData.flatNo.length}/10</span>
                  </div>
                  <input
                    type="text"
                    maxLength={10}
                    value={snakeData.flatNo}
                    onChange={(e) =>
                      setSnakeData((p) => ({ ...p, flatNo: e.target.value.slice(0, 10) }))
                    }
                    placeholder="e.g., B-204"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Line 1</span>
                      <span className="text-[10px] text-[#475569]">{snakeData.line1.length}/14</span>
                    </div>
                    <input
                      type="text"
                      maxLength={14}
                      value={snakeData.line1}
                      onChange={(e) =>
                        setSnakeData((p) => ({ ...p, line1: e.target.value.slice(0, 14) }))
                      }
                      placeholder="e.g., JAIN'S"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Line 2</span>
                      <span className="text-[10px] text-[#475569]">{snakeData.line2.length}/14</span>
                    </div>
                    <input
                      type="text"
                      maxLength={14}
                      value={snakeData.line2}
                      onChange={(e) =>
                        setSnakeData((p) => ({ ...p, line2: e.target.value.slice(0, 14) }))
                      }
                      placeholder="e.g., HOME"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {snakeData.members.map((m, idx) => (
                    <div key={idx} className="rounded-xl bg-white border border-[#D1E3D8] p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#0F1F17]">
                          Member {idx + 1} ({m.text.length}/18)
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setSnakeData((p) => ({
                              ...p,
                              members: p.members.map((item, i) =>
                                i === idx ? { ...item, visible: !item.visible } : item
                              ),
                            }))
                          }
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            m.visible
                              ? 'bg-[#14532D] text-white border-[#14532D]'
                              : 'bg-[#F7FAF8] text-[#475569] border-[#D1E3D8]'
                          }`}
                        >
                          {m.visible ? 'Show' : 'Hide'}
                        </button>
                      </div>
                      <input
                        type="text"
                        maxLength={18}
                        value={m.text}
                        placeholder={SNAKE_PLACEHOLDERS[idx]}
                        onChange={(e) =>
                          setSnakeData((p) => ({
                            ...p,
                            members: p.members.map((item, i) =>
                              i === idx ? { ...item, text: e.target.value.slice(0, 18) } : item
                            ),
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-xs text-[#0F1F17]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : isNameplate && isSukhSagarDirectory ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Dark Marble &amp; Gold Directory Layout
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Line 1</span>
                      <span className="text-[10px] text-[#475569]">{sukhData.line1.length}/12</span>
                    </div>
                    <input
                      type="text"
                      maxLength={12}
                      value={sukhData.line1}
                      onChange={(e) =>
                        setSukhData((p) => ({ ...p, line1: e.target.value.slice(0, 12) }))
                      }
                      placeholder="e.g., SUKH"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Line 2</span>
                      <span className="text-[10px] text-[#475569]">{sukhData.line2.length}/12</span>
                    </div>
                    <input
                      type="text"
                      maxLength={12}
                      value={sukhData.line2}
                      onChange={(e) =>
                        setSukhData((p) => ({ ...p, line2: e.target.value.slice(0, 12) }))
                      }
                      placeholder="e.g., SAGAR"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Subtitle</span>
                      <span className="text-[10px] text-[#475569]">{sukhData.subtitle.length}/16</span>
                    </div>
                    <input
                      type="text"
                      maxLength={16}
                      value={sukhData.subtitle}
                      onChange={(e) =>
                        setSukhData((p) => ({ ...p, subtitle: e.target.value.slice(0, 16) }))
                      }
                      placeholder="e.g., RESIDENCY"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Gold Plaque No.</span>
                      <span className="text-[10px] text-[#475569]">{sukhData.blockNo.length}/8</span>
                    </div>
                    <input
                      type="text"
                      maxLength={8}
                      value={sukhData.blockNo}
                      onChange={(e) =>
                        setSukhData((p) => ({ ...p, blockNo: e.target.value.slice(0, 8) }))
                      }
                      placeholder="e.g., 204"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {sukhData.rows.map((r, idx) => (
                    <div key={idx} className="rounded-xl bg-white border border-[#D1E3D8] p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#0F1F17]">
                          Row {idx + 1} ({r.text.length}/26)
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setSukhData((p) => ({
                              ...p,
                              rows: p.rows.map((item, i) =>
                                i === idx ? { ...item, visible: !item.visible } : item
                              ),
                            }))
                          }
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            r.visible
                              ? 'bg-[#14532D] text-white border-[#14532D]'
                              : 'bg-[#F7FAF8] text-[#475569] border-[#D1E3D8]'
                          }`}
                        >
                          {r.visible ? 'Show' : 'Hide'}
                        </button>
                      </div>
                      <input
                        type="text"
                        maxLength={26}
                        value={r.text}
                        placeholder={APT_ROW_PLACEHOLDERS[idx]}
                        onChange={(e) =>
                          setSukhData((p) => ({
                            ...p,
                            rows: p.rows.map((item, i) =>
                              i === idx ? { ...item, text: e.target.value.slice(0, 26) } : item
                            ),
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-xs text-[#0F1F17]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : isNameplate && isAuspiciousCircular ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Circular Marble &amp; Ganesha Layout
                </span>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Main Title / Family Name</span>
                    <span className="text-[10px] text-[#475569]">{auspiciousData.title.length}/18</span>
                  </div>
                  <input
                    type="text"
                    maxLength={18}
                    value={auspiciousData.title}
                    onChange={(e) =>
                      setAuspiciousData((p) => ({ ...p, title: e.target.value.slice(0, 18) }))
                    }
                    placeholder="e.g., विनायक / VINAYAK"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Primary Names Line</span>
                    <span className="text-[10px] text-[#475569]">{auspiciousData.couple1.length}/26</span>
                  </div>
                  <input
                    type="text"
                    maxLength={26}
                    value={auspiciousData.couple1}
                    onChange={(e) =>
                      setAuspiciousData((p) => ({ ...p, couple1: e.target.value.slice(0, 26) }))
                    }
                    placeholder="e.g., Kiran & Madhu"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Secondary Names Line</span>
                    <span className="text-[10px] text-[#475569]">{auspiciousData.couple2.length}/28</span>
                  </div>
                  <input
                    type="text"
                    maxLength={28}
                    value={auspiciousData.couple2}
                    onChange={(e) =>
                      setAuspiciousData((p) => ({ ...p, couple2: e.target.value.slice(0, 28) }))
                    }
                    placeholder="e.g., Abhishek & Prateek"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">House / Flat Number</span>
                    <span className="text-[10px] text-[#475569]">{auspiciousData.flatNo.length}/10</span>
                  </div>
                  <input
                    type="text"
                    maxLength={10}
                    value={auspiciousData.flatNo}
                    onChange={(e) =>
                      setAuspiciousData((p) => ({ ...p, flatNo: e.target.value.slice(0, 10) }))
                    }
                    placeholder="e.g., B-204"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>
              </div>
            ) : isNameplate && isFloralTealHorizontal ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Floral Teal Horizontal Layout
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Flat / House No.</span>
                      <span className="text-[10px] text-[#475569]">{floralTealData.flatNo.length}/12</span>
                    </div>
                    <input
                      type="text"
                      maxLength={12}
                      value={floralTealData.flatNo}
                      onChange={(e) =>
                        setFloralTealData((p) => ({ ...p, flatNo: e.target.value.slice(0, 12) }))
                      }
                      placeholder="e.g., B-204"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                  <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">Greeting / Prefix</span>
                      <span className="text-[10px] text-[#475569]">{floralTealData.greeting.length}/22</span>
                    </div>
                    <input
                      type="text"
                      maxLength={22}
                      value={floralTealData.greeting}
                      onChange={(e) =>
                        setFloralTealData((p) => ({ ...p, greeting: e.target.value.slice(0, 22) }))
                      }
                      placeholder="e.g., Welcome to"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Main Residence / Family Name</span>
                    <span className="text-[10px] text-[#475569]">{floralTealData.mainTitle.length}/20</span>
                  </div>
                  <input
                    type="text"
                    maxLength={20}
                    value={floralTealData.mainTitle}
                    onChange={(e) =>
                      setFloralTealData((p) => ({ ...p, mainTitle: e.target.value.slice(0, 20) }))
                    }
                    placeholder="e.g., Jag Niwas"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Family Member Names</span>
                    <span className="text-[10px] text-[#475569]">{floralTealData.members.length}/42</span>
                  </div>
                  <input
                    type="text"
                    maxLength={42}
                    value={floralTealData.members}
                    onChange={(e) =>
                      setFloralTealData((p) => ({ ...p, members: e.target.value.slice(0, 42) }))
                    }
                    placeholder="e.g., HEMANT  |  RAVI  |  GAJENDRA"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>
              </div>
            ) : isNameplate && isGaneshaRoofSquare ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Ganesha Wood-Roof Square Layout
                </span>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Residence / House Title</span>
                    <span className="text-[10px] text-[#475569]">{roofData.residence.length}/28</span>
                  </div>
                  <textarea
                    rows={2}
                    maxLength={28}
                    value={roofData.residence}
                    onChange={(e) =>
                      setRoofData((p) => ({ ...p, residence: e.target.value.slice(0, 28) }))
                    }
                    placeholder="e.g., Ganesh&#10;Dham"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17] resize-none"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Primary Names (Couple / Family)</span>
                    <span className="text-[10px] text-[#475569]">{roofData.primaryNames.length}/28</span>
                  </div>
                  <input
                    type="text"
                    maxLength={28}
                    value={roofData.primaryNames}
                    onChange={(e) =>
                      setRoofData((p) => ({ ...p, primaryNames: e.target.value.slice(0, 28) }))
                    }
                    placeholder="e.g., Rajendra & Shanti"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Secondary Names Line</span>
                    <span className="text-[10px] text-[#475569]">{roofData.secondaryNames.length}/32</span>
                  </div>
                  <input
                    type="text"
                    maxLength={32}
                    value={roofData.secondaryNames}
                    onChange={(e) =>
                      setRoofData((p) => ({ ...p, secondaryNames: e.target.value.slice(0, 32) }))
                    }
                    placeholder="e.g., Raju • Ram • Restam"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">House / Flat Number</span>
                    <span className="text-[10px] text-[#475569]">{roofData.flatNo.length}/10</span>
                  </div>
                  <input
                    type="text"
                    maxLength={10}
                    value={roofData.flatNo}
                    onChange={(e) =>
                      setRoofData((p) => ({ ...p, flatNo: e.target.value.slice(0, 10) }))
                    }
                    placeholder="e.g., B-204"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>
              </div>
            ) : isNameplate && isRadhaKrishnaHorizontal ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Radha Krishna Flute Horizontal Layout
                </span>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Residence / House Name</span>
                    <span className="text-[10px] text-[#475569]">{rkData.houseName.length}/26</span>
                  </div>
                  <textarea
                    rows={2}
                    maxLength={26}
                    value={rkData.houseName}
                    onChange={(e) =>
                      setRkData((p) => ({ ...p, houseName: e.target.value.slice(0, 26) }))
                    }
                    placeholder="e.g., Krishna Niwas"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17] resize-none"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Family / Member Names</span>
                    <span className="text-[10px] text-[#475569]">{rkData.members.length}/38</span>
                  </div>
                  <input
                    type="text"
                    maxLength={38}
                    value={rkData.members}
                    onChange={(e) =>
                      setRkData((p) => ({ ...p, members: e.target.value.slice(0, 38) }))
                    }
                    placeholder="e.g., HEMANT  |  RAVI  |  RAKESH"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">House / Flat Number</span>
                    <span className="text-[10px] text-[#475569]">{rkData.flatNo.length}/12</span>
                  </div>
                  <input
                    type="text"
                    maxLength={12}
                    value={rkData.flatNo}
                    onChange={(e) =>
                      setRkData((p) => ({ ...p, flatNo: e.target.value.slice(0, 12) }))
                    }
                    placeholder="e.g., B-204"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>
              </div>
            ) : isNameplate && isMarbleChevron ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  Marble &amp; Gold Chevron Layout
                </span>

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">Residence / Family Header</span>
                    <span className="text-[10px] text-[#475569]">{chevronData.header.length}/24</span>
                  </div>
                  <input
                    type="text"
                    maxLength={24}
                    value={chevronData.header}
                    onChange={(e) =>
                      setChevronData((p) => ({ ...p, header: e.target.value.slice(0, 24) }))
                    }
                    placeholder="e.g., SHARMA RESIDENCE"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>

                {chevronData.members.map((member, idx) => (
                  <div key={idx} className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">
                        Member Row {idx + 1}
                      </span>
                      <span className="text-[10px] text-[#475569]">{member.length}/24</span>
                    </div>
                    <input
                      type="text"
                      maxLength={24}
                      value={member}
                      onChange={(e) =>
                        setChevronData((p) => {
                          const next = [...p.members];
                          next[idx] = e.target.value.slice(0, 24);
                          return { ...p, members: next };
                        })
                      }
                      placeholder={
                        [
                          'e.g., RAVI SHARMA',
                          'e.g., HEMANT SHARMA',
                          'e.g., VIKAS SHARMA',
                          'e.g., MADHU SHARMA',
                        ][idx]
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                    />
                  </div>
                ))}

                <div className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-[#0F1F17]">House / Flat Number</span>
                    <span className="text-[10px] text-[#475569]">{chevronData.flatNo.length}/10</span>
                  </div>
                  <input
                    type="text"
                    maxLength={10}
                    value={chevronData.flatNo}
                    onChange={(e) =>
                      setChevronData((p) => ({ ...p, flatNo: e.target.value.slice(0, 10) }))
                    }
                    placeholder="e.g., B-204"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                  />
                </div>
              </div>
            ) : isNameplate && waPlateConfig ? (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                  {waPlateConfig.layoutName}
                </span>

                {waPlateConfig.fields.map((field) => (
                  <div key={field.key} className="rounded-xl bg-white border border-[#D1E3D8] p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-[#0F1F17]">{field.label}</span>
                      <span className="text-[10px] text-[#475569]">
                        {waLayoutData[field.key].length}/{field.maxLength}
                      </span>
                    </div>
                    {field.multiline ? (
                      <textarea
                        rows={2}
                        maxLength={field.maxLength}
                        value={waLayoutData[field.key]}
                        onChange={(e) =>
                          setWaLayoutData((p) => ({
                            ...p,
                            [field.key]: e.target.value.slice(0, field.maxLength),
                          }))
                        }
                        placeholder={field.placeholder}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17] resize-none"
                      />
                    ) : (
                      <input
                        type="text"
                        maxLength={field.maxLength}
                        value={waLayoutData[field.key]}
                        onChange={(e) =>
                          setWaLayoutData((p) => ({
                            ...p,
                            [field.key]: e.target.value.slice(0, field.maxLength),
                          }))
                        }
                        placeholder={field.placeholder}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] text-sm text-[#0F1F17]"
                      />
                    )}
                  </div>
                ))}
              </div>
            ) : isNameplate && (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                    Personalize Your Nameplate
                  </span>
                </div>

                <div className="space-y-3">
                  {(['line1', 'line2', 'line3', 'line4']).map((key) => {
                    const ln = lines[key];
                    const isToolsOpen = openLineTool === key;
                    const maxChars = LINE_MAX_CHARS[key];
                    const atLimit = ln.text.length >= maxChars;
                    return (
                      <div
                        key={key}
                        className="rounded-xl bg-white border border-[#D1E3D8] p-3 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#0F1F17]">{ln.label}</span>
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                                atLimit
                                  ? 'bg-[#FEF3C7] text-[#92400E]'
                                  : 'bg-[#F0F6F2] text-[#475569]'
                              }`}
                            >
                              {ln.text.length}/{maxChars}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateLine(key, { visible: !ln.visible })}
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-colors ${
                                ln.visible
                                  ? 'bg-[#14532D] text-white border-[#14532D]'
                                  : 'bg-[#F7FAF8] text-[#475569] border-[#D1E3D8]'
                              }`}
                            >
                              {ln.visible ? 'Show' : 'Hide'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setOpenLineTool(isToolsOpen ? null : key)}
                              className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F7FAF8] text-[#14532D] border border-[#D1E3D8]"
                            >
                              {isToolsOpen ? 'Done' : 'Font & Pos'}
                            </button>
                          </div>
                        </div>

                        {key === 'line3' ? (
                          <textarea
                            rows={2}
                            maxLength={maxChars}
                            value={ln.text}
                            placeholder="e.g., Kishan, Madhu&#10;Ravi, Rohan"
                            onChange={(e) =>
                              updateLine(key, { text: e.target.value.slice(0, maxChars) })
                            }
                            className="w-full px-3 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] focus:border-[#14532D] focus:outline-none text-sm text-[#0F1F17]"
                          />
                        ) : (
                          <input
                            type="text"
                            maxLength={maxChars}
                            value={ln.text}
                            placeholder={
                              key === 'line1'
                                ? 'e.g., KRISHNA'
                                : key === 'line2'
                                  ? 'e.g., SADAN'
                                  : 'e.g., B-204'
                            }
                            onChange={(e) =>
                              updateLine(key, { text: e.target.value.slice(0, maxChars) })
                            }
                            className="w-full px-3 py-1.5 rounded-lg bg-[#F7FAF8] border border-[#D1E3D8] focus:border-[#14532D] focus:outline-none text-sm text-[#0F1F17]"
                          />
                        )}

                        {isToolsOpen && (
                          <div className="pt-2 border-t border-[#D1E3D8] space-y-2.5">
                            <div className="grid grid-cols-3 gap-1.5">
                              {STUDIO_FONTS.slice(0, 6).map((f) => (
                                <button
                                  key={f.id}
                                  type="button"
                                  onClick={() => updateLine(key, { fontId: f.id })}
                                  className={`p-1.5 rounded-lg border text-center transition-all ${
                                    ln.fontId === f.id
                                      ? 'bg-[#FDF6DF] border-[#D4AF37] text-[#12261A]'
                                      : 'bg-[#F7FAF8] border-[#D1E3D8] text-[#374151]'
                                  }`}
                                >
                                  <span
                                    className="block text-sm leading-none"
                                    style={{ fontFamily: f.family }}
                                  >
                                    Abc
                                  </span>
                                  <span className="block text-[9px] truncate mt-0.5">
                                    {f.name.replace('Noto Sans ', '')}
                                  </span>
                                </button>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                              <button
                                type="button"
                                onClick={() => updateLine(key, { bold: !ln.bold })}
                                className={`px-2 py-1 rounded border font-bold ${
                                  ln.bold
                                    ? 'bg-[#14532D] text-white border-[#14532D]'
                                    : 'bg-[#F7FAF8] text-[#374151] border-[#D1E3D8]'
                                }`}
                              >
                                B
                              </button>
                              <button
                                type="button"
                                onClick={() => updateLine(key, { italic: !ln.italic })}
                                className={`px-2 py-1 rounded border italic ${
                                  ln.italic
                                    ? 'bg-[#14532D] text-white border-[#14532D]'
                                    : 'bg-[#F7FAF8] text-[#374151] border-[#D1E3D8]'
                                }`}
                              >
                                I
                              </button>
                              {(['left', 'center', 'right']).map((al) => (
                                <button
                                  key={al}
                                  type="button"
                                  onClick={() => updateLine(key, { align: al })}
                                  className={`px-2 py-1 rounded border capitalize ${
                                    (ln.align || 'center') === al
                                      ? 'bg-[#14532D] text-white border-[#14532D]'
                                      : 'bg-[#F7FAF8] text-[#374151] border-[#D1E3D8]'
                                  }`}
                                >
                                  {al}
                                </button>
                              ))}
                              {[
                                { label: 'Gold', cls: 'text-[#8C6214]' },
                                { label: 'Silver', cls: 'text-[#475569]' },
                                { label: 'Rose', cls: 'text-[#9F4A54]' },
                                { label: 'Black', cls: 'text-[#111827]' },
                                { label: 'White', cls: 'text-[#FFFFFF]' },
                                { label: 'Emerald', cls: 'text-[#14532D]' },
                              ].map((c) => (
                                <button
                                  key={c.label}
                                  type="button"
                                  onClick={() => updateLine(key, { color: c.cls })}
                                  className={`px-2 py-1 rounded border ${
                                    ln.color === c.cls
                                      ? 'bg-[#FDF6DF] border-[#D4AF37] text-[#12261A] font-semibold'
                                      : 'bg-[#F7FAF8] border-[#D1E3D8] text-[#374151]'
                                  }`}
                                >
                                  {c.label}
                                </button>
                              ))}
                            </div>

                            <div className="grid grid-cols-3 gap-2 text-[10px] text-[#475569]">
                              <label className="flex flex-col gap-1">
                                <span>X: {ln.x}px</span>
                                <input
                                  type="range"
                                  min={-40}
                                  max={40}
                                  value={ln.x}
                                  onChange={(e) => updateLine(key, { x: Number(e.target.value) })}
                                  className="accent-[#14532D]"
                                />
                              </label>
                              <label className="flex flex-col gap-1">
                                <span>Y: {ln.y}px</span>
                                <input
                                  type="range"
                                  min={-40}
                                  max={40}
                                  value={ln.y}
                                  onChange={(e) => updateLine(key, { y: Number(e.target.value) })}
                                  className="accent-[#14532D]"
                                />
                              </label>
                              <label className="flex flex-col gap-1">
                                <span>Size: {ln.size}px</span>
                                <input
                                  type="range"
                                  min={11}
                                  max={36}
                                  value={ln.size}
                                  onChange={(e) => updateLine(key, { size: Number(e.target.value) })}
                                  className="accent-[#14532D]"
                                />
                              </label>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Action Buttons */}
            <div className="pt-4 border-t border-[#D1E3D8] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[#475569]">Quantity</span>
                <div className="inline-flex items-center rounded-full bg-[#F7FAF8] border border-[#D1E3D8] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#475569] hover:text-[#14532D] hover:bg-white transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-[#0F1F17]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#475569] hover:text-[#14532D] hover:bg-white transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onAddGalleryItem(
                    item,
                    selectedFinish,
                    quantity,
                    isApartmentDirectory
                      ? {
                          houseName: [
                            aptData.plaqueLetter,
                            aptData.plaqueNumber,
                            aptData.buildingName,
                            aptData.buildingSubtitle,
                          ]
                            .filter(Boolean)
                            .join(' '),
                          familyNames: aptData.rows
                            .filter((r) => r.visible && r.text.trim())
                            .map((r) => r.text.trim())
                            .join(' • '),
                          houseNumber: aptData.plaqueNumber,
                          fontName: 'Montserrat',
                        }
                      : isGaneshaMarble
                      ? {
                          houseName: [ganeshaData.line1, ganeshaData.line2].filter(Boolean).join(' '),
                          familyNames: ganeshaData.members
                            .filter((m) => m.visible && m.text.trim())
                            .map((m) => m.text.trim())
                            .join(' • '),
                          houseNumber: ganeshaData.flatNo,
                          fontName: 'Montserrat',
                        }
                      : isSnakePlantMarble
                      ? {
                          houseName: [snakeData.line1, snakeData.line2].filter(Boolean).join(' '),
                          familyNames: snakeData.members
                            .filter((m) => m.visible && m.text.trim())
                            .map((m) => m.text.trim())
                            .join(' • '),
                          houseNumber: snakeData.flatNo,
                          fontName: 'Montserrat',
                        }
                      : isSukhSagarDirectory
                      ? {
                          houseName: [sukhData.line1, sukhData.line2, sukhData.subtitle]
                            .filter(Boolean)
                            .join(' '),
                          familyNames: sukhData.rows
                            .filter((r) => r.visible && r.text.trim())
                            .map((r) => r.text.trim())
                            .join(' • '),
                          houseNumber: sukhData.blockNo,
                          fontName: 'Montserrat',
                        }
                      : isAuspiciousCircular
                      ? {
                          houseName: auspiciousData.title,
                          familyNames: [auspiciousData.couple1, auspiciousData.couple2]
                            .filter(Boolean)
                            .join(' • '),
                          houseNumber: auspiciousData.flatNo,
                          fontName: 'Cinzel',
                        }
                      : isFloralTealHorizontal
                      ? {
                          houseName: [floralTealData.greeting, floralTealData.mainTitle]
                            .filter(Boolean)
                            .join(' '),
                          familyNames: floralTealData.members,
                          houseNumber: floralTealData.flatNo,
                          fontName: 'Great Vibes',
                        }
                      : isGaneshaRoofSquare
                      ? {
                          houseName: roofData.residence,
                          familyNames: [roofData.primaryNames, roofData.secondaryNames]
                            .filter(Boolean)
                            .join(' • '),
                          houseNumber: roofData.flatNo,
                          fontName: 'Cinzel',
                        }
                      : isRadhaKrishnaHorizontal
                      ? {
                          houseName: rkData.houseName,
                          familyNames: rkData.members,
                          houseNumber: rkData.flatNo,
                          fontName: 'Great Vibes',
                        }
                      : isMarbleChevron
                      ? {
                          houseName: chevronData.header,
                          familyNames: chevronData.members.filter(Boolean).join(' • '),
                          houseNumber: chevronData.flatNo,
                          fontName: 'Oswald',
                        }
                      : waPlateConfig
                      ? {
                          houseName: [waLayoutData.topText, waLayoutData.mainTitle].filter(Boolean).join(' — '),
                          familyNames: waLayoutData.subNames,
                          houseNumber: waLayoutData.flatNo,
                          fontName: 'Studio Custom',
                        }
                      : isNameplate
                      ? {
                          houseName: lines.line1.visible ? `${lines.line1.text} ${lines.line2.visible ? lines.line2.text : ''}`.trim() : (lines.line2.visible ? lines.line2.text : ''),
                          familyNames: lines.line3.visible ? lines.line3.text.trim() : '',
                          houseNumber: lines.line4.visible ? lines.line4.text.trim() : '',
                          fontName: getFontObj(lines.line1.fontId).name,
                        }
                      : null
                  )
                }
                className="inline-flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-2xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base shadow-sm transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Add Piece to Atelier Bag — ₹{formattedTotal}
              </button>

              <div className={`grid gap-3 ${isCustomAcrylicNameCutout ? 'sm:grid-cols-2' : ''}`}>
                {isCustomAcrylicNameCutout && (
                  <button
                    type="button"
                    onClick={() => onCustomizeInStudio(item.preset)}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] hover:border-[#14532D]/40 text-[#0F1F17] text-xs sm:text-sm font-medium transition-all"
                  >
                    <Sliders className="w-4 h-4 text-[#14532D]" />
                    Customize in Name Studio
                  </button>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] hover:border-[#15803D]/50 text-[#0F1F17] text-xs sm:text-sm font-medium transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#15803D]" />
                  Inquire on WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#475569] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#14532D] shrink-0" />
                <span>Cut to 0.05mm optical laser tolerance • Carefully packed in foam crating.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {isCustomAcrylicNameCutout && (
          <div className="mt-10">
            <NameStudio
              config={studioConfig}
              onChangeConfig={setStudioConfig}
              onAddToCart={onAddToCart}
            />
          </div>
        )}

        {relatedItems.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#D1E3D8]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#0F1F17]">
                More from {item.category}
              </h2>
              <a
                href={getHomeHref('#gallery')}
                onClick={(e) => {
                  if (onNavigateCatalog) {
                    e.preventDefault();
                    onNavigateCatalog(item.category, item.subcategory || null);
                  }
                }}
                className="text-xs font-semibold text-[#14532D] hover:underline"
              >
                View Full Collection
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedItems.map((rel) => (
                <a
                  key={rel.id}
                  href={getProductPageHref(rel.id)}
                  className="group rounded-2xl bg-white/95 backdrop-blur-md border border-[#D1E3D8] hover:border-[#14532D]/40 p-4 flex items-center gap-4 shadow-sm transition-all"
                >
                  <div className="w-20 h-20 rounded-xl bg-[#F7FAF8] border border-[#D1E3D8] p-2 shrink-0 flex items-center justify-center overflow-hidden">
                    {rel.image ? (
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <MotifArtwork item={rel} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-base text-[#0F1F17] group-hover:text-[#14532D] truncate transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#14532D] mt-1">
                      {formatGalleryPrice(rel)}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#475569] group-hover:text-[#14532D] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
