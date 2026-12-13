import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[82vh] sm:min-h-[88vh] pt-28 pb-16 sm:pt-36 sm:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Soft Radial Editorial Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[#D4AF37]/[0.07] blur-[140px]"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 sm:space-y-8 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-[#D4AF37]/25 text-xs font-medium tracking-[0.2em] uppercase text-[#E5C158]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            Architectural Laser-Cut Atelier
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[#F8F6F0] max-w-3xl">
            Sculpted Light in{' '}
            <span className="italic font-normal text-gold-gradient">Mirror Acrylic</span>{' '}
            &amp; Gold.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#C8CEC9] max-w-2xl leading-relaxed">
            ArtifyCraft transforms bespoke calligraphy, custom nameplates, UV-printed sacred art,
            and architectural cutouts into luminous heirloom wall pieces—cut to{' '}
            <span className="text-[#F8F6F0] font-medium">0.05mm optical precision</span> on virgin
            3mm–5mm cast acrylic and seasoned timber.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#name-studio"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C5A059] text-[#0B1110] font-semibold text-sm sm:text-base shadow-gold-glow hover:brightness-110 transition-all duration-300"
            >
              Explore Name Studio
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 sm:py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md border border-white/15 hover:border-[#D4AF37]/45 text-[#F8F6F0] font-medium text-sm sm:text-base transition-all"
            >
              Browse Catalog
            </a>
          </div>

          {/* Craftsmanship Metrics Bar */}
          <div className="grid grid-cols-3 gap-6 sm:gap-12 pt-6 mt-2 border-t border-white/10 w-full max-w-xl">
            <div>
              <p className="font-serif text-xl sm:text-2xl text-[#E5C158]">0.05mm</p>
              <p className="text-xs text-[#949E98] mt-0.5">Optical Laser Kerf</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl text-[#E5C158]">3–5mm</p>
              <p className="text-xs text-[#949E98] mt-0.5">Virgin Cast Acrylic</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl text-[#E5C158]">10 Fonts</p>
              <p className="text-xs text-[#949E98] mt-0.5">English &amp; देवनागरी</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
