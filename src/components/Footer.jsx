import React from 'react';
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/studioData';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#091612]/90 backdrop-blur-sm border-t border-[#26493F]/70 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[#26493F]/60">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#153029] border border-[#D4AF37]/45 flex items-center justify-center">
                <span className="font-serif text-lg font-bold text-[#D4AF37]">A</span>
              </div>
              <span className="font-serif text-2xl text-[#F7F3EB]">
                Artify<span className="text-[#D4AF37]">Craft</span>
              </span>
            </div>
            <p className="text-sm text-[#9EB3AC] max-w-sm leading-relaxed">
              Luxury bespoke laser-cut mirror acrylic art, sacred architectural calligraphy, and
              custom name signage—precision crafted in India.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#9EB3AC]">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>Mumbai • New Delhi • Bengaluru Studio Dispatch</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Atelier
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9EB3AC]">
              <li>
                <a href="#name-studio" className="hover:text-[#F7F3EB] transition-colors">
                  Name Studio Customizer
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F7F3EB] transition-colors">
                  3D Wall Art Gallery
                </a>
              </li>
              <li>
                <a href="#craftsmanship" className="hover:text-[#F7F3EB] transition-colors">
                  Materials &amp; Laser Precision
                </a>
              </li>
            </ul>
          </div>

          {/* Concierge & Socials */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Atelier Concierge
            </h4>
            <p className="text-sm text-[#9EB3AC] leading-relaxed">
              Need sizing guidance, custom script previews, or finish advice? Reach our craftspeople
              directly on WhatsApp or email.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#153029] border border-[#26493F] flex items-center justify-center text-[#9EB3AC] hover:text-[#E6C775] hover:border-[#D4AF37]/50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#153029] border border-[#26493F] flex items-center justify-center text-[#9EB3AC] hover:text-[#25D366] hover:border-[#25D366]/50 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="mailto:atelier@artifycraft.in"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-[#153029] border border-[#26493F] flex items-center justify-center text-[#9EB3AC] hover:text-[#E6C775] hover:border-[#D4AF37]/50 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9EB3AC]/80">
          <p>© {new Date().getFullYear()} ArtifyCraft Atelier. All rights reserved.</p>
          <p>Precision Laser-Cut Acrylic Signage • Made in India</p>
        </div>
      </div>
    </footer>
  );
}
