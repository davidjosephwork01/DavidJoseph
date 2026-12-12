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
  const ink = '#141414';
  const bodyInk = '#1F1F1F';
  const ruleInk = '#2E2E2E';

  ctx.textAlign = 'left';

  if (side === 'left') {
    ctx.fillStyle = ink;
    ctx.font = '700 30px Georgia, serif';
    const heading = '1. Introduction';
    ctx.fillText(heading, cx, 106);

    const headingW = ctx.measureText(heading).width;
    ctx.fillStyle = ruleInk;
    ctx.fillRect(cx + headingW + 16, 97, Math.max(40, cw - headingW - 16), 1.5);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 19.5px Georgia, serif';
    const introLines = [
      "In today's fast-paced world, the ability to communicate",
      'information clearly and effectively is more important',
      "than ever. Whether it's a report, a proposal, or a guide, a",
      'well-structured document helps communicate ideas,',
      'share knowledge, and drive action.',
    ];
    introLines.forEach((line, i) => {
      ctx.fillText(line, cx, 162 + i * 31);
    });

    ctx.fillStyle = ink;
    ctx.font = '700 29px Georgia, serif';
    ctx.fillText('2. Key Features', cx, 356);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 19.5px Georgia, serif';
    const keyFeatures = [
      'High-quality printing with sharp text',
      'Professional and clean presentation',
      'Well-organized layout with clear hierarchy',
      'Easy to read and navigate',
    ];
    keyFeatures.forEach((item, i) => {
      const y = 402 + i * 34;
      ctx.beginPath();
      ctx.arc(cx + 12, y - 6, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(item, cx + 30, y);
    });

    ctx.fillStyle = ink;
    ctx.font = '700 29px Georgia, serif';
    ctx.fillText('3. Benefits', cx, 574);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 19.5px Georgia, serif';
    const benefits = [
      'Enhanced clarity and reader engagement',
      'Streamlined communication across teams',
      'Consistent formatting and presentation standards',
      'Time-saving structure for regular updates',
    ];
    benefits.forEach((item, i) => {
      const y = 620 + i * 34;
      ctx.beginPath();
      ctx.arc(cx + 12, y - 6, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(item, cx + 30, y);
    });

    ctx.fillStyle = ink;
    ctx.font = '700 29px Georgia, serif';
    ctx.fillText('4. Conclusion', cx, 794);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 19.5px Georgia, serif';
    const conclusionLines = [
      'A thoughtful, structured document serves as a foundational',
      'tool for effective communication, ensuring every message',
      'reaches its audience with impact and clarity.',
    ];
    conclusionLines.forEach((line, i) => {
      ctx.fillText(line, cx, 842 + i * 31);
    });
  } else {
    ctx.fillStyle = ink;
    ctx.font = '700 30px Georgia, serif';
    const heading = '5. Print Craft';
    ctx.fillText(heading, cx, 106);

    const headingW = ctx.measureText(heading).width;
    ctx.fillStyle = ruleInk;
    ctx.fillRect(cx + headingW + 16, 97, Math.max(40, cw - headingW - 16), 1.5);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 19.5px Georgia, serif';
    const craftLines = [
      'Balanced monochrome ink calibration delivers crisp legibility',
      'across extended manuscripts, manuals, and study editions.',
      'Clean margins keep attention focused directly on the text',
      'while uncoated sheets prevent harsh overhead glare.',
    ];
    craftLines.forEach((line, i) => {
      ctx.fillText(line, cx, 162 + i * 31);
    });

    ctx.fillStyle = ink;
    ctx.font = '700 29px Georgia, serif';
    ctx.fillText('6. Page Standards', cx, 344);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 19.5px Georgia, serif';
    const standards = [
      'Uniform black density from cover to final index',
      'Generous inner gutter spacing for flat readability',
      'Consistent line leading across multi-page chapters',
      'Clean running page numbers anchored at outer footers',
    ];
    standards.forEach((item, i) => {
      const y = 390 + i * 34;
      ctx.beginPath();
      ctx.arc(cx + 12, y - 6, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(item, cx + 30, y);
    });

    ctx.fillStyle = ink;
    ctx.font = '700 29px Georgia, serif';
    ctx.fillText('7. Production Notes', cx, 566);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 19.5px Georgia, serif';
    const notes = [
      'Standard black-and-white interior printing pairs crisp',
      'charcoal ink with smooth archival uncoated paper stock.',
      'Each spread undergoes automated alignment and margin',
      'verification before binding and trimming to final size.',
    ];
    notes.forEach((line, i) => {
      ctx.fillText(line, cx, 616 + i * 31);
    });

    ctx.fillStyle = ruleInk;
    ctx.fillRect(cx, 782, cw, 1);

    ctx.fillStyle = '#404040';
    ctx.font = 'italic 400 18px Georgia, serif';
    ctx.fillText('Designed for clear communication and everyday reading.', cx, 826);
  }
}

function drawStdColorSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number
) {
  const slateBlue = '#6488AC';
  const headingNavy = '#1E293B';
  const bodyInk = '#111827';
  const gridStroke = '#475569';
  const blueCard = '#CFE2F3';
  const amberBubble = '#F6C951';
  const sageGreen = '#9BC462';
  const spiralBlue = '#5F779B';
  const coralHands = '#EB9B7D';

  if (side === 'left') {
    // Centered title & slate-blue divider
    ctx.textAlign = 'center';
    ctx.fillStyle = headingNavy;
    ctx.font = '700 28px system-ui, sans-serif';
    ctx.fillText('Communication Skills', cx + cw * 0.5, 92);

    ctx.fillStyle = slateBlue;
    ctx.fillRect(cx + 16, 114, cw - 32, 1.5);

    // Intro paragraph
    ctx.textAlign = 'left';
    ctx.fillStyle = bodyInk;
    ctx.font = '400 18.5px system-ui, sans-serif';
    const intro = [
      'Effective communication is the key to success in both personal',
      'and professional life. It involves not only speaking clearly but',
      'also listening actively, understanding others, and expressing',
      'your ideas with confidence and respect.',
    ];
    intro.forEach((line, i) => {
      ctx.fillText(line, cx, 166 + i * 28);
    });

    // Crisp 5-Column Weekday Workbook Table
    const tableY = 304;
    const headerH = 50;
    const iconRowH = 166;
    const listRowH = 210;
    const tableH = headerH + iconRowH + listRowH;
    const colW = cw / 5;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx, tableY, cw, tableH);

    // Outer border & horizontal dividers
    ctx.strokeStyle = gridStroke;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(cx, tableY, cw, tableH);

    ctx.beginPath();
    ctx.moveTo(cx, tableY + headerH);
    ctx.lineTo(cx + cw, tableY + headerH);
    ctx.moveTo(cx, tableY + headerH + iconRowH);
    ctx.lineTo(cx + cw, tableY + headerH + iconRowH);
    for (let c = 1; c < 5; c++) {
      ctx.moveTo(cx + c * colW, tableY);
      ctx.lineTo(cx + c * colW, tableY + tableH);
    }
    ctx.stroke();

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    days.forEach((day, idx) => {
      const colX = cx + idx * colW;
      const midX = colX + colW * 0.5;

      // Day header
      ctx.textAlign = 'center';
      ctx.fillStyle = headingNavy;
      ctx.font = 'italic 500 18px Georgia, serif';
      ctx.fillText(day, midX, tableY + 32);

      // Middle icon row
      const iconTop = tableY + headerH;
      if (idx === 0) {
        // Light blue rounded checklist card + 3 yellow burst rays
        ctx.strokeStyle = '#EAB308';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(colX + 10, iconTop + 26);
        ctx.lineTo(colX + 18, iconTop + 34);
        ctx.moveTo(colX + 18, iconTop + 16);
        ctx.lineTo(colX + 22, iconTop + 28);
        ctx.moveTo(colX + 6, iconTop + 40);
        ctx.lineTo(colX + 16, iconTop + 42);
        ctx.stroke();

        ctx.fillStyle = blueCard;
        drawRoundedRect(ctx, colX + 16, iconTop + 36, colW - 28, 78, 8);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#0F172A';
        ctx.font = 'italic 500 11.5px system-ui, sans-serif';
        ctx.fillText('✓  Be Clear', colX + 22, iconTop + 57);
        ctx.fillText('✓  Be Polite', colX + 22, iconTop + 79);
        ctx.fillText('✓  Be Confident', colX + 22, iconTop + 101);
      } else if (idx === 1) {
        // Warm yellow speech bubble + rays
        const bx = midX - 4;
        const by = iconTop + 72;
        ctx.fillStyle = amberBubble;
        drawRoundedRect(ctx, bx - 34, by - 24, 64, 44, 12);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(bx - 16, by + 18);
        ctx.lineTo(bx - 24, by + 31);
        ctx.lineTo(bx - 2, by + 18);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        [-16, -2, 12].forEach((dx) => {
          ctx.beginPath();
          ctx.arc(bx + dx, by - 2, 4, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.strokeStyle = '#EAB308';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(bx + 36, by - 12);
        ctx.lineTo(bx + 46, by - 18);
        ctx.moveTo(bx + 38, by);
        ctx.lineTo(bx + 49, by);
        ctx.moveTo(bx + 36, by + 12);
        ctx.lineTo(bx + 46, by + 18);
        ctx.stroke();
      } else if (idx === 2) {
        // Sage green trio of people + "Listen Actively"
        const gy = iconTop + 56;
        ctx.fillStyle = '#B5D687';
        [-22, 22].forEach((dx) => {
          ctx.beginPath();
          ctx.arc(midX + dx, gy - 10, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(midX + dx, gy + 14, 13, Math.PI, 0);
          ctx.fill();
        });
        ctx.fillStyle = sageGreen;
        ctx.beginPath();
        ctx.arc(midX, gy - 15, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(midX, gy + 14, 16, Math.PI, 0);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = bodyInk;
        ctx.font = '500 14.5px system-ui, sans-serif';
        ctx.fillText('Listen', midX, iconTop + 108);
        ctx.fillText('Actively', midX, iconTop + 126);
      } else if (idx === 3) {
        // Slate spiral notebook with checkmarks
        const nx = midX - 24;
        const ny = iconTop + 32;
        ctx.fillStyle = '#E2ECF7';
        drawRoundedRect(ctx, nx, ny, 50, 72, 6);
        ctx.fill();
        ctx.strokeStyle = spiralBlue;
        ctx.lineWidth = 2;
        ctx.stroke();

        for (let r = 0; r < 4; r++) {
          ctx.beginPath();
          ctx.arc(nx + 10 + r * 10, ny, 3.5, Math.PI, 0);
          ctx.stroke();
        }
        ctx.lineWidth = 2;
        for (let row = 0; row < 4; row++) {
          const ry = ny + 18 + row * 13;
          ctx.strokeStyle = spiralBlue;
          ctx.beginPath();
          ctx.moveTo(nx + 7, ry);
          ctx.lineTo(nx + 10, ry + 3);
          ctx.lineTo(nx + 15, ry - 3);
          ctx.stroke();
          ctx.fillStyle = '#94A3B8';
          ctx.fillRect(nx + 20, ry - 1.5, 22, 3);
        }
      } else {
        // Soft coral handshake + "Review & Reflect"
        const hx = midX;
        const hy = iconTop + 56;
        ctx.fillStyle = coralHands;
        drawRoundedRect(ctx, hx - 22, hy - 14, 30, 20, 6);
        ctx.fill();
        ctx.fillStyle = '#F3B49B';
        drawRoundedRect(ctx, hx - 8, hy - 8, 30, 20, 6);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = bodyInk;
        ctx.font = '500 14.5px system-ui, sans-serif';
        ctx.fillText('Review &', midX, iconTop + 108);
        ctx.fillText('Reflect', midX, iconTop + 126);
      }
    });

    // Bottom bullets row inside the 5 columns
    const columnBullets: string[][][] = [
      [['Prepare your', 'message'], ['Know your', 'audience'], ['Keep it simple']],
      [['Use simple', 'language'], ['Show respect'], ['Pause and', 'reflect']],
      [['Listen more'], ['Ask questions'], ['Give', 'feedback']],
      [['Be', 'empathetic'], ['Stay', 'engaged'], ['Clarify', 'details']],
      [['Review', 'progress'], ['Summarize', 'points'], ['Continuous', 'practice']],
    ];

    ctx.textAlign = 'left';
    ctx.font = '400 12.5px system-ui, sans-serif';
    columnBullets.forEach((colItems, cIdx) => {
      const colX = cx + cIdx * colW + 10;
      let y = tableY + headerH + iconRowH + 28;
      colItems.forEach((lines) => {
        ctx.fillStyle = bodyInk;
        ctx.beginPath();
        ctx.arc(colX + 3, y - 4, 2.2, 0, Math.PI * 2);
        ctx.fill();
        lines.forEach((line, lIdx) => {
          ctx.fillText(line, colX + 11, y + lIdx * 16);
        });
        y += lines.length * 16 + 18;
      });
    });

    // Footer horizontal divider & Key Takeaway
    ctx.fillStyle = '#B8C9DC';
    ctx.fillRect(cx + 16, 774, cw - 32, 1.5);

    ctx.fillStyle = headingNavy;
    ctx.font = '700 20px system-ui, sans-serif';
    ctx.fillText('Key Takeaway', cx, 826);

    ctx.fillStyle = bodyInk;
    ctx.font = '400 18.5px system-ui, sans-serif';
    ctx.fillText('Communication is a two-way street. Practice every day to build', cx, 862);
    ctx.fillText('stronger connections.', cx, 892);
  } else {
    // Companion Right Workbook Page in the exact same soft balanced workbook palette
    ctx.textAlign = 'center';
    ctx.fillStyle = headingNavy;
    ctx.font = '700 26px system-ui, sans-serif';
    ctx.fillText('Weekly Practice & Reflection', cx + cw * 0.5, 92);

    ctx.fillStyle = slateBlue;
    ctx.fillRect(cx + 16, 114, cw - 32, 1.5);

    ctx.textAlign = 'left';
    ctx.fillStyle = bodyInk;
    ctx.font = '400 17.5px system-ui, sans-serif';
    ctx.fillText('Track daily speaking, listening, and collaboration habits across', cx, 162);
    ctx.fillText('each session to turn principles into consistent teamwork.', cx, 189);

    // 3 structured horizontal workbook cards
    const cards = [
      {
        title: '1. Active Listening Focus',
        desc: 'Pause after key points and confirm mutual understanding.',
        badge: sageGreen,
      },
      {
        title: '2. Clear Message Structure',
        desc: 'Lead with your core takeaway and tailor tone to listeners.',
        badge: amberBubble,
      },
      {
        title: '3. Constructive Review',
        desc: 'Summarize agreed action items cleanly after every meeting.',
        badge: coralHands,
      },
    ];

    cards.forEach((card, i) => {
      const cy = 232 + i * 124;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(cx, cy, cw, 106);
      ctx.strokeStyle = gridStroke;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(cx, cy, cw, 106);

      ctx.fillStyle = card.badge;
      ctx.fillRect(cx, cy, 10, 106);

      ctx.fillStyle = headingNavy;
      ctx.font = '700 17px system-ui, sans-serif';
      ctx.fillText(card.title, cx + 26, cy + 36);

      ctx.fillStyle = '#334155';
      ctx.font = '400 15.5px system-ui, sans-serif';
      ctx.fillText(card.desc, cx + 26, cy + 68);
    });

    // Bottom 2-column summary table matching standard workbook tone
    const boxY = 616;
    const halfW = (cw - 18) / 2;
    [
      { heading: 'Weekly Strengths', color: slateBlue, items: ['Clear opening agenda', 'Respectful feedback', 'Active eye contact'] },
      { heading: 'Next Goals', color: sageGreen, items: ['Brief status updates', 'Earlier follow-up notes', 'Balanced speaking time'] },
    ].forEach((col, i) => {
      const bx = cx + i * (halfW + 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(bx, boxY, halfW, 210);
      ctx.strokeStyle = gridStroke;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(bx, boxY, halfW, 210);

      ctx.fillStyle = col.color;
      ctx.fillRect(bx, boxY, halfW, 40);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 15px system-ui, sans-serif';
      ctx.fillText(col.heading, bx + 16, boxY + 26);

      ctx.fillStyle = bodyInk;
      ctx.font = '400 14.5px system-ui, sans-serif';
      col.items.forEach((item, idx) => {
        ctx.fillText(`•  ${item}`, bx + 18, boxY + 78 + idx * 38);
      });
    });

    ctx.fillStyle = '#B8C9DC';
    ctx.fillRect(cx + 16, 854, cw - 32, 1.5);
    ctx.fillStyle = '#475569';
    ctx.font = 'italic 400 15px system-ui, sans-serif';
    ctx.fillText('Workbook Unit 02 · Balanced Standard Color Print Proof', cx, 892);
  }
}

function drawPremBwSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number,
  img?: HTMLImageElement | null
) {
  const obsidian = '#050505';
  const deepInk = '#18181B';
  const slateInk = '#3F3F46';

  ctx.textAlign = 'left';

  if (side === 'left') {
    const frameY = 64;
    const frameH = 820;
    if (img) {
      drawCoverFit(ctx, img, cx, frameY, cw, frameH);
    } else {
      drawWaterfrontScene(ctx, cx, frameY, cw, frameH, false);
    }
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 22px Georgia, serif';
    ctx.fillText('PLATE I  ·  ARCHIVAL MONOCHROME', cx, 922);

    ctx.fillStyle = slateInk;
    ctx.font = '400 15px system-ui, sans-serif';
    ctx.fillText('Deep carbon black density · Razor-sharp highlight separation', cx, 950);
  } else {
    ctx.fillStyle = slateInk;
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.fillText('EDITORIAL PLATE  ·  PREMIUM MONOCHROME', cx, 72);

    const frameY = 92;
    const frameH = 420;
    if (img) {
      drawCoverFit(ctx, img, cx, frameY, cw, frameH);
    } else {
      drawLandscapePlate(ctx, cx, frameY, cw, frameH, false);
    }
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('Chapter One · Print Craft', cx, 560);

    ctx.fillStyle = obsidian;
    ctx.fillRect(cx, 578, 92, 3.5);

    drawTextLines(ctx, cx, 608, cw, 12, 24, deepInk, 0.62);
  }
}

function drawPremColorSpread(
  ctx: CanvasRenderingContext2D,
  side: 'left' | 'right',
  cx: number,
  cw: number,
  img?: HTMLImageElement | null
) {
  const obsidian = '#09090B';
  const deepInk = '#18181B';
  const accentMagenta = '#E11D48';

  ctx.textAlign = 'left';

  if (side === 'left') {
    const frameY = 64;
    const frameH = 820;
    if (img) {
      drawCoverFit(ctx, img, cx, frameY, cw, frameH);
    } else {
      drawWaterfrontScene(ctx, cx, frameY, cw, frameH, true);
    }
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 22px Georgia, serif';
    ctx.fillText('PLATE IV  ·  VIVID CMYK ARCHIVAL', cx, 922);

    ctx.fillStyle = '#3F3F46';
    ctx.font = '400 15px system-ui, sans-serif';
    ctx.fillText('Sharp pigment saturation · Wide-gamut luminous color reproduction', cx, 950);
  } else {
    ctx.fillStyle = '#3F3F46';
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.fillText('VIVID PRESS PROOF  ·  PREMIUM COLOR', cx, 72);

    const frameY = 92;
    const frameH = 420;
    if (img) {
      drawCoverFit(ctx, img, cx, frameY, cw, frameH);
    } else {
      drawLandscapePlate(ctx, cx, frameY, cw, frameH, true);
    }
    ctx.strokeStyle = obsidian;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx, frameY, cw, frameH);

    ctx.fillStyle = obsidian;
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('Vibrant Full-Spectrum Spread', cx, 560);

    ctx.fillStyle = accentMagenta;
    ctx.fillRect(cx, 578, 96, 4);

    drawTextLines(ctx, cx, 608, cw, 12, 24, deepInk, 0.62);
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
 * Premium (sharp high-res archival photographs & deep contrast) and accurate Paper Type warmth.
 */
export function createBookInteriorTexture({
  productType,
  interiorId,
  paperId,
  side,
  onImageLoaded,
}: BookInteriorTexOptions): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1365;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const isCream = paperId === '60-cream';
  const isCoated = paperId === '70-coated' || paperId === '80-coated';
  const paperBg = isCream ? '#F4EFE4' : isCoated ? '#FFFFFF' : '#F7F7F5';
  const effectiveInterior =
    interiorId || (productType === 'comic-book' || productType === 'photo-book' ? 'prem-color' : 'std-bw');
  const isComic = productType === 'comic-book';

  const drawCanvas = (img: HTMLImageElement | null) => {
    const logicalW = 768;
    const logicalH = 1024;
    const scaleX = canvas.width / logicalW;
    const scaleY = canvas.height / logicalH;

    ctx.save();
    ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

    ctx.fillStyle = paperBg;
    ctx.fillRect(0, 0, logicalW, logicalH);

    // Keep page content balanced away from the spine gutter shadow
    const outerMargin = 62;
    const innerMargin = 76;
    const cx = side === 'left' ? outerMargin : innerMargin;
    const cw = logicalW - outerMargin - innerMargin;

    if (isComic) {
      drawComicSpread(ctx, side, cx, cw, logicalH, effectiveInterior);
    } else if (effectiveInterior === 'prem-bw') {
      drawPremBwSpread(ctx, side, cx, cw, img);
    } else if (effectiveInterior === 'std-color') {
      drawStdColorSpread(ctx, side, cx, cw);
    } else if (effectiveInterior === 'prem-color') {
      drawPremColorSpread(ctx, side, cx, cw, img);
    } else {
      drawStdBwSpread(ctx, side, cx, cw);
    }

    // Subtle paper warmth veil when 60# Uncoated Cream is selected
    if (isCream) {
      ctx.fillStyle = 'rgba(236, 218, 182, 0.14)';
      ctx.fillRect(0, 0, logicalW, logicalH);
    }

    // Realistic spine gutter shadow gradient on the inner fold edge
    const gutterWidth = 64;
    const gx0 = side === 'left' ? logicalW - gutterWidth : 0;
    const gx1 = side === 'left' ? logicalW : gutterWidth;
    const gutterGrad = ctx.createLinearGradient(gx0, 0, gx1, 0);
    if (side === 'left') {
      gutterGrad.addColorStop(0, 'rgba(0,0,0,0)');
      gutterGrad.addColorStop(0.68, 'rgba(0,0,0,0.06)');
      gutterGrad.addColorStop(1, 'rgba(0,0,0,0.24)');
      ctx.fillStyle = gutterGrad;
      ctx.fillRect(logicalW - gutterWidth, 0, gutterWidth, logicalH);
    } else {
      gutterGrad.addColorStop(0, 'rgba(0,0,0,0.24)');
      gutterGrad.addColorStop(0.32, 'rgba(0,0,0,0.06)');
      gutterGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gutterGrad;
      ctx.fillRect(0, 0, gutterWidth, logicalH);
    }

    // Running page footer folio number
    ctx.fillStyle = effectiveInterior === 'prem-bw' || effectiveInterior === 'prem-color' ? '#27272A' : '#737373';
    ctx.font = '500 16px system-ui, sans-serif';
    ctx.textAlign = side === 'left' ? 'left' : 'right';
    ctx.fillText(
      side === 'left' ? '14' : '15',
      side === 'left' ? outerMargin : logicalW - outerMargin,
      logicalH - 36
    );

    ctx.restore();
    tex.needsUpdate = true;
  };

  drawCanvas(null);

  if (!isComic && (effectiveInterior === 'prem-color' || effectiveInterior === 'prem-bw')) {
    const sampleSrc =
      effectiveInterior === 'prem-bw'
        ? '/assets/aistudio/Gemini_Generated_Image_4iwnbw4iwnbw4iwn_a3b72f2b.jpeg'
        : '/assets/aistudio/Gemini_Generated_Image_2zdfr22zdfr22zdf_77be61c8.jpeg';

    loadLocalImage(sampleSrc).then((img) => {
      if (img) {
        drawCanvas(img);
        onImageLoaded?.();
      }
    });
  }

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
