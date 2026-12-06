import * as THREE from 'three';

let hbModulePromise = null;
const fontCache = new Map();

async function getHarfBuzz() {
  if (!hbModulePromise) {
    hbModulePromise = import('harfbuzzjs');
  }
  return hbModulePromise;
}

async function loadHarfBuzzFont(ttfUrl) {
  const base = import.meta.env.BASE_URL || '/';
  const resolvedUrl = ttfUrl.startsWith('/') ? `${base}${ttfUrl.slice(1)}` : ttfUrl;

  if (fontCache.has(resolvedUrl)) {
    return fontCache.get(resolvedUrl);
  }

  const promise = (async () => {
    const hb = await getHarfBuzz();
    const res = await fetch(resolvedUrl);
    if (!res.ok) {
      throw new Error(`Failed to fetch font ${resolvedUrl}: ${res.status}`);
    }
    const arrayBuffer = await res.arrayBuffer();
    const blob = new hb.Blob(new Uint8Array(arrayBuffer));
    const face = new hb.Face(blob);
    const font = new hb.Font(face);
    return { hb, blob, face, font, upem: face.upem || 1000 };
  })();

  fontCache.set(resolvedUrl, promise);
  return promise;
}

/**
 * Parses a HarfBuzz SVG path string (Y-up font space) into a THREE.ShapePath.
 */
function svgPathToShapePath(d, offsetX, offsetY, scale) {
  const sp = new THREE.ShapePath();
  if (!d) return sp;

  const tokens = d.match(/[MLQCZmlqcz]|[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/g);
  if (!tokens || tokens.length === 0) return sp;

  let i = 0;
  let cmd = '';

  while (i < tokens.length) {
    const token = tokens[i];
    if (/^[A-Za-z]$/.test(token)) {
      cmd = token;
      i += 1;
      if (cmd === 'Z' || cmd === 'z') {
        if (sp.currentPath) {
          sp.currentPath.closePath();
        }
      }
      continue;
    }

    if (cmd === 'M') {
      const x = offsetX + parseFloat(tokens[i]) * scale;
      const y = offsetY + parseFloat(tokens[i + 1]) * scale;
      sp.moveTo(x, y);
      i += 2;
      cmd = 'L';
    } else if (cmd === 'L') {
      const x = offsetX + parseFloat(tokens[i]) * scale;
      const y = offsetY + parseFloat(tokens[i + 1]) * scale;
      sp.lineTo(x, y);
      i += 2;
    } else if (cmd === 'Q') {
      const cx = offsetX + parseFloat(tokens[i]) * scale;
      const cy = offsetY + parseFloat(tokens[i + 1]) * scale;
      const x = offsetX + parseFloat(tokens[i + 2]) * scale;
      const y = offsetY + parseFloat(tokens[i + 3]) * scale;
      sp.quadraticCurveTo(cx, cy, x, y);
      i += 4;
    } else if (cmd === 'C') {
      const c1x = offsetX + parseFloat(tokens[i]) * scale;
      const c1y = offsetY + parseFloat(tokens[i + 1]) * scale;
      const c2x = offsetX + parseFloat(tokens[i + 2]) * scale;
      const c2y = offsetY + parseFloat(tokens[i + 3]) * scale;
      const x = offsetX + parseFloat(tokens[i + 4]) * scale;
      const y = offsetY + parseFloat(tokens[i + 5]) * scale;
      sp.bezierCurveTo(c1x, c1y, c2x, c2y, x, y);
      i += 6;
    } else {
      i += 1;
    }
  }

  return sp;
}

/**
 * Splits text into Devanagari vs general runs so Hindi input never renders fallback boxes
 * even when a Latin script font is currently selected.
 */
function splitScriptRuns(text, primaryTtfUrl) {
  const devanagariUrl = '/fonts/noto-devanagari.ttf';
  const runs = [];
  let currentRun = '';
  let currentIsDevanagari = null;

  for (const ch of text) {
    const code = ch.codePointAt(0);
    const isDeva = code >= 0x0900 && code <= 0x097f;
    if (currentIsDevanagari === null) {
      currentIsDevanagari = isDeva;
      currentRun = ch;
    } else if (isDeva === currentIsDevanagari || ch === ' ') {
      currentRun += ch;
    } else {
      runs.push({
        text: currentRun,
        ttfUrl: currentIsDevanagari ? devanagariUrl : primaryTtfUrl,
      });
      currentIsDevanagari = isDeva;
      currentRun = ch;
    }
  }

  if (currentRun.length > 0) {
    runs.push({
      text: currentRun,
      ttfUrl: currentIsDevanagari ? devanagariUrl : primaryTtfUrl,
    });
  }

  return runs;
}

/**
 * Shapes text into raw THREE.Shape[] and computes its bounding box.
 */
async function shapeTextRuns(cleanText, primaryTtfUrl) {
  const runs = splitScriptRuns(cleanText, primaryTtfUrl);
  const allShapes = [];
  let cursorX = 0;
  let cursorY = 0;

  for (const run of runs) {
    const { hb, font, upem } = await loadHarfBuzzFont(run.ttfUrl);
    const scale = 1 / upem;

    const buffer = new hb.Buffer();
    buffer.addText(run.text);
    buffer.guessSegmentProperties();
    hb.shape(font, buffer);

    const infos = buffer.getGlyphInfos();
    const positions = buffer.getGlyphPositions();

    for (let i = 0; i < infos.length; i++) {
      const gid = infos[i].codepoint;
      const pos = positions[i];
      const pathStr = font.glyphToPath(gid);

      if (pathStr) {
        const gx = cursorX + pos.xOffset * scale;
        const gy = cursorY + pos.yOffset * scale;
        const sp = svgPathToShapePath(pathStr, gx, gy, scale);
        const shapes = sp.toShapes(false);
        for (const sh of shapes) {
          if (sh.curves && sh.curves.length > 0) {
            allShapes.push(sh);
          }
        }
      }

      cursorX += pos.xAdvance * scale;
      cursorY += pos.yAdvance * scale;
    }
  }

  if (allShapes.length === 0) return null;

  const rawGeo = new THREE.ExtrudeGeometry(allShapes, {
    depth: 1,
    bevelEnabled: false,
    curveSegments: 10,
  });
  rawGeo.computeBoundingBox();
  const bbox = rawGeo.boundingBox.clone();
  rawGeo.dispose();

  return {
    allShapes,
    rawWidth: Math.max(0.01, bbox.max.x - bbox.min.x),
    rawHeight: Math.max(0.01, bbox.max.y - bbox.min.y),
    centerX: (bbox.min.x + bbox.max.x) / 2,
    centerY: (bbox.min.y + bbox.max.y) / 2,
  };
}

/**
 * Generates normalized, centered 3D extruded acrylic geometries (front body + rear mirror backing)
 * for any text + font + width configuration.
 */
export async function build3DTextGeometries({ text, fontConfig, widthInches }) {
  const cleanText = (text || '').trim() || 'Aarohi';
  const shaped = await shapeTextRuns(cleanText, fontConfig.ttfUrl);
  if (!shaped) return null;

  const { allShapes, rawWidth, rawHeight, centerX, centerY } = shaped;

  // Target width scales visually from 4" -> 16", while keeping tall scripts safely inside viewport
  const widthRatio = (widthInches - 4) / 12; // 0..1
  const targetMaxWidth = 2.45 + widthRatio * 1.85; // 2.45 .. 4.30
  const targetMaxHeight = 1.65;

  const uniformScale = Math.min(targetMaxWidth / rawWidth, targetMaxHeight / rawHeight);

  // Proportional 3mm acrylic thickness relative to physical widthInches
  // Smaller widths (4") look proportionally thicker in 3mm acrylic than 16" pieces
  const physicalWidthWorld = rawWidth * uniformScale;
  const thicknessInWorld = Math.max(
    0.075,
    Math.min(0.185, (0.118 / (widthInches / 8)) * (physicalWidthWorld / 3.2))
  );

  // Transform shapes into normalized centered coordinates before extruding
  // so bevelThickness & bevelSize are in crisp world units!
  const centeredShapes = allShapes.map((sh) => transformShape(sh, centerX, centerY, uniformScale));

  const frontGeo = new THREE.ExtrudeGeometry(centeredShapes, {
    depth: thicknessInWorld,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.009,
    bevelSegments: 3,
    curveSegments: 14,
  });
  // Center along Z so rotation pivots cleanly through the acrylic center of mass
  frontGeo.translate(0, 0, -thicknessInWorld / 2);
  frontGeo.computeVertexNormals();

  // Rear protective mirror-backing plate (visible when user orbits 180° to inspect the back)
  const backThickness = 0.014;
  const backGeo = new THREE.ExtrudeGeometry(centeredShapes, {
    depth: backThickness,
    bevelEnabled: false,
    curveSegments: 12,
  });
  backGeo.translate(0, 0, -thicknessInWorld / 2 - backThickness - 0.002);
  backGeo.computeVertexNormals();

  frontGeo.computeBoundingBox();
  const finalBox = frontGeo.boundingBox;
  const worldWidth = finalBox.max.x - finalBox.min.x;
  const worldHeight = finalBox.max.y - finalBox.min.y;

  return {
    frontGeo,
    backGeo,
    worldWidth,
    worldHeight,
    thicknessInWorld,
  };
}

/**
 * Generates a single centered 3D extruded label geometry scaled to targetHeight
 * (used for Roman numerals XII, III, VI, IX and ARTIFYCRAFT dial engraving).
 */
export async function build3DLabelGeometry({
  text,
  ttfUrl = '/fonts/cinzel.ttf',
  targetHeight = 0.24,
  depth = 0.065,
  bevel = true,
}) {
  const shaped = await shapeTextRuns(text, ttfUrl);
  if (!shaped) return null;

  const { allShapes, rawHeight, centerX, centerY } = shaped;
  const s = targetHeight / rawHeight;
  const centeredShapes = allShapes.map((sh) => transformShape(sh, centerX, centerY, s));

  const geo = new THREE.ExtrudeGeometry(centeredShapes, {
    depth,
    bevelEnabled: bevel,
    bevelThickness: bevel ? 0.006 : 0,
    bevelSize: bevel ? 0.004 : 0,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.computeVertexNormals();
  return geo;
}

function transformCurve(curve, cx, cy, s) {
  if (curve.isLineCurve) {
    return new THREE.LineCurve(
      new THREE.Vector2((curve.v1.x - cx) * s, (curve.v1.y - cy) * s),
      new THREE.Vector2((curve.v2.x - cx) * s, (curve.v2.y - cy) * s)
    );
  }
  if (curve.isQuadraticBezierCurve) {
    return new THREE.QuadraticBezierCurve(
      new THREE.Vector2((curve.v0.x - cx) * s, (curve.v0.y - cy) * s),
      new THREE.Vector2((curve.v1.x - cx) * s, (curve.v1.y - cy) * s),
      new THREE.Vector2((curve.v2.x - cx) * s, (curve.v2.y - cy) * s)
    );
  }
  if (curve.isCubicBezierCurve) {
    return new THREE.CubicBezierCurve(
      new THREE.Vector2((curve.v0.x - cx) * s, (curve.v0.y - cy) * s),
      new THREE.Vector2((curve.v1.x - cx) * s, (curve.v1.y - cy) * s),
      new THREE.Vector2((curve.v2.x - cx) * s, (curve.v2.y - cy) * s),
      new THREE.Vector2((curve.v3.x - cx) * s, (curve.v3.y - cy) * s)
    );
  }
  return curve;
}

function transformPath(path, cx, cy, s) {
  const next = new THREE.Path();
  next.curves = path.curves.map((c) => transformCurve(c, cx, cy, s));
  if (path.currentPoint) {
    next.currentPoint.set((path.currentPoint.x - cx) * s, (path.currentPoint.y - cy) * s);
  }
  return next;
}

function transformShape(shape, cx, cy, s) {
  const next = new THREE.Shape();
  next.curves = shape.curves.map((c) => transformCurve(c, cx, cy, s));
  if (shape.currentPoint) {
    next.currentPoint.set((shape.currentPoint.x - cx) * s, (shape.currentPoint.y - cy) * s);
  }
  next.holes = shape.holes.map((h) => transformPath(h, cx, cy, s));
  return next;
}
