import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { BookOpen } from 'lucide-react';
import {
  attachStudioEnvironment,
  createLinenWeaveTexture,
  createPaperEdgeTexture,
  getBookDimensions,
  isSoftwareRenderer,
} from './threeUtils';

export interface DiaryPreview3DProps {
  sizeId?: string;
  pageCount?: number | null;
  coverId?: string;
  paperId?: string;
  bundleId?: string;
  compact?: boolean;
  isOpen?: boolean;
  onToggleOpen?: () => void;
  className?: string;
}

function createDiaryCoverTexture(coverId: string, bundleId: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;

  const isLinen = coverId === 'linen';
  const isCasewrap = coverId === 'casewrap';
  const hasFoil = bundleId === 'ribbon-foil' || bundleId === 'diary-pen-set';

  if (isCasewrap) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#5B4632');
    grad.addColorStop(1, '#3D2E20');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#C86B28';
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
  } else if (isLinen) {
    ctx.fillStyle = '#3B3733';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    for (let i = 0; i < w; i += 4) ctx.fillRect(i, 0, 1, h);
    for (let j = 0; j < h; j += 4) ctx.fillRect(0, j, w, 1);
  } else {
    // PU Leatherette with subtle stitched border
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#272320');
    grad.addColorStop(1, '#1A1715');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.strokeRect(22, 22, w - 44, h - 44);
    ctx.setLineDash([]);
  }

  // Spine hinge crease
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(30, 0, 3, h);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(33, 0, 1, h);

  // Subtle foil stamp year & brand mark
  ctx.textAlign = 'center';
  ctx.fillStyle = hasFoil ? '#D9AA4C' : '#F5D292';
  ctx.font = '700 44px Georgia, serif';
  ctx.fillText('2026', w * 0.53, h * 0.34);

  ctx.fillStyle = hasFoil ? 'rgba(217,170,76,0.85)' : 'rgba(255,253,249,0.75)';
  ctx.font = '600 15px system-ui, sans-serif';
  ctx.fillText('EXECUTIVE PLANNER', w * 0.53, h * 0.41);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createDiaryPageTexture(paperId: string, side: 'left' | 'right'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;

  const isCream = paperId !== 'white-ruled';
  const isExecutive = paperId === 'executive-planner';

  ctx.fillStyle = isCream ? '#F7F1E5' : '#FAF9F6';
  ctx.fillRect(0, 0, w, h);

  const padX = 56;
  const innerW = w - padX * 2;

  // Date Header
  ctx.textAlign = 'left';
  ctx.fillStyle = '#5B4632';
  ctx.font = '700 28px Georgia, serif';
  ctx.fillText(side === 'left' ? 'MONDAY · 15 DEC' : 'TUESDAY · 16 DEC', padX, 86);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#C86B28';
  ctx.font = '600 18px system-ui, sans-serif';
  ctx.fillText(isExecutive ? 'WEEK 50 · Q4' : '2026', w - padX, 86);

  ctx.fillStyle = '#C86B28';
  ctx.fillRect(padX, 104, innerW, 2);

  if (isExecutive && side === 'right') {
    // Priorities / Schedule split
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7A634C';
    ctx.font = '600 15px system-ui, sans-serif';
    ctx.fillText('TOP PRIORITIES', padX, 148);

    for (let i = 0; i < 3; i++) {
      const y = 178 + i * 44;
      ctx.strokeStyle = '#C86B28';
      ctx.lineWidth = 2;
      ctx.strokeRect(padX, y - 16, 18, 18);
      ctx.fillStyle = '#DDD1BD';
      ctx.fillRect(padX + 30, y + 2, innerW - 30, 1.5);
    }

    ctx.fillStyle = '#7A634C';
    ctx.font = '600 15px system-ui, sans-serif';
    ctx.fillText('SCHEDULE & NOTES', padX, 344);

    for (let row = 0; row < 14; row++) {
      const y = 388 + row * 40;
      ctx.fillStyle = '#9C856B';
      ctx.font = '500 14px monospace';
      ctx.fillText(`${String(8 + row).padStart(2, '0')}:00`, padX, y - 4);
      ctx.fillStyle = '#DFD5C3';
      ctx.fillRect(padX + 60, y, innerW - 60, 1.5);
    }
  } else {
    // Clean daily ruled lines
    for (let row = 0; row < 20; row++) {
      const y = 160 + row * 40;
      ctx.fillStyle = '#DED4C2';
      ctx.fillRect(padX, y, innerW, 1.5);
    }
  }

  // Spine gutter shadow
  const gutterW = 40;
  const gx0 = side === 'left' ? w - gutterW : 0;
  const gx1 = side === 'left' ? w : gutterW;
  const gutterGrad = ctx.createLinearGradient(gx0, 0, gx1, 0);
  if (side === 'left') {
    gutterGrad.addColorStop(0, 'rgba(0,0,0,0)');
    gutterGrad.addColorStop(1, 'rgba(0,0,0,0.16)');
    ctx.fillStyle = gutterGrad;
    ctx.fillRect(w - gutterW, 0, gutterW, h);
  } else {
    gutterGrad.addColorStop(0, 'rgba(0,0,0,0.16)');
    gutterGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gutterGrad;
    ctx.fillRect(0, 0, gutterW, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function DiaryPreview3D({
  sizeId = 'a5',
  pageCount = 192,
  coverId = 'leatherette',
  paperId = 'ivory-dated',
  bundleId = 'diary-pen-set',
  compact = false,
  isOpen: controlledOpen,
  onToggleOpen,
  className = '',
}: DiaryPreview3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const openProgressRef = useRef(isOpen ? 1 : 0);
  const rebuildRef = useRef<() => void>(() => {});
  const requestRenderRef = useRef<() => void>(() => {});

  const propsRef = useRef({
    sizeId,
    pageCount,
    coverId,
    paperId,
    bundleId,
    compact,
  });
  propsRef.current = {
    sizeId,
    pageCount,
    coverId,
    paperId,
    bundleId,
    compact,
  };

  useEffect(() => {
    requestRenderRef.current();
  }, [isOpen]);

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
      compact ? 0.56 : 0.72,
      compact ? 1.72 : 1.85,
      compact ? 2.15 : 2.38
    );
    camera.lookAt(0, 0.05, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = !compact;
    controls.enableRotate = !compact;
    controls.minDistance = 1.45;
    controls.maxDistance = 4.6;
    controls.minPolarAngle = 0.14;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 0.05, 0);
    controls.update();

    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4d4d4, 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.25);
    keyLight.position.set(2.4, 3.8, 2.2);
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

    const rimLight = new THREE.DirectionalLight(0xf0f5ff, 0.42);
    rimLight.position.set(-2.5, 1.8, -2.2);
    scene.add(rimLight);

    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const shadowFloor = new THREE.Mesh(shadowGeo, shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const linenBumpTex = createLinenWeaveTexture();

    const diaryRoot = new THREE.Group();
    diaryRoot.rotation.y = compact ? -0.18 : -0.14;
    scene.add(diaryRoot);

    interface DiaryRig {
      root: THREE.Group;
      frontPivot: THREE.Group;
      leftSpreadMesh: THREE.Mesh;
      rightSpreadMesh: THREE.Mesh;
      elasticBand: THREE.Mesh | null;
      stackT: number;
      boardT: number;
      disposables: Array<{ dispose: () => void }>;
    }

    let rig: DiaryRig | null = null;

    const disposeRig = () => {
      if (!rig) return;
      diaryRoot.remove(rig.root);
      rig.disposables.forEach((d) => d.dispose());
      rig = null;
    };

    const buildDiary = () => {
      disposeRig();
      const {
        sizeId: sId,
        pageCount: pCount,
        coverId: cId,
        paperId: paId,
        bundleId: bId,
      } = propsRef.current;

      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      const { width: pageW, height: pageH } = getBookDimensions(sId || 'a5');
      const effectivePages = pCount && pCount > 0 ? pCount : 192;
      const norm = THREE.MathUtils.clamp((effectivePages - 40) / 360, 0, 1);
      const stackT = THREE.MathUtils.lerp(0.065, 0.16, norm);
      const boardT = 0.022;
      const overhang = 0.032;
      const coverW = pageW + overhang;
      const coverH = pageH + overhang * 2;

      const root = new THREE.Group();
      const hasPen = bId === 'diary-pen-set';
      root.position.x = hasPen ? -0.18 : 0;

      const coverTex = track(createDiaryCoverTexture(cId, bId));
      const isLinen = cId === 'linen';

      const coverBoardColor =
        cId === 'casewrap' ? 0x4b3828 : isLinen ? 0x3b3733 : 0x221f1c;

      const coverSolidMat = track(
        new THREE.MeshStandardMaterial({
          color: coverBoardColor,
          roughness: isLinen ? 0.85 : 0.48,
          bumpMap: isLinen ? linenBumpTex : null,
          bumpScale: isLinen ? 0.008 : 0,
        })
      );

      const frontCoverMat = track(
        new THREE.MeshStandardMaterial({
          map: coverTex,
          roughness: isLinen ? 0.82 : 0.42,
          metalness: 0.04,
          bumpMap: isLinen ? linenBumpTex : null,
          bumpScale: isLinen ? 0.008 : 0,
        })
      );

      const paperEdgeId = paId === 'white-ruled' ? '60-white' : '60-cream';
      const edgeTexV = track(createPaperEdgeTexture(paperEdgeId, false));
      const edgeTexH = track(createPaperEdgeTexture(paperEdgeId, true));
      const edgeMatV = track(new THREE.MeshStandardMaterial({ map: edgeTexV, roughness: 0.72 }));
      const edgeMatH = track(new THREE.MeshStandardMaterial({ map: edgeTexH, roughness: 0.72 }));

      // Book group rotated flat onto studio table
      const bookAssembly = new THREE.Group();
      bookAssembly.rotation.x = -Math.PI / 2;
      bookAssembly.position.y = boardT + stackT * 0.5 + 0.004;
      root.add(bookAssembly);

      // Back Cover Board
      const backGeo = track(new THREE.BoxGeometry(coverW, coverH, boardT));
      const backMesh = new THREE.Mesh(backGeo, coverSolidMat);
      backMesh.position.set(overhang * 0.5, 0, -stackT * 0.5 - boardT * 0.5);
      backMesh.castShadow = true;
      backMesh.receiveShadow = true;
      bookAssembly.add(backMesh);

      // Spine Cap
      const spineGeo = track(new THREE.BoxGeometry(boardT, coverH, stackT + boardT * 2));
      const spineMesh = new THREE.Mesh(spineGeo, coverSolidMat);
      spineMesh.position.set(-pageW * 0.5 - boardT * 0.5, 0, 0);
      spineMesh.castShadow = true;
      bookAssembly.add(spineMesh);

      // Page Block
      const blockGeo = track(new THREE.BoxGeometry(pageW, pageH, stackT));
      const blockMatNeutral = track(
        new THREE.MeshStandardMaterial({
          color: paId === 'white-ruled' ? 0xfaf9f6 : 0xf6efe1,
          roughness: 0.65,
        })
      );
      const blockMesh = new THREE.Mesh(blockGeo, [
        edgeMatV,
        blockMatNeutral,
        edgeMatH,
        edgeMatH,
        blockMatNeutral,
        blockMatNeutral,
      ]);
      blockMesh.castShadow = true;
      blockMesh.receiveShadow = true;
      bookAssembly.add(blockMesh);

      // Interior Open Spread Planes
      const leftTex = track(createDiaryPageTexture(paId, 'left'));
      const rightTex = track(createDiaryPageTexture(paId, 'right'));
      const leftMat = track(new THREE.MeshStandardMaterial({ map: leftTex, roughness: 0.66 }));
      const rightMat = track(new THREE.MeshStandardMaterial({ map: rightTex, roughness: 0.66 }));

      const spreadGeo = track(new THREE.PlaneGeometry(pageW * 0.992, pageH * 0.992));
      const rightSpreadMesh = new THREE.Mesh(spreadGeo, rightMat);
      rightSpreadMesh.position.set(0, 0, stackT * 0.5 + 0.002);
      bookAssembly.add(rightSpreadMesh);

      // Front Cover Pivot around spine
      const frontPivot = new THREE.Group();
      frontPivot.position.set(-pageW * 0.5, 0, stackT * 0.5 + boardT * 0.5);
      bookAssembly.add(frontPivot);

      const frontGeo = track(new THREE.BoxGeometry(coverW, coverH, boardT));
      const frontMesh = new THREE.Mesh(frontGeo, [
        coverSolidMat,
        coverSolidMat,
        coverSolidMat,
        coverSolidMat,
        frontCoverMat,
        coverSolidMat,
      ]);
      frontMesh.position.set(coverW * 0.5, 0, 0);
      frontMesh.castShadow = true;
      frontMesh.receiveShadow = true;
      frontPivot.add(frontMesh);

      const leftSpreadMesh = new THREE.Mesh(spreadGeo, leftMat);
      leftSpreadMesh.rotation.y = Math.PI;
      leftSpreadMesh.position.set(pageW * 0.5, 0, -boardT * 0.5 - 0.003);
      frontPivot.add(leftSpreadMesh);

      // Woven Satin Ribbon Bookmark
      const ribbonMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xc86b28,
          roughness: 0.55,
          metalness: 0.05,
        })
      );
      const ribbonGeo = track(new THREE.BoxGeometry(0.036, 0.24, 0.004));
      const ribbonTail = new THREE.Mesh(ribbonGeo, ribbonMat);
      ribbonTail.position.set(pageW * 0.14, -pageH * 0.5 - 0.09, -0.002);
      ribbonTail.rotation.z = 0.09;
      ribbonTail.castShadow = true;
      bookAssembly.add(ribbonTail);

      // Elastic Closure Strap when closed & selected
      let elasticBand: THREE.Mesh | null = null;
      if (bId === 'elastic-box' || bId === 'diary-pen-set') {
        const bandMat = track(
          new THREE.MeshStandardMaterial({
            color: bId === 'elastic-box' ? 0xc86b28 : 0x161514,
            roughness: 0.72,
          })
        );
        const bandGeo = track(
          new THREE.BoxGeometry(0.048, coverH + 0.008, stackT + boardT * 2 + 0.012)
        );
        elasticBand = new THREE.Mesh(bandGeo, bandMat);
        elasticBand.position.set(pageW * 0.38, 0, 0);
        bookAssembly.add(elasticBand);
      }

      // Matching Branded Custom Metal Pen beside diary
      if (hasPen) {
        const penGroup = new THREE.Group();
        const penX = pageW * 0.5 + 0.24;
        penGroup.position.set(penX, 0.042, 0.06);
        penGroup.rotation.z = Math.PI / 2;
        penGroup.rotation.y = 0.12;

        const barrelMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x22201e,
            roughness: 0.34,
            metalness: 0.45,
          })
        );
        const trimMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xd9aa4c,
            roughness: 0.2,
            metalness: 0.88,
          })
        );

        const barrelGeo = track(new THREE.CylinderGeometry(0.036, 0.036, 0.82, 20));
        const barrel = new THREE.Mesh(barrelGeo, barrelMat);
        barrel.castShadow = true;
        penGroup.add(barrel);

        const coneGeo = track(new THREE.ConeGeometry(0.036, 0.14, 20));
        const cone = new THREE.Mesh(coneGeo, trimMat);
        cone.position.y = -0.48;
        cone.rotation.x = Math.PI;
        cone.castShadow = true;
        penGroup.add(cone);

        const ringGeo = track(new THREE.CylinderGeometry(0.038, 0.038, 0.024, 20));
        const midRing = new THREE.Mesh(ringGeo, trimMat);
        midRing.position.y = 0.06;
        penGroup.add(midRing);

        const clipGeo = track(new THREE.BoxGeometry(0.016, 0.28, 0.018));
        const clip = new THREE.Mesh(clipGeo, trimMat);
        clip.position.set(0.042, 0.24, 0);
        penGroup.add(clip);

        const clickerGeo = track(new THREE.CylinderGeometry(0.022, 0.024, 0.06, 16));
        const clicker = new THREE.Mesh(clickerGeo, trimMat);
        clicker.position.y = 0.44;
        penGroup.add(clicker);

        root.add(penGroup);
      }

      diaryRoot.add(root);
      rig = {
        root,
        frontPivot,
        leftSpreadMesh,
        rightSpreadMesh,
        elasticBand,
        stackT,
        boardT,
        disposables,
      };
    };

    rebuildRef.current = () => {
      buildDiary();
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

      const targetOpen = isOpenRef.current ? 1 : 0;
      const diff = Math.abs(targetOpen - openProgressRef.current);
      let stillAnimating = false;

      if (diff > 0.003) {
        openProgressRef.current = THREE.MathUtils.damp(
          openProgressRef.current,
          targetOpen,
          8,
          dt
        );
        stillAnimating = true;
      } else {
        openProgressRef.current = targetOpen;
      }

      if (rig) {
        const p = openProgressRef.current;
        rig.frontPivot.rotation.y = -p * Math.PI * 0.9;
        rig.frontPivot.position.z =
          rig.stackT * 0.5 + rig.boardT * 0.5 - p * (rig.stackT * 0.45);
        rig.leftSpreadMesh.visible = p > 0.04;
        rig.rightSpreadMesh.visible = p > 0.04;
        if (rig.elasticBand) {
          rig.elasticBand.visible = p < 0.05;
        }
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

    buildDiary();
    requestRender();

    return () => {
      destroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', requestRender);
      controls.dispose();
      disposeRig();
      linenBumpTex.dispose();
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
  }, [sizeId, pageCount, coverId, paperId, bundleId]);

  const handleToggle = () => {
    if (onToggleOpen) {
      onToggleOpen();
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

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
            onClick={handleToggle}
            className="pointer-events-auto inline-flex items-center gap-1.5 h-8 px-3.5 bg-[#C86B28] hover:bg-[#5B4632] text-white text-xs font-medium rounded-full shadow-sm transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>{isOpen ? 'Close Diary' : 'Open Diary'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
