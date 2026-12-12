import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;

/**
 * Probes WebGL2 renderer string once and caches whether we are running on a
 * software rasterizer (SwiftShader / llvmpipe / Softpipe) so we can scale
 * pixelRatio, antialias, and shadow costs gracefully without altering scene look.
 */
export function isSoftwareRenderer(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') {
    cachedSoftwareGl = false;
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');
    cachedSoftwareGl = /swiftshader|llvmpipe|softpipe|software/i.test(rendererStr);
    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) loseExt.loseContext();
  } catch {
    cachedSoftwareGl = false;
  }
  return cachedSoftwareGl;
}

export interface StudioEnvHandle {
  dispose: () => void;
}

/**
 * Configures neutral editorial PBR environment lighting via RoomEnvironment + PMREMGenerator.
 */
export function attachStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): StudioEnvHandle {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  const envRT = pmrem.fromScene(roomEnv, 0.04);
  scene.environment = envRT.texture;

  return {
    dispose: () => {
      scene.environment = null;
      envRT.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    },
  };
}

// Simple in-memory image cache so repeated option changes reuse decoded local assets instantly
const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

export function loadLocalImage(src: string): Promise<HTMLImageElement | null> {
  const existing = imageCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    if (typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, promise);
  return promise;
}

export function drawCoverFit(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const scale = Math.max(dw / iw, dh / ih);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = (iw - sw) * 0.5;
  const sy = (ih - sh) * 0.5;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

export interface BookProportions {
  width: number;
  height: number;
}

/**
 * Returns realistic physical book proportions normalized around max side ~ 1.48 world units
 * matching the exact trim ratios in PrintBookConfigurator.
 */
export function getBookDimensions(sizeId: string): BookProportions {
  const rawInches: Record<string, [number, number]> = {
    pocket: [4.25, 6.875],
    novella: [5, 8],
    digest: [5.5, 8.5],
    a5: [5.83, 8.27],
    'us-trade': [6, 9],
    royal: [6.14, 9.21],
    executive: [7, 10],
    'crown-quarto': [7.44, 9.68],
    'small-square': [7.5, 7.5],
    a4: [8.27, 11.69],
    square: [8.5, 8.5],
    'us-letter': [8.5, 11],
    'small-landscape': [9, 7],
    'us-letter-landscape': [11, 8.5],
    'a4-landscape': [11.69, 8.27],
    'comic-standard': [6.625, 10.25],
    'large-portrait': [9, 12],
    custom: [6, 9],
    'custom-magazine': [8.5, 11],
    'custom-yearbook': [8.5, 11],
  };
  const [wIn, hIn] = rawInches[sizeId] ?? [6, 9];
  const maxSide = Math.max(wIn, hIn);
  const targetMax = 1.44;
  return {
    width: (wIn / maxSide) * targetMax,
    height: (hIn / maxSide) * targetMax,
  };
}

export function getCalendarDimensions(sizeId: string): BookProportions {
  const rawInches: Record<string, [number, number]> = {
    'us-letter-landscape': [11, 8.5],
    'square-wall': [12, 12],
    'desk-tent': [8.5, 5.5],
  };
  const [wIn, hIn] = rawInches[sizeId] ?? [11, 8.5];
  const maxSide = Math.max(wIn, hIn);
  const targetMax = 1.48;
  return {
    width: (wIn / maxSide) * targetMax,
    height: (hIn / maxSide) * targetMax,
  };
}

/**
 * Generates crisp striated page-block edge texture (Cream Uncoated, Uncoated White, or Coated)
 */
export function createPaperEdgeTexture(
  paperId: string,
  horizontal: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = horizontal ? 256 : 64;
  canvas.height = horizontal ? 64 : 256;
  const ctx = canvas.getContext('2d')!;

  const isCream = paperId === '60-cream';
  const isCoated = paperId === '70-coated' || paperId === '80-coated';

  ctx.fillStyle = isCream ? '#ECE3D3' : isCoated ? '#F9F9FA' : '#F2F2EF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw crisp layered sheet edge lines
  const lines = 44;
  for (let i = 0; i < lines; i++) {
    const t = i / lines;
    const alpha = isCoated ? 0.045 : 0.08;
    ctx.fillStyle = i % 2 === 0 ? `rgba(20, 18, 15, ${alpha})` : `rgba(255, 255, 255, 0.25)`;
    if (horizontal) {
      ctx.fillRect(0, Math.floor(t * canvas.height), canvas.width, 1);
    } else {
      ctx.fillRect(Math.floor(t * canvas.width), 0, 1, canvas.height);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates fine linen cloth weave bump & albedo map for Linen Wrap hardcovers
 */
export function createLinenWeaveTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);

  for (let y = 0; y < 128; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, y, 128, 1);
  }
  for (let x = 0; x < 128; x += 2) {
    ctx.fillStyle = x % 4 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)';
    ctx.fillRect(x, 0, 1, 128);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.needsUpdate = true;
  return tex;
}

export interface BookCoverTexOptions {
  productType: string;
  bindingId: string;
  finishId: string;
  sizeLabel: string;
  onImageLoaded?: () => void;
}

/**
 * Builds a single clean dark grey front-cover CanvasTexture for the 3D book preview,
 * preserving subtle spine hinge crease and woven texture for Linen Wrap.
 */
export function createBookCoverTexture({
  bindingId,
  finishId,
}: BookCoverTexOptions): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const isLinen = bindingId === 'linen-wrap';
  const isGlossy = finishId === 'glossy';
  const w = canvas.width;
  const h = canvas.height;

  // Single uniform dark grey / charcoal cover tone
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, isGlossy ? '#2B2C2F' : '#323438');
  bgGrad.addColorStop(1, '#26282B');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle woven grain when Linen Wrap is selected
  if (isLinen) {
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let i = 0; i < w; i += 4) ctx.fillRect(i, 0, 1, h);
    for (let j = 0; j < h; j += 4) ctx.fillRect(0, j, w, 1);

    // Subtle charcoal spine band
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, 0, 68, h);
  }

  // Subtle spine hinge shadow & french groove line
  const hingeGrad = ctx.createLinearGradient(0, 0, 56, 0);
  hingeGrad.addColorStop(0, 'rgba(0,0,0,0.28)');
  hingeGrad.addColorStop(0.5, 'rgba(0,0,0,0.08)');
  hingeGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hingeGrad;
  ctx.fillRect(0, 0, 56, h);

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(32, 0, 3, h);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(35, 0, 1, h);

  // Gentle top-left studio highlight reflection when Glossy finish is active
  if (isGlossy && !isLinen) {
    const glossBand = ctx.createLinearGradient(0, 0, w, h * 0.65);
    glossBand.addColorStop(0, 'rgba(255,255,255,0.12)');
    glossBand.addColorStop(0.35, 'rgba(255,255,255,0.02)');
    glossBand.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glossBand;
    ctx.fillRect(0, 0, w, h);
  }

  tex.needsUpdate = true;
  return tex;
}

export interface BookInteriorTexOptions {
  productType: string;
  interiorId: string;
  paperId: string;
  side: 'left' | 'right';
  onImageLoaded?: () => void;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWaterfrontScene(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  vibrant: boolean
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const horizonY = y + Math.round(h * 0.56);

  // Sky backdrop
  const skyGrad = ctx.createLinearGradient(x, y, x, horizonY);
  if (vibrant) {
    skyGrad.addColorStop(0, '#0284C7');
    skyGrad.addColorStop(0.55, '#38BDF8');
    skyGrad.addColorStop(1, '#FDE68A');
  } else {
    skyGrad.addColorStop(0, '#18181B');
    skyGrad.addColorStop(0.6, '#71717A');
    skyGrad.addColorStop(1, '#E4E4E7');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(x, y, w, horizonY - y);

  // Soft cloud bands
  ctx.fillStyle = vibrant ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 255, 255, 0.34)';
  ctx.beginPath();
  ctx.ellipse(x + w * 0.28, y + h * 0.14, w * 0.18, h * 0.045, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w * 0.72, y + h * 0.2, w * 0.22, h * 0.05, 0, 0, Math.PI * 2);
  ctx.fill();

  // Waterfront gabled townhouses
  const houses = [
    { ratioW: 0.14, ratioH: 0.24, cVibrant: '#E11D48', cBw: '#18181B', rVibrant: '#881337', rBw: '#050505' },
    { ratioW: 0.15, ratioH: 0.3, cVibrant: '#F59E0B', cBw: '#D4D4D8', rVibrant: '#9A3412', rBw: '#09090B' },
    { ratioW: 0.14, ratioH: 0.26, cVibrant: '#2563EB', cBw: '#3F3F46', rVibrant: '#1E3A8A', rBw: '#050505' },
    { ratioW: 0.15, ratioH: 0.33, cVibrant: '#059669', cBw: '#A1A1AA', rVibrant: '#064E3B', rBw: '#09090B' },
    { ratioW: 0.14, ratioH: 0.25, cVibrant: '#EA580C', cBw: '#27272A', rVibrant: '#7C2D12', rBw: '#050505' },
    { ratioW: 0.14, ratioH: 0.29, cVibrant: '#7C3AED', cBw: '#E4E4E7', rVibrant: '#4C1D95', rBw: '#09090B' },
    { ratioW: 0.14, ratioH: 0.22, cVibrant: '#0D9488', cBw: '#52525B', rVibrant: '#134E4A', rBw: '#050505' },
  ];

  // Reflected canal backdrop first (horizonY -> y + h)
  const waterGrad = ctx.createLinearGradient(x, horizonY, x, y + h);
  if (vibrant) {
    waterGrad.addColorStop(0, '#0369A1');
    waterGrad.addColorStop(1, '#0F172A');
  } else {
    waterGrad.addColorStop(0, '#52525B');
    waterGrad.addColorStop(1, '#09090B');
  }
  ctx.fillStyle = waterGrad;
  ctx.fillRect(x, horizonY, w, y + h - horizonY);

  let hx = x;
  houses.forEach((house) => {
    const hw = Math.ceil(w * house.ratioW) + 1;
    const hh = Math.round(h * house.ratioH);
    const roofH = Math.round(hh * 0.32);
    const bodyTop = horizonY - hh;

    // House facade
    ctx.fillStyle = vibrant ? house.cVibrant : house.cBw;
    ctx.fillRect(hx, bodyTop + roofH, hw, hh - roofH);

    // Gable roof
    ctx.fillStyle = vibrant ? house.rVibrant : house.rBw;
    ctx.beginPath();
    ctx.moveTo(hx, bodyTop + roofH);
    ctx.lineTo(hx + hw * 0.5, bodyTop);
    ctx.lineTo(hx + hw, bodyTop + roofH);
    ctx.closePath();
    ctx.fill();

    // Window panes (straight aligned grid)
    ctx.fillStyle = vibrant ? '#FEF9C3' : '#FAFAFA';
    const winW = Math.max(8, Math.round(hw * 0.22));
    const winH = Math.max(12, Math.round((hh - roofH) * 0.22));
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        const wx = hx + Math.round(hw * (0.2 + col * 0.38));
        const wy = bodyTop + roofH + Math.round((hh - roofH) * (0.18 + row * 0.36));
        ctx.fillRect(wx, wy, winW, winH);
      }
    }

    // Mirrored reflection in canal
    ctx.save();
    ctx.globalAlpha = vibrant ? 0.55 : 0.45;
    ctx.fillStyle = vibrant ? house.cVibrant : house.cBw;
    ctx.fillRect(hx, horizonY + 8, hw, Math.min(h * 0.34, hh * 0.85));
    ctx.restore();

    hx += hw - 1;
  });

  // Quay wall divider
  ctx.fillStyle = vibrant ? '#1E293B' : '#050505';
  ctx.fillRect(x, horizonY - 4, w, 10);

  // Horizontal water ripples across canal reflections
  for (let ry = horizonY + 18; ry < y + h - 8; ry += 11) {
    const t = (ry - horizonY) / (y + h - horizonY);
    ctx.fillStyle = vibrant
      ? `rgba(255, 248, 220, ${0.32 * (1 - t * 0.5)})`
      : `rgba(255, 255, 255, ${0.28 * (1 - t * 0.5)})`;
    ctx.fillRect(x + ((ry * 17) % 48), ry, w * (0.45 + ((ry % 3) * 0.12)), 2);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(x + ((ry * 23) % 60), ry + 4, w * 0.55, 2);
  }

  ctx.restore();
}

function drawLandscapePlate(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  vibrant: boolean
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const horizonY = y + Math.round(h * 0.62);

  // Sky gradient
  const sky = ctx.createLinearGradient(x, y, x, horizonY);
  if (vibrant) {
    sky.addColorStop(0, '#1D4ED8');
    sky.addColorStop(0.55, '#E11D48');
    sky.addColorStop(1, '#FACC15');
  } else {
    sky.addColorStop(0, '#09090B');
    sky.addColorStop(0.55, '#52525B');
    sky.addColorStop(1, '#E4E4E7');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, horizonY - y);

  // Sun / tonal disc
  ctx.fillStyle = vibrant ? '#FEF08A' : '#FAFAFA';
  ctx.beginPath();
  ctx.arc(x + w * 0.7, horizonY - h * 0.18, h * 0.11, 0, Math.PI * 2);
  ctx.fill();

  // Mountain ridges
  ctx.fillStyle = vibrant ? '#312E81' : '#27272A';
  ctx.beginPath();
  ctx.moveTo(x, horizonY);
  ctx.lineTo(x + w * 0.22, horizonY - h * 0.28);
  ctx.lineTo(x + w * 0.45, horizonY - h * 0.1);
  ctx.lineTo(x + w * 0.68, horizonY - h * 0.34);
  ctx.lineTo(x + w, horizonY - h * 0.08);
  ctx.lineTo(x + w, horizonY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = vibrant ? '#065F46' : '#09090B';
  ctx.beginPath();
  ctx.moveTo(x, horizonY);
  ctx.lineTo(x + w * 0.35, horizonY - h * 0.16);
  ctx.lineTo(x + w * 0.62, horizonY - h * 0.05);
  ctx.lineTo(x + w * 0.88, horizonY - h * 0.21);
  ctx.lineTo(x + w, horizonY);
  ctx.closePath();
  ctx.fill();

  // Lake reflection
  const lake = ctx.createLinearGradient(x, horizonY, x, y + h);
  if (vibrant) {
    lake.addColorStop(0, '#F59E0B');
    lake.addColorStop(0.45, '#BE185D');
    lake.addColorStop(1, '#0F172A');
  } else {
    lake.addColorStop(0, '#A1A1AA');
    lake.addColorStop(0.5, '#27272A');
    lake.addColorStop(1, '#050505');
  }
  ctx.fillStyle = lake;
  ctx.fillRect(x, horizonY, w, y + h - horizonY);

  for (let ry = horizonY + 12; ry < y + h - 8; ry += 10) {
    ctx.fillStyle = vibrant ? 'rgba(254, 240, 138, 0.45)' : 'rgba(255, 255, 255, 0.32)';
    ctx.fillRect(x + w * 0.56 - ((ry % 5) * 10), ry, w * 0.28, 2);
  }

  ctx.restore();
}

function drawTextLines(
  ctx: CanvasRenderingContext2D,
  x: number,
  startY: number,
  w: number,
  rows: number,
  lineGap: number,
  color: string,
  lastWidthRatio = 0.62
) {
  ctx.fillStyle = color;
  for (let i = 0; i < rows; i++) {
    const ratio = i === rows - 1 ? lastWidthRatio : i % 4 === 2 ? 0.94 : 1;
    ctx.fillRect(x, startY + i * lineGap, Math.round(w * ratio), 6);
  }
}

function drawStdBwSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number
) {
  const headColor = '#3B3B40';
  const bodyColor = '#5B5B62';
  const mutedColor = '#8A8A93';
  const ruleColor = '#D4D4D8';

  ctx.textAlign = 'left';
  ctx.fillStyle = mutedColor;
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText(
    side === 'left' ? 'CHAPTER I  ·  STANDARD MONOCHROME' : 'SECTION 02  ·  TYPE & MARGIN GRID',
    cx,
    84
  );

  ctx.fillStyle = ruleColor;
  ctx.fillRect(cx, 100, cw, 1.5);

  if (side === 'left') {
    ctx.fillStyle = headColor;
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('1. Introduction', cx, 152);

    ctx.fillStyle = '#4B4B52';
    ctx.font = '400 17px Georgia, serif';
    ctx.fillText('Clean monochrome ink engineered for comfortable long-form reading.', cx, 186);

    drawTextLines(ctx, cx, 212, cw, 7, 23, bodyColor, 0.72);

    ctx.fillStyle = headColor;
    ctx.font = '700 24px Georgia, serif';
    ctx.fillText('2. Core Specifications', cx, 434);

    const bullets = [
      'Even ink distribution across cream and bright white uncoated paper',
      'Sharp serif and body typography without heavy glare or ink bleed',
      'Consistent tonal density from the opening chapter to the index',
      'Ideal for trade novels, academic workbooks, and reference editions',
    ];
    let by = 474;
    bullets.forEach((label) => {
      ctx.fillStyle = headColor;
      ctx.fillRect(cx + 4, by - 9, 5, 5);
      ctx.fillStyle = '#4B4B52';
      ctx.font = '500 15px system-ui, sans-serif';
      ctx.fillText(label, cx + 22, by);
      drawTextLines(ctx, cx + 22, by + 16, cw - 22, 2, 18, '#71717A', 0.68);
      by += 74;
    });

    // Subtle footer rule
    ctx.fillStyle = ruleColor;
    ctx.fillRect(cx, 854, cw, 1);
    drawTextLines(ctx, cx, 876, cw, 2, 20, '#71717A', 0.52);
  } else {
    ctx.fillStyle = headColor;
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('3. Page Proportion & Grid', cx, 152);

    // Upright rectangular architectural layout diagram (square & clean)
    const boxY = 186;
    const boxH = 340;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.025)';
    ctx.fillRect(cx, boxY, cw, boxH);
    ctx.strokeStyle = '#B4B4BC';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx, boxY, cw, boxH);

    // Inner spread blueprint inside diagram box
    const innerPadX = 64;
    const innerPadY = 44;
    const innerW = cw - innerPadX * 2;
    const innerH = boxH - innerPadY * 2;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx + innerPadX, boxY + innerPadY, innerW, innerH);
    ctx.strokeStyle = '#71717A';
    ctx.strokeRect(cx + innerPadX, boxY + innerPadY, innerW, innerH);

    // Center spine line + column guide rects
    const midX = cx + cw * 0.5;
    ctx.beginPath();
    ctx.moveTo(midX, boxY + innerPadY);
    ctx.lineTo(midX, boxY + innerPadY + innerH);
    ctx.stroke();

    ctx.strokeStyle = '#A1A1AA';
    ctx.strokeRect(cx + innerPadX + 24, boxY + innerPadY + 26, innerW * 0.5 - 48, innerH - 52);
    ctx.strokeRect(midX + 24, boxY + innerPadY + 26, innerW * 0.5 - 48, innerH - 52);

    ctx.fillStyle = mutedColor;
    ctx.font = '500 14px system-ui, sans-serif';
    ctx.fillText('Fig. 1.2 — Balanced standard ink block & outer margin geometry', cx, boxY + boxH + 28);

    ctx.fillStyle = headColor;
    ctx.font = '700 22px Georgia, serif';
    ctx.fillText('Balanced Charcoal Readability', cx, 616);

    drawTextLines(ctx, cx, 646, cw, 11, 24, bodyColor, 0.58);
  }
}

function drawStdColorSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number
) {
  // Decent, calm, balanced standard CMYK palette
  const blue = '#5B86B0';
  const amber = '#C89B4E';
  const sage = '#709665';
  const coral = '#BF7A64';
  const textDark = '#3F3F46';
  const textBody = '#5B5B62';
  const borderLight = '#D4D4D8';

  ctx.textAlign = 'left';
  ctx.fillStyle = '#71717A';
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText(
    side === 'left' ? 'WORKBOOK UNIT 02  ·  STANDARD COLOR' : 'DATA GRAPHICS  ·  BALANCED CMYK',
    cx,
    84
  );
  ctx.fillStyle = borderLight;
  ctx.fillRect(cx, 100, cw, 1.5);

  if (side === 'left') {
    ctx.fillStyle = textDark;
    ctx.font = '700 30px system-ui, sans-serif';
    ctx.fillText('Communication Skills', cx, 152);

    drawTextLines(ctx, cx, 178, cw, 3, 21, textBody, 0.78);

    // 3 upright weekday columns cleanly aligned
    const colGap = 16;
    const colW = (cw - colGap * 2) / 3;
    const gridY = 264;
    const gridH = 382;
    const cols = [
      { title: 'MONDAY', accent: blue, kind: 'check' as const },
      { title: 'TUESDAY', accent: amber, kind: 'chat' as const },
      { title: 'WEDNESDAY', accent: sage, kind: 'team' as const },
    ];

    cols.forEach((col, i) => {
      const x0 = cx + i * (colW + colGap);
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, x0, gridY, colW, gridH, 8);
      ctx.fill();
      ctx.strokeStyle = borderLight;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Column header bar
      ctx.fillStyle = col.accent;
      drawRoundedRect(ctx, x0, gridY, colW, 44, 8);
      ctx.fill();
      ctx.fillRect(x0, gridY + 26, colW, 18);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(col.title, x0 + colW * 0.5, gridY + 28);

      // Upright geometric icon inside cell
      const iconCx = x0 + colW * 0.5;
      const iconCy = gridY + 114;
      if (col.kind === 'check') {
        ctx.fillStyle = col.accent;
        ctx.beginPath();
        ctx.arc(iconCx, iconCy, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(iconCx - 13, iconCy + 1);
        ctx.lineTo(iconCx - 3, iconCy + 11);
        ctx.lineTo(iconCx + 15, iconCy - 10);
        ctx.stroke();
      } else if (col.kind === 'chat') {
        ctx.fillStyle = col.accent;
        drawRoundedRect(ctx, iconCx - 34, iconCy - 24, 46, 32, 8);
        ctx.fill();
        ctx.fillStyle = '#E4C792';
        drawRoundedRect(ctx, iconCx - 10, iconCy - 4, 44, 28, 8);
        ctx.fill();
      } else {
        ctx.fillStyle = col.accent;
        [-22, 0, 22].forEach((dx) => {
          ctx.beginPath();
          ctx.arc(iconCx + dx, iconCy - 12, 9, 0, Math.PI * 2);
          ctx.fill();
          drawRoundedRect(ctx, iconCx + dx - 10, iconCy + 2, 20, 22, 6);
          ctx.fill();
        });
      }

      // Structured content bars inside column
      drawTextLines(ctx, x0 + 18, gridY + 176, colW - 36, 5, 22, '#71717A', 0.65);

      // Colored indicator strip at bottom of column
      ctx.fillStyle = col.accent;
      drawRoundedRect(ctx, x0 + 18, gridY + gridH - 46, colW - 36, 20, 4);
      ctx.fill();
    });

    ctx.textAlign = 'left';
    ctx.fillStyle = textDark;
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.fillText('Key Takeaways', cx, 704);
    drawTextLines(ctx, cx, 732, cw, 6, 23, textBody, 0.6);
  } else {
    ctx.fillStyle = textDark;
    ctx.font = '700 28px system-ui, sans-serif';
    ctx.fillText('Balanced Chart Reproduction', cx, 152);

    // Card 1: Clean upright Bar Chart
    const chartY = 186;
    const chartH = 300;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, cx, chartY, cw, chartH, 8);
    ctx.fill();
    ctx.strokeStyle = borderLight;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Horizontal chart grid lines
    for (let g = 0; g < 4; g++) {
      const gy = chartY + 56 + g * 50;
      ctx.fillStyle = '#EFEFF1';
      ctx.fillRect(cx + 36, gy, cw - 72, 1.5);
    }

    const bars = [
      { h: 120, color: blue, label: 'Q1' },
      { h: 165, color: sage, label: 'Q2' },
      { h: 138, color: amber, label: 'Q3' },
      { h: 185, color: blue, label: 'Q4' },
      { h: 150, color: coral, label: 'Q5' },
      { h: 196, color: sage, label: 'Q6' },
    ];
    const barGap = 24;
    const barW = (cw - 96 - barGap * (bars.length - 1)) / bars.length;
    const baseY = chartY + 236;
    bars.forEach((b, idx) => {
      const bx = cx + 48 + idx * (barW + barGap);
      ctx.fillStyle = b.color;
      drawRoundedRect(ctx, bx, baseY - b.h, barW, b.h, 4);
      ctx.fill();
      ctx.fillStyle = '#71717A';
      ctx.font = '600 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + barW * 0.5, baseY + 24);
    });

    // Lower 2 side-by-side clean cards
    const cardY = 516;
    const cardW = (cw - 18) / 2;
    const cardH = 260;

    // Donut card
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, cx, cardY, cardW, cardH, 8);
    ctx.fill();
    ctx.strokeStyle = borderLight;
    ctx.stroke();

    const dCx = cx + cardW * 0.5;
    const dCy = cardY + 124;
    const slices = [
      { start: 0, end: Math.PI * 0.72, color: blue },
      { start: Math.PI * 0.72, end: Math.PI * 1.35, color: amber },
      { start: Math.PI * 1.35, end: Math.PI * 1.85, color: sage },
      { start: Math.PI * 1.85, end: Math.PI * 2, color: coral },
    ];
    slices.forEach((s) => {
      ctx.beginPath();
      ctx.moveTo(dCx, dCy);
      ctx.arc(dCx, dCy, 66, s.start, s.end);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(dCx, dCy, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = textDark;
    ctx.font = '600 14px system-ui, sans-serif';
    ctx.fillText('Balanced Distribution', dCx, cardY + 226);

    // Checklist card
    const c2X = cx + cardW + 18;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, c2X, cardY, cardW, cardH, 8);
    ctx.fill();
    ctx.strokeStyle = borderLight;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = textDark;
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText('Metric Checklist', c2X + 24, cardY + 38);

    [blue, sage, amber, coral].forEach((dotColor, idx) => {
      const ry = cardY + 76 + idx * 42;
      ctx.fillStyle = dotColor;
      ctx.beginPath();
      ctx.arc(c2X + 32, ry, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = textBody;
      ctx.fillRect(c2X + 52, ry - 4, cardW - 80, 7);
      ctx.fillStyle = '#A1A1AA';
      ctx.fillRect(c2X + 52, ry + 9, (cardW - 80) * 0.65, 5);
    });

    drawTextLines(ctx, cx, 810, cw, 5, 22, textBody, 0.56);
  }
}

function drawPremBwSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number
) {
  const obsidian = '#050505';
  const deepInk = '#18181B';
  const slateInk = '#3F3F46';

  ctx.textAlign = 'left';
  ctx.fillStyle = slateInk;
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText(
    side === 'left' ? 'ARCHIVE PROOF  ·  PREMIUM B&W' : 'EDITORIAL PLATE  ·  HIGH CONTRAST',
    cx,
    78
  );

  if (side === 'left') {
    const frameY = 96;
    const frameH = 576;
    drawWaterfrontScene(ctx, cx, frameY, cw, frameH, false);
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 23px Georgia, serif';
    ctx.fillText('PLATE I  ·  ARCHIVAL MONOCHROME', cx, 722);

    ctx.fillStyle = slateInk;
    ctx.font = '400 16px system-ui, sans-serif';
    ctx.fillText('Deep carbon black density · Razor-sharp highlight separation', cx, 754);

    // 4-step monochrome density calibration strip
    ['#050505', '#27272A', '#71717A', '#D4D4D8'].forEach((hex, idx) => {
      ctx.fillStyle = hex;
      ctx.fillRect(cx + idx * 46, 784, 38, 18);
      ctx.strokeStyle = '#050505';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx + idx * 46, 784, 38, 18);
    });

    drawTextLines(ctx, cx, 834, cw, 3, 22, deepInk, 0.64);
  } else {
    const frameY = 96;
    const frameH = 382;
    drawLandscapePlate(ctx, cx, frameY, cw, frameH, false);
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('Chapter One · Print Craft', cx, 530);

    ctx.fillStyle = obsidian;
    ctx.fillRect(cx, 548, 92, 3.5);

    drawTextLines(ctx, cx, 578, cw, 13, 24, deepInk, 0.6);
  }
}

function drawPremColorSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number
) {
  const obsidian = '#09090B';
  const deepInk = '#18181B';
  const accentMagenta = '#E11D48';

  ctx.textAlign = 'left';
  ctx.fillStyle = '#3F3F46';
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText(
    side === 'left' ? 'GALLERY EDITION  ·  PREMIUM COLOR' : 'VIVID PRESS PROOF  ·  FULL CMYK',
    cx,
    78
  );

  if (side === 'left') {
    const frameY = 96;
    const frameH = 576;
    drawWaterfrontScene(ctx, cx, frameY, cw, frameH, true);
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 23px Georgia, serif';
    ctx.fillText('PLATE IV  ·  VIVID CMYK ARCHIVAL', cx, 722);

    ctx.fillStyle = '#3F3F46';
    ctx.font = '400 16px system-ui, sans-serif';
    ctx.fillText('Sharp pigment saturation · Wide-gamut luminous color reproduction', cx, 754);

    // Vivid CMYK calibration blocks
    ['#0284C7', '#E11D48', '#FACC15', '#09090B'].forEach((hex, idx) => {
      ctx.fillStyle = hex;
      ctx.fillRect(cx + idx * 46, 784, 38, 18);
    });

    drawTextLines(ctx, cx, 834, cw, 3, 22, deepInk, 0.64);
  } else {
    const frameY = 96;
    const frameH = 382;
    drawLandscapePlate(ctx, cx, frameY, cw, frameH, true);
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('Vibrant Full-Spectrum Spread', cx, 530);

    ctx.fillStyle = accentMagenta;
    ctx.fillRect(cx, 548, 96, 4);

    drawTextLines(ctx, cx, 578, cw, 13, 24, deepInk, 0.6);
  }
}

function drawComicSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number,
  h: number,
  mode: string
) {
  const isPrem = mode === 'prem-color' || mode === 'prem-bw';
  const isBw = mode === 'std-bw' || mode === 'prem-bw';

  const frameStroke = isPrem ? '#050505' : '#3F3F46';
  const palette = isBw
    ? isPrem
      ? ['#18181B', '#3F3F46', '#71717A', '#E4E4E7', '#050505']
      : ['#52525B', '#71717A', '#A1A1AA', '#E4E4E7', '#3F3F46']
    : isPrem
      ? ['#0284C7', '#E11D48', '#FACC15', '#7C3AED', '#059669']
      : ['#5B86B0', '#BF7A64', '#C89B4E', '#7B77A8', '#709665'];

  const gutter = 16;
  const topY = 76;
  const totalH = h - 166;
  const row1H = Math.round(totalH * 0.36);
  const row2H = Math.round(totalH * 0.34);
  const row3H = totalH - row1H - row2H - gutter * 2;
  const halfW = (cw - gutter) / 2;

  const panels =
    side === 'left'
      ? [
          { x: cx, y: topY, w: cw, h: row1H, bg: palette[0], motif: 'skyline' as const },
          { x: cx, y: topY + row1H + gutter, w: halfW, h: row2H, bg: palette[1], motif: 'burst' as const },
          { x: cx + halfW + gutter, y: topY + row1H + gutter, w: halfW, h: row2H, bg: palette[2], motif: 'dialogue' as const },
          { x: cx, y: topY + row1H + row2H + gutter * 2, w: cw, h: row3H, bg: palette[3], motif: 'horizon' as const },
        ]
      : [
          { x: cx, y: topY, w: halfW, h: row1H, bg: palette[2], motif: 'dialogue' as const },
          { x: cx + halfW + gutter, y: topY, w: halfW, h: row1H, bg: palette[4], motif: 'skyline' as const },
          { x: cx, y: topY + row1H + gutter, w: cw, h: row2H + 22, bg: palette[1], motif: 'burst' as const },
          { x: cx, y: topY + row1H + row2H + 22 + gutter * 2, w: cw, h: row3H - 22, bg: palette[0], motif: 'horizon' as const },
        ];

  panels.forEach((p) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(p.x, p.y, p.w, p.h);
    ctx.clip();

    ctx.fillStyle = p.bg;
    ctx.fillRect(p.x, p.y, p.w, p.h);

    // Subtle graphic speed/accent rays inside panel
    ctx.fillStyle = isBw ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.18)';
    for (let s = 0; s < 5; s++) {
      ctx.fillRect(p.x + p.w * (0.1 + s * 0.2), p.y, 10, p.h);
    }

    if (p.motif === 'skyline') {
      ctx.fillStyle = isPrem ? '#050505' : '#27272A';
      [0.08, 0.22, 0.39, 0.56, 0.72, 0.85].forEach((rx, idx) => {
        const bw = p.w * 0.13;
        const bh = p.h * (0.42 + ((idx % 3) * 0.16));
        ctx.fillRect(p.x + p.w * rx, p.y + p.h - bh, bw, bh);
      });
    } else if (p.motif === 'burst') {
      const bx = p.x + p.w * 0.5;
      const by = p.y + p.h * 0.5;
      ctx.fillStyle = isBw ? '#FFFFFF' : isPrem ? '#FACC15' : '#E7D59C';
      ctx.beginPath();
      const spikes = 12;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? Math.min(p.w, p.h) * 0.34 : Math.min(p.w, p.h) * 0.18;
        const a = (i / (spikes * 2)) * Math.PI * 2;
        const px = bx + Math.cos(a) * rad;
        const py = by + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = frameStroke;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (p.motif === 'dialogue') {
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, p.x + 22, p.y + 24, p.w * 0.65, 58, 16);
      ctx.fill();
      ctx.strokeStyle = frameStroke;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      drawTextLines(ctx, p.x + 40, p.y + 44, p.w * 0.45, 2, 16, frameStroke, 0.7);
    } else {
      ctx.fillStyle = isBw ? '#FFFFFF' : 'rgba(255,255,255,0.85)';
      ctx.fillRect(p.x + 24, p.y + p.h * 0.62, p.w - 48, 8);
      ctx.fillStyle = frameStroke;
      ctx.fillRect(p.x, p.y + p.h * 0.76, p.w, p.h * 0.24);
    }

    ctx.restore();

    ctx.strokeStyle = frameStroke;
    ctx.lineWidth = isPrem ? 4 : 3;
    ctx.strokeRect(p.x, p.y, p.w, p.h);
  });
}

/**
 * Builds left/right interior page spread CanvasTextures so opening the 3D book reveals
 * crisp, square-aligned printed spreads matching Standard (decent balanced tones) vs
 * Premium (sharp, deep contrast / vibrant color) and accurate Paper Type warmth.
 */
export function createBookInteriorTexture({
  productType,
  interiorId,
  paperId,
  side,
}: BookInteriorTexOptions): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const isCream = paperId === '60-cream';
  const isCoated = paperId === '70-coated' || paperId === '80-coated';
  const paperBg = isCream ? '#F4EFE4' : isCoated ? '#FFFFFF' : '#F7F7F5';
  const effectiveInterior =
    interiorId || (productType === 'comic-book' || productType === 'photo-book' ? 'prem-color' : 'std-bw');
  const isComic = productType === 'comic-book';

  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = paperBg;
  ctx.fillRect(0, 0, w, h);

  // Keep page content balanced away from the spine gutter shadow
  const outerMargin = 62;
  const innerMargin = 76;
  const cx = side === 'left' ? outerMargin : innerMargin;
  const cw = w - outerMargin - innerMargin;

  if (isComic) {
    drawComicSpread(ctx, side, cx, cw, h, effectiveInterior);
  } else if (effectiveInterior === 'prem-bw') {
    drawPremBwSpread(ctx, side, cx, cw);
  } else if (effectiveInterior === 'std-color') {
    drawStdColorSpread(ctx, side, cx, cw);
  } else if (effectiveInterior === 'prem-color') {
    drawPremColorSpread(ctx, side, cx, cw);
  } else {
    drawStdBwSpread(ctx, side, cx, cw);
  }

  // Subtle paper warmth veil when 60# Uncoated Cream is selected
  if (isCream) {
    ctx.fillStyle = 'rgba(236, 218, 182, 0.14)';
    ctx.fillRect(0, 0, w, h);
  }

  // Realistic spine gutter shadow gradient on the inner fold edge
  const gutterWidth = 68;
  const gx0 = side === 'left' ? w - gutterWidth : 0;
  const gx1 = side === 'left' ? w : gutterWidth;
  const gutterGrad = ctx.createLinearGradient(gx0, 0, gx1, 0);
  if (side === 'left') {
    gutterGrad.addColorStop(0, 'rgba(0,0,0,0)');
    gutterGrad.addColorStop(0.68, 'rgba(0,0,0,0.07)');
    gutterGrad.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = gutterGrad;
    ctx.fillRect(w - gutterWidth, 0, gutterWidth, h);
  } else {
    gutterGrad.addColorStop(0, 'rgba(0,0,0,0.28)');
    gutterGrad.addColorStop(0.32, 'rgba(0,0,0,0.07)');
    gutterGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gutterGrad;
    ctx.fillRect(0, 0, gutterWidth, h);
  }

  // Running page footer folio number
  ctx.fillStyle = effectiveInterior === 'prem-bw' || effectiveInterior === 'prem-color' ? '#27272A' : '#737373';
  ctx.font = '500 17px system-ui, sans-serif';
  ctx.textAlign = side === 'left' ? 'left' : 'right';
  ctx.fillText(side === 'left' ? '14' : '15', side === 'left' ? outerMargin : w - outerMargin, h - 42);

  tex.needsUpdate = true;
  return tex;
}

const MONTH_NAMES = [
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
];

/**
 * Generates crisp monthly calendar sheet CanvasTexture with top artwork + crisp 7-column date grid
 */
export function createCalendarMonthTexture(
  monthIndex: number,
  sizeId: string,
  onImageLoaded?: () => void
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = sizeId === 'square-wall' ? 900 : 680;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const monthName = MONTH_NAMES[((monthIndex % 12) + 12) % 12];

  const drawPage = (img: HTMLImageElement | null) => {
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    // Top Wire-O hole strip subtle hint
    const padX = 52;
    const photoH = Math.round(h * 0.43);

    if (img) {
      drawCoverFit(ctx, img, padX, 46, w - padX * 2, photoH);
    } else {
      const grad = ctx.createLinearGradient(padX, 46, w - padX, 46 + photoH);
      grad.addColorStop(0, '#1E293B');
      grad.addColorStop(1, '#334155');
      ctx.fillStyle = grad;
      ctx.fillRect(padX, 46, w - padX * 2, photoH);
    }

    // Month heading bar
    const headerY = 46 + photoH + 46;
    ctx.fillStyle = '#0A0A0A';
    ctx.font = '700 34px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(monthName, padX, headerY);

    ctx.fillStyle = '#737373';
    ctx.font = '500 22px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('2026', w - padX, headerY);

    // Crisp horizontal rule
    ctx.fillStyle = '#E5E5E5';
    ctx.fillRect(padX, headerY + 14, w - padX * 2, 2);

    // Weekday headers + 5x7 date grid
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const gridTop = headerY + 42;
    const gridW = w - padX * 2;
    const colW = gridW / 7;
    const rowH = Math.max(36, (h - gridTop - 36) / 6);

    ctx.font = '600 13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    days.forEach((d, c) => {
      ctx.fillStyle = c === 0 ? '#525252' : '#737373';
      ctx.fillText(d, padX + c * colW + 4, gridTop);
    });

    const startOffset = (monthIndex * 3 + 4) % 7;
    const totalDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][monthIndex % 12];

    ctx.font = '600 17px system-ui, sans-serif';
    for (let day = 1; day <= totalDays; day++) {
      const idx = startOffset + day - 1;
      const col = idx % 7;
      const row = Math.floor(idx / 7);
      const cx = padX + col * colW;
      const cy = gridTop + 26 + row * rowH;

      ctx.strokeStyle = '#F0F0F0';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx, cy - 18, colW - 4, rowH - 6);

      ctx.fillStyle = col === 0 ? '#525252' : '#0A0A0A';
      ctx.fillText(String(day), cx + 8, cy + 4);
    }

    tex.needsUpdate = true;
  };

  drawPage(null);

  const calendarSamples = [
    '/assets/aistudio/Vibrant_Waterfront_Village_Reflection_83ab853f.webp',
    '/assets/aistudio/August_Field_Photo_Books_2ff9f624.webp',
    '/assets/aistudio/LOR___OWL_Forest_Tales_Book_Cover__1__b632e660.webp',
  ];
  loadLocalImage(calendarSamples[monthIndex % calendarSamples.length]).then((img) => {
    if (img) {
      drawPage(img);
      onImageLoaded?.();
    }
  });

  return tex;
}
