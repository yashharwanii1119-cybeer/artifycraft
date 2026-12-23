import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[78vh] sm:min-h-[84vh] pt-28 pb-16 sm:pt-36 sm:pb-24 flex items-center justify-center bg-[#F8F7F4] border-b border-[#EAE6DF]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 sm:space-y-8 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F2EFE9] border border-[#EAE6DF] text-xs font-semibold tracking-[0.2em] uppercase text-[#1F3A2E]">
            <Sparkles className="w-3.5 h-3.5 text-[#B59449]" />
            Architectural Laser-Cut Atelier
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.06] tracking-tight text-[#1E1E1E] max-w-3xl">
            Sculpted Light in{' '}
            <span className="italic font-normal text-[#8F6F28]">
              Mirror Acrylic
            </span>{' '}
            &amp; Gold.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#4A4640] max-w-2xl leading-relaxed">
            ArtifyCraftz transforms bespoke calligraphy, custom nameplates, UV-printed sacred art,
            and architectural cutouts into luminous heirloom wall pieces—cut to{' '}
            <span className="text-[#1E1E1E] font-semibold">0.05mm optical precision</span> on virgin
            3mm–5mm cast acrylic and seasoned timber.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#/studio"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-[#1F3A2E] hover:bg-[#162920] text-white font-semibold text-sm sm:text-base transition-colors duration-200"
            >
              Explore Name Studio
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 sm:py-4 rounded-full border border-[#1F3A2E] text-[#1F3A2E] bg-transparent hover:bg-[#1F3A2E] hover:text-white font-medium text-sm sm:text-base transition-colors duration-200"
            >
              Browse Catalog
            </a>
          </div>

          {/* Craftsmanship Metrics Bar */}
          <div className="grid grid-cols-3 gap-6 sm:gap-12 pt-6 mt-2 border-t border-[#EAE6DF] w-full max-w-xl">
            <div>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1F3A2E]">0.05mm</p>
              <p className="text-xs text-[#5C5852] mt-0.5">Optical Laser Kerf</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1F3A2E]">3–5mm</p>
              <p className="text-xs text-[#5C5852] mt-0.5">Virgin Cast Acrylic</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1F3A2E]">10 Fonts</p>
              <p className="text-xs text-[#5C5852] mt-0.5">English &amp; देवनागरी</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
