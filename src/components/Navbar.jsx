import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Studio', href: '#name-studio' },
    { label: '3D Gallery', href: '#gallery' },
    { label: 'Craftsmanship', href: '#craftsmanship' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0D1F1A]/85 backdrop-blur-xl border-b border-[#26493F]/80 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-[#0D1F1A]/50 backdrop-blur-md border-b border-[#26493F]/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Emblem */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-[#153029] border border-[#D4AF37]/45 flex items-center justify-center shadow-gold-glow group-hover:border-[#E6C775] transition-colors">
            <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="brandGold" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF2BF" />
                  <stop offset="45%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#9A7218" />
                </linearGradient>
              </defs>
              <polygon
                points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
                stroke="url(#brandGold)"
                strokeWidth="1.6"
              />
              <path
                d="M18 9L24.5 25H21.7L20.3 21.3H15.7L14.3 25H11.5L18 9ZM18 14L16.4 18.8H19.6L18 14Z"
                fill="url(#brandGold)"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-serif text-xl sm:text-2xl tracking-wide font-semibold text-[#F7F3EB] group-hover:text-[#E6C775] transition-colors">
              Artify<span className="text-[#D4AF37]">Craft</span>
            </span>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#9EB3AC] hidden sm:block">
              Bespoke Acrylic Atelier
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#9EB3AC] hover:text-[#F7F3EB] transition-colors relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#E6C775] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#name-studio"
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide bg-[#153029] border border-[#D4AF37]/40 text-[#E6C775] hover:bg-[#D4AF37] hover:text-[#0D1F1A] transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Design Studio
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open Atelier Cart"
            className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-[#153029] border border-[#26493F] hover:border-[#D4AF37]/60 text-[#F7F3EB] text-sm font-medium transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
            <span className="hidden sm:inline">Atelier Bag</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#D4AF37] text-[#0D1F1A]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg bg-[#153029] border border-[#26493F] text-[#F7F3EB]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0D1F1A]/95 backdrop-blur-xl border-b border-[#26493F] overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-lg text-sm font-medium text-[#F7F3EB] hover:bg-[#153029] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
