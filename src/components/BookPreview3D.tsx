import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { BookOpen } from 'lucide-react';
import {
  attachStudioEnvironment,
  createBookCoverTexture,
  createBookInteriorTexture,
  createLinenWeaveTexture,
  createPaperEdgeTexture,
  getBookDimensions,
  isSoftwareRenderer,
} from './threeUtils';

export interface BookPreview3DProps {
  productType?: string;
  sizeId?: string;
  sizeLabel?: string;
  pageCount?: number | null;
  bindingId?: string;
  interiorId?: string;
  paperId?: string;
  finishId?: string;
  compact?: boolean;
  isOpen?: boolean;
  onToggleOpen?: () => void;
  className?: string;
}

export function BookPreview3D({
  productType = 'print-book',
  sizeId = 'us-trade',
  sizeLabel = 'US Trade',
  pageCount = 180,
  bindingId = 'perfect-bound',
  interiorId = 'std-bw',
  paperId = '60-cream',
  finishId = 'matte',
  compact = false,
  isOpen: controlledIsOpen,
  onToggleOpen,
  className = '',
}: BookPreview3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalOpen;

  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const requestRenderRef = useRef<() => void>(() => {});
  const rebuildBookRef = useRef<() => void>(() => {});
  const propsRef = useRef({
    productType,
    sizeId,
    sizeLabel,
    pageCount,
    bindingId,
    interiorId,
    paperId,
    finishId,
    compact,
  });
  propsRef.current = {
    productType,
    sizeId,
    sizeLabel,
    pageCount,
    bindingId,
    interiorId,
    paperId,
    finishId,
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
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.96;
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
      compact ? 0.52 : 0.72,
      compact ? 1.72 : 1.85,
      compact ? 2.15 : 2.35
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
    controls.minPolarAngle = 0.12;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 0.06, 0);
    controls.update();

    // Soft editorial three-point studio lighting + studio floor
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4d4d4, 0.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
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

    const rimLight = new THREE.DirectionalLight(0xf4f7ff, 0.3);
    rimLight.position.set(-2.5, 1.8, -2.2);
    scene.add(rimLight);

    // Subtle shadow catcher plane at y = 0
    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.11 });
    const shadowFloor = new THREE.Mesh(shadowGeo, shadowMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = 0;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Reusable linen bump map
    const linenBumpTex = createLinenWeaveTexture();

    // Dynamic Book Assembly Root
    const bookRoot = new THREE.Group();
    bookRoot.rotation.y = compact ? -0.18 : -0.14;
    scene.add(bookRoot);

    interface BookRig {
      root: THREE.Group;
      frontPivot: THREE.Group;
      spineMesh: THREE.Mesh | null;
      midLeaf1: THREE.Group;
      midLeaf2: THREE.Group;
      leftSpreadMesh: THREE.Mesh;
      rightSpreadMesh: THREE.Mesh;
      leftBaseZ: Float32Array;
      rightBaseZ: Float32Array;
      width: number;
      halfThickness: number;
      boardT: number;
      disposables: Array<{ dispose: () => void }>;
    }

    let rig: BookRig | null = null;
    let openProgress = isOpenRef.current ? 1 : 0;

    const disposeRig = () => {
      if (!rig) return;
      bookRoot.remove(rig.root);
      rig.disposables.forEach((d) => d.dispose());
      rig = null;
    };

    const buildBook = () => {
      disposeRig();
      const {
        productType: pType,
        sizeId: sId,
        sizeLabel: sLabel,
        pageCount: pCount,
        bindingId: bId,
        interiorId: iId,
        paperId: paId,
        finishId: fId,
      } = propsRef.current;

      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      const { width: pageW, height: pageH } = getBookDimensions(sId || 'us-trade');

      const effectivePages = pCount && pCount > 0 ? pCount : bId === 'saddle-stitch' ? 48 : 180;
      const isSaddle = bId === 'saddle-stitch';
      const isSpiral = bId === 'spiral-bound';
      const isHardcover = bId === 'case-wrap' || bId === 'linen-wrap';
      const isLinen = bId === 'linen-wrap';
      const isGlossy = fId === 'glossy';

      // Normal, true-to-life book thickness proportions across binding styles
      const minSpine = isSaddle ? 0.022 : isHardcover ? 0.062 : 0.048;
      const maxSpine = isSaddle ? 0.056 : isHardcover ? 0.195 : 0.165;
      const normPages = THREE.MathUtils.clamp((effectivePages - 20) / 560, 0, 1);
      const stackT = THREE.MathUtils.lerp(minSpine, maxSpine, Math.pow(normPages, 0.72));
      const halfT = stackT * 0.5;

      const overhang = isHardcover ? 0.036 : 0.0;
      const boardT = isHardcover ? 0.02 : isSaddle ? 0.006 : 0.008;
      const coverW = pageW + overhang;
      const coverH = pageH + overhang * 2;

      const root = new THREE.Group();

      // Textures
      const coverTex = track(
        createBookCoverTexture({
          productType: pType,
          bindingId: bId || 'perfect-bound',
          finishId: fId || 'matte',
          sizeLabel: sLabel || 'Standard Trim',
          onImageLoaded: () => requestRender(),
        })
      );

      const leftTex = track(
        createBookInteriorTexture({
          productType: pType,
          interiorId: iId,
          paperId: paId,
          side: 'left',
          onImageLoaded: () => requestRender(),
        })
      );

      const rightTex = track(
        createBookInteriorTexture({
          productType: pType,
          interiorId: iId,
          paperId: paId,
          side: 'right',
          onImageLoaded: () => requestRender(),
        })
      );

      const paperEdgeHoriz = track(createPaperEdgeTexture(paId, true));
      const paperEdgeVert = track(createPaperEdgeTexture(paId, false));

      const isCream = paId === '60-cream';
      const isCoated = paId === '70-coated' || paId === '80-coated';
      const paperHex = isCream ? 0xf2ebde : isCoated ? 0xffffff : 0xf6f6f3;
      const paperRoughness = isCoated ? 0.44 : 0.86;

      // Cover Material (Glossy clearcoat vs Matte velvety vs Woven Linen)
      const coverFrontMat = track(
        new THREE.MeshPhysicalMaterial({
          map: coverTex,
          roughness: isLinen ? 0.88 : isGlossy ? 0.14 : 0.72,
          metalness: isLinen ? 0.02 : 0.04,
          clearcoat: isLinen ? 0.0 : isGlossy ? 1.0 : 0.04,
          clearcoatRoughness: isGlossy ? 0.06 : 0.6,
          bumpMap: isLinen ? linenBumpTex : null,
          bumpScale: isLinen ? 0.008 : 0,
          sheen: isLinen || !isGlossy ? 0.28 : 0,
          sheenRoughness: 0.75,
        })
      );

      const coverBoardMat = track(
        new THREE.MeshPhysicalMaterial({
          color: isLinen ? 0x2c2e31 : isHardcover ? 0x1e2022 : 0x282a2d,
          roughness: isLinen ? 0.88 : isGlossy ? 0.2 : 0.72,
          clearcoat: isGlossy && !isLinen ? 0.85 : 0,
          clearcoatRoughness: 0.1,
          bumpMap: isLinen ? linenBumpTex : null,
          bumpScale: isLinen ? 0.008 : 0,
        })
      );

      const innerLiningMat = track(
        new THREE.MeshStandardMaterial({
          color: isHardcover ? 0xeae8e3 : 0x262626,
          roughness: 0.82,
        })
      );

      // Page Block Multi-Material (+X ForeEdge, -X Spine, +Y TopFace, -Y BottomFace, +Z BottomEdge, -Z TopEdge)
      const paperTopMat = track(
        new THREE.MeshStandardMaterial({
          color: paperHex,
          roughness: paperRoughness,
        })
      );
      const paperSideMat = track(
        new THREE.MeshStandardMaterial({
          map: paperEdgeHoriz,
          roughness: paperRoughness,
        })
      );
      const paperEndMat = track(
        new THREE.MeshStandardMaterial({
          map: paperEdgeVert,
          roughness: paperRoughness,
        })
      );

      // 1. Back Cover resting on y = boardT / 2
      const backCoverGeo = track(new THREE.BoxGeometry(coverW, boardT, coverH));
      const backCoverMesh = new THREE.Mesh(backCoverGeo, [
        coverBoardMat,
        coverBoardMat,
        innerLiningMat,
        coverBoardMat,
        coverBoardMat,
        coverBoardMat,
      ]);
      backCoverMesh.position.set(coverW * 0.5, boardT * 0.5, 0);
      backCoverMesh.castShadow = true;
      backCoverMesh.receiveShadow = true;
      root.add(backCoverMesh);

      // 2. Right / Bottom Page Stack
      const rightStackGeo = track(new THREE.BoxGeometry(pageW, halfT, pageH));
      const rightStackMesh = new THREE.Mesh(rightStackGeo, [
        paperSideMat, // +X fore-edge
        paperTopMat,  // -X spine
        paperTopMat,  // +Y
        paperTopMat,  // -Y
        paperSideMat, // +Z bottom edge
        paperEndMat,  // -Z top edge
      ]);
      rightStackMesh.position.set(pageW * 0.5, boardT + halfT * 0.5, 0);
      rightStackMesh.castShadow = true;
      rightStackMesh.receiveShadow = true;
      root.add(rightStackMesh);

      // 3. Curved Opened Right Spread Page
      const rightSpreadGeo = track(new THREE.PlaneGeometry(pageW, pageH, 24, 1));
      const rPos = rightSpreadGeo.attributes.position as THREE.BufferAttribute;
      const rightBaseZ = new Float32Array(rPos.count);
      for (let i = 0; i < rPos.count; i++) {
        rightBaseZ[i] = rPos.getZ(i);
      }
      const rightSpreadMat = track(
        new THREE.MeshStandardMaterial({
          map: rightTex,
          roughness: 0.92,
          metalness: 0.0,
          envMapIntensity: 0.05,
        })
      );
      const rightSpreadMesh = new THREE.Mesh(rightSpreadGeo, rightSpreadMat);
      rightSpreadMesh.rotation.order = 'XYZ';
      rightSpreadMesh.rotation.set(-Math.PI / 2, 0, 0);
      rightSpreadMesh.position.set(pageW * 0.5, boardT + halfT + 0.004, 0);
      rightSpreadMesh.receiveShadow = false;
      root.add(rightSpreadMesh);

      // 4. Front Cover + Left Half Page Stack Pivot at Spine (x = 0, y = boardT + halfT)
      const frontPivot = new THREE.Group();
      frontPivot.position.set(0, boardT + halfT, 0);
      root.add(frontPivot);

      const leftStackGeo = track(new THREE.BoxGeometry(pageW, halfT, pageH));
      const leftStackMesh = new THREE.Mesh(leftStackGeo, [
        paperSideMat,
        paperTopMat,
        paperTopMat,
        paperTopMat,
        paperSideMat,
        paperEndMat,
      ]);
      leftStackMesh.position.set(pageW * 0.5, halfT * 0.5, 0);
      leftStackMesh.castShadow = true;
      leftStackMesh.receiveShadow = true;
      frontPivot.add(leftStackMesh);

      // Curved Opened Left Spread Page (facing -Y locally so when frontPivot rotates +PI it faces +Y upright!)
      const leftSpreadGeo = track(new THREE.PlaneGeometry(pageW, pageH, 24, 1));
      const lPos = leftSpreadGeo.attributes.position as THREE.BufferAttribute;
      const leftBaseZ = new Float32Array(lPos.count);
      for (let i = 0; i < lPos.count; i++) {
        leftBaseZ[i] = lPos.getZ(i);
      }
      const leftSpreadMat = track(
        new THREE.MeshStandardMaterial({
          map: leftTex,
          roughness: 0.92,
          metalness: 0.0,
          envMapIntensity: 0.05,
        })
      );
      const leftSpreadMesh = new THREE.Mesh(leftSpreadGeo, leftSpreadMat);
      leftSpreadMesh.rotation.order = 'ZYX';
      leftSpreadMesh.rotation.set(-Math.PI / 2, 0, Math.PI);
      leftSpreadMesh.position.set(pageW * 0.5, -0.004, 0);
      leftSpreadMesh.receiveShadow = false;
      frontPivot.add(leftSpreadMesh);

      // Front Cover Board attached at top of leftStack inside frontPivot
      const frontCoverGeo = track(new THREE.BoxGeometry(coverW, boardT, coverH));
      const frontCoverMesh = new THREE.Mesh(frontCoverGeo, [
        coverBoardMat, // +X fore-edge
        coverBoardMat, // -X spine edge
        coverFrontMat, // +Y outer front artwork
        innerLiningMat, // -Y inner lining
        coverBoardMat, // +Z bottom thickness
        coverBoardMat, // -Z top thickness
      ]);
      frontCoverMesh.position.set(coverW * 0.5, halfT + boardT * 0.5, 0);
      frontCoverMesh.castShadow = true;
      frontCoverMesh.receiveShadow = true;
      frontPivot.add(frontCoverMesh);

      // 5. Two Staggered Turning Paper Leaves for fluid opening animation
      const leafGeo = track(new THREE.PlaneGeometry(pageW * 0.992, pageH * 0.992, 10, 1));
      const leafMat = track(
        new THREE.MeshStandardMaterial({
          color: paperHex,
          roughness: paperRoughness,
          side: THREE.DoubleSide,
        })
      );

      const midLeaf1 = new THREE.Group();
      midLeaf1.position.set(0, boardT + halfT, 0);
      const m1 = new THREE.Mesh(leafGeo, leafMat);
      m1.rotation.x = -Math.PI / 2;
      m1.position.set(pageW * 0.496, 0.001, 0);
      midLeaf1.add(m1);
      root.add(midLeaf1);

      const midLeaf2 = new THREE.Group();
      midLeaf2.position.set(0, boardT + halfT, 0);
      const m2 = new THREE.Mesh(leafGeo, leafMat);
      m2.rotation.x = -Math.PI / 2;
      m2.position.set(pageW * 0.496, 0.001, 0);
      midLeaf2.add(m2);
      root.add(midLeaf2);

      // 6. Binding Specific Hardware on Left Spine (x = 0)
      let spineMesh: THREE.Mesh | null = null;
      if (isSpiral) {
        const ringCount = 13;
        const ringRadius = Math.max(halfT + boardT + 0.015, 0.044);
        const tubeRadius = 0.0085;
        const ringGeo = track(new THREE.TorusGeometry(ringRadius, tubeRadius, 12, 24));
        const ringMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x161618,
            metalness: 0.72,
            roughness: 0.3,
          })
        );
        const inst = new THREE.InstancedMesh(ringGeo, ringMat, ringCount);
        const dummy = new THREE.Object3D();
        for (let i = 0; i < ringCount; i++) {
          const zOff = THREE.MathUtils.lerp(-pageH * 0.44, pageH * 0.44, i / (ringCount - 1));
          dummy.position.set(-0.012, boardT + halfT, zOff);
          dummy.rotation.set(0, 0, Math.PI * 0.06);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
        }
        inst.castShadow = true;
        root.add(inst);
      } else if (isSaddle) {
        // Saddle Stitch: smooth rounded cylindrical fold along the spine edge + arched capsule staples
        const spineTotalT = stackT + boardT * 2;
        const foldRadius = spineTotalT * 0.5;
        const spineGeo = track(
          new THREE.CylinderGeometry(
            foldRadius,
            foldRadius,
            coverH,
            24,
            1,
            false,
            Math.PI,
            Math.PI
          )
        );
        const spineMat = track(
          new THREE.MeshPhysicalMaterial({
            color: 0x2a2c30,
            roughness: isGlossy ? 0.18 : 0.7,
            clearcoat: isGlossy ? 0.9 : 0.04,
            clearcoatRoughness: 0.08,
          })
        );
        spineMesh = new THREE.Mesh(spineGeo, spineMat);
        spineMesh.rotation.x = Math.PI / 2;
        spineMesh.position.set(0, foldRadius, 0);
        spineMesh.castShadow = true;
        root.add(spineMesh);

        // Two slim rounded metallic silver staples seated along the curved spine crest
        const stapleGeo = track(new THREE.CapsuleGeometry(0.0042, 0.085, 6, 12));
        const stapleMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xe4e4e7,
            metalness: 0.9,
            roughness: 0.2,
          })
        );
        [-pageH * 0.24, pageH * 0.24].forEach((zPos) => {
          const st = new THREE.Mesh(stapleGeo, stapleMat);
          st.rotation.x = Math.PI / 2;
          st.position.set(-foldRadius * 0.96, foldRadius, zPos);
          root.add(st);
        });
      } else {
        // Square PUR / Hardcover Spine wrap strip
        const spineTotalT = stackT + boardT * 2;
        const spineGeo = track(
          new THREE.BoxGeometry(boardT * 1.15, spineTotalT, coverH)
        );
        const spineMat = track(
          new THREE.MeshPhysicalMaterial({
            color: isLinen ? 0x3b3e42 : isHardcover ? 0x222427 : 0x242629,
            roughness: isLinen ? 0.88 : isGlossy ? 0.2 : 0.7,
            clearcoat: isGlossy && !isLinen ? 0.85 : 0,
            bumpMap: isLinen ? linenBumpTex : null,
            bumpScale: isLinen ? 0.008 : 0,
          })
        );
        spineMesh = new THREE.Mesh(spineGeo, spineMat);
        spineMesh.position.set(-boardT * 0.55, spineTotalT * 0.5, 0);
        spineMesh.castShadow = true;
        root.add(spineMesh);
      }

      bookRoot.add(root);
      rig = {
        root,
        frontPivot,
        spineMesh,
        midLeaf1,
        midLeaf2,
        leftSpreadMesh,
        rightSpreadMesh,
        leftBaseZ,
        rightBaseZ,
        width: pageW,
        halfThickness: halfT,
        boardT,
        disposables,
      };

      applyOpenPose(openProgress);
    };

    const applyOpenPose = (t: number) => {
      if (!rig) return;
      const isSpiral = propsRef.current.bindingId === 'spiral-bound';
      const maxAngle = isSpiral ? Math.PI - 0.03 : Math.PI - 0.075;

      // Keep closed cover and open 2-page spread centered in frame
      rig.root.position.x = THREE.MathUtils.lerp(-rig.width * 0.5, 0, t);
      const targetScale = compact
        ? THREE.MathUtils.lerp(0.95, 0.68, t)
        : THREE.MathUtils.lerp(1.0, 0.73, t);
      rig.root.scale.setScalar(targetScale);

      // Main front half pivot
      rig.frontPivot.rotation.z = t * maxAngle;

      // Show curved opened spread pages only once cover lifts past 4%
      const showSpread = t > 0.04;
      rig.leftSpreadMesh.visible = showSpread;
      rig.rightSpreadMesh.visible = showSpread;

      // Subtle turning intermediate leaves during mid-motion
      const showLeaves = t > 0.03 && t < 0.96;
      rig.midLeaf1.visible = showLeaves;
      rig.midLeaf2.visible = showLeaves;
      if (showLeaves) {
        rig.midLeaf1.rotation.z = Math.min(1, Math.pow(t, 0.72)) * maxAngle;
        rig.midLeaf2.rotation.z = Math.min(1, Math.pow(t, 1.32)) * maxAngle;
      }

      // Fade/flatten spine backing out of the way when spread lies open
      if (rig.spineMesh) {
        rig.spineMesh.visible = t < 0.45;
        rig.spineMesh.scale.y = Math.max(0.2, 1 - t * 1.4);
      }

      // Gently arch opened interior pages into a realistic spine gutter curve
      if (showSpread) {
        const archAmp = (isSpiral ? 0.012 : 0.046) * t;
        const rGeo = rig.rightSpreadMesh.geometry as THREE.PlaneGeometry;
        const rPos = rGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < rPos.count; i++) {
          const u = THREE.MathUtils.clamp((rPos.getX(i) / rig.width) + 0.5, 0, 1);
          const arch = Math.sin(Math.pow(u, 0.72) * Math.PI) * archAmp;
          rPos.setZ(i, rig.rightBaseZ[i] + arch);
        }
        rPos.needsUpdate = true;
        rGeo.computeVertexNormals();

        const lGeo = rig.leftSpreadMesh.geometry as THREE.PlaneGeometry;
        const lPos = lGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < lPos.count; i++) {
          const u = THREE.MathUtils.clamp((lPos.getX(i) / rig.width) + 0.5, 0, 1);
          // For left spread, spine is at u = 1 and local +Z flips to world +Y
          const arch = Math.sin(Math.pow(1 - u, 0.72) * Math.PI) * archAmp;
          lPos.setZ(i, rig.leftBaseZ[i] + arch);
        }
        lPos.needsUpdate = true;
        lGeo.computeVertexNormals();
      }
    };

    rebuildBookRef.current = () => {
      buildBook();
      requestRender();
    };

    // Coalesced demand render loop
    let rafId: number | null = null;
    let lastTime = performance.now();
    let destroyed = false;

    const renderLoop = (now: number) => {
      if (destroyed) return;
      rafId = null;

      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      const targetOpen = isOpenRef.current ? 1 : 0;
      const diff = Math.abs(targetOpen - openProgress);
      let stillAnimating = false;

      if (diff > 0.0015) {
        openProgress = THREE.MathUtils.damp(openProgress, targetOpen, 7.5, dt);
        applyOpenPose(openProgress);
        stillAnimating = true;
      } else if (openProgress !== targetOpen) {
        openProgress = targetOpen;
        applyOpenPose(openProgress);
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

    buildBook();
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
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  // Rebuild dynamic book geometry / materials whenever any specification changes
  useEffect(() => {
    rebuildBookRef.current();
  }, [
    productType,
    sizeId,
    sizeLabel,
    pageCount,
    bindingId,
    interiorId,
    paperId,
    finishId,
  ]);

  // Kick demand loop whenever open/close toggle changes
  useEffect(() => {
    requestRenderRef.current();
  }, [isOpen]);

  const handleToggle = () => {
    if (onToggleOpen) {
      onToggleOpen();
    } else {
      setInternalOpen((prev) => !prev);
    }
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
            onClick={handleToggle}
            className="pointer-events-auto inline-flex items-center gap-1.5 h-8 px-3.5 bg-[#C86B28] hover:bg-[#5B4632] text-white text-xs font-medium rounded-full shadow-sm transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>{isOpen ? 'Close Book' : 'Open Book'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
