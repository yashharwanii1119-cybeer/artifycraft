import React, { useEffect, useMemo, useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Generates a smooth, non-pinching twisted 3D ribbon BufferGeometry along a CatmullRomCurve3
 * using parallel-transport framing and clean planar UVs for tiled lattice/engraved maps.
 */
function createTwistedRibbonGeometry(
  curve,
  { segments = 140, halfWidth = 0.42, halfThickness = 0.022, twistTurns = 1.25, repeatU = 8 } = {}
) {
  const positions = [];
  const uvs = [];
  const indices = [];

  const tangent0 = curve.getTangentAt(0).normalize();
  const refUp = Math.abs(tangent0.z) > 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
  let prevTangent = tangent0.clone();
  let normal = new THREE.Vector3().crossVectors(tangent0, refUp).normalize();
  const quat = new THREE.Quaternion();

  const wDir = new THREE.Vector3();
  const nDir = new THREE.Vector3();
  const p = new THREE.Vector3();

  // Emit 8 vertices per slice (top 2, bottom 2, left edge 2, right edge 2) for sharp normals
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    curve.getPointAt(u, p);
    const tangent = curve.getTangentAt(u).normalize();

    if (i > 0) {
      quat.setFromUnitVectors(prevTangent, tangent);
      normal.applyQuaternion(quat).normalize();
      prevTangent.copy(tangent);
    }

    const binormal = new THREE.Vector3().crossVectors(tangent, normal).normalize();
    const twist = u * Math.PI * 2 * twistTurns;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    wDir.copy(normal).multiplyScalar(cosT).addScaledVector(binormal, sinT);
    nDir.copy(normal).multiplyScalar(-sinT).addScaledVector(binormal, cosT);

    // 4 corners of rectangular cross-section
    const tl = p.clone().addScaledVector(wDir, -halfWidth).addScaledVector(nDir, halfThickness);
    const tr = p.clone().addScaledVector(wDir, halfWidth).addScaledVector(nDir, halfThickness);
    const br = p.clone().addScaledVector(wDir, halfWidth).addScaledVector(nDir, -halfThickness);
    const bl = p.clone().addScaledVector(wDir, -halfWidth).addScaledVector(nDir, -halfThickness);

    const uu = u * repeatU;

    // 0: top-left, 1: top-right
    positions.push(tl.x, tl.y, tl.z, tr.x, tr.y, tr.z);
    uvs.push(uu, 0, uu, 1);

    // 2: bottom-right, 3: bottom-left
    positions.push(br.x, br.y, br.z, bl.x, bl.y, bl.z);
    uvs.push(uu, 1, uu, 0);

    // 4: edge-left-top, 5: edge-left-bottom
    positions.push(tl.x, tl.y, tl.z, bl.x, bl.y, bl.z);
    uvs.push(uu, 0, uu, 0.1);

    // 6: edge-right-top, 7: edge-right-bottom
    positions.push(tr.x, tr.y, tr.z, br.x, br.y, br.z);
    uvs.push(uu, 1, uu, 0.9);
  }

  const stride = 8;
  for (let i = 0; i < segments; i++) {
    const a = i * stride;
    const b = (i + 1) * stride;

    // Top face (0, 1)
    indices.push(a + 0, a + 1, b + 1, a + 0, b + 1, b + 0);
    // Bottom face (2, 3)
    indices.push(a + 2, a + 3, b + 3, a + 2, b + 3, b + 2);
    // Left edge (4, 5)
    indices.push(a + 5, a + 4, b + 4, a + 5, b + 4, b + 5);
    // Right edge (6, 7)
    indices.push(a + 6, a + 7, b + 7, a + 6, b + 7, b + 6);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Procedural natural woodgrain + laser-cut openwork jali lattice alphaMap & bumpMap.
 */
function createWoodLatticeTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = size;
  alphaCanvas.height = size;
  const aCtx = alphaCanvas.getContext('2d');

  // Rich walnut / Burma teak woodgrain streaks along U (horizontal)
  const woodGrad = cCtx.createLinearGradient(0, 0, 0, size);
  woodGrad.addColorStop(0, '#5C3720');
  woodGrad.addColorStop(0.5, '#73482B');
  woodGrad.addColorStop(1, '#4A2B18');
  cCtx.fillStyle = woodGrad;
  cCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 3) {
    cCtx.strokeStyle = y % 9 === 0 ? 'rgba(30, 14, 6, 0.35)' : 'rgba(145, 96, 56, 0.22)';
    cCtx.lineWidth = 1.5;
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    cCtx.bezierCurveTo(size * 0.33, y + Math.sin(y * 0.1) * 4, size * 0.66, y - Math.cos(y * 0.08) * 4, size, y);
    cCtx.stroke();
  }

  // Alpha & Bump mask: solid outer borders + pierced laser-cut diamond/jali fretwork
  aCtx.fillStyle = '#FFFFFF';
  aCtx.fillRect(0, 0, size, size);

  const cols = 4;
  const rows = 2;
  const cellW = size / cols;
  const cellH = (size * 0.72) / rows;
  const yOffset = size * 0.14;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = (c + 0.5) * cellW;
      const cy = yOffset + (r + 0.5) * cellH;
      const rx = cellW * 0.32;
      const ry = cellH * 0.32;

      // Pierced diamond window cutout (black = transparent in alphaMap)
      aCtx.fillStyle = '#000000';
      aCtx.beginPath();
      aCtx.moveTo(cx, cy - ry);
      aCtx.quadraticCurveTo(cx + rx * 0.45, cy - ry * 0.45, cx + rx, cy);
      aCtx.quadraticCurveTo(cx + rx * 0.45, cy + ry * 0.45, cx, cy + ry);
      aCtx.quadraticCurveTo(cx - rx * 0.45, cy + ry * 0.45, cx - rx, cy);
      aCtx.quadraticCurveTo(cx - rx * 0.45, cy - ry * 0.45, cx, cy - ry);
      aCtx.fill();

      // Charred laser-cut edge ring on wood color map
      cCtx.strokeStyle = '#241208';
      cCtx.lineWidth = 4;
      cCtx.beginPath();
      cCtx.moveTo(cx, cy - ry);
      cCtx.quadraticCurveTo(cx + rx * 0.45, cy - ry * 0.45, cx + rx, cy);
      cCtx.quadraticCurveTo(cx + rx * 0.45, cy + ry * 0.45, cx, cy + ry);
      cCtx.quadraticCurveTo(cx - rx * 0.45, cy + ry * 0.45, cx - rx, cy);
      cCtx.quadraticCurveTo(cx - rx * 0.45, cy - ry * 0.45, cx, cy - ry);
      cCtx.stroke();
    }
  }

  const configureTex = (canvas, isColor = false) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    woodMap: configureTex(colorCanvas, true),
    woodAlphaMap: configureTex(alphaCanvas, false),
  };
}

/**
 * Procedural subtle engraved filigree wave bumpMap for the translucent amber-dichroic acrylic ribbon.
 */
function createEngravedAcrylicTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#D8D8D8';
  ctx.fillRect(0, 0, size, size);

  // Flowing engraved laser sine filigree curves along ribbon length
  for (let row = 0; row < 6; row++) {
    const baseY = (row + 0.5) * (size / 6);
    ctx.strokeStyle = row % 2 === 0 ? '#303030' : '#656565';
    ctx.lineWidth = row % 2 === 0 ? 3.2 : 1.8;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 8) {
      const y = baseY + Math.sin((x / size) * Math.PI * 4 + row * 0.9) * 26;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Injects a smooth kinetic scroll-driven vertex wave + dichroic/metallic gradient shader.
 */
function applyKineticRibbonShader(material, { waveUniform, variant, cacheKey }) {
  material.customProgramCacheKey = () => cacheKey;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWavePhase = waveUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uWavePhase;
        varying vec2 vRibUv;`
      )
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
        vRibUv = uv;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float wave = sin(uv.x * 1.45 + uWavePhase) * 0.11 + cos(uv.x * 0.7 - uWavePhase * 0.6) * 0.06;
        transformed += objectNormal * wave;`
      );

    if (variant === 'dichroic') {
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uWavePhase;
          varying vec2 vRibUv;`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float fres = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 1.5);
          float shift = 0.5 + 0.5 * sin(vRibUv.x * 1.1 + uWavePhase * 0.7);
          vec3 amber = vec3(0.941, 0.753, 0.345);      // soft glowing amber-gold
          vec3 champagne = vec3(0.980, 0.902, 0.647);  // warm champagne pearl
          vec3 dichroicSage = vec3(0.220, 0.490, 0.431); // subtle sage-pearl undertone
          vec3 roseEdge = vec3(0.878, 0.651, 0.576);   // warm rose-bronze
          vec3 baseTone = mix(amber, champagne, shift);
          diffuseColor.rgb = mix(baseTone, mix(dichroicSage, roseEdge, shift), fres * 0.58);`
        );
    } else if (variant === 'foil') {
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uWavePhase;
          varying vec2 vRibUv;`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float glint = 0.5 + 0.5 * sin(vRibUv.x * 1.8 - uWavePhase * 0.9);
          vec3 foilLight = vec3(1.0, 0.945, 0.722);   // #FFF1B8
          vec3 foilGold = vec3(0.831, 0.686, 0.216);  // #D4AF37
          vec3 foilBronze = vec3(0.722, 0.490, 0.243); // #B87D3E
          diffuseColor.rgb = mix(foilGold, mix(foilLight, foilBronze, vRibUv.y), glint * 0.75);`
        );
    }
  };
  return material;
}

function MaterialRibbonsScene({ scrollProgressRef }) {
  const { camera } = useThree();
  const smoothScrollRef = useRef(0);
  const waveUniform = useMemo(() => ({ value: 0 }), []);

  const woodRibbonRef = useRef();
  const acrylicRibbonRef = useRef();
  const foilRibbonRef = useRef();
  const shavingsGroupRef = useRef();

  const { woodMap, woodAlphaMap } = useMemo(() => createWoodLatticeTextures(), []);
  const acrylicEngravedBump = useMemo(() => createEngravedAcrylicTexture(), []);

  useEffect(() => {
    return () => {
      woodMap.dispose();
      woodAlphaMap.dispose();
      acrylicEngravedBump.dispose();
    };
  }, [woodMap, woodAlphaMap, acrylicEngravedBump]);

  const geometries = useMemo(() => {
    // 1. Wood Lattice Ribbon: sweeping upper-left to lower-right edge to edge
    const woodCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.4, 2.9, -2.8),
      new THREE.Vector3(-3.8, 1.35, -3.5),
      new THREE.Vector3(0.4, -0.35, -2.5),
      new THREE.Vector3(4.2, -1.65, -3.1),
      new THREE.Vector3(8.6, -2.4, -2.3),
    ]);
    const woodGeo = createTwistedRibbonGeometry(woodCurve, {
      segments: 150,
      halfWidth: 0.44,
      halfThickness: 0.025,
      twistTurns: 1.15,
      repeatU: 9,
    });

    // 2. Translucent Amber-Dichroic Acrylic Ribbon: sweeping lower-left to upper-right
    const acrylicCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.5, -2.5, -2.2),
      new THREE.Vector3(-3.5, -1.45, -1.7),
      new THREE.Vector3(0.6, 0.55, -3.1),
      new THREE.Vector3(4.5, 1.85, -2.1),
      new THREE.Vector3(8.5, 2.85, -2.9),
    ]);
    const acrylicGeo = createTwistedRibbonGeometry(acrylicCurve, {
      segments: 150,
      halfWidth: 0.38,
      halfThickness: 0.022,
      twistTurns: -1.35,
      repeatU: 7,
    });

    // 3. Polished Metallic Gold Foil Ribbon: graceful peripheral S-sweep
    const foilCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.2, 0.7, -3.9),
      new THREE.Vector3(-3.6, 2.3, -2.9),
      new THREE.Vector3(1.2, -2.1, -3.6),
      new THREE.Vector3(5.2, -0.4, -1.9),
      new THREE.Vector3(8.4, 1.35, -2.7),
    ]);
    const foilGeo = createTwistedRibbonGeometry(foilCurve, {
      segments: 150,
      halfWidth: 0.24,
      halfThickness: 0.014,
      twistTurns: 1.85,
      repeatU: 6,
    });

    // Floating wood/gold shaving curls
    const curlGeo = new THREE.TorusGeometry(0.16, 0.026, 8, 22, Math.PI * 1.35);

    return { woodGeo, acrylicGeo, foilGeo, curlGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const { woodMat, acrylicMat, foilMat, curlGoldMat, curlWoodMat } = useMemo(() => {
    const wood = applyKineticRibbonShader(
      new THREE.MeshPhysicalMaterial({
        map: woodMap,
        alphaMap: woodAlphaMap,
        alphaTest: 0.42,
        bumpMap: woodAlphaMap,
        bumpScale: 0.025,
        roughness: 0.62,
        metalness: 0.08,
        clearcoat: 0.25,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78,
      }),
      { waveUniform, variant: 'wood', cacheKey: 'artify-ribbon-wood-v1' }
    );

    const acrylic = applyKineticRibbonShader(
      new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        bumpMap: acrylicEngravedBump,
        bumpScale: 0.024,
        roughness: 0.14,
        metalness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.75,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.44,
      }),
      { waveUniform, variant: 'dichroic', cacheKey: 'artify-ribbon-dichroic-v1' }
    );

    const foil = applyKineticRibbonShader(
      new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        metalness: 0.96,
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.85,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.5,
      }),
      { waveUniform, variant: 'foil', cacheKey: 'artify-ribbon-foil-v1' }
    );

    const curlGold = new THREE.MeshPhysicalMaterial({
      color: '#E6C775',
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.62,
    });

    const curlWood = new THREE.MeshStandardMaterial({
      color: '#73482B',
      roughness: 0.68,
      metalness: 0.05,
      transparent: true,
      opacity: 0.72,
    });

    return {
      woodMat: wood,
      acrylicMat: acrylic,
      foilMat: foil,
      curlGoldMat: curlGold,
      curlWoodMat: curlWood,
    };
  }, [woodMap, woodAlphaMap, acrylicEngravedBump, waveUniform]);

  useEffect(() => {
    return () => {
      woodMat.dispose();
      acrylicMat.dispose();
      foilMat.dispose();
      curlGoldMat.dispose();
      curlWoodMat.dispose();
    };
  }, [woodMat, acrylicMat, foilMat, curlGoldMat, curlWoodMat]);

  // Deterministic floating curls & shavings transforms
  const shavings = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const seed = (i + 1) * 1.6180339;
      const x = ((Math.sin(seed * 7.3) + 1) * 0.5 - 0.5) * 13.5;
      const y = ((Math.cos(seed * 5.1) + 1) * 0.5 - 0.5) * 7.5;
      const z = -1.6 - ((Math.sin(seed * 3.7) + 1) * 0.5) * 3.2;
      const scale = 0.55 + ((Math.cos(seed * 9.2) + 1) * 0.5) * 0.85;
      const speed = 0.25 + (i % 5) * 0.09;
      return {
        id: i,
        pos: [x, y, z],
        rot: [seed, seed * 0.7, seed * 1.3],
        scale,
        speed,
        isGold: i % 3 !== 0,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const target = scrollProgressRef.current;
    const smoothFactor = Math.min(1, delta * 5.0);
    smoothScrollRef.current = THREE.MathUtils.lerp(smoothScrollRef.current, target, smoothFactor);
    const s = smoothScrollRef.current;

    // Drive wave undulation along all ribbons (scroll + fluid idle drift)
    waveUniform.value = s * Math.PI * 3.2 + t * 0.55;

    // Smooth camera depth & gentle tilt on scroll
    camera.position.z = 8.1 - Math.sin(s * Math.PI) * 1.05;
    camera.position.y = THREE.MathUtils.lerp(0.22, -0.45, s);
    camera.rotation.x = THREE.MathUtils.lerp(-0.02, 0.045, s);

    if (woodRibbonRef.current) {
      woodRibbonRef.current.position.y = 0.3 - s * 1.4 + Math.sin(t * 0.28) * 0.09;
      woodRibbonRef.current.rotation.x = s * 0.42 + Math.sin(t * 0.22) * 0.04;
      woodRibbonRef.current.rotation.y = -0.12 + s * 0.38;
      woodRibbonRef.current.rotation.z = s * 0.16 + Math.cos(t * 0.2) * 0.025;
    }

    if (acrylicRibbonRef.current) {
      acrylicRibbonRef.current.position.y = -0.2 + s * 1.55 + Math.cos(t * 0.32) * 0.09;
      acrylicRibbonRef.current.rotation.x = -s * 0.46 + Math.cos(t * 0.24) * 0.04;
      acrylicRibbonRef.current.rotation.y = 0.14 - s * 0.42;
      acrylicRibbonRef.current.rotation.z = -s * 0.18;
    }

    if (foilRibbonRef.current) {
      foilRibbonRef.current.position.y = 0.1 - s * 0.95 + Math.sin(t * 0.36) * 0.08;
      foilRibbonRef.current.rotation.x = s * 0.58;
      foilRibbonRef.current.rotation.y = s * 0.32 + Math.sin(t * 0.25) * 0.05;
      foilRibbonRef.current.rotation.z = -0.08 + s * 0.24;
    }

    if (shavingsGroupRef.current) {
      shavingsGroupRef.current.position.y = -s * 1.8;
      shavingsGroupRef.current.children.forEach((child, idx) => {
        const item = shavings[idx];
        if (!item) return;
        child.rotation.x = item.rot[0] + t * item.speed + s * 2.2;
        child.rotation.y = item.rot[1] + t * item.speed * 0.8 - s * 1.6;
        child.position.y = item.pos[1] + Math.sin(t * 0.45 + idx) * 0.14;
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.44} />
      <directionalLight position={[5.5, 6.5, 6.0]} intensity={1.85} color="#FFF5DC" />
      <pointLight position={[-5.5, -3.0, 3.5]} intensity={0.75} color="#2B6B5E" />
      <pointLight position={[4.5, -2.5, 2.5]} intensity={1.35} color="#E5C158" />
      <pointLight position={[0, 4.5, -4.0]} intensity={1.15} color="#D4AF37" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#FFF5DC"
          scale={[9, 2.2, 1]}
          position={[3, 4.5, 4]}
          rotation={[-0.45, 0.35, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#E5C158"
          scale={[7, 1.8, 1]}
          position={[-4.5, -2, 3.5]}
          rotation={[0, -0.6, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#3A6E63"
          scale={[9, 2.2, 1]}
          position={[0, -4.5, 2]}
          rotation={[Math.PI / 2.4, 0, 0]}
        />
      </Environment>

      {/* Ribbon 1: Ornate Laser-Cut Openwork Wood Lattice */}
      <mesh ref={woodRibbonRef} geometry={geometries.woodGeo} material={woodMat} />

      {/* Ribbon 2: Translucent Glowing Amber-Gold & Dichroic Engraved Acrylic */}
      <mesh ref={acrylicRibbonRef} geometry={geometries.acrylicGeo} material={acrylicMat} />

      {/* Ribbon 3: Polished Twisting Metallic Gold Foil */}
      <mesh ref={foilRibbonRef} geometry={geometries.foilGeo} material={foilMat} />

      {/* Floating Tumbling Golden Curls & Wood Shavings */}
      <group ref={shavingsGroupRef}>
        {shavings.map((item) => (
          <mesh
            key={item.id}
            geometry={geometries.curlGeo}
            material={item.isGold ? curlGoldMat : curlWoodMat}
            position={item.pos}
            rotation={item.rot}
            scale={item.scale}
          />
        ))}
      </group>

      {/* Fine Craft Dust Motes */}
      <Sparkles
        count={48}
        scale={[15, 11, 5]}
        size={1.3}
        speed={0.18}
        opacity={0.28}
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
          'radial-gradient(circle at 20% 18%, rgba(212, 175, 55, 0.11) 0%, transparent 46%)',
          'radial-gradient(circle at 82% 24%, rgba(243, 210, 122, 0.06) 0%, transparent 44%)',
          'radial-gradient(circle at 28% 72%, rgba(16, 51, 45, 0.22) 0%, transparent 55%)',
          'radial-gradient(circle at 74% 78%, rgba(20, 62, 54, 0.16) 0%, transparent 56%)',
          'linear-gradient(155deg, #0B1110 0%, #0F1615 48%, #121B19 78%, #0B1110 100%)',
        ].join(', '),
      }}
    >
      <BgCanvasBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.22, 8.1], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
          }}
        >
          <Suspense fallback={null}>
            <MaterialRibbonsScene scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </Canvas>
      </BgCanvasBoundary>
      {/* Soft center vignette preserves text legibility where ribbons cross behind typography */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(11, 17, 16, 0.50) 0%, rgba(11, 17, 16, 0.18) 60%, transparent 100%)',
        }}
      />
    </div>
  );
}
