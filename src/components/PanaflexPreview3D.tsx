import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Sun } from 'lucide-react';
import { attachStudioEnvironment, isSoftwareRenderer } from './threeUtils';

export interface PanaflexPreview3DProps {
  widthFt?: number;
  heightFt?: number;
  mediaId?: string;
  inkId?: string;
  finishId?: string;
  compact?: boolean;
  className?: string;
}

function createPanaflexGraphicTexture(
  widthFt: number,
  heightFt: number,
  mediaId: string,
  inkId: string,
  finishId: string,
  backlitOn: boolean
): THREE.CanvasTexture {
  const ratio = Math.max(0.28, Math.min(3.5, widthFt / Math.max(0.5, heightFt)));
  const base = 768;
  const cw = ratio >= 1 ? base : Math.round(base * ratio);
  const ch = ratio >= 1 ? Math.round(base / ratio) : base;

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(256, cw);
  canvas.height = Math.max(256, ch);
  const ctx = canvas.getContext('2d')!;

  const w = canvas.width;
  const h = canvas.height;

  const isBacklit = mediaId === 'backlit';
  const isStar = mediaId === 'star-flex';
  const isUv = inkId === 'uv-weatherproof';

  // Rich editorial print background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (isBacklit && backlitOn) {
    bg.addColorStop(0, '#FFF8EB');
    bg.addColorStop(0.55, '#FBE9C8');
    bg.addColorStop(1, '#F3D29B');
  } else if (isStar) {
    bg.addColorStop(0, '#2B2219');
    bg.addColorStop(1, '#473626');
  } else {
    bg.addColorStop(0, '#FAF1E2');
    bg.addColorStop(1, '#EFE0C6');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Architectural diagonal accent band
  const darkTheme = isStar && !(isBacklit && backlitOn);
  ctx.fillStyle = isUv ? '#C86B28' : '#B85D1F';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w, h * 0.56);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Welded hem stitch line indicator when hemming & eyelets is chosen
  const hemInset = Math.max(14, Math.min(w, h) * 0.045);
  if (finishId === 'hemming-eyelets') {
    ctx.strokeStyle = darkTheme ? 'rgba(255,253,249,0.28)' : 'rgba(91,70,50,0.22)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(hemInset, hemInset, w - hemInset * 2, h - hemInset * 2);
    ctx.setLineDash([]);
  } else if (finishId === 'pole-pockets') {
    ctx.fillStyle = darkTheme ? 'rgba(0,0,0,0.25)' : 'rgba(91,70,50,0.12)';
    ctx.fillRect(0, 0, w, hemInset * 1.4);
    ctx.fillRect(0, h - hemInset * 1.4, w, hemInset * 1.4);
  }

  // Crisp commercial banner typography
  const padX = Math.max(28, w * 0.08);
  const titleSize = Math.max(20, Math.min(w * 0.095, h * 0.16));
  const subSize = Math.max(12, Math.min(w * 0.042, h * 0.075));

  ctx.textAlign = 'left';
  ctx.fillStyle = darkTheme ? '#FFFDF9' : '#5B4632';
  ctx.font = `700 ${Math.round(titleSize)}px system-ui, -apple-system, sans-serif`;
  ctx.fillText('GRAND OPENING', padX, h * 0.34);

  ctx.fillStyle = darkTheme ? '#F5D292' : '#C86B28';
  ctx.font = `600 ${Math.round(subSize)}px system-ui, -apple-system, sans-serif`;
  ctx.fillText('LARGE FORMAT VINYL SIGNAGE', padX, h * 0.48);

  // Dimension badge on bottom band
  ctx.fillStyle = '#FFFDF9';
  ctx.font = `600 ${Math.max(12, Math.round(subSize * 0.92))}px system-ui, -apple-system, sans-serif`;
  ctx.fillText(`${widthFt} × ${heightFt} FT  ·  ${isUv ? 'UV WEATHERPROOF' : 'ECO-SOLVENT HD'}`, padX, h * 0.87);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function PanaflexPreview3D({
  widthFt = 8,
  heightFt = 3,
  mediaId = 'frontlit',
  inkId = 'eco-solvent',
  finishId = 'hemming-eyelets',
  compact = false,
  className = '',
}: PanaflexPreview3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [backlitOn, setBacklitOn] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const rebuildRef = useRef<() => void>(() => {});
  const requestRenderRef = useRef<() => void>(() => {});

  const propsRef = useRef({
    widthFt,
    heightFt,
    mediaId,
    inkId,
    finishId,
    backlitOn,
    compact,
  });
  propsRef.current = {
    widthFt,
    heightFt,
    mediaId,
    inkId,
    finishId,
    backlitOn,
    compact,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const softwareGl = isSoftwareRenderer();
    const initW = Math.max(container.clientWidth, 100);
    const initH = Math.max(container.clientHeight, 80);

    const renderer = new THREE.WebGLRenderer({
      antialias: !softwareGl && !compact,
      alpha: true,
      powerPreference: compact ? 'low-power' : 'high-performance',
    });
    renderer.setPixelRatio(
      softwareGl ? 1 : Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2)
    );
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    if (!softwareGl && !compact) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      rebuildRef.current();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const envHandle = attachStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(
      compact ? 32 : 34,
      initW / initH,
      0.1,
      40
    );
    camera.position.set(
      compact ? 0.55 : 0.72,
      compact ? 0.92 : 1.02,
      compact ? 2.45 : 2.68
    );
    camera.lookAt(0, 0.42, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = !compact;
    controls.enableRotate = !compact;
    controls.minDistance = 1.5;
    controls.maxDistance = 4.8;
    controls.minPolarAngle = 0.2;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.target.set(0, 0.42, 0);
    controls.update();

    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4d4d4, 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.3);
    keyLight.position.set(2.4, 3.6, 2.5);
    if (!softwareGl && !compact) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 10;
      const d = 1.9;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.015;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.45);
    rimLight.position.set(-2.4, 1.9, -2.1);
    scene.add(rimLight);

    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const shadowFloor = new THREE.Mesh(shadowGeo, shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const bannerRoot = new THREE.Group();
    bannerRoot.rotation.y = compact ? -0.18 : -0.14;
    scene.add(bannerRoot);

    interface BannerRig {
      root: THREE.Group;
      disposables: Array<{ dispose: () => void }>;
    }

    let rig: BannerRig | null = null;

    const disposeRig = () => {
      if (!rig) return;
      bannerRoot.remove(rig.root);
      rig.disposables.forEach((d) => d.dispose());
      rig = null;
    };

    const buildBanner = () => {
      disposeRig();
      const {
        widthFt: wFt,
        heightFt: hFt,
        mediaId: mId,
        inkId: iId,
        finishId: fId,
        backlitOn: bOn,
      } = propsRef.current;

      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      const safeW = Math.max(1, Math.min(100, wFt || 8));
      const safeH = Math.max(1, Math.min(100, hFt || 3));
      const maxSpan = 1.85;
      const maxDim = Math.max(safeW, safeH);
      let w = (safeW / maxDim) * maxSpan;
      let h = (safeH / maxDim) * maxSpan;
      // Clamp extreme ratios so tiny strips remain clearly inspectable
      if (w < 0.48) w = 0.48;
      if (h < 0.44) h = 0.44;
      if (h > 1.25) {
        const s = 1.25 / h;
        h *= s;
        w *= s;
      }

      const root = new THREE.Group();
      const centerY = h * 0.5 + 0.14;

      const isBacklit = mId === 'backlit';
      const isStar = mId === 'star-flex';
      const isUv = iId === 'uv-weatherproof';

      const frontTex = track(
        createPanaflexGraphicTexture(safeW, safeH, mId, iId, fId, bOn)
      );

      const frontMat = track(
        new THREE.MeshStandardMaterial({
          map: frontTex,
          roughness: isUv ? 0.34 : 0.48,
          metalness: 0.02,
          emissive: isBacklit && bOn ? new THREE.Color(0xfff1d6) : new THREE.Color(0x000000),
          emissiveMap: isBacklit && bOn ? frontTex : null,
          emissiveIntensity: isBacklit && bOn ? 0.42 : 0,
        })
      );

      const backMat = track(
        new THREE.MeshStandardMaterial({
          color: isStar ? 0x1e1f22 : 0xe9e6df,
          roughness: 0.65,
          metalness: 0.04,
        })
      );

      const thickness = isStar ? 0.018 : 0.012;

      // Lightbox cabinet frame when Backlit Flex is active
      if (isBacklit) {
        const frameDepth = 0.11;
        const frameMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x2a2927,
            metalness: 0.6,
            roughness: 0.35,
          })
        );
        const boxGeo = track(new THREE.BoxGeometry(w + 0.06, h + 0.06, frameDepth));
        const boxMesh = new THREE.Mesh(boxGeo, frameMat);
        boxMesh.position.set(0, centerY, -frameDepth * 0.5 - thickness * 0.4);
        boxMesh.castShadow = true;
        boxMesh.receiveShadow = true;
        root.add(boxMesh);
      }

      // Main vinyl sheet
      const sheetGeo = track(new THREE.BoxGeometry(w, h, thickness));
      const sheetMesh = new THREE.Mesh(sheetGeo, [
        backMat,
        backMat,
        backMat,
        backMat,
        frontMat,
        backMat,
      ]);
      sheetMesh.position.set(0, centerY, 0);
      sheetMesh.castShadow = true;
      sheetMesh.receiveShadow = true;
      root.add(sheetMesh);

      // Edge Finishing Geometry
      if (fId === 'hemming-eyelets') {
        const grommetMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xd4a957,
            metalness: 0.85,
            roughness: 0.22,
          })
        );
        const ringGeo = track(new THREE.TorusGeometry(0.022, 0.006, 10, 20));
        const margin = 0.045;
        const topCount = Math.max(2, Math.min(7, Math.round(w / 0.32) + 1));
        const sideCount = Math.max(0, Math.min(3, Math.round(h / 0.38) - 1));
        const positions: Array<[number, number]> = [];

        for (let i = 0; i < topCount; i++) {
          const x = THREE.MathUtils.lerp(-w * 0.5 + margin, w * 0.5 - margin, i / (topCount - 1));
          positions.push([x, centerY + h * 0.5 - margin]);
          positions.push([x, centerY - h * 0.5 + margin]);
        }
        for (let j = 1; j <= sideCount; j++) {
          const y = THREE.MathUtils.lerp(
            centerY - h * 0.5 + margin,
            centerY + h * 0.5 - margin,
            j / (sideCount + 1)
          );
          positions.push([-w * 0.5 + margin, y]);
          positions.push([w * 0.5 - margin, y]);
        }

        const inst = new THREE.InstancedMesh(ringGeo, grommetMat, positions.length);
        const dummy = new THREE.Object3D();
        positions.forEach(([px, py], idx) => {
          dummy.position.set(px, py, thickness * 0.5 + 0.003);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          inst.setMatrixAt(idx, dummy.matrix);
        });
        inst.castShadow = true;
        root.add(inst);
      } else if (fId === 'pole-pockets') {
        const rodMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x9ca3af,
            metalness: 0.78,
            roughness: 0.25,
          })
        );
        const rodGeo = track(new THREE.CylinderGeometry(0.016, 0.016, w + 0.18, 16));
        const topRod = new THREE.Mesh(rodGeo, rodMat);
        topRod.rotation.z = Math.PI / 2;
        topRod.position.set(0, centerY + h * 0.5 - 0.025, 0);
        topRod.castShadow = true;
        root.add(topRod);

        const bottomRod = new THREE.Mesh(rodGeo, rodMat);
        bottomRod.rotation.z = Math.PI / 2;
        bottomRod.position.set(0, centerY - h * 0.5 + 0.025, 0);
        bottomRod.castShadow = true;
        root.add(bottomRod);
      }

      bannerRoot.add(root);
      rig = { root, disposables };
    };

    rebuildRef.current = () => {
      buildBanner();
      requestRender();
    };

    let rafId: number | null = null;
    let destroyed = false;

    const renderLoop = () => {
      if (destroyed) return;
      rafId = null;
      const controlsChanged = controls.update();
      renderer.render(scene, camera);
      if (controlsChanged) {
        if (softwareGl) {
          setTimeout(() => {
            if (!destroyed && rafId === null) {
              rafId = requestAnimationFrame(renderLoop);
            }
          }, 16);
        } else {
          rafId = requestAnimationFrame(renderLoop);
        }
      }
    };

    const requestRender = () => {
      if (destroyed || rafId !== null) return;
      rafId = requestAnimationFrame(renderLoop);
    };
    requestRenderRef.current = requestRender;

    controls.addEventListener('change', requestRender);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(Math.round(entry.contentRect.width), 60);
        const h = Math.max(Math.round(entry.contentRect.height), 60);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    buildBanner();
    requestRender();

    return () => {
      destroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', requestRender);
      controls.dispose();
      disposeRig();
      shadowGeo.dispose();
      shadowMat.dispose();
      envHandle.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  useEffect(() => {
    rebuildRef.current();
  }, [widthFt, heightFt, mediaId, inkId, finishId, backlitOn]);

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      {contextLost ? (
        <div className="w-full h-full flex items-center justify-center bg-[#FBF3E4] text-xs text-[#7A634C]">
          3D Preview Paused
        </div>
      ) : (
        <div
          ref={mountRef}
          className={`w-full h-full ${
            compact ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing touch-none'
          }`}
        />
      )}

      {!compact && (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 bg-[#FFFDF9]/95 border border-[#E8D5B7] text-[11px] font-medium text-[#7A634C] tracking-[-0.01em]">
            Drag to rotate · Scroll to zoom
          </span>

          {mediaId === 'backlit' && (
            <button
              type="button"
              onClick={() => setBacklitOn((prev) => !prev)}
              className="pointer-events-auto inline-flex items-center gap-1.5 h-8 px-3.5 bg-[#C86B28] hover:bg-[#5B4632] text-white text-xs font-medium rounded-full shadow-sm transition-colors cursor-pointer"
            >
              <Sun className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{backlitOn ? 'Backlight On' : 'Backlight Off'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
