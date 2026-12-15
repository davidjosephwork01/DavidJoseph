import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCw } from 'lucide-react';
import { attachStudioEnvironment, isSoftwareRenderer } from './threeUtils';

export interface IdCardPreview3DProps {
  formatId?: string;
  sidesId?: string;
  materialId?: string;
  finishId?: string;
  attachmentId?: string;
  compact?: boolean;
  className?: string;
}

function getBadgeProportions(formatId: string): { w: number; h: number } {
  const dims: Record<string, [number, number]> = {
    'cr80-horizontal': [3.375, 2.125],
    'cr80-vertical': [2.125, 3.375],
    'event-pass': [3.0, 4.0],
  };
  const [rw, rh] = dims[formatId] ?? [2.125, 3.375];
  const maxDim = Math.max(rw, rh);
  const target = 1.32;
  return {
    w: (rw / maxDim) * target,
    h: (rh / maxDim) * target,
  };
}

function createRoundedBadgeShape(
  w: number,
  h: number,
  radius: number,
  withSlotPunch: boolean
): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w * 0.5;
  const hh = h * 0.5;
  const r = Math.min(radius, hw * 0.35, hh * 0.35);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  if (withSlotPunch) {
    const slotW = Math.min(0.24, w * 0.24);
    const slotH = 0.045;
    const sy = hh - 0.095;
    const hr = slotH * 0.5;
    const hole = new THREE.Path();
    hole.moveTo(-slotW * 0.5 + hr, sy - hr);
    hole.lineTo(slotW * 0.5 - hr, sy - hr);
    hole.absarc(slotW * 0.5 - hr, sy, hr, -Math.PI / 2, Math.PI / 2, false);
    hole.lineTo(-slotW * 0.5 + hr, sy + hr);
    hole.absarc(-slotW * 0.5 + hr, sy, hr, Math.PI / 2, (Math.PI * 3) / 2, false);
    shape.holes.push(hole);
  }

  return shape;
}

function createBadgeTexture(
  side: 'front' | 'back',
  formatId: string,
  materialId: string,
  finishId: string,
  sidesId: string
): THREE.CanvasTexture {
  const isVertical = formatId !== 'cr80-horizontal';
  const canvas = document.createElement('canvas');
  canvas.width = isVertical ? 540 : 840;
  canvas.height = isVertical ? 840 : 540;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;

  const isRfid = materialId === 'rfid-pvc';
  const hasQr = finishId === 'qr-variable';

  if (side === 'back' && sidesId === 'single') {
    ctx.fillStyle = '#F7F5F0';
    ctx.fillRect(0, 0, w, h);
    if (isRfid) {
      ctx.fillStyle = '#7A634C';
      ctx.font = '500 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('RFID / SMART CHIP CORE', w * 0.5, h * 0.5);
    }
  } else if (side === 'front') {
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, w, h);

    // Top corporate header bar
    const barH = isVertical ? 175 : 120;
    ctx.fillStyle = '#5B4632';
    ctx.fillRect(0, 0, w, barH);

    ctx.fillStyle = '#C86B28';
    ctx.fillRect(0, barH, w, 10);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFDF9';
    ctx.font = `700 ${isVertical ? 26 : 24}px system-ui, sans-serif`;
    ctx.fillText('APEX INSTITUTE', w * 0.5, barH * 0.68);

    if (isVertical) {
      // Portrait photo block
      const photoSize = 210;
      const px = (w - photoSize) * 0.5;
      const py = barH + 54;
      ctx.fillStyle = '#EFE3CF';
      ctx.fillRect(px, py, photoSize, photoSize);
      ctx.strokeStyle = '#DEC7A3';
      ctx.lineWidth = 3;
      ctx.strokeRect(px, py, photoSize, photoSize);

      // Minimalist silhouette
      ctx.fillStyle = '#A88E72';
      ctx.beginPath();
      ctx.arc(w * 0.5, py + 82, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(w * 0.5, py + 195, 70, Math.PI, 0);
      ctx.fill();

      // Staff details
      ctx.fillStyle = '#3A2C1E';
      ctx.font = '700 32px system-ui, sans-serif';
      ctx.fillText('A. SHARMA', w * 0.5, py + photoSize + 64);

      ctx.fillStyle = '#C86B28';
      ctx.font = '600 20px system-ui, sans-serif';
      ctx.fillText('SENIOR DESIGN LEAD', w * 0.5, py + photoSize + 100);

      ctx.fillStyle = '#7A634C';
      ctx.font = '500 18px monospace';
      ctx.fillText('ID: EMP-2048-DW', w * 0.5, py + photoSize + 148);
    } else {
      // Horizontal photo + details
      const photoW = 190;
      const photoH = 230;
      const px = 54;
      const py = barH + 58;
      ctx.fillStyle = '#EFE3CF';
      ctx.fillRect(px, py, photoW, photoH);
      ctx.strokeStyle = '#DEC7A3';
      ctx.lineWidth = 3;
      ctx.strokeRect(px, py, photoW, photoH);

      ctx.fillStyle = '#A88E72';
      ctx.beginPath();
      ctx.arc(px + photoW * 0.5, py + 86, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + photoW * 0.5, py + 205, 64, Math.PI, 0);
      ctx.fill();

      const tx = px + photoW + 46;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#3A2C1E';
      ctx.font = '700 34px system-ui, sans-serif';
      ctx.fillText('A. SHARMA', tx, py + 62);

      ctx.fillStyle = '#C86B28';
      ctx.font = '600 20px system-ui, sans-serif';
      ctx.fillText('SENIOR DESIGN LEAD', tx, py + 100);

      ctx.fillStyle = '#7A634C';
      ctx.font = '500 19px monospace';
      ctx.fillText('ID: EMP-2048-DW', tx, py + 156);
      ctx.fillText(isRfid ? 'ACCESS: RFID ENABLED' : 'VALID: 2026 — 2027', tx, py + 190);
    }

    // Bottom barcode strip
    const codeY = h - 78;
    ctx.fillStyle = '#1E1B18';
    for (let x = 64; x < w - 64; x += 9) {
      const barW = (x * 7) % 5 === 0 ? 5 : 2;
      ctx.fillRect(x, codeY, barW, 34);
    }
  } else {
    // Back side with QR / Variable data + return notice
    ctx.fillStyle = '#FBF3E4';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#5B4632';
    ctx.fillRect(0, 48, w, 54);

    // Draw clean deterministic QR block
    const qrSize = hasQr ? 180 : 140;
    const qx = (w - qrSize) * 0.5;
    const qy = isVertical ? 185 : 145;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(qx - 14, qy - 14, qrSize + 28, qrSize + 28);
    ctx.strokeStyle = '#DEC7A3';
    ctx.lineWidth = 2;
    ctx.strokeRect(qx - 14, qy - 14, qrSize + 28, qrSize + 28);

    const cells = 11;
    const cell = qrSize / cells;
    ctx.fillStyle = '#2A221B';
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const isFinder =
          (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
        const pseudo = (r * 13 + c * 7 + (hasQr ? 3 : 1)) % 3 === 0;
        if (isFinder || pseudo) {
          ctx.fillRect(qx + c * cell, qy + r * cell, cell - 1, cell - 1);
        }
      }
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#5B4632';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText(
      hasQr ? 'SCAN FOR LIVE VERIFICATION' : 'AUTHORIZED PERSONNEL ONLY',
      w * 0.5,
      qy + qrSize + 58
    );

    ctx.fillStyle = '#7A634C';
    ctx.font = '400 15px system-ui, sans-serif';
    ctx.fillText('If found, please return to administrative desk.', w * 0.5, h - 54);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function IdCardPreview3D({
  formatId = 'cr80-vertical',
  sidesId = 'double',
  materialId = 'pvc-800',
  finishId = 'glossy',
  attachmentId = 'ribbon-hook',
  compact = false,
  className = '',
}: IdCardPreview3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [showBack, setShowBack] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const flipTargetRef = useRef(0);
  const flipCurrentRef = useRef(0);
  const rebuildRef = useRef<() => void>(() => {});
  const requestRenderRef = useRef<() => void>(() => {});

  const propsRef = useRef({
    formatId,
    sidesId,
    materialId,
    finishId,
    attachmentId,
    compact,
  });
  propsRef.current = {
    formatId,
    sidesId,
    materialId,
    finishId,
    attachmentId,
    compact,
  };

  useEffect(() => {
    flipTargetRef.current = showBack ? Math.PI : 0;
    requestRenderRef.current();
  }, [showBack]);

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
    renderer.toneMappingExposure = 1.04;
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
      compact ? 0.45 : 0.62,
      compact ? 0.92 : 1.05,
      compact ? 2.15 : 2.38
    );
    camera.lookAt(0, 0.45, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = !compact;
    controls.enableRotate = !compact;
    controls.minDistance = 1.4;
    controls.maxDistance = 4.4;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.target.set(0, 0.45, 0);
    controls.update();

    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4d4d4, 0.68);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.35);
    keyLight.position.set(2.2, 3.6, 2.4);
    if (!softwareGl && !compact) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 10;
      const d = 1.7;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.015;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.45);
    rimLight.position.set(-2.3, 1.8, -2.0);
    scene.add(rimLight);

    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const shadowFloor = new THREE.Mesh(shadowGeo, shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const badgeRoot = new THREE.Group();
    badgeRoot.rotation.y = compact ? -0.2 : -0.15;
    scene.add(badgeRoot);

    interface BadgeRig {
      root: THREE.Group;
      spinPivot: THREE.Group;
      disposables: Array<{ dispose: () => void }>;
    }

    let rig: BadgeRig | null = null;

    const disposeRig = () => {
      if (!rig) return;
      badgeRoot.remove(rig.root);
      rig.disposables.forEach((d) => d.dispose());
      rig = null;
    };

    const buildBadge = () => {
      disposeRig();
      const {
        formatId: foId,
        sidesId: siId,
        materialId: mId,
        finishId: fiId,
        attachmentId: aId,
      } = propsRef.current;

      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      const { w, h } = getBadgeProportions(foId);
      const isHolder = aId === 'acrylic-holder';
      const hasRibbon = aId === 'ribbon-hook';
      const isGlossy = fiId === 'glossy';
      const cardDepth = mId === 'laminated-pouch' ? 0.015 : 0.024;

      const root = new THREE.Group();
      const spinPivot = new THREE.Group();
      spinPivot.position.set(0, h * 0.5 + 0.12, 0);
      spinPivot.rotation.y = flipCurrentRef.current;
      root.add(spinPivot);

      const badgeShape = createRoundedBadgeShape(w, h, 0.075, !isHolder);
      const bodyGeo = track(
        new THREE.ExtrudeGeometry(badgeShape, {
          depth: cardDepth,
          bevelEnabled: true,
          bevelSegments: 2,
          steps: 1,
          bevelSize: 0.003,
          bevelThickness: 0.003,
          curveSegments: 10,
        })
      );
      bodyGeo.translate(0, 0, -cardDepth * 0.5);

      const coreColor = mId === 'rfid-pvc' ? 0xe5ddd0 : 0xf4f4f2;
      const coreMat = track(
        new THREE.MeshStandardMaterial({
          color: coreColor,
          roughness: 0.45,
        })
      );
      const bodyMesh = new THREE.Mesh(bodyGeo, coreMat);
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      spinPivot.add(bodyMesh);

      const frontTex = track(createBadgeTexture('front', foId, mId, fiId, siId));
      const backTex = track(createBadgeTexture('back', foId, mId, fiId, siId));

      const faceGeo = track(new THREE.ShapeGeometry(badgeShape, 10));
      const posAttr = faceGeo.attributes.position;
      const uvs = new Float32Array(posAttr.count * 2);
      for (let i = 0; i < posAttr.count; i++) {
        uvs[i * 2] = (posAttr.getX(i) + w * 0.5) / w;
        uvs[i * 2 + 1] = (posAttr.getY(i) + h * 0.5) / h;
      }
      faceGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

      const roughness = isGlossy ? 0.16 : 0.58;
      const frontMat = track(
        new THREE.MeshStandardMaterial({
          map: frontTex,
          roughness,
          metalness: 0.03,
        })
      );
      const backMat = track(
        new THREE.MeshStandardMaterial({
          map: backTex,
          roughness,
          metalness: 0.03,
        })
      );

      const frontFace = new THREE.Mesh(faceGeo, frontMat);
      frontFace.position.z = cardDepth * 0.5 + 0.004;
      spinPivot.add(frontFace);

      const backFace = new THREE.Mesh(faceGeo, backMat);
      backFace.rotation.y = Math.PI;
      backFace.position.z = -cardDepth * 0.5 - 0.004;
      spinPivot.add(backFace);

      // Clear Acrylic Holder frame when selected
      if (isHolder) {
        const holderShape = createRoundedBadgeShape(w + 0.09, h + 0.11, 0.09, true);
        const holderGeo = track(
          new THREE.ExtrudeGeometry(holderShape, {
            depth: cardDepth + 0.025,
            bevelEnabled: false,
            curveSegments: 10,
          })
        );
        holderGeo.translate(0, 0, -(cardDepth + 0.025) * 0.5);
        const holderMat = track(
          new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.28,
            roughness: 0.12,
            metalness: 0.05,
            depthWrite: false,
          })
        );
        const holderMesh = new THREE.Mesh(holderGeo, holderMat);
        spinPivot.add(holderMesh);
      }

      // Metal Swivel Hook & Woven Lanyard Ribbon
      if (hasRibbon || isHolder) {
        const chromeMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xd4d7dd,
            metalness: 0.88,
            roughness: 0.18,
          })
        );
        const ringGeo = track(new THREE.TorusGeometry(0.038, 0.009, 10, 20));
        const ringMesh = new THREE.Mesh(ringGeo, chromeMat);
        ringMesh.position.set(0, h * 0.5 + 0.015, 0);
        ringMesh.rotation.y = Math.PI / 2;
        spinPivot.add(ringMesh);

        const claspGeo = track(new THREE.BoxGeometry(0.08, 0.09, 0.025));
        const claspMesh = new THREE.Mesh(claspGeo, chromeMat);
        claspMesh.position.set(0, h * 0.5 + 0.095, 0);
        spinPivot.add(claspMesh);

        if (hasRibbon) {
          const ribbonMat = track(
            new THREE.MeshStandardMaterial({
              color: 0xc86b28,
              roughness: 0.72,
              metalness: 0.04,
            })
          );
          const strapGeo = track(new THREE.BoxGeometry(0.11, 0.44, 0.008));
          const leftStrap = new THREE.Mesh(strapGeo, ribbonMat);
          leftStrap.position.set(-0.075, h * 0.5 + 0.34, 0.005);
          leftStrap.rotation.z = 0.28;
          leftStrap.castShadow = true;
          spinPivot.add(leftStrap);

          const rightStrap = new THREE.Mesh(strapGeo, ribbonMat);
          rightStrap.position.set(0.075, h * 0.5 + 0.34, -0.005);
          rightStrap.rotation.z = -0.28;
          rightStrap.castShadow = true;
          spinPivot.add(rightStrap);
        }
      }

      badgeRoot.add(root);
      rig = { root, spinPivot, disposables };
    };

    rebuildRef.current = () => {
      buildBadge();
      requestRender();
    };

    let rafId: number | null = null;
    let lastTime = performance.now();
    let destroyed = false;

    const renderLoop = (now: number) => {
      if (destroyed) return;
      rafId = null;

      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      let stillAnimating = false;
      const diff = Math.abs(flipTargetRef.current - flipCurrentRef.current);
      if (diff > 0.004 && rig) {
        flipCurrentRef.current = THREE.MathUtils.damp(
          flipCurrentRef.current,
          flipTargetRef.current,
          8.5,
          dt
        );
        rig.spinPivot.rotation.y = flipCurrentRef.current;
        stillAnimating = true;
      }

      const controlsChanged = controls.update();
      renderer.render(scene, camera);

      if (stillAnimating || controlsChanged) {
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
      lastTime = performance.now();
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

    buildBadge();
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
  }, [formatId, sidesId, materialId, finishId, attachmentId]);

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

          <button
            type="button"
            onClick={() => setShowBack((prev) => !prev)}
            className="pointer-events-auto inline-flex items-center gap-1.5 h-8 px-3.5 bg-[#C86B28] hover:bg-[#5B4632] text-white text-xs font-medium rounded-full shadow-sm transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>{showBack ? 'View Front' : 'Flip Badge'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
