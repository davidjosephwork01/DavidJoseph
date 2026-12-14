import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Calendar as CalendarIcon } from 'lucide-react';
import {
  attachStudioEnvironment,
  createCalendarMonthTexture,
  createPaperEdgeTexture,
  getCalendarDimensions,
  isSoftwareRenderer,
} from './threeUtils';

export interface CalendarPreview3DProps {
  sizeId?: string;
  months?: number | null;
  compact?: boolean;
  className?: string;
}

export function CalendarPreview3D({
  sizeId = 'us-letter-landscape',
  months = 12,
  compact = false,
  className = '',
}: CalendarPreview3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [monthIndex, setMonthIndex] = useState<number>(0);

  const monthIndexRef = useRef(monthIndex);
  monthIndexRef.current = monthIndex;

  const flipTargetRef = useRef<number>(0);
  const flipCurrentRef = useRef<number>(0);
  const requestRenderRef = useRef<() => void>(() => {});
  const rebuildRef = useRef<() => void>(() => {});

  const propsRef = useRef({ sizeId, months, compact });
  propsRef.current = { sizeId, months, compact };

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
      compact ? 1.15 : 1.25,
      compact ? 2.25 : 2.48
    );
    camera.lookAt(0, 0.38, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = !compact;
    controls.enableRotate = !compact;
    controls.minDistance = 1.45;
    controls.maxDistance = 4.6;
    controls.minPolarAngle = 0.16;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.38, 0);
    controls.update();

    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4d4d4, 0.68);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.35);
    keyLight.position.set(2.4, 3.8, 2.5);
    if (!softwareGl && !compact) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 10;
      const d = 1.8;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.015;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.42);
    rimLight.position.set(-2.4, 1.9, -2.1);
    scene.add(rimLight);

    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.11 });
    const shadowFloor = new THREE.Mesh(shadowGeo, shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const calRoot = new THREE.Group();
    calRoot.rotation.y = compact ? -0.2 : -0.15;
    scene.add(calRoot);

    interface CalRig {
      root: THREE.Group;
      flipLeafPivot: THREE.Group;
      disposables: Array<{ dispose: () => void }>;
    }

    let rig: CalRig | null = null;

    const disposeRig = () => {
      if (!rig) return;
      calRoot.remove(rig.root);
      rig.disposables.forEach((d) => d.dispose());
      rig = null;
    };

    const buildCalendar = () => {
      disposeRig();
      const { sizeId: sId, months: mCount } = propsRef.current;
      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      const isDeskTent = sId === 'desk-tent';
      const { width: w, height: h } = getCalendarDimensions(sId);
      const effectiveMonths = mCount && mCount > 0 ? mCount : 12;
      const stackT = THREE.MathUtils.lerp(
        0.025,
        0.075,
        THREE.MathUtils.clamp((effectiveMonths - 6) / 18, 0, 1)
      );

      const root = new THREE.Group();
      const standMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x1e1f22,
          roughness: 0.68,
        })
      );

      const coatedEdgeTex = track(createPaperEdgeTexture('80-coated', true));
      const coatedEdgeMat = track(
        new THREE.MeshStandardMaterial({
          map: coatedEdgeTex,
          roughness: 0.42,
        })
      );
      const sheetBaseMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.4,
        })
      );

      const currentTex = track(
        createCalendarMonthTexture(monthIndexRef.current, sId, () => requestRender())
      );
      const nextTex = track(
        createCalendarMonthTexture(monthIndexRef.current + 1, sId, () => requestRender())
      );

      const currentFrontMat = track(
        new THREE.MeshStandardMaterial({
          map: currentTex,
          roughness: 0.36,
          metalness: 0.02,
          side: THREE.FrontSide,
        })
      );
      const nextFrontMat = track(
        new THREE.MeshStandardMaterial({
          map: nextTex,
          roughness: 0.36,
          metalness: 0.02,
          side: THREE.FrontSide,
        })
      );

      // Stand tilt angle: Desk tent stands more upright (~68 deg) with matching A-frame rear leg;
      // wall/landscape editions lean gracefully (~74 deg) for crisp studio inspection.
      const tiltRad = isDeskTent ? 0.36 : 0.25;
      const liftY = (h * Math.cos(tiltRad)) * 0.5 + 0.04;

      const boardGroup = new THREE.Group();
      boardGroup.position.set(0, liftY, 0);
      boardGroup.rotation.x = -tiltRad;
      root.add(boardGroup);

      // Rigid Backboard / Stand panel
      const boardT = 0.02;
      const backGeo = track(new THREE.BoxGeometry(w + 0.04, h + 0.05, boardT));
      const backMesh = new THREE.Mesh(backGeo, standMat);
      backMesh.position.set(0, 0, -stackT * 0.5 - boardT * 0.5);
      backMesh.castShadow = true;
      backMesh.receiveShadow = true;
      boardGroup.add(backMesh);

      if (isDeskTent) {
        // Rear A-frame easel leg
        const legGeo = track(new THREE.BoxGeometry(w + 0.04, h + 0.05, boardT));
        const legPivot = new THREE.Group();
        legPivot.position.set(0, h * 0.5 + 0.025, -stackT * 0.5 - boardT);
        legPivot.rotation.x = tiltRad * 2.0;
        const legMesh = new THREE.Mesh(legGeo, standMat);
        legMesh.position.set(0, -h * 0.5 - 0.025, 0);
        legMesh.castShadow = true;
        legPivot.add(legMesh);
        boardGroup.add(legPivot);
      }

      // Calendar 100# Coated White Stack (revealing "next" month directly beneath turning sheet)
      const stackGeo = track(new THREE.BoxGeometry(w, h, stackT));
      const stackMesh = new THREE.Mesh(stackGeo, [
        coatedEdgeMat,
        coatedEdgeMat,
        coatedEdgeMat,
        coatedEdgeMat,
        nextFrontMat, // +Z front
        sheetBaseMat, // -Z back
      ]);
      stackMesh.castShadow = true;
      stackMesh.receiveShadow = true;
      boardGroup.add(stackMesh);

      // Animated Top Sheet Pivot around Top Wire-O edge (y = h * 0.5, z = stackT * 0.5)
      const flipLeafPivot = new THREE.Group();
      flipLeafPivot.position.set(0, h * 0.5, stackT * 0.5 + 0.004);
      boardGroup.add(flipLeafPivot);

      const leafGeo = track(new THREE.PlaneGeometry(w * 0.996, h * 0.996, 1, 12));
      const leafMesh = new THREE.Mesh(leafGeo, currentFrontMat);
      leafMesh.position.set(0, -h * 0.5, 0);
      flipLeafPivot.add(leafMesh);

      const leafBackGeo = track(new THREE.PlaneGeometry(w * 0.996, h * 0.996, 1, 1));
      const leafBackMesh = new THREE.Mesh(leafBackGeo, sheetBaseMat);
      leafBackMesh.rotation.y = Math.PI;
      leafBackMesh.position.set(0, -h * 0.5, -0.001);
      flipLeafPivot.add(leafBackMesh);

      // Twin-Loop Wire-O Binding Rings across top edge
      const ringPairs = isDeskTent ? 11 : 14;
      const wireRadius = stackT * 0.6 + 0.028;
      const ringGeo = track(new THREE.TorusGeometry(wireRadius, 0.009, 10, 22));
      const wireMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x141416,
          metalness: 0.78,
          roughness: 0.25,
        })
      );
      const wireInst = new THREE.InstancedMesh(ringGeo, wireMat, ringPairs);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < ringPairs; i++) {
        const xPos = THREE.MathUtils.lerp(-w * 0.44, w * 0.44, i / (ringPairs - 1));
        dummy.position.set(xPos, h * 0.5 + 0.006, 0);
        dummy.rotation.set(0, Math.PI / 2, 0);
        dummy.updateMatrix();
        wireInst.setMatrixAt(i, dummy.matrix);
      }
      wireInst.castShadow = true;
      boardGroup.add(wireInst);

      // Optional centered thumb hanger loop for Wall Calendars
      if (!isDeskTent) {
        const hangerGeo = track(new THREE.TorusGeometry(0.052, 0.008, 8, 20, Math.PI));
        const hangerMesh = new THREE.Mesh(hangerGeo, wireMat);
        hangerMesh.position.set(0, h * 0.5 + wireRadius + 0.01, -0.005);
        boardGroup.add(hangerMesh);
      }

      calRoot.add(root);
      rig = { root, flipLeafPivot, disposables };
    };

    rebuildRef.current = () => {
      buildCalendar();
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
      if (diff > 0.003 && rig) {
        flipCurrentRef.current = THREE.MathUtils.damp(
          flipCurrentRef.current,
          flipTargetRef.current,
          8.5,
          dt
        );
        // Flip top calendar sheet up & over behind the Wire-O rings
        rig.flipLeafPivot.rotation.x = -flipCurrentRef.current * Math.PI * 1.08;
        stillAnimating = true;
      } else if (flipTargetRef.current > 0.5) {
        // Flip animation finished -> snap cleanly to next month texture without bounce
        flipTargetRef.current = 0;
        flipCurrentRef.current = 0;
        setMonthIndex((m) => (m + 1) % 12);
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

    buildCalendar();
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
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  useEffect(() => {
    rebuildRef.current();
  }, [sizeId, months, monthIndex]);

  const handleFlipMonth = () => {
    flipTargetRef.current = 1;
    requestRenderRef.current();
  };

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      <div
        ref={mountRef}
        className={`w-full h-full ${
          compact ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing touch-none'
        }`}
      />

      {!compact && (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 bg-[#FFFDF9]/95 border border-[#E8D5B7] text-[11px] font-medium text-[#7A634C] tracking-[-0.01em]">
            Drag to rotate · Scroll to zoom
          </span>

          <button
            type="button"
            onClick={handleFlipMonth}
            className="pointer-events-auto inline-flex items-center gap-1.5 h-8 px-3.5 bg-[#C86B28] hover:bg-[#5B4632] text-white text-xs font-medium rounded-full shadow-sm transition-colors cursor-pointer"
          >
            <CalendarIcon className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Flip Month</span>
          </button>
        </div>
      )}
    </div>
  );
}
