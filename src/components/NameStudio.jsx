import React, { useMemo, useState } from 'react';
import {
  Check,
  Download,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Ruler,
} from 'lucide-react';
import {
  STUDIO_BACKDROPS,
  STUDIO_FINISHES,
  STUDIO_FONTS,
  STUDIO_WIDTHS,
} from '../data/studioData';
import { buildWhatsAppOrderUrl, downloadSpecPreviewPng } from '../utils/specExporter';

export default function NameStudio({
  config,
  onChangeConfig,
  onAddToCart,
}) {
  const [quantity, setQuantity] = useState(1);
  const [backdropId, setBackdropId] = useState('emerald');
  const [justAdded, setJustAdded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const activeFont = useMemo(
    () => STUDIO_FONTS.find((f) => f.id === config.fontId) || STUDIO_FONTS[0],
    [config.fontId]
  );

  const activeFinish = useMemo(
    () => STUDIO_FINISHES.find((f) => f.id === config.finishId) || STUDIO_FINISHES[0],
    [config.finishId]
  );

  const activeWidth = useMemo(
    () => STUDIO_WIDTHS.find((w) => w.inches === config.widthInches) || STUDIO_WIDTHS[4],
    [config.widthInches]
  );

  const activeBackdrop = useMemo(
    () => STUDIO_BACKDROPS.find((b) => b.id === backdropId) || STUDIO_BACKDROPS[0],
    [backdropId]
  );

  const displayText = config.text.length > 0 ? config.text : 'Aarohi';
  const totalPrice = activeWidth.price * quantity;

  // Caliper visual width percentage inside the preview card
  const caliperWidthPercent = useMemo(() => {
    const ratio = (activeWidth.inches - 4) / 12; // 0..1
    return Math.round(42 + ratio * 46); // 42% .. 88%
  }, [activeWidth.inches]);

  const handleTextChange = (e) => {
    const next = e.target.value.slice(0, 20);
    onChangeConfig({ ...config, text: next });
  };

  const handleSelectFont = (font) => {
    let nextText = config.text;
    // If user switches to Devanagari while still on default English "Aarohi", offer instant Hindi sample or preserve custom input
    if (font.isDevanagari && (config.text === 'Aarohi' || config.text.trim() === '')) {
      nextText = 'आरोही';
    } else if (!font.isDevanagari && config.text === 'आरोही') {
      nextText = 'Aarohi';
    }
    onChangeConfig({ ...config, fontId: font.id, text: nextText });
  };

  const handleAdd = () => {
    onAddToCart({
      id: `custom-${Date.now()}`,
      type: 'custom-name',
      title: `Custom Cut: "${displayText}"`,
      text: displayText,
      font: activeFont,
      finish: activeFinish,
      widthInches: activeWidth.inches,
      unitPrice: activeWidth.price,
      quantity,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      await downloadSpecPreviewPng({
        text: displayText,
        font: activeFont,
        finish: activeFinish,
        widthInches: activeWidth.inches,
        unitPrice: activeWidth.price,
        quantity,
        backdrop: activeBackdrop,
      });
    } finally {
      setDownloading(false);
    }
  };

  const whatsappUrl = buildWhatsAppOrderUrl({
    text: displayText,
    font: activeFont,
    finish: activeFinish,
    widthInches: activeWidth.inches,
    quantity,
    totalPrice,
  });

  return (
    <section id="name-studio" className="relative py-20 sm:py-28 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8F6F28]  mb-3">
              NAME STUDIO
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1E1E1E] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] tracking-tight">
              Your name, cut in acrylic.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5C5852]  lg:text-right max-w-md leading-relaxed">
            What you see is what we cut. Width is measured end to end; height follows the font.
          </p>
        </div>

        {/* Two-Column Studio Architecture */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN — Live Interactive Preview Stage (Pinned on mobile & sticky on desktop) */}
          <div className="lg:col-span-6 sticky top-[68px] sm:top-[84px] lg:top-24 z-30 lg:z-10">
            <div className="bg-[#0B1110]/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none pb-3 pt-1 lg:p-0 -mx-2 px-2 sm:mx-0 sm:px-0 rounded-2xl">
              <div
                className={`relative rounded-3xl overflow-hidden border border-[#D1E3D8] shadow-atelier transition-all duration-500 ${activeBackdrop.className}`}
              >
                {/* Specular Sheen Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent animate-sheen" />
                </div>

                {/* Top Technical Corner Chips */}
                <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 pt-4 sm:pt-5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium backdrop-blur-md border ${
                      activeBackdrop.isLight
                        ? 'bg-white/75 text-[#0B1110] border-[#0B1110]/15'
                        : 'bg-[#0B1110]/65 text-[#14532D] border-[#14532D]/25'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {activeFinish.name}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium backdrop-blur-md border ${
                      activeBackdrop.isLight
                        ? 'bg-white/75 text-[#0B1110] border-[#0B1110]/15'
                        : 'bg-[#0B1110]/65 text-[#374151] border-[#D1E3D8]'
                    }`}
                  >
                    3mm Cast Acrylic • {activeWidth.inches}&quot;
                  </span>
                </div>

                {/* Centerpiece Real-Time 2D Acrylic Live Preview */}
                <div className="relative z-10 flex flex-col items-center justify-center py-8 sm:py-12 min-h-[220px] sm:min-h-[260px]">
                  <div
                    className="px-6 text-center select-none transition-all duration-300"
                    style={{
                      fontFamily: activeFont.family,
                      fontWeight: activeFont.fontWeight || 600,
                      fontSize: `clamp(2.25rem, ${Math.min(7, 2.5 + activeWidth.inches * 0.25)}vw, 4.75rem)`,
                      lineHeight: 1.15,
                      ...(() => {
                        const fid = activeFinish.id;
                        if (fid === 'gloss-white') {
                          return {
                            color: '#FFFFFF',
                            textShadow: '0 2px 10px rgba(0,0,0,0.35), 0 0 1px rgba(0,0,0,0.45)',
                          };
                        }
                        if (fid === 'matte-black') {
                          return {
                            color: '#141414',
                            textShadow: activeBackdrop.isLight
                              ? '0 4px 10px rgba(0,0,0,0.16)'
                              : '0 1px 0 rgba(255,255,255,0.22), 0 4px 14px rgba(0,0,0,0.65)',
                          };
                        }
                        const gradients = {
                          'mirror-gold': 'linear-gradient(135deg, #FFF3C4 0%, #D4AF37 48%, #9A7420 100%)',
                          'mirror-silver': 'linear-gradient(135deg, #FFFFFF 0%, #D8DEE6 48%, #8E99A8 100%)',
                          'rose-gold-mirror': 'linear-gradient(135deg, #FFE4DC 0%, #E09B89 48%, #9E5C4E 100%)',
                          'brushed-chrome': 'linear-gradient(135deg, #EEF2F6 0%, #B7C2CE 48%, #6D7A89 100%)',
                        };
                        return {
                          backgroundImage: gradients[fid] || gradients['mirror-gold'],
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                          WebkitTextFillColor: 'transparent',
                          filter: activeBackdrop.isLight
                            ? 'drop-shadow(0 3px 6px rgba(0,0,0,0.18))'
                            : 'drop-shadow(0 4px 12px rgba(0,0,0,0.45))',
                        };
                      })(),
                    }}
                  >
                    {displayText}
                  </div>

                  {/* Dynamic Dimension Caliper Line */}
                  <div
                    className="mt-1 sm:mt-2 px-4 transition-all duration-300 flex items-center justify-center"
                    style={{ width: `${caliperWidthPercent}%` }}
                  >
                    <div
                      className={`h-3 w-[1.5px] shrink-0 ${
                        activeBackdrop.isLight ? 'bg-[#0F1816]/70' : 'bg-[#D4AF37]/80'
                      }`}
                    />
                    <div
                      className={`flex-1 h-[1px] border-t border-dashed ${
                        activeBackdrop.isLight ? 'border-[#0F1816]/60' : 'border-[#D4AF37]/70'
                      }`}
                    />
                    <span
                      className={`px-3 py-0.5 mx-2 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider whitespace-nowrap border ${
                        activeBackdrop.isLight
                          ? 'bg-white/75 text-[#0B1110] border-[#0F1816]/25'
                          : 'bg-[#0B1110]/75 text-[#14532D] border-[#14532D]/40'
                      }`}
                    >
                      {activeWidth.inches} inch
                    </span>
                    <div
                      className={`flex-1 h-[1px] border-t border-dashed ${
                        activeBackdrop.isLight ? 'border-[#0F1816]/60' : 'border-[#D4AF37]/70'
                      }`}
                    />
                    <div
                      className={`h-3 w-[1.5px] shrink-0 ${
                        activeBackdrop.isLight ? 'bg-[#0F1816]/70' : 'bg-[#D4AF37]/80'
                      }`}
                    />
                  </div>
                </div>

                {/* Subtle Bottom Spec Bar inside Preview */}
                <div
                  className={`relative z-10 px-4 sm:px-6 py-2.5 flex items-center justify-between text-[11px] border-t ${
                    activeBackdrop.isLight
                      ? 'bg-white/45 border-[#0B1110]/10 text-[#0F1816]'
                      : 'bg-[#0B1110]/55 border-[#D1E3D8] text-[#475569]'
                  }`}
                >
                  <span>Wall Preview: {activeBackdrop.name}</span>
                  <span className="font-medium">Font: {activeFont.name}</span>
                </div>
              </div>

              {/* 4 Backdrop Swatches Centered Below Preview Card */}
              <div className="flex items-center justify-center gap-3.5 mt-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#475569] hidden sm:inline">
                  Test Wall:
                </span>
                {STUDIO_BACKDROPS.map((bg) => {
                  const selected = bg.id === backdropId;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setBackdropId(bg.id)}
                      title={bg.name}
                      aria-label={`Preview on ${bg.name}`}
                      className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 transition-all duration-200 ${
                        selected
                          ? 'border-[#D4AF37] scale-110 shadow-gold-glow'
                          : 'border-white/20 opacity-80 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ background: bg.swatchStyle }}
                    >
                      {selected && (
                        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — 4-Step Control Panel */}
          <div className="lg:col-span-6 space-y-7 bg-[#0F1816]/50 backdrop-blur-xl border border-[#D1E3D8] rounded-3xl p-5 sm:p-7 lg:p-8 shadow-atelier">
            {/* STEP 1: Name or Text */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label
                  htmlFor="studio-name-input"
                  className="text-sm font-semibold text-[#0F1F17] tracking-wide"
                >
                  1. Name or text
                </label>
                <span className="text-xs font-medium text-[#475569]">
                  {config.text.length} / 20
                </span>
              </div>

              <input
                id="studio-name-input"
                type="text"
                maxLength={20}
                value={config.text}
                onChange={handleTextChange}
                placeholder="Type your name or शब्द..."
                className="w-full px-4 py-3.5 rounded-xl bg-white/90 border border-[#D1E3D8] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 text-[#0F1F17] placeholder:text-[#475569]/60 text-base sm:text-lg transition-all"
              />

              {/* Quick Sample Inspiration Chips (incl. Devanagari) */}
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span className="text-[11px] text-[#475569]">Quick test:</span>
                {[
                  { label: 'Aarohi', fontId: 'great-vibes' },
                  { label: 'आरोही', fontId: 'noto-devanagari' },
                  { label: 'Zayn & Maya', fontId: 'parisienne' },
                  { label: 'ATELIER', fontId: 'cinzel' },
                ].map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        text: sample.label,
                        fontId: sample.fontId,
                      })
                    }
                    className="px-2.5 py-1 rounded-md text-[11px] bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] text-[#374151] hover:text-[#14532D] hover:border-[#14532D]/50 transition-colors"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 2: Font (5x2 Grid of 10 Cards) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-[#8F6F28] tracking-wide">
                  2. Font
                </span>
                <span className="text-xs font-medium text-[#8F6F28]">
                  {activeFont.name}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {STUDIO_FONTS.map((font) => {
                  const active = font.id === activeFont.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => handleSelectFont(font)}
                      className={`group relative flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-200 ${
                        active
                          ? 'bg-[linear-gradient(135deg,#FDF6DF_0%,#F5E1A4_55%,#E7C66B_100%)] border-2 border-[#D4AF37] shadow-[0_6px_20px_rgba(212,175,55,0.35)]'
                          : 'bg-white border-[#D1E3D8] hover:border-[#D4AF37]/70 hover:bg-[#FFFDF5]'
                      }`}
                    >
                      <span
                        className={`text-2xl leading-none mb-1.5 transition-transform group-hover:scale-105 ${
                          active ? 'text-[#12261A]' : 'text-[#0F1F17]'
                        }`}
                        style={{
                          fontFamily: font.family,
                          fontWeight: font.fontWeight || 500,
                        }}
                      >
                        {font.glyph}
                      </span>
                      <span
                        className={`text-[10px] leading-tight truncate w-full ${
                          active ? 'text-[#1E3F2B] font-semibold' : 'text-[#475569]'
                        }`}
                      >
                        {font.name.replace('Noto Sans ', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: Finish (6 Circular Metallic/Acrylic Swatches) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-[#8F6F28] tracking-wide">
                  3. Finish
                </span>
                <span className="text-xs font-medium text-[#8F6F28]">
                  {activeFinish.name}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {STUDIO_FINISHES.map((finish) => {
                  const active = finish.id === activeFinish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, finishId: finish.id })}
                      className={`flex flex-col items-center gap-2 p-2.5 rounded-xl border transition-all ${
                        active
                          ? 'bg-[linear-gradient(135deg,#FDF6DF_0%,#F5E1A4_55%,#E7C66B_100%)] border-2 border-[#D4AF37] shadow-[0_6px_20px_rgba(212,175,55,0.35)]'
                          : 'bg-white border-[#D1E3D8] hover:border-[#D4AF37]/70 hover:bg-[#FFFDF5]'
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-full border shadow-inner transition-transform ${
                          active
                            ? 'border-[#12261A]/30 scale-105 ring-2 ring-[#D4AF37]/60'
                            : 'border-[#D1E3D8]'
                        }`}
                        style={{ background: finish.swatchGradient }}
                      />
                      <span
                        className={`text-[10px] leading-tight text-center ${
                          active ? 'text-[#1E3F2B] font-semibold' : 'text-[#475569]'
                        }`}
                      >
                        {finish.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 4: Width (9 Size + INR Price Cards) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-[#8F6F28] tracking-wide flex items-center gap-1.5">
                  4. Width
                  <Ruler className="w-3.5 h-3.5 text-[#8F6F28]" />
                </span>
                <span className="text-xs font-medium text-[#8F6F28]">
                  {activeWidth.inches}&quot; End-to-End • ₹{activeWidth.price}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {STUDIO_WIDTHS.map((tier) => {
                  const active = tier.inches === activeWidth.inches;
                  return (
                    <button
                      key={tier.inches}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, widthInches: tier.inches })}
                      className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border transition-all ${
                        active
                          ? 'bg-[linear-gradient(135deg,#FDF6DF_0%,#F5E1A4_55%,#E7C66B_100%)] border-2 border-[#D4AF37] shadow-[0_6px_20px_rgba(212,175,55,0.35)]'
                          : 'bg-white border-[#D1E3D8] hover:border-[#D4AF37]/70 hover:bg-[#FFFDF5]'
                      }`}
                    >
                      <span
                        className={`text-sm font-bold ${
                          active ? 'text-[#12261A]' : 'text-[#0F1F17]/90'
                        }`}
                      >
                        {tier.inches}&quot;
                      </span>
                      <span
                        className={`text-xs font-medium mt-0.5 ${
                          active ? 'text-[#14532D]' : 'text-[#475569]'
                        }`}
                      >
                        ₹{tier.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Bar below Step 4 */}
            <div className="pt-5  space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Quantity Selector */}
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-wider text-[#475569]">Qty</span>
                  <div className="inline-flex items-center rounded-full bg-[#F7FAF8] border border-[#D1E3D8] p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#475569] hover:text-[#0F1F17] hover:bg-white/[0.08] transition-colors"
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
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#475569] hover:text-[#0F1F17] hover:bg-white/[0.08] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Live Calculated Total */}
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#475569]">
                    Studio Total
                  </p>
                  <p className="font-serif text-3xl text-[#14532D] font-semibold">
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              {/* Primary Add to Cart + Secondary Spec PNG & WhatsApp */}
              <div className="grid sm:grid-cols-12 gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="sm:col-span-12 inline-flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-2xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base shadow-gold-glow hover:brightness-110 active:scale-[0.99] transition-all"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-5 h-5" />
                      Added Custom Cut to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      Add Custom Cut to Cart — ₹{totalPrice.toLocaleString('en-IN')}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={downloading}
                  className="sm:col-span-6 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] hover:border-[#14532D]/50 text-[#0F1F17] text-xs sm:text-sm font-medium transition-all"
                >
                  <Download className="w-4 h-4 text-[#14532D]" />
                  {downloading ? 'Rendering PNG…' : 'Download Spec Preview (PNG)'}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-6 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] hover:border-[#25D366]/60 text-[#0F1F17] text-xs sm:text-sm font-medium transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Order via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
