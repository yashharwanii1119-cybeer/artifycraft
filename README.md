# ArtifyCraft — 3D Laser-Cut Acrylic Art & Custom Signage Atelier

An editorial luxury 3D web application for **ArtifyCraft**, showcasing bespoke laser-cut mirror acrylic art, real-time 3D extruded name signage, and curated wall pieces built with React, Vite, Tailwind CSS, Three.js (`@react-three/fiber` + `@react-three/drei`), HarfBuzz WASM, and Framer Motion.

## Key Features

- **Aurelia 3D Acrylic Wall Clock Showcase (Hero)**
  - Multi-layered Three.js timepiece featuring a matte-obsidian radial sunray dial, rear brass wall-mounting standoffs, inner geometric filigree halo, raised beveled outer bezel with 60-minute chapter ticks, 3D extruded *Cinzel* Roman numerals (`XII`, `III`, `VI`, `IX`), faceted diamond hour indices, and live real-time animated skeleton hands (`useFrame`).
  - Full `360°` OrbitControls, interactive **Explode Clock Layers** Z-axis separation, and live finish swatches (*Mirror Gold*, *Rose Gold Mirror*, *Mirror Silver*).

- **Interactive 3D "Name Studio" Customizer**
  - Real-time `3mm` extruded 3D acrylic nameplate rendering powered by `harfbuzzjs` + Three.js `ExtrudeGeometry` with beveled edges, dark laser-cut side walls, rear mirror-backing layer, studio HDRI reflections, hover parallax, full `360°` click-and-drag rotation, and **Reset 360° View**.
  - Supports **10 custom fonts** (*Great Vibes*, *Alex Brush*, *Pacifico*, *Sacramento*, *Dancing Script*, *Parisienne*, *Cinzel*, *Montserrat*, *Poiret One*, and *Noto Sans Devanagari* for Hindi/Devanagari input), **6 PBR metallic/acrylic finishes**, **9 width tiers (`4"`–`16"`)**, **4 wall backdrop previews**, high-res **Spec Preview PNG export**, and pre-filled **WhatsApp ordering**.

- **3D Curated Collections & Atelier Bag**
  - Interactive category tabs with 3D tilt-on-hover cards, direct one-click loading into Name Studio, craftsmanship breakdown, and slide-over cart drawer.

## Local Development

```bash
npm install
npm run dev
```

When `base: '/artifycraft/'` is configured in `vite.config.js`, the local dev server is available at `http://localhost:5173/artifycraft/`.

## Production Build & GitHub Pages Deployment

```bash
npm run build
npm run deploy
```

`npm run deploy` runs `predeploy` (`npm run build`) and publishes `dist/` directly to the `gh-pages` branch via `gh-pages`. In your GitHub repository, set **Settings → Pages → Source** to **Deploy from a branch** → **`gh-pages`** / **`/ (root)`**.
