import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCw } from 'lucide-react';
import { attachStudioEnvironment, isSoftwareRenderer } from './threeUtils';

export interface VisitingCardPreview3DProps {
  sizeId?: string;
  sidesId?: string;
  stockId?: string;
  finishId?: string;
  craftId?: string;
  compact?: boolean;
  className?: string;
}

function getCardProportions(sizeId: string): { w: number; h: number } {
  const dims: Record<string, [number, number]> = {
    'us-standard': [3.5, 2.0],
    'eu-iso': [3.35, 2.17],
    square: [2.5, 2.5],
    slim: [3.5, 1.5],
  };
  const [rw, rh] = dims[sizeId] ?? [3.5, 2.0];
  const maxDim = Math.max(rw, rh);
  const target = 1.48;
  return {
    w: (rw / maxDim) * target,
    h: (rh / maxDim) * target,
  };
}

function createRoundedCardShape(w: number, h: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w * 0.5;
  const hh = h * 0.5;
  const r = Math.min(radius, hw * 0.4, hh * 0.4);

  if (r <= 0.001) {
    shape.moveTo(-hw, -hh);
    shape.lineTo(hw, -hh);
    shape.lineTo(hw, hh);
    shape.lineTo(-hw, hh);
    shape.closePath();
    return shape;
  }

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createCardFaceTexture(
  side: 'front' | 'back',
  stockId: string,
  craftId: string,
  sidesId: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;

  const isCotton = stockId === '320-cotton';
  const isHeavy = stockId === '400-matte';
  const hasFoil = craftId === 'foil-accent';

  if (side === 'back' && sidesId === 'single') {
    ctx.fillStyle = isCotton ? '#F9F4EA' : '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    if (isCotton) {
      for (let i = 0; i < 420; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(91,70,50,0.03)' : 'rgba(255,255,255,0.2)';
        ctx.fillRect((i * 73) % w, (i * 41) % h, 2, 2);
      }
    }
  } else if (side === 'front') {
    // Rich warm charcoal or ivory luxury visiting card front
    const darkCard = isHeavy;
    ctx.fillStyle = darkCard ? '#26211D' : isCotton ? '#FBF5EA' : '#FFFDF9';
    ctx.fillRect(0, 0, w, h);

    if (isCotton) {
      for (let i = 0; i < 600; i++) {
        ctx.fillStyle = 'rgba(91,70,50,0.025)';
        ctx.fillRect((i * 89) % w, (i * 53) % h, 2, 1);
      }
    }

    // Accent strip
    ctx.fillStyle = hasFoil ? '#D4A44A' : '#C86B28';
    ctx.fillRect(54, 58, 56, 6);

    ctx.textAlign = 'left';
    ctx.fillStyle = darkCard ? '#FFFDF9' : '#3A2C1E';
    ctx.font = '700 38px Georgia, serif';
    ctx.fillText('David.work Studio', 54, 150);

    ctx.fillStyle = hasFoil ? '#D4A44A' : '#C86B28';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('EDITORIAL PRINT & PACKAGING', 54, 188);

    ctx.fillStyle = darkCard ? 'rgba(255,253,249,0.72)' : '#6E5843';
    ctx.font = '400 18px system-ui, sans-serif';
    ctx.fillText('davidjoseph.work01@gmail.com', 54, h - 102);
    ctx.fillText('Worldwide Print Production Desk', 54, h - 70);
  } else {
    // Double-sided clean back design
    ctx.fillStyle = '#5B4632';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = hasFoil ? '#D4A44A' : '#F5D292';
    ctx.lineWidth = 3;
    ctx.strokeRect(38, 38, w - 76, h - 76);

    ctx.textAlign = 'center';
    ctx.fillStyle = hasFoil ? '#E8C57B' : '#FFFDF9';
    ctx.font = '700 42px Georgia, serif';
    ctx.fillText('D . W', w * 0.5, h * 0.49);

    ctx.fillStyle = 'rgba(255,253,249,0.75)';
    ctx.font = '500 16px system-ui, sans-serif';
    ctx.fillText('CUSTOM PRINT & DESIGN', w * 0.5, h * 0.62);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function VisitingCardPreview3D({
  sizeId = 'us-standard',
  sidesId = 'double',
  stockId = '350-art',
  finishId = 'matte-velvet',
  craftId = 'square-corners',
  compact = false,
  className = '',
}: VisitingCardPreview3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [showBack, setShowBack] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const flipTargetRef = useRef(0);
  const flipCurrentRef = useRef(0);
  const rebuildRef = useRef<() => void>(() => {});
  const requestRenderRef = useRef<() => void>(() => {});

  const propsRef = useRef({
    sizeId,
    sidesId,
    stockId,
    finishId,
    craftId,
    compact,
  });
  propsRef.current = {
    sizeId,
    sidesId,
    stockId,
    finishId,
    craftId,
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
      compact ? 0.48 : 0.65,
      compact ? 1.05 : 1.18,
      compact ? 2.05 : 2.25
    );
    camera.lookAt(0, 0.32, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = !compact;
    controls.enableRotate = !compact;
    controls.minDistance = 1.3;
    controls.maxDistance = 4.2;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.target.set(0, 0.32, 0);
    controls.update();

    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4d4d4, 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.35);
    keyLight.position.set(2.2, 3.6, 2.4);
    if (!softwareGl && !compact) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 10;
      const d = 1.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.015;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.45);
    rimLight.position.set(-2.2, 1.8, -2.0);
    scene.add(rimLight);

    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const shadowFloor = new THREE.Mesh(shadowGeo, shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const cardRoot = new THREE.Group();
    cardRoot.rotation.y = compact ? -0.22 : -0.18;
    scene.add(cardRoot);

    interface CardRig {
      root: THREE.Group;
      heroPivot: THREE.Group;
      disposables: Array<{ dispose: () => void }>;
    }

    let rig: CardRig | null = null;

    const disposeRig = () => {
      if (!rig) return;
      cardRoot.remove(rig.root);
      rig.disposables.forEach((d) => d.dispose());
      rig = null;
    };

    const buildCards = () => {
      disposeRig();
      const { sizeId: sId, sidesId: siId, stockId: stId, finishId: fId, craftId: cId } =
        propsRef.current;

      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      const { w, h } = getCardProportions(sId);
      const isRounded = cId === 'rounded-corners';
      const isFoil = cId === 'foil-accent';
      const isGlossy = fId === 'glossy-sheen';
      const isUncoated = fId === 'uncoated-natural';
      const cardDepth = stId === '400-matte' ? 0.022 : stId === '350-art' ? 0.016 : 0.018;

      const root = new THREE.Group();

      // Base card stack resting on studio floor
      const shape = createRoundedCardShape(w, h, isRounded ? 0.095 : 0);
      const stackGeo = track(
        new THREE.ExtrudeGeometry(shape, {
          depth: cardDepth * 5,
          bevelEnabled: false,
          curveSegments: 10,
        })
      );
      stackGeo.center();

      const edgeColor = stId === '400-matte' ? 0x3b322a : 0xf4ede0;
      const stackEdgeMat = track(
        new THREE.MeshStandardMaterial({
          color: edgeColor,
          roughness: 0.72,
        })
      );

      const frontTex = track(createCardFaceTexture('front', stId, cId, siId));
      const backTex = track(createCardFaceTexture('back', stId, cId, siId));

      const roughness = isGlossy ? 0.14 : isUncoated ? 0.84 : 0.56;
      const frontMat = track(
        new THREE.MeshStandardMaterial({
          map: frontTex,
          roughness,
          metalness: isGlossy ? 0.08 : 0.02,
        })
      );
      const backMat = track(
        new THREE.MeshStandardMaterial({
          map: backTex,
          roughness,
          metalness: isGlossy ? 0.08 : 0.02,
        })
      );

      // Subtle resting deck underneath
      const stackMesh = new THREE.Mesh(stackGeo, [stackEdgeMat, stackEdgeMat]);
      stackMesh.rotation.x = -Math.PI / 2;
      stackMesh.position.set(-0.22, cardDepth * 2.5 + 0.004, 0.14);
      stackMesh.rotation.z = 0.24;
      stackMesh.castShadow = true;
      stackMesh.receiveShadow = true;
      root.add(stackMesh);

      // Hero elevated angled card that flips cleanly
      const heroPivot = new THREE.Group();
      heroPivot.position.set(0.14, h * 0.5 + 0.12, 0);
      heroPivot.rotation.y = flipCurrentRef.current;
      root.add(heroPivot);

      const cardBodyGeo = track(
        new THREE.ExtrudeGeometry(shape, {
          depth: cardDepth,
          bevelEnabled: true,
          bevelSegments: 2,
          steps: 1,
          bevelSize: 0.003,
          bevelThickness: 0.003,
          curveSegments: 10,
        })
      );
      cardBodyGeo.center();
      const bodyMesh = new THREE.Mesh(cardBodyGeo, stackEdgeMat);
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      heroPivot.add(bodyMesh);

      // Front & Back crisp UVs mapped onto rounded/square face planes
      const faceGeo = track(new THREE.ShapeGeometry(shape, 10));
      // Normalize UVs of ShapeGeometry to 0..1
      const posAttr = faceGeo.attributes.position;
      const uvs = new Float32Array(posAttr.count * 2);
      for (let i = 0; i < posAttr.count; i++) {
        uvs[i * 2] = (posAttr.getX(i) + w * 0.5) / w;
        uvs[i * 2 + 1] = (posAttr.getY(i) + h * 0.5) / h;
      }
      faceGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

      const frontFace = new THREE.Mesh(faceGeo, frontMat);
      frontFace.position.z = cardDepth * 0.5 + 0.0042;
      heroPivot.add(frontFace);

      const backFace = new THREE.Mesh(faceGeo, backMat);
      backFace.rotation.y = Math.PI;
      backFace.position.z = -cardDepth * 0.5 - 0.0042;
      heroPivot.add(backFace);

      // Raised Gold Foil Metallic Emblem when Foil Accent is chosen
      if (isFoil) {
        const foilMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xd9aa4c,
            metalness: 0.92,
            roughness: 0.16,
          })
        );
        const foilGeo = track(new THREE.BoxGeometry(w * 0.16, 0.022, 0.004));
        const foilBar = new THREE.Mesh(foilGeo, foilMat);
        foilBar.position.set(-w * 0.31, h * 0.29, cardDepth * 0.5 + 0.0055);
        heroPivot.add(foilBar);
      }

      cardRoot.add(root);
      rig = { root, heroPivot, disposables };
    };

    rebuildRef.current = () => {
      buildCards();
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
        rig.heroPivot.rotation.y = flipCurrentRef.current;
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

    buildCards();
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
  }, [sizeId, sidesId, stockId, finishId, craftId]);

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
            <span>{showBack ? 'View Front' : 'Flip Card'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
