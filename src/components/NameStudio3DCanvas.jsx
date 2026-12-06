import React, { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RotateCcw, Rotate3d } from 'lucide-react';
import { build3DTextGeometries } from '../utils/font3dLoader';

const DEFAULT_CAM_POS = new THREE.Vector3(0, 0.06, 5.6);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

function ExtrudedAcrylicName({
  text,
  fontConfig,
  finish,
  widthInches,
  hoverPointerRef,
  isDraggingRef,
  onReadyMetrics,
}) {
  const groupRef = useRef();
  const [geoBundle, setGeoBundle] = useState(null);

  useEffect(() => {
    let cancelled = false;

    build3DTextGeometries({ text, fontConfig, widthInches })
      .then((result) => {
        if (cancelled) {
          if (result) {
            result.frontGeo.dispose();
            result.backGeo.dispose();
          }
          return;
        }
        setGeoBundle((prev) => {
          if (prev) {
            prev.frontGeo.dispose();
            prev.backGeo.dispose();
          }
          return result;
        });
        if (result && onReadyMetrics) {
          onReadyMetrics(result);
        }
      })
      .catch(() => {
        // Ignore transient fetch errors during rapid typing
      });

    return () => {
      cancelled = true;
    };
  }, [text, fontConfig, widthInches, onReadyMetrics]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (geoBundle) {
        geoBundle.frontGeo.dispose();
        geoBundle.backGeo.dispose();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Build physically based materials for front mirror face, laser-cut side edge, and rear backing
  const { frontMaterial, sideMaterial, backMaterial } = useMemo(() => {
    const pbr = finish.pbr;
    const front = new THREE.MeshPhysicalMaterial({
      color: pbr.color,
      metalness: pbr.metalness,
      roughness: pbr.roughness,
      clearcoat: pbr.clearcoat,
      clearcoatRoughness: pbr.clearcoatRoughness,
      envMapIntensity: pbr.envMapIntensity,
      reflectivity: 1,
    });

    const side = new THREE.MeshPhysicalMaterial({
      color: pbr.sideColor,
      metalness: finish.isMetallic ? 0.35 : 0.08,
      roughness: 0.32,
      clearcoat: 0.5,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.9,
    });

    const back = new THREE.MeshStandardMaterial({
      color: pbr.backColor,
      metalness: 0.12,
      roughness: 0.65,
      envMapIntensity: 0.6,
    });

    return { frontMaterial: front, sideMaterial: side, backMaterial: back };
  }, [finish]);

  useEffect(() => {
    return () => {
      frontMaterial.dispose();
      sideMaterial.dispose();
      backMaterial.dispose();
    };
  }, [frontMaterial, sideMaterial, backMaterial]);

  // Subtle hover parallax tilt when not dragging so specular highlights shimmer across bevels
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const hovering = hoverPointerRef.current.active && !isDraggingRef.current;

    const targetRotY = hovering
      ? hoverPointerRef.current.x * 0.24
      : Math.sin(t * 0.55) * 0.04;
    const targetRotX = hovering
      ? -hoverPointerRef.current.y * 0.16
      : Math.cos(t * 0.45) * 0.025;

    const smooth = Math.min(1, delta * 6);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      smooth
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      smooth
    );
  });

  if (!geoBundle) return null;

  return (
    <group ref={groupRef}>
      {/* Front & Beveled 3mm Extruded Laser-Cut Mesh (group 0 = face, group 1 = side edges) */}
      <mesh
        geometry={geoBundle.frontGeo}
        material={[frontMaterial, sideMaterial]}
        castShadow
        receiveShadow
      />

      {/* Rear Protective Mirror-Backing Layer (visible when rotated 180° around) */}
      <mesh
        geometry={geoBundle.backGeo}
        material={backMaterial}
        castShadow
        receiveShadow
      />
    </group>
  );
}

function StudioCameraRig({ controlsRef, resetSignal, isDraggingRef, onCameraMoved }) {
  const { camera } = useThree();
  const resettingRef = useRef(false);

  useEffect(() => {
    if (resetSignal > 0) {
      resettingRef.current = true;
    }
  }, [resetSignal]);

  useFrame((_, delta) => {
    if (!resettingRef.current || !controlsRef.current) return;
    const smooth = Math.min(1, delta * 7);

    camera.position.lerp(DEFAULT_CAM_POS, smooth);
    controlsRef.current.target.lerp(DEFAULT_TARGET, smooth);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(DEFAULT_CAM_POS) < 0.02 &&
      controlsRef.current.target.distanceTo(DEFAULT_TARGET) < 0.02
    ) {
      camera.position.copy(DEFAULT_CAM_POS);
      controlsRef.current.target.copy(DEFAULT_TARGET);
      controlsRef.current.update();
      resettingRef.current = false;
      onCameraMoved(false);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableRotate
      enableZoom
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={2.8}
      maxDistance={9.5}
      onStart={() => {
        isDraggingRef.current = true;
        resettingRef.current = false;
        onCameraMoved(true);
      }}
      onEnd={() => {
        isDraggingRef.current = false;
      }}
    />
  );
}

class StudioCanvasErrorBoundary extends React.Component {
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
        <div className="w-full h-full flex items-center justify-center p-6 text-center">
          <span
            className="text-4xl font-semibold"
            style={{
              fontFamily: this.props.font.family,
              color: this.props.finish.accentHex,
            }}
          >
            {this.props.text}
          </span>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function NameStudio3DCanvas({
  text,
  font,
  finish,
  widthInches,
  isLightBackdrop,
  onWorldWidthChange,
}) {
  const controlsRef = useRef();
  const hoverPointerRef = useRef({ x: 0, y: 0, active: false });
  const isDraggingRef = useRef(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [hasOrbited, setHasOrbited] = useState(false);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    hoverPointerRef.current = { x: nx, y: ny, active: true };
  };

  const handlePointerLeave = () => {
    hoverPointerRef.current = { x: 0, y: 0, active: false };
  };

  const handleResetView = () => {
    hoverPointerRef.current = { x: 0, y: 0, active: false };
    setResetSignal((s) => s + 1);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[210px] sm:h-[310px] lg:h-[380px] cursor-grab active:cursor-grabbing select-none"
    >
      {/* Subtle 360° Drag Hint & Reset View Pill */}
      <div className="pointer-events-none absolute bottom-2 inset-x-4 sm:inset-x-6 z-20 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-medium backdrop-blur-md border ${
            isLightBackdrop
              ? 'bg-white/75 text-[#0D1F1A] border-[#0D1F1A]/15'
              : 'bg-[#0D1F1A]/75 text-[#9EB3AC] border-[#26493F]'
          }`}
        >
          <Rotate3d className="w-3 h-3 text-[#D4AF37]" />
          Drag to rotate 360° • Scroll to zoom
        </span>

        <button
          type="button"
          onClick={handleResetView}
          className={`pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold backdrop-blur-md border transition-all ${
            hasOrbited
              ? 'bg-[#D4AF37] text-[#0D1F1A] border-[#E6C775] shadow-gold-glow'
              : isLightBackdrop
              ? 'bg-white/80 text-[#0D1F1A] border-[#0D1F1A]/15 hover:border-[#D4AF37]'
              : 'bg-[#0D1F1A]/80 text-[#E6C775] border-[#D4AF37]/35 hover:border-[#D4AF37]'
          }`}
        >
          <RotateCcw className="w-3 h-3" />
          Reset 360° View
        </button>
      </div>

      <StudioCanvasErrorBoundary text={text} font={font} finish={finish}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.06, 5.6], fov: 36 }}
          gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.12 }}
        >
          <Suspense fallback={null}>
            {/* Studio Three-Point + Rim Lighting */}
            <ambientLight intensity={0.45} />
            <directionalLight
              position={[4.5, 5.5, 6.5]}
              intensity={2.2}
              color="#FFF6DF"
              castShadow
            />
            <directionalLight
              position={[-5, 2.5, -4]}
              intensity={1.65}
              color="#E6C775"
            />
            <directionalLight
              position={[0, -4.5, 4]}
              intensity={0.95}
              color="#D8E5E0"
            />
            <pointLight position={[0, 1.5, -5.5]} intensity={1.8} color="#FFF3D6" />

            {/* Studio HDRI Lightformers for Rich 360° Specular Reflections */}
            <Environment resolution={256}>
              <Lightformer
                form="rect"
                intensity={4.2}
                color="#FFF5D8"
                scale={[10, 2.4, 1]}
                position={[2, 4.5, 4]}
                rotation={[-0.55, 0.25, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.8}
                color="#FFFFFF"
                scale={[8, 2, 1]}
                position={[-4.5, 2, 4.5]}
                rotation={[0, -0.7, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#F4DFA2"
                scale={[9, 1.8, 1]}
                position={[0, 1.5, -5]}
                rotation={[0, Math.PI, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.9}
                color="#D4AF37"
                scale={5}
                position={[0, -4.5, 2]}
                rotation={[Math.PI / 2, 0, 0]}
              />
            </Environment>

            <ExtrudedAcrylicName
              text={text}
              fontConfig={font}
              finish={finish}
              widthInches={widthInches}
              hoverPointerRef={hoverPointerRef}
              isDraggingRef={isDraggingRef}
              onReadyMetrics={(metrics) => {
                if (onWorldWidthChange) onWorldWidthChange(metrics.worldWidth);
              }}
            />

            <ContactShadows
              position={[0, -1.08, 0]}
              opacity={isLightBackdrop ? 0.28 : 0.48}
              scale={7.5}
              blur={2.4}
              far={3.5}
              color="#030806"
            />

            <StudioCameraRig
              controlsRef={controlsRef}
              resetSignal={resetSignal}
              isDraggingRef={isDraggingRef}
              onCameraMoved={setHasOrbited}
            />
          </Suspense>
        </Canvas>
      </StudioCanvasErrorBoundary>
    </div>
  );
}
