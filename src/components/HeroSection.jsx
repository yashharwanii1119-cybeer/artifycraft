import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[82vh] sm:min-h-[88vh] pt-28 pb-16 sm:pt-36 sm:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Soft Radial Mint Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[#22C55E]/[0.10] blur-[140px]"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 sm:space-y-8 flex flex-col items-center bg-white/80 backdrop-blur-md border border-[#D1E3D8] rounded-3xl px-6 py-10 sm:px-12 sm:py-14 shadow-[0_24px_60px_rgba(15,31,23,0.08)]"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F0F6F2] border border-[#14532D]/20 text-xs font-semibold tracking-[0.2em] uppercase text-[#14532D]">
            <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
            Architectural Laser-Cut Atelier
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[#0F1F17] max-w-3xl">
            Sculpted Light in{' '}
            <span className="italic font-normal text-gold-gradient">Mirror Acrylic</span>{' '}
            &amp; Gold.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#374151] max-w-2xl leading-relaxed">
            ArtifyCraft transforms bespoke calligraphy, custom nameplates, UV-printed sacred art,
            and architectural cutouts into luminous heirloom wall pieces—cut to{' '}
            <span className="text-[#0F1F17] font-semibold">0.05mm optical precision</span> on virgin
            3mm–5mm cast acrylic and seasoned timber.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#name-studio"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-[#14532D] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base shadow-[0_10px_28px_rgba(20,83,45,0.22)] transition-all duration-300"
            >
              Explore Name Studio
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 sm:py-4 rounded-full bg-white hover:bg-[#F0F6F2] border border-[#D1E3D8] hover:border-[#14532D]/40 text-[#0F1F17] font-medium text-sm sm:text-base transition-all"
            >
              Browse Catalog
            </a>
          </div>

          {/* Craftsmanship Metrics Bar */}
          <div className="grid grid-cols-3 gap-6 sm:gap-12 pt-6 mt-2 border-t border-[#D1E3D8] w-full max-w-xl">
            <div>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#14532D]">0.05mm</p>
              <p className="text-xs text-[#475569] mt-0.5">Optical Laser Kerf</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#14532D]">3–5mm</p>
              <p className="text-xs text-[#475569] mt-0.5">Virgin Cast Acrylic</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#14532D]">10 Fonts</p>
              <p className="text-xs text-[#475569] mt-0.5">English &amp; देवनागरी</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
