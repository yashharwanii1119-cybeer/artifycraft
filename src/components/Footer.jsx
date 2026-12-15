import React from 'react';
import { Instagram, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const whatsappHref = `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hello ArtifyCraftz Atelier, I would like to discuss a bespoke laser-cut commission.'
  )}`;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#081710] via-[#0B2016] to-[#050F0A] border-t border-[#D4AF37]/35 text-[#EDE4D3]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 0%, rgba(212, 175, 55, 0.08), transparent 45%), radial-gradient(circle at 85% 20%, rgba(212, 175, 55, 0.06), transparent 40%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* 1. Brand Story & Dispatch */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#/" className="inline-flex items-center gap-3.5 group">
              <img
                src={`${import.meta.env.BASE_URL}images/logo/artifycraftz-logo.png`}
                alt="ArtifyCraftz"
                className="h-14 w-14 rounded-full object-contain ring-1 ring-[#D4AF37]/40 shrink-0"
              />
              <div className="leading-tight">
                <span className="font-serif text-2xl tracking-wide font-semibold text-[#EDE4D3] group-hover:text-[#E6C25F] transition-colors">
                  Artify<span className="text-[#E6C25F]">Craftz</span>
                </span>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]/85 mt-0.5">
                  Bespoke Acrylic &amp; Wood Atelier
                </p>
              </div>
            </a>

            <p className="text-sm text-[#C8BFA8] leading-relaxed max-w-md">
              Architectural mirror acrylic nameplates, precision laser-cut cutouts, and sacred wall art crafted to 0.05mm optical tolerance.
            </p>

            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E6C25F]">
              Mumbai • New Delhi • Bengaluru Studio Dispatch
            </p>
          </div>

          {/* 2. Collections */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#/collections/mdf-acrylic-cutouts" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  MDF &amp; Acrylic Cutouts
                </a>
              </li>
              <li>
                <a href="#/collections/clock-accessories" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  Clock Accessories
                </a>
              </li>
              <li>
                <a href="#/collections/acrylic-printing" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  Acrylic Printing
                </a>
              </li>
              <li>
                <a href="#/collections/nameplates" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  Nameplates
                </a>
              </li>
              <li>
                <a href="#/collections/desk-logo-stands" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  Desk &amp; Logo Stands
                </a>
              </li>
            </ul>
          </div>

          {/* 3. Atelier */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Atelier
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#/studio" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  Name Studio Customizer
                </a>
              </li>
              <li>
                <a href="#/collections" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  3D Wall Art Gallery
                </a>
              </li>
              <li>
                <a href="#/craftsmanship" className="text-[#EDE4D3]/85 hover:text-[#E6C25F] transition-colors">
                  Craftsmanship &amp; Laser Precision
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Atelier Concierge */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Atelier Concierge
            </h4>
            <p className="text-sm text-[#C8BFA8] leading-relaxed">
              Need custom dimensions, bulk architectural signage, or finish samples? Connect with our studio team directly.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ArtifyCraftz Instagram"
                className="w-10 h-10 rounded-full bg-[#0F2A1D] border border-[#D4AF37]/40 text-[#E6C25F] hover:bg-[#D4AF37] hover:text-[#081710] flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ArtifyCraftz WhatsApp"
                className="w-10 h-10 rounded-full bg-[#0F2A1D] border border-[#D4AF37]/40 text-[#E6C25F] hover:bg-[#D4AF37] hover:text-[#081710] flex items-center justify-center transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@artifycraftz.com"
                aria-label="Email ArtifyCraftz"
                className="w-10 h-10 rounded-full bg-[#0F2A1D] border border-[#D4AF37]/40 text-[#E6C25F] hover:bg-[#D4AF37] hover:text-[#081710] flex items-center justify-center transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89F8C]">
          <p>© 2026 ArtifyCraftz Atelier. All rights reserved.</p>
          <p>Precision Laser-Cut Acrylic &amp; Wood Signage • Made in India</p>
        </div>
      </div>
    </footer>
  );
}
