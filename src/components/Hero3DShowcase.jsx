import React, { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Layers, Rotate3d, Sparkles as SparklesIcon } from 'lucide-react';
import { build3DLabelGeometry } from '../utils/font3dLoader';

const CLOCK_FINISHES = [
  { id: 'gold', label: 'Mirror Gold', color: '#D4AF37', metalness: 0.95, roughness: 0.08, sideColor: '#241D0C' },
  { id: 'rose', label: 'Rose Gold Mirror', color: '#E0A393', metalness: 0.94, roughness: 0.09, sideColor: '#291815' },
  { id: 'silver', label: 'Mirror Silver', color: '#E8ECEF', metalness: 0.96, roughness: 0.07, sideColor: '#25292E' },
];

/**
 * Procedural radial sunray grain texture for the matte-obsidian base dial.
 */
function createSunrayDialTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 360; i++) {
    const angle = (i / 360) * Math.PI * 2;
    const lum = 112 + Math.round(Math.sin(i * 7) * 14 + Math.cos(i * 13) * 10);
    ctx.strokeStyle = `rgb(${lum}, ${lum}, ${lum})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * size * 0.72, cy + Math.sin(angle) * size * 0.72);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createCircleShape(radius) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false);
  return shape;
}

function createRingShape(outerR, innerR) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function createFiligreeHaloShape(outerR, innerR, petals) {
  const shape = new THREE.Shape();
  const steps = petals * 24;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const wave = Math.cos(theta * petals);
    const r = outerR - 0.14 * (0.5 - 0.5 * wave);
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function createDiamondBatonShape(length = 0.22, width = 0.068) {
  const shape = new THREE.Shape();
  shape.moveTo(0, length / 2);
  shape.lineTo(width / 2, 0.02);
  shape.lineTo(width * 0.36, -length / 2);
  shape.lineTo(-width * 0.36, -length / 2);
  shape.lineTo(-width / 2, 0.02);
  shape.closePath();
  return shape;
}

function createSkeletonHandShape(length, tail, maxW) {
  const shape = new THREE.Shape();
  shape.moveTo(0, length);
  shape.lineTo(maxW, length * 0.22);
  shape.lineTo(maxW * 0.62, -tail);
  shape.lineTo(-maxW * 0.62, -tail);
  shape.lineTo(-maxW, length * 0.22);
  shape.closePath();

  // Skeleton diamond cutout inside the blade
  const hole = new THREE.Path();
  const hTop = length * 0.72;
  const hBot = length * 0.24;
  const hMid = (hTop + hBot) / 2;
  const hW = maxW * 0.42;
  hole.moveTo(0, hTop);
  hole.lineTo(hW, hMid);
  hole.lineTo(0, hBot);
  hole.lineTo(-hW, hMid);
  hole.closePath();
  shape.holes.push(hole);

  return shape;
}

function createSecondHandShape(length, tail) {
  const shape = new THREE.Shape();
  shape.moveTo(0, length);
  shape.lineTo(0.012, 0.14);
  shape.lineTo(0.026, -tail * 0.65);
  shape.lineTo(0, -tail);
  shape.lineTo(-0.026, -tail * 0.65);
  shape.lineTo(-0.012, 0.14);
  shape.closePath();
  return shape;
}

function AureliaWallClock({ exploded, finish }) {
  const layer0Ref = useRef(); // Back Base Dial + Rear Standoffs + Brand Signature
  const layer1Ref = useRef(); // Inner Filigree Halo Ring
  const layer2Ref = useRef(); // Outer Bezel + 60 Ticks + Roman Numerals + Diamond Indices
  const layer3Ref = useRef(); // Live Skeleton Hands + Center Cap Nut

  const hourHandRef = useRef();
  const minuteHandRef = useRef();
  const secondHandRef = useRef();

  const [romanGeos, setRomanGeos] = useState(null);
  const [brandGeo, setBrandGeo] = useState(null);

  const sunrayTex = useMemo(() => createSunrayDialTexture(), []);

  useEffect(() => {
    return () => sunrayTex.dispose();
  }, [sunrayTex]);

  // Load 3D extruded Roman numerals (XII, III, VI, IX) and ARTIFYCRAFT engraving
  useEffect(() => {
    let active = true;
    Promise.all([
      build3DLabelGeometry({ text: 'XII', ttfUrl: '/fonts/cinzel.ttf', targetHeight: 0.24, depth: 0.075, bevel: true }),
      build3DLabelGeometry({ text: 'III', ttfUrl: '/fonts/cinzel.ttf', targetHeight: 0.23, depth: 0.075, bevel: true }),
      build3DLabelGeometry({ text: 'VI', ttfUrl: '/fonts/cinzel.ttf', targetHeight: 0.23, depth: 0.075, bevel: true }),
      build3DLabelGeometry({ text: 'IX', ttfUrl: '/fonts/cinzel.ttf', targetHeight: 0.23, depth: 0.075, bevel: true }),
      build3DLabelGeometry({ text: 'ARTIFYCRAFT', ttfUrl: '/fonts/montserrat.ttf', targetHeight: 0.068, depth: 0.018, bevel: false }),
    ]).then(([xii, iii, vi, ix, brand]) => {
      if (!active) {
        [xii, iii, vi, ix, brand].forEach((g) => g?.dispose());
        return;
      }
      setRomanGeos({ XII: xii, III: iii, VI: vi, IX: ix });
      setBrandGeo(brand);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (romanGeos) Object.values(romanGeos).forEach((g) => g?.dispose());
      if (brandGeo) brandGeo.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Core clock geometries
  const geometries = useMemo(() => {
    const dialGeo = new THREE.ExtrudeGeometry(createCircleShape(2.04), {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 72,
    });
    dialGeo.translate(0, 0, -0.06);

    const bezelGeo = new THREE.ExtrudeGeometry(createRingShape(2.05, 1.79), {
      depth: 0.10,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 3,
      curveSegments: 72,
    });
    bezelGeo.translate(0, 0, -0.05);

    const filigreeGeo = new THREE.ExtrudeGeometry(createFiligreeHaloShape(0.84, 0.60, 12), {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.007,
      bevelSegments: 2,
      curveSegments: 48,
    });
    filigreeGeo.translate(0, 0, -0.025);

    const diamondGeo = new THREE.ExtrudeGeometry(createDiamondBatonShape(0.20, 0.068), {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2,
    });

    const hourGeo = new THREE.ExtrudeGeometry(createSkeletonHandShape(0.84, 0.22, 0.064), {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 2,
    });

    const minuteGeo = new THREE.ExtrudeGeometry(createSkeletonHandShape(1.26, 0.28, 0.05), {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 2,
    });

    const secondGeo = new THREE.ExtrudeGeometry(createSecondHandShape(1.42, 0.34), {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 1,
    });

    return { dialGeo, bezelGeo, filigreeGeo, diamondGeo, hourGeo, minuteGeo, secondGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Materials
  const { metallicMat, sideEdgeMat, dialMat, tickMat } = useMemo(() => {
    const metal = new THREE.MeshPhysicalMaterial({
      color: finish.color,
      metalness: finish.metalness,
      roughness: finish.roughness,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.85,
      reflectivity: 1,
    });

    const edge = new THREE.MeshPhysicalMaterial({
      color: finish.sideColor,
      metalness: 0.32,
      roughness: 0.34,
      clearcoat: 0.45,
      clearcoatRoughness: 0.24,
    });

    const dial = new THREE.MeshPhysicalMaterial({
      color: '#0D1714',
      metalness: 0.16,
      roughness: 0.56,
      roughnessMap: sunrayTex,
      bumpMap: sunrayTex,
      bumpScale: 0.004,
      clearcoat: 0.24,
      clearcoatRoughness: 0.42,
      envMapIntensity: 0.85,
    });

    const tick = new THREE.MeshStandardMaterial({
      color: finish.color,
      metalness: 0.9,
      roughness: 0.18,
    });

    return { metallicMat: metal, sideEdgeMat: edge, dialMat: dial, tickMat: tick };
  }, [finish, sunrayTex]);

  useEffect(() => {
    return () => {
      metallicMat.dispose();
      sideEdgeMat.dispose();
      dialMat.dispose();
      tickMat.dispose();
    };
  }, [metallicMat, sideEdgeMat, dialMat, tickMat]);

  // Sync live wall-clock hands + smooth Z-axis layer explode animation
  useFrame((_, delta) => {
    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;

    if (secondHandRef.current) secondHandRef.current.rotation.z = -(sec / 60) * Math.PI * 2;
    if (minuteHandRef.current) minuteHandRef.current.rotation.z = -(min / 60) * Math.PI * 2;
    if (hourHandRef.current) hourHandRef.current.rotation.z = -(hr / 12) * Math.PI * 2;

    const lerpSpeed = Math.min(1, delta * 5.5);
    const zTargets = exploded ? [-0.72, -0.20, 0.32, 0.86] : [-0.08, 0.02, 0.06, 0.16];

    if (layer0Ref.current) layer0Ref.current.position.z = THREE.MathUtils.lerp(layer0Ref.current.position.z, zTargets[0], lerpSpeed);
    if (layer1Ref.current) layer1Ref.current.position.z = THREE.MathUtils.lerp(layer1Ref.current.position.z, zTargets[1], lerpSpeed);
    if (layer2Ref.current) layer2Ref.current.position.z = THREE.MathUtils.lerp(layer2Ref.current.position.z, zTargets[2], lerpSpeed);
    if (layer3Ref.current) layer3Ref.current.position.z = THREE.MathUtils.lerp(layer3Ref.current.position.z, zTargets[3], lerpSpeed);
  });

  // 60-minute tick marks
  const minuteTicks = useMemo(() => {
    return Array.from({ length: 60 }, (_, idx) => {
      const isFiveMin = idx % 5 === 0;
      const angle = (idx / 60) * Math.PI * 2;
      const radius = 1.68;
      return {
        idx,
        x: Math.sin(angle) * radius,
        y: Math.cos(angle) * radius,
        rotZ: -angle,
        isFiveMin,
      };
    });
  }, []);

  // 8 diamond hour batons (1, 2, 4, 5, 7, 8, 10, 11)
  const batonIndices = useMemo(() => {
    return [1, 2, 4, 5, 7, 8, 10, 11].map((hour) => {
      const angle = (hour / 12) * Math.PI * 2;
      const radius = 1.38;
      return {
        hour,
        x: Math.sin(angle) * radius,
        y: Math.cos(angle) * radius,
        rotZ: -angle,
      };
    });
  }, []);

  // 4 rear brass wall-mounting standoffs
  const rearStandoffs = [
    [-1.08, 1.08],
    [1.08, 1.08],
    [-1.08, -1.08],
    [1.08, -1.08],
  ];

  const romanPlacements = [
    { key: 'XII', pos: [0, 1.38, 0] },
    { key: 'III', pos: [1.38, 0, 0] },
    { key: 'VI', pos: [0, -1.38, 0] },
    { key: 'IX', pos: [-1.38, 0, 0] },
  ];

  return (
    <group scale={0.98}>
      {/* LAYER 0: Back Base Dial + Rear Brass Wall Mounts + Brand Signature */}
      <group ref={layer0Ref}>
        <mesh geometry={geometries.dialGeo} material={dialMat} castShadow receiveShadow />

        {/* Subtle Etched "ARTIFYCRAFT" Signature below XII */}
        {brandGeo && (
          <mesh
            geometry={brandGeo}
            material={tickMat}
            position={[0, 1.0, 0.062]}
            castShadow
          />
        )}

        {/* Rear Brass Wall-Mounting Standoffs & Center Keyhole Bracket (visible on 360° back inspect) */}
        {rearStandoffs.map(([x, y], i) => (
          <mesh key={i} position={[x, y, -0.14]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.16, 24]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.22} />
          </mesh>
        ))}

        {/* Rear Quartz Movement Housing & Wall Hook Plate */}
        <mesh position={[0, 0.18, -0.11]} castShadow>
          <boxGeometry args={[0.56, 0.68, 0.11]} />
          <meshStandardMaterial color="#141817" metalness={0.2} roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.44, -0.168]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.015, 24]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {/* LAYER 1: Inner Floating Geometric Filigree Halo Ring */}
      <group ref={layer1Ref}>
        <mesh
          geometry={geometries.filigreeGeo}
          material={[metallicMat, sideEdgeMat]}
          castShadow
          receiveShadow
        />
        <mesh position={[0, 0, 0.025]}>
          <torusGeometry args={[0.46, 0.013, 16, 80]} />
          <primitive object={metallicMat} attach="material" />
        </mesh>
      </group>

      {/* LAYER 2: Outer Metallic Bezel + 60-Min Ticks + 3D Roman Numerals + Diamond Batons */}
      <group ref={layer2Ref}>
        {/* Raised Outer Bezel */}
        <mesh
          geometry={geometries.bezelGeo}
          material={[metallicMat, sideEdgeMat]}
          castShadow
          receiveShadow
        />

        {/* Precision Laser-Engraved 60-Minute Tick Chapter Ring */}
        {minuteTicks.map((t) => (
          <mesh
            key={t.idx}
            position={[t.x, t.y, 0.012]}
            rotation={[0, 0, t.rotZ]}
            material={tickMat}
            castShadow
          >
            <boxGeometry args={[t.isFiveMin ? 0.024 : 0.01, t.isFiveMin ? 0.10 : 0.055, 0.022]} />
          </mesh>
        ))}

        {/* 3D Extruded Roman Numerals (XII, III, VI, IX) */}
        {romanGeos &&
          romanPlacements.map(({ key, pos }) =>
            romanGeos[key] ? (
              <mesh
                key={key}
                geometry={romanGeos[key]}
                material={[metallicMat, sideEdgeMat]}
                position={pos}
                castShadow
                receiveShadow
              />
            ) : null
          )}

        {/* 8 Faceted Diamond Hour Indices */}
        {batonIndices.map((b) => (
          <mesh
            key={b.hour}
            geometry={geometries.diamondGeo}
            material={[metallicMat, sideEdgeMat]}
            position={[b.x, b.y, 0]}
            rotation={[0, 0, b.rotZ]}
            castShadow
            receiveShadow
          />
        ))}
      </group>

      {/* LAYER 3: Live Animated Skeleton Clock Hands & Turned Center Cap Nut */}
      <group ref={layer3Ref}>
        {/* Hour Hand */}
        <group ref={hourHandRef} position={[0, 0, 0]}>
          <mesh
            geometry={geometries.hourGeo}
            material={[metallicMat, sideEdgeMat]}
            castShadow
          />
        </group>

        {/* Minute Hand */}
        <group ref={minuteHandRef} position={[0, 0, 0.042]}>
          <mesh
            geometry={geometries.minuteGeo}
            material={[metallicMat, sideEdgeMat]}
            castShadow
          />
        </group>

        {/* Sweeping Second Hand */}
        <group ref={secondHandRef} position={[0, 0, 0.082]}>
          <mesh geometry={geometries.secondGeo} castShadow>
            <meshPhysicalMaterial
              color="#FFF0BF"
              metalness={0.96}
              roughness={0.09}
              clearcoat={1}
            />
          </mesh>
        </group>

        {/* Turned Brass/Metallic Center Cap Nut */}
        <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.105, 0.12, 0.11, 32]} />
          <primitive object={metallicMat} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.075, 0.035, 32]} />
          <meshStandardMaterial color="#FFF2C6" metalness={0.96} roughness={0.08} />
        </mesh>
      </group>
    </group>
  );
}

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
          <div className="w-40 h-40 rounded-full border-2 border-[#D4AF37]/50 flex items-center justify-center shadow-gold-glow mb-4">
            <Clock className="w-14 h-14 text-[#D4AF37]" />
          </div>
          <p className="font-serif text-xl text-[#F7F3EB]">Aurelia 3D Acrylic Wall Clock</p>
          <p className="text-xs text-[#9EB3AC] mt-1">3mm Cast Mirror Acrylic • 0.05mm Laser Kerf</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Hero3DShowcase() {
  const [exploded, setExploded] = useState(false);
  const [finishIdx, setFinishIdx] = useState(0);
  const activeFinish = CLOCK_FINISHES[finishIdx];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden flex items-center"
    >
      {/* Atmospheric Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[540px] h-[540px] rounded-full bg-[#D4AF37]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[620px] h-[620px] rounded-full bg-[#1E4D3F]/35 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6 sm:space-y-8 relative z-10"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#153029]/90 border border-[#26493F] text-xs font-medium tracking-[0.18em] uppercase text-[#E6C775]">
            <SparklesIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            Architectural Laser-Cut Atelier
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.1rem] leading-[1.06] tracking-tight text-[#F7F3EB]">
            Sculpted Light in{' '}
            <span className="italic font-normal text-gold-gradient">Mirror Acrylic</span>{' '}
            &amp; Gold.
          </h1>

          <p className="text-base sm:text-lg text-[#9EB3AC] max-w-xl leading-relaxed">
            ArtifyCraft transforms bespoke calligraphy, sculptural 3D timepieces, and custom
            architectural nameplates into luminous heirloom wall sculptures—cut to{' '}
            <span className="text-[#F7F3EB] font-medium">0.05mm optical precision</span> on virgin
            3mm–5mm cast acrylic.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#name-studio"
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C775] to-[#C5A059] text-[#0D1F1A] font-semibold text-sm sm:text-base shadow-gold-glow hover:brightness-110 transition-all duration-300"
            >
              Design Yours in Name Studio
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-[#153029]/80 border border-[#26493F] hover:border-[#D4AF37]/60 text-[#F7F3EB] font-medium text-sm sm:text-base transition-all"
            >
              Explore 3D Gallery
            </a>
          </div>

          {/* Craftsmanship Metrics Bar */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#26493F]/70 max-w-lg">
            <div>
              <p className="font-serif text-xl sm:text-2xl text-[#E6C775]">0.05mm</p>
              <p className="text-xs text-[#9EB3AC] mt-0.5">Optical Laser Kerf</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl text-[#E6C775]">3–5mm</p>
              <p className="text-xs text-[#9EB3AC] mt-0.5">Virgin Cast Acrylic</p>
            </div>
            <div>
              <p className="font-serif text-xl sm:text-2xl text-[#E6C775]">10 Fonts</p>
              <p className="text-xs text-[#9EB3AC] mt-0.5">English &amp; देवनागरी</p>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive 3D WebGL Wall Clock Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          <div className="relative h-[430px] sm:h-[510px] lg:h-[570px] w-full rounded-3xl bg-gradient-to-b from-[#153029]/90 to-[#0B1915]/95 border border-[#26493F] shadow-atelier overflow-hidden">
            {/* Subtle Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,175,55,0.12),transparent_65%)]"
            />

            {/* Top Interactive Overlay Badges */}
            <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D1F1A]/80 backdrop-blur-md border border-[#26493F] text-[11px] text-[#9EB3AC]">
                <Rotate3d className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Drag to Orbit 360°</span>
              </div>

              <button
                type="button"
                onClick={() => setExploded((prev) => !prev)}
                className={`pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-all ${
                  exploded
                    ? 'bg-[#D4AF37] text-[#0D1F1A] border-[#E6C775]'
                    : 'bg-[#0D1F1A]/80 text-[#F7F3EB] border-[#26493F] hover:border-[#D4AF37]/60'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                {exploded ? 'Assemble Clock' : 'Explode Clock Layers'}
              </button>
            </div>

            {/* 3D WebGL Canvas */}
            <CanvasErrorBoundary>
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0.35, 0.18, 5.75], fov: 38 }}
                gl={{
                  antialias: true,
                  alpha: true,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.12,
                }}
              >
                <Suspense fallback={null}>
                  <ambientLight intensity={0.42} />
                  <directionalLight
                    position={[5, 6, 7]}
                    intensity={2.4}
                    color="#FFF4D2"
                    castShadow
                  />
                  <pointLight position={[-5, -3, 4]} intensity={1.1} color="#2B6B58" />
                  <pointLight position={[0, 3.5, -5]} intensity={1.7} color="#E6C775" />

                  <Environment resolution={256}>
                    <Lightformer
                      form="rect"
                      intensity={3.8}
                      color="#FFF3D1"
                      scale={[9, 2.2, 1]}
                      position={[3, 4.2, 4]}
                      rotation={[-0.45, 0.35, 0]}
                    />
                    <Lightformer
                      form="rect"
                      intensity={2.6}
                      color="#FFFFFF"
                      scale={[7, 1.8, 1]}
                      position={[-4.5, 2, 5]}
                      rotation={[0, -0.65, 0]}
                    />
                    <Lightformer
                      form="rect"
                      intensity={2.2}
                      color="#F2DA97"
                      scale={[8, 1.6, 1]}
                      position={[0, 1.5, -5]}
                      rotation={[0, Math.PI, 0]}
                    />
                    <Lightformer
                      form="ring"
                      intensity={1.9}
                      color="#D4AF37"
                      scale={4.5}
                      position={[0, -4.5, 2.5]}
                      rotation={[Math.PI / 2, 0, 0]}
                    />
                  </Environment>

                  <AureliaWallClock exploded={exploded} finish={activeFinish} />

                  <ContactShadows
                    position={[0, -2.35, 0]}
                    opacity={0.48}
                    scale={8.2}
                    blur={2.4}
                    far={4}
                    color="#020806"
                  />

                  <OrbitControls
                    enableZoom
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.07}
                    minDistance={3.2}
                    maxDistance={9.5}
                  />
                </Suspense>
              </Canvas>
            </CanvasErrorBoundary>

            {/* Bottom Title & Finish Switcher */}
            <div className="absolute bottom-4 inset-x-4 z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#0D1F1A]/85 backdrop-blur-md border border-[#26493F]">
              <div>
                <p className="text-xs font-semibold text-[#F7F3EB]">
                  Aurelia 3D Acrylic Wall Clock
                </p>
                <p className="text-[11px] text-[#9EB3AC]">
                  {activeFinish.label} + Satin Obsidian Dial
                </p>
              </div>
              <div className="flex items-center gap-2">
                {CLOCK_FINISHES.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinishIdx(idx)}
                    title={f.label}
                    aria-label={`Select ${f.label} clock finish`}
                    className={`w-6 h-6 rounded-full border transition-all ${
                      finishIdx === idx
                        ? 'border-[#F7F3EB] scale-110 ring-2 ring-[#D4AF37]/60'
                        : 'border-white/25 opacity-75 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: f.color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
