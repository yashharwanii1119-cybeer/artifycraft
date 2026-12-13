import React, { useEffect, useMemo, useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createPetalRingShape(outerR, innerR, petals, petalDepth) {
  const shape = new THREE.Shape();
  const steps = petals * 20;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const wave = Math.cos(theta * petals);
    const r = outerR - petalDepth * (0.5 - 0.5 * wave);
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

function createOctagonRingShape(outerR, innerR) {
  const shape = new THREE.Shape();
  const sides = 8;
  for (let i = 0; i <= sides; i++) {
    const theta = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(theta) * outerR;
    const y = Math.sin(theta) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  for (let i = 0; i <= sides; i++) {
    const theta = (1 - i / sides) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(theta) * innerR;
    const y = Math.sin(theta) * innerR;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  shape.holes.push(hole);
  return shape;
}

function createDiamondMotifShape(size) {
  const shape = new THREE.Shape();
  shape.moveTo(0, size);
  shape.lineTo(size * 0.68, 0);
  shape.lineTo(0, -size);
  shape.lineTo(-size * 0.68, 0);
  shape.closePath();

  const inner = new THREE.Path();
  const s = size * 0.52;
  inner.moveTo(0, s);
  inner.lineTo(-s * 0.68, 0);
  inner.lineTo(0, -s);
  inner.lineTo(s * 0.68, 0);
  inner.closePath();
  shape.holes.push(inner);
  return shape;
}

function ScrollCraftScene({ scrollProgressRef }) {
  const { camera } = useThree();
  const smoothScrollRef = useRef(0);

  const haloRightRef = useRef();
  const medallionLeftRef = useRef();
  const crestUpperRef = useRef();
  const ringLowerRef = useRef();

  const geometries = useMemo(() => {
    const filigreeGeo = new THREE.ExtrudeGeometry(createPetalRingShape(1.55, 1.08, 12, 0.2), {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 36,
    });
    filigreeGeo.center();

    const octagonGeo = new THREE.ExtrudeGeometry(createOctagonRingShape(1.38, 0.92), {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.014,
      bevelSegments: 2,
    });
    octagonGeo.center();

    const diamondGeo = new THREE.ExtrudeGeometry(createDiamondMotifShape(0.85), {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    diamondGeo.center();

    return { filigreeGeo, octagonGeo, diamondGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const { goldMat, emeraldMat } = useMemo(() => {
    const gold = new THREE.MeshPhysicalMaterial({
      color: '#D4AF37',
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 0.44,
    });

    const emerald = new THREE.MeshPhysicalMaterial({
      color: '#0E2E26',
      metalness: 0.28,
      roughness: 0.4,
      clearcoat: 0.45,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.05,
      transparent: true,
      opacity: 0.7,
    });

    return { goldMat: gold, emeraldMat: emerald };
  }, []);

  useEffect(() => {
    return () => {
      goldMat.dispose();
      emeraldMat.dispose();
    };
  }, [goldMat, emeraldMat]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const target = scrollProgressRef.current;
    const smoothFactor = Math.min(1, delta * 5.2);
    smoothScrollRef.current = THREE.MathUtils.lerp(smoothScrollRef.current, target, smoothFactor);
    const s = smoothScrollRef.current;

    // Subtle camera vertical tilt + depth breath with scroll
    camera.position.y = THREE.MathUtils.lerp(0.18, -0.42, s);
    camera.position.z = 7.6 - Math.sin(s * Math.PI) * 0.55;
    camera.rotation.x = THREE.MathUtils.lerp(-0.02, 0.045, s);

    // Upper-right filigree halo drifts downward & rotates gracefully across scroll
    if (haloRightRef.current) {
      haloRightRef.current.position.y = 1.25 - s * 2.8 + Math.sin(t * 0.35) * 0.08;
      haloRightRef.current.position.z = -1.6 + s * 0.75;
      haloRightRef.current.rotation.z = s * Math.PI * 0.85 + t * 0.06;
      haloRightRef.current.rotation.y = -0.35 + s * 0.9 + Math.cos(t * 0.28) * 0.06;
      haloRightRef.current.rotation.x = 0.2 + s * 0.45;
    }

    // Lower-left beveled octagon medallion rises with parallax
    if (medallionLeftRef.current) {
      medallionLeftRef.current.position.y = -1.45 + s * 3.1 + Math.cos(t * 0.32) * 0.08;
      medallionLeftRef.current.position.z = -2.1 - s * 0.45;
      medallionLeftRef.current.rotation.z = -s * Math.PI * 0.65 - t * 0.04;
      medallionLeftRef.current.rotation.y = 0.4 - s * 0.85;
      medallionLeftRef.current.rotation.x = -0.18 + s * 0.55;
    }

    // Deep background diamond motif
    if (crestUpperRef.current) {
      crestUpperRef.current.position.y = 2.05 - s * 3.6 + Math.sin(t * 0.42) * 0.06;
      crestUpperRef.current.rotation.y = t * 0.1 + s * 1.4;
      crestUpperRef.current.rotation.z = s * 0.9;
    }

    // Lower-right subtle torus accent
    if (ringLowerRef.current) {
      ringLowerRef.current.position.y = -2.15 + s * 2.9 + Math.cos(t * 0.38) * 0.07;
      ringLowerRef.current.rotation.x = 0.65 + s * 1.1;
      ringLowerRef.current.rotation.y = -0.3 - s * 0.95 + t * 0.05;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={1.65} color="#FFF3D1" />
      <pointLight position={[-5, -3, 3]} intensity={1.1} color="#1C5243" />
      <pointLight position={[3, -4, -3]} intensity={1.25} color="#D4AF37" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#FFF3D1"
          scale={[8, 2, 1]}
          position={[3, 4, 4]}
          rotation={[-0.4, 0.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#D4AF37"
          scale={[7, 1.5, 1]}
          position={[-4, -2, 3]}
          rotation={[0, -0.6, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#E6C775"
          scale={4}
          position={[0, 0, -5]}
        />
      </Environment>

      {/* Upper-right Laser-Cut Filigree Halo */}
      <group ref={haloRightRef} position={[4.05, 1.25, -2.35]} scale={1.06}>
        <mesh geometry={geometries.filigreeGeo} material={goldMat} />
        <mesh position={[0, 0, -0.09]}>
          <torusGeometry args={[1.28, 0.024, 16, 72]} />
          <primitive object={emeraldMat} attach="material" />
        </mesh>
      </group>

      {/* Lower-left Obsidian & Brass Octagon Medallion */}
      <group ref={medallionLeftRef} position={[-4.05, -1.45, -2.5]} scale={1.06}>
        <mesh geometry={geometries.octagonGeo} material={emeraldMat} />
        <mesh position={[0, 0, 0.08]}>
          <torusGeometry args={[1.12, 0.018, 16, 64]} />
          <primitive object={goldMat} attach="material" />
        </mesh>
      </group>

      {/* Deep Upper-left Diamond Accent */}
      <group ref={crestUpperRef} position={[-2.9, 2.05, -3.2]} scale={0.78}>
        <mesh geometry={geometries.diamondGeo} material={goldMat} />
      </group>

      {/* Lower-right Chamfered Halo Ring */}
      <group ref={ringLowerRef} position={[2.85, -2.15, -2.8]} scale={0.92}>
        <mesh>
          <torusGeometry args={[1.05, 0.022, 16, 72]} />
          <primitive object={goldMat} attach="material" />
        </mesh>
      </group>

      {/* Ambient Floating Gold Dust Motes */}
      <Sparkles
        count={42}
        scale={[14, 11, 5]}
        size={1.35}
        speed={0.18}
        opacity={0.28}
        color="#E6C775"
      />
    </>
  );
}

class BgCanvasBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function ScrollBackground3D() {
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-scroll-bg="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[radial-gradient(circle_at_25%_18%,rgba(212,175,55,0.08),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(30,77,63,0.32),transparent_55%),linear-gradient(180deg,#071D19_0%,#0B2B26_50%,#071A16_100%)]"
    >
      <BgCanvasBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.18, 7.6], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
        >
          <Suspense fallback={null}>
            <ScrollCraftScene scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </Canvas>
      </BgCanvasBoundary>
    </div>
  );
}
