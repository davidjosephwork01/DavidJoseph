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
 * Builds front-cover CanvasTexture tailored to product type, binding style (Case/Linen/Paperback),
 * and cover finish (Glossy gold editorial accent vs Matte architectural frame), with live local
 * sample photo compositing when available.
 */
export function createBookCoverTexture({
  productType,
  bindingId,
  finishId,
  sizeLabel,
  onImageLoaded,
}: BookCoverTexOptions): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const isLinen = bindingId === 'linen-wrap';
  const isCase = bindingId === 'case-wrap';
  const isGlossy = finishId === 'glossy';

  const drawFrame = (img: HTMLImageElement | null) => {
    const w = canvas.width;
    const h = canvas.height;

    if (isLinen) {
      // Textured charcoal + grey woven cloth cover matching Hardcover_Book_Corner_in_Charcoal_and_Grey
      ctx.fillStyle = '#2B2D30';
      ctx.fillRect(0, 0, w, h);

      // Subtle cloth cross-grain
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      for (let i = 0; i < w; i += 6) ctx.fillRect(i, 0, 1, h);
      for (let j = 0; j < h; j += 6) ctx.fillRect(0, j, w, 1);

      // Spine cloth contrast band
      ctx.fillStyle = '#3E4146';
      ctx.fillRect(0, 0, 118, h);

      // Debossed rectangular frame
      ctx.strokeStyle = 'rgba(212, 212, 212, 0.28)';
      ctx.lineWidth = 3;
      ctx.strokeRect(156, 120, w - 216, h - 240);

      // Clean foil-stamped title inside frame
      ctx.fillStyle = '#E6E2D8';
      ctx.font = '600 42px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        productType === 'photo-book'
          ? 'FIELD ARCHIVE'
          : productType === 'yearbook'
            ? 'ANNUAL EDITION'
            : 'HARDCOVER EDITION',
        w * 0.56,
        360
      );
      ctx.fillStyle = 'rgba(230,226,216,0.65)';
      ctx.font = '500 22px system-ui, sans-serif';
      ctx.fillText('SMYTH-SEWN LINEN WRAP', w * 0.56, 412);
    } else if (isCase && !img) {
      // Deep charcoal smooth case-wrap aesthetic
      ctx.fillStyle = '#202124';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(54, 0, 3, h);
      ctx.fillStyle = '#E5E5E5';
      ctx.font = '600 44px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(productType.replace('-', ' ').toUpperCase(), w * 0.52, 420);
    } else if (img) {
      drawCoverFit(ctx, img, 0, 0, w, h);
      // Subtle edge shading near spine hinge
      const grad = ctx.createLinearGradient(0, 0, 90, 0);
      grad.addColorStop(0, 'rgba(0,0,0,0.42)');
      grad.addColorStop(0.5, 'rgba(0,0,0,0.12)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 90, h);
    } else {
      // Immediate crisp synchronous dark editorial placeholder while webp decodes
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, isGlossy ? '#121316' : '#242528');
      bgGrad.addColorStop(1, '#18181B');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = isGlossy ? 'rgba(212, 175, 55, 0.55)' : 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 3;
      ctx.strokeRect(72, 86, w - 144, h - 172);

      ctx.fillStyle = isGlossy ? '#E5C158' : '#FAFAFA';
      ctx.font = '600 46px system-ui, sans-serif';
      ctx.textAlign = 'center';
      const title =
        productType === 'photo-book'
          ? 'PHOTO BOOK'
          : productType === 'comic-book'
            ? 'COMIC ISSUE'
            : productType === 'magazine'
              ? 'EDITORIAL'
              : productType === 'yearbook'
                ? 'YEARBOOK'
                : 'DAVID.WORK PRESS';
      ctx.fillText(title, w / 2, h * 0.44);

      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '500 22px system-ui, sans-serif';
      ctx.fillText(sizeLabel.toUpperCase(), w / 2, h * 0.51);
    }

    // French groove shadow line near spine edge on hardcovers & paperbacks
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(42, 0, 4, h);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(46, 0, 2, h);

    // Subtle sheen/band for Matte vs Glossy clarity when user toggles finish
    if (finishId === 'glossy' && !isLinen) {
      const glossBand = ctx.createLinearGradient(0, 0, w, h * 0.65);
      glossBand.addColorStop(0, 'rgba(255,255,255,0.16)');
      glossBand.addColorStop(0.35, 'rgba(255,255,255,0.02)');
      glossBand.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glossBand;
      ctx.fillRect(0, 0, w, h);
    }

    tex.needsUpdate = true;
  };

  drawFrame(null);

  // Pick representative local image matching productType or cover finish
  const sampleSrc = isLinen
    ? null
    : finishId === 'glossy' && productType === 'print-book'
      ? '/assets/aistudio/Glossy_Black_Book_Mockup_with_Gold_Typography_2b154892.webp'
      : finishId === 'matte' && productType === 'print-book'
        ? '/assets/aistudio/Matte_Black_Yellow_Images_Book_Mockup_3bf57769.webp'
        : productType === 'photo-book'
          ? '/assets/aistudio/August_Field_Photo_Books_2ff9f624.webp'
          : productType === 'comic-book'
            ? '/assets/aistudio/Vivid_Open_Comic_Book_Mockup_e37e66f1.webp'
            : '/assets/aistudio/LOR___OWL_Forest_Tales_Book_Cover__1__b632e660.webp';

  if (sampleSrc) {
    loadLocalImage(sampleSrc).then((img) => {
      if (img) {
        drawFrame(img);
        onImageLoaded?.();
      }
    });
  }

  return tex;
}

export interface BookInteriorTexOptions {
  productType: string;
  interiorId: string;
  paperId: string;
  side: 'left' | 'right';
  onImageLoaded?: () => void;
}

/**
 * Builds left/right interior page spread CanvasTextures so opening the 3D book reveals
 * authentic B&W text, monochrome photography, color workbook charts, vivid photo spreads,
 * or multi-panel comic artwork tinted accurately to the chosen Paper Type!
 */
export function createBookInteriorTexture({
  productType,
  interiorId,
  paperId,
  side,
  onImageLoaded,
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
  const effectiveInterior = interiorId || (productType === 'comic-book' || productType === 'photo-book' ? 'prem-color' : 'std-bw');
  const isComic = productType === 'comic-book';

  const drawSpread = (img: HTMLImageElement | null) => {
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = paperBg;
    ctx.fillRect(0, 0, w, h);

    if (img) {
      if (isComic) {
        // Use left or right half of the vivid open comic spread inside margins
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const sx = side === 'left' ? iw * 0.08 : iw * 0.5;
        const sw = iw * 0.42;
        ctx.drawImage(img, sx, ih * 0.08, sw, ih * 0.84, 42, 46, w - 84, h - 92);
      } else if (effectiveInterior === 'prem-color' || effectiveInterior === 'prem-bw') {
        const margin = 56;
        if (side === 'left') {
          // Left page: full-bleed framed photography + clean caption
          drawCoverFit(ctx, img, margin, 90, w - margin * 2, h * 0.64);
          ctx.fillStyle = '#262626';
          ctx.font = '600 22px Georgia, serif';
          ctx.fillText('PLATE I · PRESS PROOF', margin, h * 0.81);
          ctx.fillStyle = '#737373';
          ctx.font = '400 18px system-ui, sans-serif';
          ctx.fillText(
            effectiveInterior === 'prem-bw'
              ? 'High-density monochrome tonal range'
              : 'Full-spectrum CMYK archival reproduction',
            margin,
            h * 0.85
          );
        } else {
          // Right page: half-page photo + crisp editorial text columns
          drawCoverFit(ctx, img, margin, 90, w - margin * 2, h * 0.42);
          ctx.fillStyle = '#171717';
          ctx.font = '600 28px Georgia, serif';
          ctx.fillText('Chapter One · Print Craft', margin, h * 0.59);
          ctx.fillStyle = '#525252';
          for (let row = 0; row < 10; row++) {
            const lineW = row === 9 ? (w - margin * 2) * 0.62 : w - margin * 2;
            ctx.fillRect(margin, h * 0.635 + row * 24, lineW, 6);
          }
        }
      } else if (effectiveInterior === 'std-color') {
        // Communication workbook / infographic aesthetic
        const margin = 60;
        drawCoverFit(ctx, img, margin, 84, w - margin * 2, h * 0.78);
      } else {
        // Standard B&W crisp text document close-up
        const margin = 68;
        drawCoverFit(ctx, img, margin, 84, w - margin * 2, h * 0.8);
      }
    } else {
      // Crisp synchronous fallback typography / layout before image load
      const margin = 68;
      ctx.fillStyle = '#171717';
      ctx.font = '600 30px Georgia, serif';
      ctx.fillText(side === 'left' ? 'CHAPTER I' : 'SPECIFICATION PROOF', margin, 118);

      if (effectiveInterior === 'prem-color' || effectiveInterior === 'std-color') {
        ctx.fillStyle = effectiveInterior === 'prem-color' ? '#2C4A52' : '#D97706';
        ctx.fillRect(margin, 154, w - margin * 2, 340);
      } else if (effectiveInterior === 'prem-bw') {
        ctx.fillStyle = '#262626';
        ctx.fillRect(margin, 154, w - margin * 2, 340);
      }

      const startY = effectiveInterior === 'std-bw' ? 168 : 534;
      ctx.fillStyle = '#333333';
      for (let y = startY; y < h - 110; y += 26) {
        const lineW = y % 130 === 0 ? (w - margin * 2) * 0.65 : w - margin * 2;
        ctx.fillRect(margin, y, lineW, 6);
      }
    }

    // Apply subtle paper tint veil for Cream uncoated stock so even photographic samples show cream paper warmth!
    if (isCream) {
      ctx.fillStyle = 'rgba(236, 218, 182, 0.18)';
      ctx.fillRect(0, 0, w, h);
    }

    // Realistic spine gutter shadow gradient on the inner edge (right edge for left page, left edge for right page)
    const gutterWidth = 96;
    const gx0 = side === 'left' ? w - gutterWidth : 0;
    const gx1 = side === 'left' ? w : gutterWidth;
    const gutterGrad = ctx.createLinearGradient(gx0, 0, gx1, 0);
    if (side === 'left') {
      gutterGrad.addColorStop(0, 'rgba(0,0,0,0)');
      gutterGrad.addColorStop(0.65, 'rgba(0,0,0,0.08)');
      gutterGrad.addColorStop(1, 'rgba(0,0,0,0.34)');
      ctx.fillStyle = gutterGrad;
      ctx.fillRect(w - gutterWidth, 0, gutterWidth, h);
    } else {
      gutterGrad.addColorStop(0, 'rgba(0,0,0,0.34)');
      gutterGrad.addColorStop(0.35, 'rgba(0,0,0,0.08)');
      gutterGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gutterGrad;
      ctx.fillRect(0, 0, gutterWidth, h);
    }

    // Running page footer folio number
    ctx.fillStyle = '#737373';
    ctx.font = '500 18px system-ui, sans-serif';
    ctx.textAlign = side === 'left' ? 'left' : 'right';
    ctx.fillText(side === 'left' ? '14' : '15', side === 'left' ? 68 : w - 68, h - 42);

    tex.needsUpdate = true;
  };

  drawSpread(null);

  const sampleSrc = isComic
    ? '/assets/aistudio/Vivid_Open_Comic_Book_Mockup_e37e66f1.webp'
    : effectiveInterior === 'std-bw'
      ? '/assets/aistudio/Professional_Document_Page_Close-Up_8f5cd5c5.webp'
      : effectiveInterior === 'prem-bw'
        ? '/assets/aistudio/Monochrome_Waterfront_Reflections_4b9edad7.webp'
        : effectiveInterior === 'std-color'
          ? '/assets/aistudio/Communication_Skills_Workbook_Page__1__02b655c6.webp'
          : '/assets/aistudio/Vibrant_Waterfront_Village_Reflection_83ab853f.webp';

  loadLocalImage(sampleSrc).then((img) => {
    if (img) {
      drawSpread(img);
      onImageLoaded?.();
    }
  });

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
