import React from 'react';
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/studioData';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-white/90 backdrop-blur-xl border-t border-[#D1E3D8] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[#D1E3D8]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F0F6F2] border border-[#14532D]/20 flex items-center justify-center">
                <span className="font-serif text-lg font-bold text-[#14532D]">A</span>
              </div>
              <span className="font-serif text-2xl text-[#0F1F17]">
                Artify<span className="text-[#14532D]">Craft</span>
              </span>
            </div>
            <p className="text-sm text-[#374151] max-w-sm leading-relaxed">
              Luxury bespoke laser-cut mirror acrylic art, sacred architectural calligraphy, and
              custom name signage—precision crafted in India.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#475569]">
              <MapPin className="w-4 h-4 text-[#14532D]" />
              <span>Mumbai • New Delhi • Bengaluru Studio Dispatch</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#14532D]">
              Atelier
            </h4>
            <ul className="space-y-2.5 text-sm text-[#374151]">
              <li>
                <a href="#name-studio" className="hover:text-[#14532D] transition-colors">
                  Name Studio Customizer
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#14532D] transition-colors">
                  3D Wall Art Gallery
                </a>
              </li>
              <li>
                <a href="#craftsmanship" className="hover:text-[#14532D] transition-colors">
                  Materials &amp; Laser Precision
                </a>
              </li>
            </ul>
          </div>

          {/* Concierge & Socials */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#14532D]">
              Atelier Concierge
            </h4>
            <p className="text-sm text-[#374151] leading-relaxed">
              Need sizing guidance, custom script previews, or finish advice? Reach our craftspeople
              directly on WhatsApp or email.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] flex items-center justify-center text-[#475569] hover:text-[#14532D] hover:border-[#14532D]/40 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] flex items-center justify-center text-[#475569] hover:text-[#15803D] hover:border-[#22C55E]/50 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="mailto:atelier@artifycraft.in"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-[#F7FAF8] hover:bg-[#F0F6F2] border border-[#D1E3D8] flex items-center justify-center text-[#475569] hover:text-[#14532D] hover:border-[#14532D]/40 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569]">
          <p>© {new Date().getFullYear()} ArtifyCraft Atelier. All rights reserved.</p>
          <p>Precision Laser-Cut Acrylic Signage • Made in India</p>
        </div>
      </div>
    </footer>
  );
}
