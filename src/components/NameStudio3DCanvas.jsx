import React, { useEffect, useMemo, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { build3DTextGeometries } from '../utils/font3dLoader';

function ExtrudedAcrylicName({
  text,
  fontConfig,
  finish,
  widthInches,
  onReadyMetrics,
}) {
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

  if (!geoBundle) return null;

  return (
    <group>
      {/* Fixed straight-on 3mm Extruded Laser-Cut Mesh (group 0 = face, group 1 = side edges) */}
      <mesh
        geometry={geoBundle.frontGeo}
        material={[frontMaterial, sideMaterial]}
        castShadow
        receiveShadow
      />

      {/* Rear Protective Mirror-Backing Layer */}
      <mesh
        geometry={geoBundle.backGeo}
        material={backMaterial}
        castShadow
        receiveShadow
      />
    </group>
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
  return (
    <div className="relative w-full h-[200px] sm:h-[290px] lg:h-[360px] cursor-default select-none">
      <StudioCanvasErrorBoundary text={text} font={font} finish={finish}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.4], fov: 35 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
        >
          <Suspense fallback={null}>
            {/* Studio Three-Point + Rim Lighting for Fixed Front-Facing Specular Sheen */}
            <ambientLight intensity={0.48} />
            <directionalLight
              position={[4.2, 5.2, 6.5]}
              intensity={2.35}
              color="#FFF6DF"
              castShadow
            />
            <directionalLight
              position={[-4.8, 2.2, 4.5]}
              intensity={1.35}
              color="#E6C775"
            />
            <directionalLight
              position={[0, -4.2, 4]}
              intensity={0.95}
              color="#D8E5E0"
            />

            {/* Studio HDRI Lightformers */}
            <Environment resolution={256}>
              <Lightformer
                form="rect"
                intensity={4.2}
                color="#FFF5D8"
                scale={[10, 2.6, 1]}
                position={[2.2, 4.4, 4.5]}
                rotation={[-0.55, 0.25, 0]}
              />
              <Lightformer
                form="rect"
                intensity={3.0}
                color="#FFFFFF"
                scale={[8, 2.2, 1]}
                position={[-4.5, 2.2, 4.8]}
                rotation={[0, -0.65, 0]}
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
              onReadyMetrics={(metrics) => {
                if (onWorldWidthChange) onWorldWidthChange(metrics.worldWidth);
              }}
            />

            <ContactShadows
              position={[0, -1.02, 0]}
              opacity={isLightBackdrop ? 0.26 : 0.45}
              scale={7.2}
              blur={2.4}
              far={3.5}
              color="#030806"
            />
          </Suspense>
        </Canvas>
      </StudioCanvasErrorBoundary>
    </div>
  );
}
