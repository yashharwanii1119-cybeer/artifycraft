import React, { useEffect, useMemo, useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Normalizes planar ExtrudeGeometry UVs to [0, 1] x [0, 1] centered on the bounding box
 * so radial floral/jali CanvasTextures align symmetrically on every medallion.
 */
function normalizePlanarUVs(geometry) {
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const span = Math.max(max.x - min.x, max.y - min.y, 0.001);
  const cx = (min.x + max.x) * 0.5;
  const cy = (min.y + max.y) * 0.5;

  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  if (!pos || !uv) return geometry;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, (x - cx) / span + 0.5, (y - cy) / span + 0.5);
  }
  uv.needsUpdate = true;
  return geometry;
}

/**
 * Procedural 1024x1024 laser-engraved CanvasTexture generator producing:
 * - bumpMap: deep CNC/laser-carved floral arabesques, radial lotus petals, beaded borders & hatched grooves
 * - roughnessMap: polished specular plateaus vs satin-carved grooves
 * - grooveMap: mask (1 = raised metal/acrylic, 0 = deep engraved groove) for iridescent emerald-teal patina
 */
function createEngravedMaps() {
  const size = 1024;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  // Base polished plateau
  bCtx.fillStyle = '#E2E2E2';
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#2B2B2B';
  rCtx.fillRect(0, 0, size, size);

  const carveStroke = (drawFn, width, depthHex = '#242424', roughHex = '#B8B8B8') => {
    bCtx.save();
    bCtx.strokeStyle = depthHex;
    bCtx.lineWidth = width;
    drawFn(bCtx);
    bCtx.stroke();
    bCtx.restore();

    rCtx.save();
    rCtx.strokeStyle = roughHex;
    rCtx.lineWidth = width;
    drawFn(rCtx);
    rCtx.stroke();
    rCtx.restore();
  };

  // 1. Fine radial CNC hatched engraving grooves
  for (let i = 0; i < 144; i++) {
    const angle = (i / 144) * Math.PI * 2;
    carveStroke(
      (ctx) => {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * 90, cy + Math.sin(angle) * 90);
        ctx.lineTo(cx + Math.cos(angle) * 476, cy + Math.sin(angle) * 476);
      },
      1.3,
      i % 2 === 0 ? '#505050' : '#787878',
      '#828282'
    );
  }

  // 2. Concentric carved architectural rings
  [125, 195, 265, 345, 415, 458].forEach((radius, idx) => {
    carveStroke(
      (ctx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      },
      idx % 2 === 0 ? 4.5 : 2.6,
      '#1A1A1A',
      '#CFCFCF'
    );
  });

  // 3. Multi-tier radial lotus petal arabesques (16-fold & 32-fold)
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    carveStroke(
      (ctx) => {
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(130, 0);
        ctx.quadraticCurveTo(210, 44, 290, 0);
        ctx.quadraticCurveTo(210, -44, 130, 0);
      },
      3.5,
      '#1C1C1C',
      '#C8C8C8'
    );
  }

  for (let i = 0; i < 32; i++) {
    const angle = (i / 32) * Math.PI * 2;
    carveStroke(
      (ctx) => {
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(295, 0);
        ctx.quadraticCurveTo(375, 34, 442, 0);
        ctx.quadraticCurveTo(375, -34, 295, 0);
      },
      2.6,
      '#282828',
      '#B5B5B5'
    );
  }

  // 4. Concentric beaded border rings (micro-engraved beads)
  [230, 382, 438].forEach((ringR, rIdx) => {
    const count = 48 + rIdx * 16;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const bx = cx + Math.cos(a) * ringR;
      const by = cy + Math.sin(a) * ringR;
      bCtx.fillStyle = '#FFFFFF';
      bCtx.beginPath();
      bCtx.arc(bx, by, 4.2, 0, Math.PI * 2);
      bCtx.fill();

      bCtx.strokeStyle = '#1E1E1E';
      bCtx.lineWidth = 1.6;
      bCtx.stroke();
    }
  });

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 4;
  roughnessMap.needsUpdate = true;

  return { bumpMap, roughnessMap };
}

function createScallopedDiscShape(radius, petals, depth) {
  const shape = new THREE.Shape();
  const steps = petals * 12;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const wave = Math.cos(theta * petals);
    const r = radius - depth * (0.5 - 0.5 * wave);
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  return shape;
}

/**
 * Pierced 16-petal Jali filigree fretwork ring with real laser-cut window holes.
 */
function createJaliFretworkRing(outerR, innerR, petals, petalDepth) {
  const shape = createScallopedDiscShape(outerR, petals, petalDepth);

  // Inner circular bore
  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  // Pierced Jali teardrop/petal windows around the ring
  const midR = (outerR + innerR) * 0.5;
  const halfSpan = (outerR - innerR) * 0.28;
  for (let i = 0; i < petals; i++) {
    const angle = (i / petals) * Math.PI * 2;
    const perp = angle + Math.PI / 2;
    const win = new THREE.Path();

    const p0x = Math.cos(angle) * (midR - halfSpan);
    const p0y = Math.sin(angle) * (midR - halfSpan);
    const p1x = Math.cos(angle) * (midR + halfSpan);
    const p1y = Math.sin(angle) * (midR + halfSpan);
    const sideOffset = (Math.PI * midR) / (petals * 2.4);

    const c1x = Math.cos(angle) * midR - Math.cos(perp) * sideOffset;
    const c1y = Math.sin(angle) * midR - Math.sin(perp) * sideOffset;
    const c2x = Math.cos(angle) * midR + Math.cos(perp) * sideOffset;
    const c2y = Math.sin(angle) * midR + Math.sin(perp) * sideOffset;

    win.moveTo(p0x, p0y);
    win.quadraticCurveTo(c1x, c1y, p1x, p1y);
    win.quadraticCurveTo(c2x, c2y, p0x, p0y);
    shape.holes.push(win);
  }

  return shape;
}

function createStarRosetteShape(outerR, innerR, points, boreR = 0.24) {
  const shape = new THREE.Shape();
  const total = points * 2;
  for (let i = 0; i <= total; i++) {
    const theta = (i / total) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0, boreR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function createOctagonJaliDisc(outerR, holeR) {
  const shape = new THREE.Shape();
  for (let i = 0; i <= 8; i++) {
    const theta = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(theta) * outerR;
    const y = Math.sin(theta) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  if (holeR > 0) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }
  return shape;
}

function createCornerFiligreeShape(size = 0.95) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(size, 0);
  shape.lineTo(size, size * 0.24);
  shape.lineTo(size * 0.24, size * 0.24);
  shape.lineTo(size * 0.24, size);
  shape.lineTo(0, size);
  shape.closePath();

  const cut = new THREE.Path();
  cut.absarc(size * 0.14, size * 0.14, size * 0.055, 0, Math.PI * 2, true);
  shape.holes.push(cut);
  return shape;
}

/**
 * Injects multi-tone luxury metallic + emerald groove gradient shading via onBeforeCompile.
 */
function createEngravedPhysicalMaterial({
  baseColor,
  metalness,
  roughness,
  clearcoat,
  opacity,
  bumpMap,
  roughnessMap,
  scrollUniform,
  variant = 'gold',
  cacheKey,
}) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: baseColor,
    metalness,
    roughness,
    clearcoat,
    clearcoatRoughness: 0.12,
    bumpMap,
    bumpScale: 0.03,
    roughnessMap,
    envMapIntensity: variant === 'gold' ? 1.55 : 1.15,
    transparent: true,
    opacity,
  });

  mat.customProgramCacheKey = () => cacheKey;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uGrooveTex = { value: bumpMap };
    shader.uniforms.uScrollPhase = scrollUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec2 vGradUv;
        varying vec3 vObjPos;`
      )
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
        vGradUv = uv;
        vObjPos = position;`
      );

    const gradientLogic =
      variant === 'gold'
        ? `
        float groove = texture2D(uGrooveTex, vGradUv).r;
        float radial = clamp(length(vGradUv - vec2(0.5)) * 2.0, 0.0, 1.0);
        float diag = 0.5 + 0.5 * sin(vObjPos.x * 1.45 + vObjPos.y * 1.1 + uScrollPhase);
        vec3 champagne = vec3(0.961, 0.843, 0.498); // #F5D77F
        vec3 antiqueGold = vec3(0.831, 0.686, 0.216); // #D4AF37
        vec3 roseBronze = vec3(0.722, 0.490, 0.243); // #B87D3E
        vec3 emeraldGroove = vec3(0.078, 0.290, 0.247); // #144A3F

        vec3 metalGrad = mix(champagne, antiqueGold, diag);
        metalGrad = mix(metalGrad, roseBronze, smoothstep(0.45, 1.0, radial) * 0.65);
        diffuseColor.rgb = mix(emeraldGroove, metalGrad, smoothstep(0.18, 0.72, groove));`
        : `
        float groove = texture2D(uGrooveTex, vGradUv).r;
        float radial = clamp(length(vGradUv - vec2(0.5)) * 2.0, 0.0, 1.0);
        vec3 deepEmerald = vec3(0.031, 0.145, 0.118); // #08251E
        vec3 royalTeal = vec3(0.078, 0.290, 0.247); // #144A3F
        vec3 bronzeRim = vec3(0.722, 0.490, 0.243); // #B87D3E

        vec3 discGrad = mix(royalTeal, deepEmerald, radial);
        diffuseColor.rgb = mix(bronzeRim * 0.72, discGrad, smoothstep(0.16, 0.7, groove));`;

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uGrooveTex;
        uniform float uScrollPhase;
        varying vec2 vGradUv;
        varying vec3 vObjPos;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        ${gradientLogic}`
      );
  };

  return mat;
}

function ScrollCraftScene({ scrollProgressRef }) {
  const { camera } = useThree();
  const smoothScrollRef = useRef(0);
  const scrollUniform = useMemo(() => ({ value: 0 }), []);

  // Medallion A (Upper-Right Imperial Jali Lotus) + counter-rotating layers
  const medARef = useRef();
  const medALayer1Ref = useRef();
  const medALayer2Ref = useRef();

  // Medallion B (Lower-Left Architectural Mughal Octagon) + counter-rotating layers
  const medBRef = useRef();
  const medBLayer1Ref = useRef();
  const medBLayer2Ref = useRef();

  // Medallion C (Deep Peripheral Celestial Halo) + Corner Filigree
  const medCRef = useRef();
  const cornerTopLeftRef = useRef();
  const cornerBottomRightRef = useRef();

  const { bumpMap, roughnessMap } = useMemo(() => createEngravedMaps(), []);

  useEffect(() => {
    return () => {
      bumpMap.dispose();
      roughnessMap.dispose();
    };
  }, [bumpMap, roughnessMap]);

  const geometries = useMemo(() => {
    const bevelCfg = {
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.013,
      bevelSegments: 2,
      curveSegments: 28,
    };

    const backingDiscGeo = normalizePlanarUVs(
      new THREE.ExtrudeGeometry(createScallopedDiscShape(1.68, 24, 0.055), {
        depth: 0.06,
        ...bevelCfg,
      })
    );
    backingDiscGeo.center();

    const jaliRingGeo = normalizePlanarUVs(
      new THREE.ExtrudeGeometry(createJaliFretworkRing(1.56, 0.78, 16, 0.14), {
        depth: 0.075,
        ...bevelCfg,
      })
    );
    jaliRingGeo.center();

    const innerRosetteGeo = normalizePlanarUVs(
      new THREE.ExtrudeGeometry(createStarRosetteShape(0.86, 0.54, 12, 0.22), {
        depth: 0.065,
        ...bevelCfg,
      })
    );
    innerRosetteGeo.center();

    const octagonDiscGeo = normalizePlanarUVs(
      new THREE.ExtrudeGeometry(createOctagonJaliDisc(1.56, 0), {
        depth: 0.065,
        ...bevelCfg,
      })
    );
    octagonDiscGeo.center();

    const octagonLatticeGeo = normalizePlanarUVs(
      new THREE.ExtrudeGeometry(createJaliFretworkRing(1.42, 0.72, 12, 0.12), {
        depth: 0.07,
        ...bevelCfg,
      })
    );
    octagonLatticeGeo.center();

    const cornerGeo = normalizePlanarUVs(
      new THREE.ExtrudeGeometry(createCornerFiligreeShape(0.95), {
        depth: 0.055,
        ...bevelCfg,
      })
    );
    cornerGeo.center();

    return {
      backingDiscGeo,
      jaliRingGeo,
      innerRosetteGeo,
      octagonDiscGeo,
      octagonLatticeGeo,
      cornerGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const { goldMat, antiqueGoldMat, emeraldMat } = useMemo(() => {
    const gold = createEngravedPhysicalMaterial({
      baseColor: '#FFFFFF',
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 0.85,
      opacity: 0.42,
      bumpMap,
      roughnessMap,
      scrollUniform,
      variant: 'gold',
      cacheKey: 'artify-engraved-gold-v1',
    });

    const antiqueGold = createEngravedPhysicalMaterial({
      baseColor: '#FFFFFF',
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.75,
      opacity: 0.44,
      bumpMap,
      roughnessMap,
      scrollUniform,
      variant: 'gold',
      cacheKey: 'artify-engraved-gold-v1',
    });

    const emerald = createEngravedPhysicalMaterial({
      baseColor: '#FFFFFF',
      metalness: 0.28,
      roughness: 0.42,
      clearcoat: 0.48,
      opacity: 0.78,
      bumpMap,
      roughnessMap,
      scrollUniform,
      variant: 'emerald',
      cacheKey: 'artify-engraved-emerald-v1',
    });

    return { goldMat: gold, antiqueGoldMat: antiqueGold, emeraldMat: emerald };
  }, [bumpMap, roughnessMap, scrollUniform]);

  useEffect(() => {
    return () => {
      goldMat.dispose();
      antiqueGoldMat.dispose();
      emeraldMat.dispose();
    };
  }, [goldMat, antiqueGoldMat, emeraldMat]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const target = scrollProgressRef.current;
    const smoothFactor = Math.min(1, delta * 5.2);
    smoothScrollRef.current = THREE.MathUtils.lerp(smoothScrollRef.current, target, smoothFactor);
    const s = smoothScrollRef.current;

    // Update shader gradient phase so metallic shimmer sweeps across engraved relief on scroll
    scrollUniform.value = s * Math.PI * 2.2 + t * 0.22;

    // Subtle camera tilt & depth breath with scroll
    camera.position.y = THREE.MathUtils.lerp(0.18, -0.42, s);
    camera.position.z = 7.7 - Math.sin(s * Math.PI) * 0.5;
    camera.rotation.x = THREE.MathUtils.lerp(-0.018, 0.042, s);

    // Medallion A: Upper-right peripheral Imperial Jali Lotus
    if (medARef.current) {
      medARef.current.position.y = 1.35 - s * 2.7 + Math.sin(t * 0.34) * 0.07;
      medARef.current.position.z = -2.5 + s * 0.65;
      medARef.current.rotation.y = -0.38 + s * 0.82 + Math.cos(t * 0.26) * 0.05;
      medARef.current.rotation.x = 0.22 + s * 0.42;
    }
    if (medALayer1Ref.current) {
      medALayer1Ref.current.rotation.z = s * Math.PI * 0.85 + t * 0.05;
    }
    if (medALayer2Ref.current) {
      medALayer2Ref.current.rotation.z = -s * Math.PI * 1.15 - t * 0.07;
    }

    // Medallion B: Lower-left peripheral Mughal Octagon
    if (medBRef.current) {
      medBRef.current.position.y = -1.42 + s * 3.0 + Math.cos(t * 0.3) * 0.07;
      medBRef.current.position.z = -2.55 - s * 0.35;
      medBRef.current.rotation.y = 0.42 - s * 0.85;
      medBRef.current.rotation.x = -0.18 + s * 0.52;
    }
    if (medBLayer1Ref.current) {
      medBLayer1Ref.current.rotation.z = -s * Math.PI * 0.72 - t * 0.04;
    }
    if (medBLayer2Ref.current) {
      medBLayer2Ref.current.rotation.z = s * Math.PI * 1.05 + t * 0.06;
    }

    // Medallion C: Deep mid-page Celestial Arabesque Halo
    if (medCRef.current) {
      medCRef.current.position.y = 2.6 - s * 4.9 + Math.sin(t * 0.28) * 0.06;
      medCRef.current.rotation.z = s * Math.PI * 0.65 + t * 0.04;
      medCRef.current.rotation.y = -0.25 + s * 0.55;
    }

    // Engraved Corner Jali Filigree Fragments
    if (cornerTopLeftRef.current) {
      cornerTopLeftRef.current.position.y = 2.35 - s * 2.1 + Math.sin(t * 0.4) * 0.05;
      cornerTopLeftRef.current.rotation.z = Math.PI + s * 0.45;
      cornerTopLeftRef.current.rotation.y = 0.32 - s * 0.5;
    }
    if (cornerBottomRightRef.current) {
      cornerBottomRightRef.current.position.y = -2.3 + s * 2.2 + Math.cos(t * 0.36) * 0.05;
      cornerBottomRightRef.current.rotation.z = s * 0.45;
      cornerBottomRightRef.current.rotation.y = -0.32 + s * 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.36} />
      <directionalLight position={[5.5, 6.5, 5.5]} intensity={1.95} color="#FFF3D1" />
      <pointLight position={[-5.5, -2.5, 3.5]} intensity={1.35} color="#175E50" />
      <pointLight position={[4.0, -3.5, 2.5]} intensity={1.45} color="#D4AF37" />
      <pointLight position={[0, 4.0, -4.0]} intensity={1.2} color="#B87D3E" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#FFF3D1"
          scale={[8, 2.2, 1]}
          position={[3.5, 4, 4]}
          rotation={[-0.4, 0.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#D4AF37"
          scale={[7, 1.8, 1]}
          position={[-4.5, -2, 3.5]}
          rotation={[0, -0.6, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#1D6B5B"
          scale={[9, 2.5, 1]}
          position={[0, -4.5, 2]}
          rotation={[Math.PI / 2.4, 0, 0]}
        />
      </Environment>

      {/* HERO MEDALLION A: Upper-Right 3-Layer Imperial Jali Lotus */}
      <group ref={medARef} position={[4.6, 1.35, -2.5]} scale={1.06}>
        {/* Layer 0: Satin-Emerald Laser-Engraved Backing Disc */}
        <mesh geometry={geometries.backingDiscGeo} material={emeraldMat} position={[0, 0, -0.14]} />
        {/* Layer 1: Raised Pierced 16-Petal Antique-Gold Jali Fretwork */}
        <mesh ref={medALayer1Ref} geometry={geometries.jaliRingGeo} material={goldMat} position={[0, 0, 0]} />
        {/* Layer 2: Brushed Champagne-Gold Engraved Inner Rosette */}
        <mesh ref={medALayer2Ref} geometry={geometries.innerRosetteGeo} material={antiqueGoldMat} position={[0, 0, 0.13]} />
      </group>

      {/* HERO MEDALLION B: Lower-Left 3-Layer Architectural Mughal Octagon */}
      <group ref={medBRef} position={[-4.15, -1.42, -2.55]} scale={1.05}>
        <mesh geometry={geometries.octagonDiscGeo} material={emeraldMat} position={[0, 0, -0.13]} />
        <mesh ref={medBLayer1Ref} geometry={geometries.octagonLatticeGeo} material={goldMat} position={[0, 0, 0]} />
        <mesh ref={medBLayer2Ref} geometry={geometries.innerRosetteGeo} material={antiqueGoldMat} position={[0, 0, 0.12]} />
      </group>

      {/* HERO MEDALLION C: Deep Peripheral Celestial Arabesque Halo */}
      <group ref={medCRef} position={[3.6, 2.6, -4.1]} scale={0.95}>
        <mesh geometry={geometries.jaliRingGeo} material={antiqueGoldMat} position={[0, 0, 0]} />
        <mesh geometry={geometries.innerRosetteGeo} material={emeraldMat} position={[0, 0, -0.1]} />
      </group>

      {/* Engraved Corner Jali Filigree Fragments */}
      <group ref={cornerTopLeftRef} position={[-4.3, 2.35, -3.5]} scale={0.85}>
        <mesh geometry={geometries.cornerGeo} material={goldMat} />
      </group>
      <group ref={cornerBottomRightRef} position={[4.2, -2.3, -3.3]} scale={0.85}>
        <mesh geometry={geometries.cornerGeo} material={antiqueGoldMat} />
      </group>

      {/* Fine Gold Dust Motes */}
      <Sparkles
        count={46}
        scale={[15, 11, 5]}
        size={1.3}
        speed={0.16}
        opacity={0.26}
        color="#F5D77F"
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
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background: [
          'radial-gradient(circle at 22% 16%, rgba(212, 175, 55, 0.14) 0%, transparent 45%)',
          'radial-gradient(circle at 82% 24%, rgba(243, 210, 122, 0.08) 0%, transparent 42%)',
          'radial-gradient(circle at 75% 78%, rgba(19, 61, 53, 0.55) 0%, transparent 52%)',
          'radial-gradient(circle at 50% 48%, rgba(4, 19, 16, 0.32) 0%, transparent 62%)',
          'linear-gradient(145deg, #041310 0%, #0B2B26 42%, #133D35 72%, #041310 100%)',
        ].join(', '),
      }}
    >
      <BgCanvasBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.18, 7.7], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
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
