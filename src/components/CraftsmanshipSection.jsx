import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Crosshair, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    icon: Layers,
    title: '3mm–5mm Cast Acrylic',
    metric: '100% Virgin Optical Grade',
    description:
      'Unlike extruded sheets that warp or cloud, every ArtifyCraft piece is milled from diamond-clear virgin cast acrylic with UV-stabilized vapor-deposited mirror backing that stays luminous for decades indoors and out.',
    specs: ['Zero yellowing UV seal', 'Mirror, Gloss & Satin finishes', 'Multi-layer relief stacking'],
  },
  {
    number: '02',
    icon: Crosshair,
    title: '0.05mm Laser Kerf Precision',
    metric: 'Flame-Polished Glass Edges',
    description:
      'Calibrated optical CO₂ beams slice intricate Devanagari ligatures, flowing script loops, and fine mandala filigree to 50-micron tolerances—sealing every perimeter edge into a crystal-smooth bevel.',
    specs: ['Zero burrs or micro-cracks', 'Intricate 2mm filigree bridges', 'CAD verified before cut'],
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: '3M Industrial Mounting / Brass Studs',
    metric: '5-Minute Damage-Free Install',
    description:
      'Choose flush architectural installation with pre-applied 3M VHB aerospace foam tape, or elevate multi-layer residences and studio logos with CNC-turned solid brushed-brass standoff studs.',
    specs: ['3M VHB high-bond adhesive', '1:1 kraft placement stencil', 'Solid brass shadow spacers'],
  },
];

export default function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      className="relative py-20 sm:py-28 border-t border-[#D1E3D8] bg-white/60 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#14532D] mb-3">
              MATERIAL &amp; ENGINEERING
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F1F17] tracking-tight">
              Architectural Craftsmanship
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#374151] max-w-md">
            Every custom order includes a 1:1 laser-cut placement template so cursive loops and
            detached accents align effortlessly on your wall.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative rounded-3xl bg-white/95 backdrop-blur-md border border-[#D1E3D8] p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:border-[#14532D]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#F0F6F2] border border-[#14532D]/20 flex items-center justify-center text-[#14532D]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-3xl text-[#14532D]/20 font-semibold">
                      {pillar.number}
                    </span>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#15803D] mb-2">
                    {pillar.metric}
                  </p>
                  <h3 className="font-serif text-2xl text-[#0F1F17] mb-3">{pillar.title}</h3>
                  <p className="text-sm text-[#374151] leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-5 border-t border-[#D1E3D8]">
                  {pillar.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2.5 text-xs text-[#0F1F17]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#14532D]" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
