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
import { GALLERY_ITEMS, WHATSAPP_NUMBER } from '../data/studioData';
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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setQuantity(1);
    if (item) {
      setSelectedFinish(item.finishes?.[0] || null);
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
        <div className="max-w-lg w-full rounded-3xl bg-[#0F1816]/60 backdrop-blur-xl border border-white/10 p-8 sm:p-10 text-center space-y-5 shadow-atelier">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
            ATELIER ARCHIVE
          </p>
          <h1 className="font-serif text-3xl text-[#F8F6F0]">Piece Not Found</h1>
          <p className="text-sm text-[#C8CEC9] leading-relaxed">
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C5A059] text-[#0B1110] text-sm font-bold shadow-gold-glow hover:brightness-110 transition-all"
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
          className="flex flex-wrap items-center gap-2 text-xs text-[#949E98] mb-8"
        >
          <a
            href={getHomeHref('#gallery')}
            onClick={(e) => {
              if (onNavigateCatalog) {
                e.preventDefault();
                onNavigateCatalog(item.category, null);
              }
            }}
            className="inline-flex items-center gap-1.5 text-[#C8CEC9] hover:text-[#E5C158] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Catalog
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-white/25" />
          <a
            href={getHomeHref('#gallery')}
            onClick={(e) => {
              if (onNavigateCatalog) {
                e.preventDefault();
                onNavigateCatalog(item.category, item.subcategory || null);
              }
            }}
            className="hover:text-[#F8F6F0] transition-colors"
          >
            {item.category}
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-white/25" />
          <span className="text-[#E5C158] font-medium truncate max-w-[240px] sm:max-w-md">
            {item.title}
          </span>
        </nav>

        {/* Main 2-Column Product Detail Frame */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative min-h-[22rem] sm:h-[460px] rounded-3xl bg-gradient-to-br from-[#0F1816]/85 to-[#090F0E]/90 border border-white/15 p-5 sm:p-8 flex flex-col justify-between overflow-hidden shadow-atelier">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(212,175,55,0.14),transparent_65%)]"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4">
                {selectedFinish ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1110]/75 backdrop-blur-md border border-[#D4AF37]/30 text-[11px] font-medium text-[#E5C158]">
                    <Sparkles className="w-3 h-3" />
                    {selectedFinish}
                  </span>
                ) : (
                  <span />
                )}

                {item.dimensions && (
                  <span className="px-3 py-1 rounded-full bg-[#0B1110]/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#C8CEC9]">
                    {item.dimensions}
                  </span>
                )}
              </div>

              <div className="relative z-10 flex-1 min-h-[15rem] flex items-center justify-center">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-64 sm:max-h-80 max-w-full object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.65)]"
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
          <div className="lg:col-span-6 rounded-3xl bg-[#0F1816]/55 backdrop-blur-xl border border-white/10 p-6 sm:p-8 lg:p-10 space-y-6 shadow-atelier">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37] mb-2">
                {item.category}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#F8F6F0] tracking-tight leading-tight">
                {item.title}
              </h1>

              <div className="flex items-baseline gap-3 mt-4">
                <span className="font-serif text-3xl font-semibold text-[#D4AF37]">
                  {formatGalleryPrice(item)}
                </span>
                {item.compareAtPrice && (
                  <span className="text-base text-[#949E98] line-through">
                    ₹{item.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#C8CEC9] leading-relaxed">
              {item.subtitle}
            </p>

            {/* Technical Specs Grid */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#949E98]">
                  <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Material
                </span>
                <p className="text-sm font-medium text-[#F8F6F0]">{item.material}</p>
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#949E98]">
                  <Ruler className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Dimensions
                </span>
                <p className="text-sm font-medium text-[#F8F6F0]">{item.dimensions}</p>
              </div>
            </div>

            {/* Finish Variant Selector */}
            {item.finishes && item.finishes.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.16em] text-[#949E98]">
                    Select Finish
                  </span>
                  <span className="text-[#E5C158] font-medium">{selectedFinish}</span>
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
                            ? 'bg-[#D4AF37] text-[#0B1110] border-[#E5C158] font-semibold shadow-gold-glow'
                            : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#C8CEC9] border-white/[0.12]'
                        }`}
                      >
                        {finish}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Action Buttons */}
            <div className="pt-4 border-t border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[#949E98]">Quantity</span>
                <div className="inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.12] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#949E98] hover:text-[#F8F6F0] hover:bg-white/[0.08] transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-[#F8F6F0]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#949E98] hover:text-[#F8F6F0] hover:bg-white/[0.08] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAddGalleryItem(item, selectedFinish, quantity)}
                className="inline-flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C5A059] text-[#0B1110] font-bold text-sm sm:text-base shadow-gold-glow hover:brightness-110 transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Add Piece to Atelier Bag — ₹{formattedTotal}
              </button>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onCustomizeInStudio(item.preset)}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-[#D4AF37]/45 text-[#F8F6F0] text-xs sm:text-sm font-medium transition-all"
                >
                  <Sliders className="w-4 h-4 text-[#D4AF37]" />
                  Customize in Name Studio
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-[#25D366]/60 text-[#F8F6F0] text-xs sm:text-sm font-medium transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Inquire on WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#949E98] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Cut to 0.05mm optical laser tolerance • Carefully packed in foam crating.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {relatedItems.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F8F6F0]">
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
                className="text-xs font-medium text-[#E5C158] hover:underline"
              >
                View Full Collection
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedItems.map((rel) => (
                <a
                  key={rel.id}
                  href={getProductPageHref(rel.id)}
                  className="group rounded-2xl bg-[#0F1816]/50 backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 p-4 flex items-center gap-4 transition-all"
                >
                  <div className="w-20 h-20 rounded-xl bg-[#090F0E]/90 border border-white/10 p-2 shrink-0 flex items-center justify-center overflow-hidden">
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
                    <h3 className="font-serif text-base text-[#F8F6F0] group-hover:text-[#E5C158] truncate transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#D4AF37] mt-1">
                      {formatGalleryPrice(rel)}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#949E98] group-hover:text-[#E5C158] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
