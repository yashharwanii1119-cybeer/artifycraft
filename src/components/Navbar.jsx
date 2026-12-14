import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Sparkles, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ACRYLIC_PRINTING_SUBCATEGORIES,
  CLOCK_ACCESSORIES_SUBCATEGORIES,
  MDF_ACRYLIC_SUBCATEGORIES,
  NAMEPLATE_SUBCATEGORIES,
} from '../data/studioData';

const DROPDOWN_MENUS = [
  {
    key: 'cutouts',
    label: 'MDF & Acrylic cutout',
    panelTitle: 'Cutout Categories',
    categoryName: 'MDF & Acrylic Cutouts',
    items: MDF_ACRYLIC_SUBCATEGORIES,
  },
  {
    key: 'clock',
    label: 'Clock Accessories',
    panelTitle: 'Clock Components',
    categoryName: 'Clock Accessories',
    items: CLOCK_ACCESSORIES_SUBCATEGORIES,
  },
  {
    key: 'printing',
    label: 'Acrylic Printing',
    panelTitle: 'Sacred UV Prints',
    categoryName: 'Acrylic Printing',
    items: ACRYLIC_PRINTING_SUBCATEGORIES,
  },
  {
    key: 'nameplate',
    label: 'Name plate',
    panelTitle: 'Nameplate Styles',
    categoryName: 'Nameplates',
    items: NAMEPLATE_SUBCATEGORIES,
  },
];

export default function Navbar({
  cartCount,
  onOpenCart,
  activeCategory,
  activeSubcategory,
  onSelectSubcategory,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [openMobileMenu, setOpenMobileMenu] = useState(null);

  const navContainerRef = useRef(null);
  const hoverCloseTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target)) {
        setOpenDesktopMenu(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    };
  }, []);

  const handleOpenDesktop = (menuKey) => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    setOpenDesktopMenu(menuKey);
  };

  const handleScheduleCloseDesktop = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = setTimeout(() => {
      setOpenDesktopMenu(null);
    }, 140);
  };

  const handleSubcategoryClick = (sub, categoryName) => {
    setOpenDesktopMenu(null);
    setOpenMobileMenu(null);
    setMobileOpen(false);
    if (onSelectSubcategory) {
      onSelectSubcategory(sub, categoryName);
    }
  };

  return (
    <header
      style={{
        background: 'linear-gradient(135deg, rgba(20, 42, 30, 0.88), rgba(46, 56, 32, 0.86))',
      }}
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-[14px] border-b border-[#D4AF37]/40 transition-all duration-500 ${
        scrolled
          ? 'shadow-[0_14px_40px_rgba(10,20,14,0.45)]'
          : 'shadow-[0_8px_28px_rgba(10,20,14,0.28)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Emblem */}
        <a href="#hero" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-10 h-10 rounded-xl bg-white/[0.06] border border-[#D4AF37]/45 flex items-center justify-center group-hover:border-[#E6C770] transition-colors">
            <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="brandGold" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF2BF" />
                  <stop offset="50%" stopColor="#E6C770" />
                  <stop offset="100%" stopColor="#C9A24B" />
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
            <span className="font-serif text-xl sm:text-2xl tracking-wide font-semibold text-[#FAF7F0] group-hover:text-[#E6C770] transition-colors">
              Artify<span className="text-[#E6C770]">Craft</span>
            </span>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D6DDD9] hidden sm:block">
              Bespoke Acrylic Atelier
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav ref={navContainerRef} className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 2xl:gap-5">
          <a
            href="#name-studio"
            className="whitespace-nowrap text-[12.5px] xl:text-[13px] font-medium text-[#FAF7F0]/85 hover:text-[#E6C770] transition-colors relative py-1 group"
          >
            Studio
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#E6C770] transition-all duration-300 group-hover:w-full" />
          </a>

          {DROPDOWN_MENUS.map((menu) => {
            const isOpen = openDesktopMenu === menu.key;
            return (
              <div
                key={menu.key}
                className="relative"
                onMouseEnter={() => handleOpenDesktop(menu.key)}
                onMouseLeave={handleScheduleCloseDesktop}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenDesktopMenu((prev) => (prev === menu.key ? null : menu.key))}
                  className={`whitespace-nowrap inline-flex items-center gap-1 text-[12.5px] xl:text-[13px] font-medium transition-colors relative py-1 group ${
                    isOpen ? 'text-[#E6C770]' : 'text-[#FAF7F0]/85 hover:text-[#E6C770]'
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#D4AF37] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#E6C770] transition-all duration-300 ${
                      isOpen ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      role="menu"
                      aria-label={menu.label}
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="absolute left-0 top-full pt-2.5 z-50 w-64"
                    >
                      <div
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(20, 42, 30, 0.96), rgba(46, 56, 32, 0.95))',
                        }}
                        className="backdrop-blur-xl rounded-2xl shadow-[0_22px_50px_rgba(10,20,14,0.45)] border border-[#D4AF37]/35 py-2 overflow-hidden"
                      >
                        <div className="px-4 py-1.5 mb-1 border-b border-[#D4AF37]/25 flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C770]">
                            {menu.panelTitle}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                        </div>
                        {menu.items.map((sub) => {
                          const isActive =
                            activeCategory === menu.categoryName &&
                            activeSubcategory === sub.slug;
                          return (
                            <button
                              key={sub.slug}
                              type="button"
                              role="menuitem"
                              onClick={() => handleSubcategoryClick(sub, menu.categoryName)}
                              className={`w-full text-left px-4 py-2.5 text-[13.5px] font-medium flex items-center justify-between transition-colors duration-150 ${
                                isActive
                                  ? 'bg-[#D4AF37] text-[#142A1E] font-semibold'
                                  : 'text-[#FAF7F0] hover:bg-white/10 hover:text-[#E6C770]'
                              }`}
                            >
                              <span>{sub.label}</span>
                              <span
                                className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                                  isActive ? 'bg-[#142A1E] opacity-100' : 'bg-[#D4AF37] opacity-0'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <a
            href="#craftsmanship"
            className="whitespace-nowrap text-[12.5px] xl:text-[13px] font-medium text-[#FAF7F0]/85 hover:text-[#E6C770] transition-colors relative py-1 group"
          >
            Craftsmanship
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#E6C770] transition-all duration-300 group-hover:w-full" />
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#name-studio"
            className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide bg-[#D4AF37] hover:bg-[#E6C770] text-[#142A1E] shadow-sm transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Design Studio
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open Atelier Cart"
            className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#D4AF37]/35 hover:border-[#E6C770] text-[#FAF7F0] text-sm font-medium transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-[#E6C770]" />
            <span className="hidden sm:inline">Atelier Bag</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#D4AF37] text-[#142A1E]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-[#D4AF37]/35 text-[#FAF7F0]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background:
                'linear-gradient(135deg, rgba(20, 42, 30, 0.96), rgba(46, 56, 32, 0.95))',
            }}
            className="lg:hidden backdrop-blur-xl border-b border-[#D4AF37]/35 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-2 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
              <a
                href="#name-studio"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#FAF7F0] hover:bg-white/10 transition-colors"
              >
                Studio
              </a>

              {DROPDOWN_MENUS.map((menu) => {
                const isExpanded = openMobileMenu === menu.key;
                return (
                  <div key={menu.key} className="rounded-xl overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setOpenMobileMenu((prev) => (prev === menu.key ? null : menu.key))
                      }
                      className="w-full py-2.5 px-3 rounded-lg text-sm font-medium text-[#FAF7F0] hover:bg-white/10 transition-colors flex items-center justify-between"
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#D4AF37] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mt-1.5"
                        >
                          <div
                            data-mobile-panel={menu.key}
                            className="bg-[#142A1E]/90 rounded-xl shadow-sm border border-[#D4AF37]/30 py-1.5"
                          >
                            {menu.items.map((sub) => {
                              const isActive =
                                activeCategory === menu.categoryName &&
                                activeSubcategory === sub.slug;
                              return (
                                <button
                                  key={sub.slug}
                                  type="button"
                                  onClick={() => handleSubcategoryClick(sub, menu.categoryName)}
                                  className={`w-full text-left px-4 py-2.5 text-sm font-medium flex items-center justify-between transition-colors ${
                                    isActive
                                      ? 'bg-[#D4AF37] text-[#142A1E] font-semibold'
                                      : 'text-[#FAF7F0] hover:bg-white/10 hover:text-[#E6C770]'
                                  }`}
                                >
                                  <span>{sub.label}</span>
                                  {isActive && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#142A1E]" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <a
                href="#craftsmanship"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#FAF7F0] hover:bg-white/10 transition-colors"
              >
                Craftsmanship
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
