import React, { useEffect, useMemo, useState } from 'react';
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
  const [houseName, setHouseName] = useState('');
  const [familyNames, setFamilyNames] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [fontId, setFontId] = useState('cinzel');
  const [showCustomPreview, setShowCustomPreview] = useState(false);

  const isNameplate = item?.category === 'Nameplates';
  const activeFont = useMemo(
    () => STUDIO_FONTS.find((f) => f.id === fontId) || STUDIO_FONTS[0],
    [fontId]
  );
  const hasPersonalization = Boolean(
    houseName.trim() || familyNames.trim() || houseNumber.trim()
  );
  const isLivePreviewActive = isNameplate && (showCustomPreview || hasPersonalization);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setQuantity(1);
    setHouseName('');
    setFamilyNames('');
    setHouseNumber('');
    setShowCustomPreview(false);
    if (item) {
      setSelectedFinish(item.finishes?.[0] || null);
      setFontId(item.preset?.fontId || 'cinzel');
      document.title = `${item.title} — ArtifyCraft Atelier`;
    } else {
      document.title = 'Piece Not Found — ArtifyCraft Atelier';
    }
    return () => {
      document.title = 'ArtifyCraft — Bespoke Laser-Cut Acrylic Art & Custom Name Signage';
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
      'Hello ArtifyCraft Atelier,',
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
          className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-8"
        >
          <a
            href={getHomeHref('#gallery')}
            onClick={(e) => {
              if (onNavigateCatalog) {
                e.preventDefault();
                onNavigateCatalog(item.category, null);
              }
            }}
            className="inline-flex items-center gap-1.5 text-[#374151] hover:text-[#14532D] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Catalog
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
          <a
            href={getHomeHref('#gallery')}
            onClick={(e) => {
              if (onNavigateCatalog) {
                e.preventDefault();
                onNavigateCatalog(item.category, item.subcategory || null);
              }
            }}
            className="hover:text-[#0F1F17] transition-colors"
          >
            {item.category}
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span className="text-[#14532D] font-semibold truncate max-w-[240px] sm:max-w-md">
            {item.title}
          </span>
        </nav>

        {/* Main 2-Column Product Detail Frame */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-6">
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
                {isLivePreviewActive ? (
                  <div className="relative w-full max-w-md rounded-2xl overflow-hidden border border-[#D4AF37]/50 bg-[#0F2419] p-6 sm:p-8 shadow-[0_20px_45px_rgba(15,31,23,0.32)] flex flex-col items-center justify-center text-center min-h-[14rem]">
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20 blur-[1px]"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(232,200,107,0.18),transparent_65%)]"
                    />
                    <div className="relative z-10 w-full space-y-2.5">
                      <p
                        className={`leading-tight tracking-wide break-words drop-shadow-[0_3px_10px_rgba(0,0,0,0.65)] ${
                          houseName.trim().length > 16
                            ? 'text-xl sm:text-2xl'
                            : 'text-2xl sm:text-3xl'
                        } ${
                          selectedFinish === 'Mirror Silver'
                            ? 'text-[#E5E9EE]'
                            : selectedFinish === 'Rose Gold'
                              ? 'text-[#F3C6B8]'
                              : selectedFinish === 'Matte Black'
                                ? 'text-[#1E293B] bg-white/85 px-3 py-1 rounded-lg inline-block'
                                : 'text-[#F2D37A]'
                        }`}
                        style={{
                          fontFamily: activeFont.family,
                          fontWeight: activeFont.fontWeight || 600,
                        }}
                      >
                        {houseName.trim() || 'KRISHNA SADAN'}
                      </p>

                      <p className="text-xs sm:text-sm text-[#FAF5E4]/90 leading-snug max-w-xs mx-auto break-words">
                        {familyNames.trim() || 'Kishan, Radha & Family'}
                      </p>

                      <div className="pt-1">
                        <span className="inline-block px-3 py-0.5 rounded-full border border-[#D4AF37]/45 bg-black/35 text-[11px] font-semibold tracking-[0.22em] text-[#E8C86B]">
                          {houseNumber.trim() || 'B-204'}
                        </span>
                      </div>
                    </div>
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
            {isNameplate && (
              <div
                data-testid="nameplate-personalizer"
                className="rounded-2xl bg-[#F7FAF8] border border-[#D1E3D8] p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#14532D]">
                    Personalize Your Nameplate
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (isLivePreviewActive) {
                        setHouseName('');
                        setFamilyNames('');
                        setHouseNumber('');
                        setShowCustomPreview(false);
                      } else {
                        setShowCustomPreview(true);
                      }
                    }}
                    className="text-[11px] font-semibold text-[#14532D] hover:underline"
                  >
                    {isLivePreviewActive ? 'Reset Preview' : 'Customize Preview'}
                  </button>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <label
                      htmlFor="np-house-name"
                      className="block text-[11px] font-medium text-[#475569] mb-1"
                    >
                      House / Villa / Family Name
                    </label>
                    <input
                      id="np-house-name"
                      type="text"
                      maxLength={24}
                      value={houseName}
                      onChange={(e) => setHouseName(e.target.value)}
                      placeholder="e.g., KRISHNA SADAN"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D1E3D8] focus:border-[#14532D] focus:outline-none text-sm text-[#0F1F17]"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="np-family-names"
                        className="block text-[11px] font-medium text-[#475569] mb-1"
                      >
                        Family Member Names
                      </label>
                      <input
                        id="np-family-names"
                        type="text"
                        maxLength={48}
                        value={familyNames}
                        onChange={(e) => setFamilyNames(e.target.value)}
                        placeholder="e.g., Kishan, Radha & Family"
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D1E3D8] focus:border-[#14532D] focus:outline-none text-sm text-[#0F1F17]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="np-house-number"
                        className="block text-[11px] font-medium text-[#475569] mb-1"
                      >
                        House / Flat / Plot Number
                      </label>
                      <input
                        id="np-house-number"
                        type="text"
                        maxLength={14}
                        value={houseNumber}
                        onChange={(e) => setHouseNumber(e.target.value)}
                        placeholder="e.g., B-204"
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D1E3D8] focus:border-[#14532D] focus:outline-none text-sm text-[#0F1F17]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-medium text-[#475569] mb-1.5">
                      Lettering Font Style
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {STUDIO_FONTS.slice(0, 6).map((f) => {
                        const active = fontId === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => {
                              setFontId(f.id);
                              setShowCustomPreview(true);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[11px] border transition-all ${
                              active
                                ? 'bg-[#14532D] text-white border-[#14532D] font-semibold'
                                : 'bg-white text-[#374151] border-[#D1E3D8] hover:border-[#14532D]/40'
                            }`}
                          >
                            {f.name.replace('Noto Sans ', '')}
                          </button>
                        );
                      })}
                    </div>
                  </div>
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
                    hasPersonalization
                      ? {
                          houseName: houseName.trim(),
                          familyNames: familyNames.trim(),
                          houseNumber: houseNumber.trim(),
                          fontName: activeFont.name,
                        }
                      : null
                  )
                }
                className="inline-flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-2xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base shadow-sm transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Add Piece to Atelier Bag — ₹{formattedTotal}
              </button>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onCustomizeInStudio(item.preset)}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] hover:border-[#14532D]/40 text-[#0F1F17] text-xs sm:text-sm font-medium transition-all"
                >
                  <Sliders className="w-4 h-4 text-[#14532D]" />
                  Customize in Name Studio
                </button>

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
