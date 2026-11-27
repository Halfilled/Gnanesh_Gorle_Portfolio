import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { CubeFace } from './cubeTypes';
import { TRADITIONAL_COLORS, FACE_CONFIGS } from './cubeTypes';

export type { CubeFace };
export { TRADITIONAL_COLORS, FACE_CONFIGS };

export interface RubiksCubeCanvasProps {
  activeFace?: CubeFace;
  onFaceSelect?: (face: CubeFace) => void;
  onFaceHover?: (face: CubeFace | null) => void;
  className?: string;
}

// Orthonormal snapping function to lock cubie positions and angles to exact grid
function snapCubieTransform(cubie: THREE.Object3D) {
  cubie.position.x = Math.round(cubie.position.x);
  cubie.position.y = Math.round(cubie.position.y);
  cubie.position.z = Math.round(cubie.position.z);

  cubie.updateMatrix();
  const m = cubie.matrix;

  const snapVector = (vx: number, vy: number, vz: number): THREE.Vector3 => {
    const ax = Math.abs(vx), ay = Math.abs(vy), az = Math.abs(vz);
    if (ax >= ay && ax >= az) return new THREE.Vector3(Math.sign(vx) || 1, 0, 0);
    if (ay >= ax && ay >= az) return new THREE.Vector3(0, Math.sign(vy) || 1, 0);
    return new THREE.Vector3(0, 0, Math.sign(vz) || 1);
  };

  const xBasis = snapVector(m.elements[0], m.elements[1], m.elements[2]);
  let yBasis = snapVector(m.elements[4], m.elements[5], m.elements[6]);

  if (Math.abs(xBasis.dot(yBasis)) > 0.1) {
    if (xBasis.x !== 0) yBasis = new THREE.Vector3(0, 1, 0);
    else if (xBasis.y !== 0) yBasis = new THREE.Vector3(0, 0, 1);
    else yBasis = new THREE.Vector3(1, 0, 0);
  }

  const zBasis = new THREE.Vector3().crossVectors(xBasis, yBasis).normalize();
  yBasis.crossVectors(zBasis, xBasis).normalize();

  const snappedMatrix = new THREE.Matrix4().makeBasis(xBasis, yBasis, zBasis);
  cubie.quaternion.setFromRotationMatrix(snappedMatrix);
  cubie.updateMatrix();
}

// Generate high-resolution crisp canvas texture with centered navigation label
function createCenterStickerTexture(
  label: string,
  sectionNumber: string,
  bgColor: string,
  textColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 512);

  // Inner boundary stroke
  ctx.strokeStyle = textColor;
  ctx.lineWidth = 10;
  ctx.globalAlpha = 0.35;
  ctx.strokeRect(32, 32, 448, 448);

  // Corner ticks
  ctx.globalAlpha = 0.6;
  ctx.lineWidth = 4;
  const tick = 24;
  ctx.beginPath(); ctx.moveTo(42, 42); ctx.lineTo(42 + tick, 42); ctx.moveTo(42, 42); ctx.lineTo(42, 42 + tick); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(470, 42); ctx.lineTo(470 - tick, 42); ctx.moveTo(470, 42); ctx.lineTo(470, 42 + tick); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(42, 470); ctx.lineTo(42 + tick, 470); ctx.moveTo(42, 470); ctx.lineTo(42, 470 - tick); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(470, 470); ctx.lineTo(470 - tick, 470); ctx.moveTo(470, 470); ctx.lineTo(470, 470 - tick); ctx.stroke();

  // Typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = textColor;

  // Section index number
  ctx.globalAlpha = 0.65;
  ctx.font = '700 48px "Space Grotesk", -apple-system, sans-serif';
  ctx.fillText(sectionNumber, 256, 195);

  // Center navigation label
  ctx.globalAlpha = 1.0;
  const fontSize = label.length > 8 ? 58 : 74;
  ctx.font = `800 ${fontSize}px "Space Grotesk", -apple-system, sans-serif`;
  ctx.fillText(label.toUpperCase(), 256, 290);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

export const RubiksCubeCanvas: React.FC<RubiksCubeCanvasProps> = ({
  activeFace = 'hero',
  onFaceSelect,
  onFaceHover,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeFaceRef = useRef(activeFace);
  const onFaceSelectRef = useRef(onFaceSelect);
  const onFaceHoverRef = useRef(onFaceHover);
  const setFaceTargetRef = useRef<((face: CubeFace) => void) | null>(null);

  activeFaceRef.current = activeFace;
  onFaceSelectRef.current = onFaceSelect;
  onFaceHoverRef.current = onFaceHover;

  useEffect(() => {
    if (setFaceTargetRef.current) {
      setFaceTargetRef.current(activeFace);
    }
  }, [activeFace]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- 1. Scene, Camera, Renderer ---
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // --- 2. Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);
    keyLight.position.set(7, 10, 8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfff8ee, 1.1);
    fillLight.position.set(-8, -4, 5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.6);
    rimLight.position.set(0, 6, -9);
    scene.add(rimLight);

    // Contact shadow plane
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const gradient = sCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
      gradient.addColorStop(0, 'rgba(11, 11, 10, 0.32)');
      gradient.addColorStop(0.4, 'rgba(11, 11, 10, 0.14)');
      gradient.addColorStop(1, 'rgba(11, 11, 10, 0)');
      sCtx.fillStyle = gradient;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.35;
    scene.add(shadowMesh);

    // --- 3. Rubik's Cube Model Construction ---
    const cubeRoot = new THREE.Group();
    scene.add(cubeRoot);

    const initialConfig = FACE_CONFIGS[activeFaceRef.current] || FACE_CONFIGS.hero;
    cubeRoot.rotation.set(...initialConfig.euler);

    const cubieSize = 0.94;
    const cubieGeo = new THREE.BoxGeometry(cubieSize, cubieSize, cubieSize);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111112,
      roughness: 0.32,
      metalness: 0.08,
    });

    const stickerSize = 0.84;
    const stickerDepth = 0.02;
    const stickerGeo = new THREE.BoxGeometry(stickerSize, stickerSize, stickerDepth);

    // Plain sticker materials
    const plainMaterials = {
      green: new THREE.MeshPhysicalMaterial({ color: TRADITIONAL_COLORS.green, roughness: 0.14, clearcoat: 0.45 }),
      blue: new THREE.MeshPhysicalMaterial({ color: TRADITIONAL_COLORS.blue, roughness: 0.14, clearcoat: 0.45 }),
      white: new THREE.MeshPhysicalMaterial({ color: TRADITIONAL_COLORS.white, roughness: 0.14, clearcoat: 0.45 }),
      yellow: new THREE.MeshPhysicalMaterial({ color: TRADITIONAL_COLORS.yellow, roughness: 0.14, clearcoat: 0.45 }),
      red: new THREE.MeshPhysicalMaterial({ color: TRADITIONAL_COLORS.red, roughness: 0.14, clearcoat: 0.45 }),
      orange: new THREE.MeshPhysicalMaterial({ color: TRADITIONAL_COLORS.orange, roughness: 0.14, clearcoat: 0.45 }),
    };

    // Center Sticker Textures with Navigation Labels
    const centerTextures = {
      green: createCenterStickerTexture('ABOUT', '01', TRADITIONAL_COLORS.green, '#FFFFFF'),
      blue: createCenterStickerTexture('SKILLS', '02', TRADITIONAL_COLORS.blue, '#FFFFFF'),
      yellow: createCenterStickerTexture('PROJECTS', '03', TRADITIONAL_COLORS.yellow, '#0B0B0A'),
      red: createCenterStickerTexture('ACHIEVEMENTS', '04', TRADITIONAL_COLORS.red, '#FFFFFF'),
      white: createCenterStickerTexture('EDUCATION', '05', TRADITIONAL_COLORS.white, '#0B0B0A'),
      orange: createCenterStickerTexture('CONTACT', '06', TRADITIONAL_COLORS.orange, '#FFFFFF'),
    };

    const centerMaterials = {
      green: new THREE.MeshPhysicalMaterial({ map: centerTextures.green, roughness: 0.14, clearcoat: 0.45 }),
      blue: new THREE.MeshPhysicalMaterial({ map: centerTextures.blue, roughness: 0.14, clearcoat: 0.45 }),
      yellow: new THREE.MeshPhysicalMaterial({ map: centerTextures.yellow, roughness: 0.14, clearcoat: 0.45 }),
      red: new THREE.MeshPhysicalMaterial({ map: centerTextures.red, roughness: 0.14, clearcoat: 0.45 }),
      white: new THREE.MeshPhysicalMaterial({ map: centerTextures.white, roughness: 0.14, clearcoat: 0.45 }),
      orange: new THREE.MeshPhysicalMaterial({ map: centerTextures.orange, roughness: 0.14, clearcoat: 0.45 }),
    };

    const cubies: THREE.Mesh[] = [];
    const interactiveStickers: THREE.Mesh[] = [];
    const offset = 0.472;

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (x === 0 && y === 0 && z === 0) continue;

          const cubie = new THREE.Mesh(cubieGeo, coreMat);
          cubie.position.set(x, y, z);
          cubeRoot.add(cubie);
          cubies.push(cubie);

          // Front (+Z): Green -> ABOUT
          if (z === 1) {
            const isCenter = x === 0 && y === 0;
            const mat = (isCenter ? centerMaterials.green : plainMaterials.green).clone();
            const sticker = new THREE.Mesh(stickerGeo, mat);
            sticker.position.set(0, 0, offset);
            sticker.userData = { face: 'front', isCenter, label: 'ABOUT', normal: new THREE.Vector3(0, 0, 1), cubie };
            cubie.add(sticker);
            interactiveStickers.push(sticker);
          }

          // Back (-Z): Blue -> SKILLS
          if (z === -1) {
            const isCenter = x === 0 && y === 0;
            const mat = (isCenter ? centerMaterials.blue : plainMaterials.blue).clone();
            const sticker = new THREE.Mesh(stickerGeo, mat);
            sticker.position.set(0, 0, -offset);
            sticker.rotation.y = Math.PI;
            sticker.userData = { face: 'back', isCenter, label: 'SKILLS', normal: new THREE.Vector3(0, 0, -1), cubie };
            cubie.add(sticker);
            interactiveStickers.push(sticker);
          }

          // Bottom (-Y): Yellow -> PROJECTS
          if (y === -1) {
            const isCenter = x === 0 && z === 0;
            const mat = (isCenter ? centerMaterials.yellow : plainMaterials.yellow).clone();
            const sticker = new THREE.Mesh(stickerGeo, mat);
            sticker.position.set(0, -offset, 0);
            sticker.rotation.x = Math.PI / 2;
            sticker.userData = { face: 'bottom', isCenter, label: 'PROJECTS', normal: new THREE.Vector3(0, -1, 0), cubie };
            cubie.add(sticker);
            interactiveStickers.push(sticker);
          }

          // Right (+X): Red -> ACHIEVEMENTS
          if (x === 1) {
            const isCenter = y === 0 && z === 0;
            const mat = (isCenter ? centerMaterials.red : plainMaterials.red).clone();
            const sticker = new THREE.Mesh(stickerGeo, mat);
            sticker.position.set(offset, 0, 0);
            sticker.rotation.y = Math.PI / 2;
            sticker.userData = { face: 'right', isCenter, label: 'ACHIEVEMENTS', normal: new THREE.Vector3(1, 0, 0), cubie };
            cubie.add(sticker);
            interactiveStickers.push(sticker);
          }

          // Top (+Y): White -> EDUCATION
          if (y === 1) {
            const isCenter = x === 0 && z === 0;
            const mat = (isCenter ? centerMaterials.white : plainMaterials.white).clone();
            const sticker = new THREE.Mesh(stickerGeo, mat);
            sticker.position.set(0, offset, 0);
            sticker.rotation.x = -Math.PI / 2;
            sticker.userData = { face: 'top', isCenter, label: 'EDUCATION', normal: new THREE.Vector3(0, 1, 0), cubie };
            cubie.add(sticker);
            interactiveStickers.push(sticker);
          }

          // Left (-X): Orange -> CONTACT
          if (x === -1) {
            const isCenter = y === 0 && z === 0;
            const mat = (isCenter ? centerMaterials.orange : plainMaterials.orange).clone();
            const sticker = new THREE.Mesh(stickerGeo, mat);
            sticker.position.set(-offset, 0, 0);
            sticker.rotation.y = -Math.PI / 2;
            sticker.userData = { face: 'left', isCenter, label: 'CONTACT', normal: new THREE.Vector3(-1, 0, 0), cubie };
            cubie.add(sticker);
            interactiveStickers.push(sticker);
          }
        }
      }
    }

    // --- 4. Layer Rotation Engine & Move Queue ---
    let pivotGroup: THREE.Group | null = null;
    let activeMove: {
      axis: 'x' | 'y' | 'z';
      layer: -1 | 0 | 1;
      angle: number;
      startTime: number;
      duration: number;
      cubies: THREE.Object3D[];
    } | null = null;

    const moveQueue: Array<{
      axis: 'x' | 'y' | 'z';
      layer: -1 | 0 | 1;
      angle: number;
    }> = [];

    const startLayerRotation = (axis: 'x' | 'y' | 'z', layer: -1 | 0 | 1, angle: number, duration: number = 210) => {
      if (activeMove) {
        moveQueue.push({ axis, layer, angle });
        return;
      }

      pivotGroup = new THREE.Group();
      cubeRoot.add(pivotGroup);

      const layerCubies: THREE.Object3D[] = [];
      cubies.forEach((c) => {
        if (Math.round(c.position[axis]) === layer) {
          layerCubies.push(c);
        }
      });

      layerCubies.forEach((c) => {
        pivotGroup!.attach(c);
      });

      activeMove = {
        axis,
        layer,
        angle,
        startTime: performance.now(),
        duration,
        cubies: layerCubies,
      };
    };

    const finishLayerRotation = () => {
      if (!activeMove || !pivotGroup) return;

      const { axis, angle, cubies: layerCubies } = activeMove;
      pivotGroup.rotation[axis] = angle;
      pivotGroup.updateMatrixWorld(true);

      layerCubies.forEach((c) => {
        cubeRoot.attach(c);
        snapCubieTransform(c);
      });

      cubeRoot.remove(pivotGroup);
      pivotGroup = null;
      activeMove = null;
    };

    // --- 5. Directional Cursor Layer Control & Hover Highlighting ---
    const raycaster = new THREE.Raycaster();
    const mouseNorm = new THREE.Vector2(-999, -999);

    const DRAG_THRESHOLD = 20; // 20px deliberate drag gesture threshold

    let isPointerDown = false;
    let isDownOnCube = false;
    let isCursorInBox = false;
    let clickedSticker: THREE.Mesh | null = null;
    let clickedWorldPoint = new THREE.Vector3();
    let startPointer = { x: 0, y: 0 };
    let gestureTurnRegistered = false;
    let totalDragDist = 0;

    // Background orbit state & interaction timer
    const orbitVelocity = { x: 0, y: 0 };
    let prevOrbitPos = { x: 0, y: 0 };

    let isNavigatingToFace = false;
    let lastInteractionTime = -10000; // negative so auto-spin starts immediately on page load
    const autoSpinSpeed = 0.0035; // gentle, elegant showroom rotation speed

    const targetQuaternion = new THREE.Quaternion();
    const targetEuler = new THREE.Euler(...initialConfig.euler);
    targetQuaternion.setFromEuler(targetEuler);

    const updateTargetFace = (face: CubeFace) => {
      const cfg = FACE_CONFIGS[face] || FACE_CONFIGS.hero;
      targetEuler.set(...cfg.euler);
      targetQuaternion.setFromEuler(targetEuler);
      if (face !== 'hero') {
        isNavigatingToFace = true;
        lastInteractionTime = performance.now();
      }
    };

    setFaceTargetRef.current = updateTargetFace;

    // Subtly highlight hovered layer or center square
    let lastHighlightedSticker: THREE.Mesh | null = null;
    const highlightLayer = (sticker: THREE.Mesh | null) => {
      if (sticker === lastHighlightedSticker) return;
      lastHighlightedSticker = sticker;

      if (!sticker) {
        interactiveStickers.forEach((stk) => {
          (stk.material as THREE.MeshPhysicalMaterial).emissive.setHex(0x000000);
        });
        if (onFaceHoverRef.current) onFaceHoverRef.current(null);
        return;
      }

      const isCenter = sticker.userData.isCenter;
      const face = sticker.userData.face as CubeFace;

      if (isCenter) {
        if (onFaceHoverRef.current) onFaceHoverRef.current(face);
        container.style.cursor = 'pointer';
      } else {
        container.style.cursor = 'grab';
      }

      const cubie = sticker.userData.cubie as THREE.Mesh;
      const pos = cubie.position;

      interactiveStickers.forEach((stk) => {
        const otherCubie = stk.userData.cubie as THREE.Mesh;
        const mat = stk.material as THREE.MeshPhysicalMaterial;

        if (isCenter) {
          if (stk === sticker) {
            mat.emissive.setHex(0xffffff);
            mat.emissiveIntensity = 0.35;
          } else {
            mat.emissive.setHex(0x000000);
          }
        } else {
          const sameLayerY = Math.round(otherCubie.position.y) === Math.round(pos.y);
          if (sameLayerY && stk.userData.face === sticker.userData.face) {
            mat.emissive.setHex(0xffffff);
            mat.emissiveIntensity = 0.22;
          } else {
            mat.emissive.setHex(0x000000);
          }
        }
      });
    };

    // Helper to raycast sticker & 3D world intersection point under client coords
    const getHitAt = (clientX: number, clientY: number): { sticker: THREE.Mesh; point: THREE.Vector3 } | null => {
      const rect = container.getBoundingClientRect();
      const mx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const my = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(mx, my), camera);
      const intersects = raycaster.intersectObjects(interactiveStickers);
      if (intersects.length > 0) {
        return {
          sticker: intersects[0].object as THREE.Mesh,
          point: intersects[0].point.clone(),
        };
      }
      return null;
    };

    // Physically accurate layer rotation calculated from 3D camera projection
    const executeLayerTurnFromDrag = (
      sticker: THREE.Mesh,
      hitPoint: THREE.Vector3,
      dx: number,
      dy: number
    ) => {
      const cubie = sticker.userData.cubie as THREE.Mesh;

      // Determine cubie's current position in cubeRoot space (-1, 0, or 1)
      const cubieWorldPos = new THREE.Vector3();
      cubie.getWorldPosition(cubieWorldPos);
      const invCubeMatrix = cubeRoot.matrixWorld.clone().invert();
      const cubieLocalPos = cubieWorldPos.applyMatrix4(invCubeMatrix);
      const cx = Math.max(-1, Math.min(1, Math.round(cubieLocalPos.x))) as -1 | 0 | 1;
      const cy = Math.max(-1, Math.min(1, Math.round(cubieLocalPos.y))) as -1 | 0 | 1;
      const cz = Math.max(-1, Math.min(1, Math.round(cubieLocalPos.z))) as -1 | 0 | 1;

      // Determine local face normal of this sticker in cubeRoot space
      const stickerWorldQuat = new THREE.Quaternion();
      sticker.getWorldQuaternion(stickerWorldQuat);
      const stickerWorldNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(stickerWorldQuat).normalize();

      const cubeWorldQuat = new THREE.Quaternion();
      cubeRoot.getWorldQuaternion(cubeWorldQuat);
      const invCubeQuat = cubeWorldQuat.clone().invert();
      const stickerLocalNormal = stickerWorldNormal.clone().applyQuaternion(invCubeQuat);

      let nx = 0, ny = 0, nz = 0;
      const ax = Math.abs(stickerLocalNormal.x);
      const ay = Math.abs(stickerLocalNormal.y);
      const az = Math.abs(stickerLocalNormal.z);
      if (ax >= ay && ax >= az) nx = Math.sign(stickerLocalNormal.x) || 1;
      else if (ay >= ax && ay >= az) ny = Math.sign(stickerLocalNormal.y) || 1;
      else nz = Math.sign(stickerLocalNormal.z) || 1;

      // Candidate rotation axes: perpendicular to the sticker's normal
      const candidateAxes: Array<{ axis: 'x' | 'y' | 'z'; layer: -1 | 0 | 1 }> = [];
      if (nx !== 0) {
        candidateAxes.push({ axis: 'y', layer: cy });
        candidateAxes.push({ axis: 'z', layer: cz });
      } else if (ny !== 0) {
        candidateAxes.push({ axis: 'x', layer: cx });
        candidateAxes.push({ axis: 'z', layer: cz });
      } else {
        candidateAxes.push({ axis: 'x', layer: cx });
        candidateAxes.push({ axis: 'y', layer: cy });
      }

      // Project positive rotation (+90 deg) of each candidate axis to screen coordinates
      const rect = container.getBoundingClientRect();
      const toScreen = (vWorld: THREE.Vector3) => {
        const p = vWorld.clone().project(camera);
        return new THREE.Vector2(
          ((p.x + 1) / 2) * rect.width,
          ((-p.y + 1) / 2) * rect.height
        );
      };

      const p0Screen = toScreen(hitPoint);
      const userDragVec = new THREE.Vector2(dx, dy);

      let bestAxis: 'x' | 'y' | 'z' = candidateAxes[0].axis;
      let bestLayer: -1 | 0 | 1 = candidateAxes[0].layer;
      let bestAngle = Math.PI / 2;
      let maxScore = -1;

      const cubeCenter = new THREE.Vector3();
      cubeRoot.getWorldPosition(cubeCenter);
      const rVec = hitPoint.clone().sub(cubeCenter);

      for (const cand of candidateAxes) {
        const localAxisVec = new THREE.Vector3(
          cand.axis === 'x' ? 1 : 0,
          cand.axis === 'y' ? 1 : 0,
          cand.axis === 'z' ? 1 : 0
        );
        const worldAxisVec = localAxisVec.clone().applyQuaternion(cubeWorldQuat).normalize();

        // Tangential velocity vector under positive rotation around worldAxisVec:
        // v = omega x r (positive right-hand rotation around worldAxisVec)
        const worldVel = new THREE.Vector3().crossVectors(worldAxisVec, rVec);
        if (worldVel.lengthSq() < 0.001) {
          const cubieWorldP = new THREE.Vector3();
          cubie.getWorldPosition(cubieWorldP);
          worldVel.crossVectors(worldAxisVec, cubieWorldP.sub(cubeCenter));
        }

        const testStepPoint = hitPoint.clone().addScaledVector(worldVel.normalize(), 0.15);
        const p1Screen = toScreen(testStepPoint);
        const screenMoveVec = new THREE.Vector2().subVectors(p1Screen, p0Screen);

        if (screenMoveVec.lengthSq() > 0.00001) {
          screenMoveVec.normalize();
          const dot = userDragVec.dot(screenMoveVec);
          const score = Math.abs(dot);

          if (score > maxScore) {
            maxScore = score;
            bestAxis = cand.axis;
            bestLayer = cand.layer;
            // If user drag is along positive screen motion, rotate +PI/2; otherwise -PI/2
            bestAngle = dot >= 0 ? Math.PI / 2 : -Math.PI / 2;
          }
        }
      }

      // Enqueue or execute rotation
      if (activeMove) {
        moveQueue.push({ axis: bestAxis, layer: bestLayer, angle: bestAngle });
      } else {
        startLayerRotation(bestAxis, bestLayer, bestAngle, 190);
      }
    };

    // Pointer Handlers with Mouse & Touch support
    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      lastInteractionTime = performance.now();
      isNavigatingToFace = false; // user interaction cancels any automated slerp immediately
      orbitVelocity.x = 0;
      orbitVelocity.y = 0;
      startPointer = { x: e.clientX, y: e.clientY };
      prevOrbitPos = { x: e.clientX, y: e.clientY };
      totalDragDist = 0;
      gestureTurnRegistered = false;

      const hit = getHitAt(e.clientX, e.clientY);
      // Secondary button, middle button, or shift-drag allows rotating the whole cube even if starting on a sticker
      if (e.button === 2 || e.buttons === 2 || e.shiftKey || !hit) {
        isDownOnCube = false;
        clickedSticker = null;
      } else {
        isDownOnCube = true;
        clickedSticker = hit.sticker;
        clickedWorldPoint.copy(hit.point);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouseNorm.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNorm.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (!isPointerDown) {
        const hit = getHitAt(e.clientX, e.clientY);
        if (hit) {
          highlightLayer(hit.sticker);
        } else {
          highlightLayer(null);
          container.style.cursor = 'default';
        }
        return;
      }

      lastInteractionTime = performance.now();

      const dx = e.clientX - startPointer.x;
      const dy = e.clientY - startPointer.y;
      const dragDist = Math.hypot(dx, dy);
      totalDragDist += Math.hypot(e.movementX || 0, e.movementY || 0);

      // --- A. DIRECTIONAL CURSOR LAYER ROTATION WITH GESTURE QUEUING ---
      if (isDownOnCube && clickedSticker && !gestureTurnRegistered) {
        if (dragDist >= DRAG_THRESHOLD) {
          gestureTurnRegistered = true;
          executeLayerTurnFromDrag(clickedSticker, clickedWorldPoint, dx, dy);
        }
      } else if (!isDownOnCube) {
        // --- B. BACKGROUND / WHOLE-CUBE ORBIT ---
        const deltaX = e.clientX - prevOrbitPos.x;
        const deltaY = e.clientY - prevOrbitPos.y;

        orbitVelocity.x = deltaX * 0.005;
        orbitVelocity.y = deltaY * 0.005;

        const rotY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), orbitVelocity.x);
        const rotX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), orbitVelocity.y);
        cubeRoot.quaternion.multiplyQuaternions(rotY, cubeRoot.quaternion);
        cubeRoot.quaternion.multiplyQuaternions(rotX, cubeRoot.quaternion);

        prevOrbitPos = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;

      const rect = container.getBoundingClientRect();
      const isInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      isCursorInBox = isInside;
      // If cursor released outside the box, immediately eligible to resume rotating
      lastInteractionTime = isInside ? performance.now() : performance.now() - 3000;

      const dx = e.clientX - startPointer.x;
      const dy = e.clientY - startPointer.y;
      const dragDist = Math.hypot(dx, dy);

      // Quick flick detection if not triggered during pointermove
      if (isDownOnCube && clickedSticker && !gestureTurnRegistered && dragDist >= DRAG_THRESHOLD) {
        gestureTurnRegistered = true;
        executeLayerTurnFromDrag(clickedSticker, clickedWorldPoint, dx, dy);
      } else if (isDownOnCube && clickedSticker && !gestureTurnRegistered && totalDragDist < 10 && dragDist < 10) {
        // Click on center square to navigate
        if (clickedSticker.userData.isCenter) {
          const face = clickedSticker.userData.face as CubeFace;
          updateTargetFace(face);

          if (onFaceSelectRef.current) {
            onFaceSelectRef.current(face);
          }
        }
      }

      isDownOnCube = false;
      clickedSticker = null;
      gestureTurnRegistered = false;
    };

    const onPointerEnter = () => {
      isCursorInBox = true;
    };

    const onPointerLeave = () => {
      isCursorInBox = false;
      highlightLayer(null);
      container.style.cursor = 'default';
      // Once cursor is out of the box, it can again start rotating!
      if (!isPointerDown) {
        lastInteractionTime = performance.now() - 3000;
      }
    };

    const onContextMenu = (e: MouseEvent) => e.preventDefault();
    container.addEventListener('contextmenu', onContextMenu);

    container.style.touchAction = 'none';
    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // --- 6. Resize ---
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      if (width < 640) camera.position.z = 8.6;
      else if (width < 1024) camera.position.z = 7.6;
      else camera.position.z = 6.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // --- 7. Animation Loop (Auto-Spin with Inactivity Pause/Resume) ---
    let animId: number;
    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();

      // 1. Process active cursor-driven layer rotation or execute next queued move
      if (activeMove && pivotGroup) {
        lastInteractionTime = now;
        const progress = Math.min(1, (now - activeMove.startTime) / activeMove.duration);
        const easedProgress = easeInOutCubic(progress);

        pivotGroup.rotation[activeMove.axis] = activeMove.angle * easedProgress;

        if (progress >= 1) {
          finishLayerRotation();
        }
      } else if (moveQueue.length > 0) {
        lastInteractionTime = now;
        const next = moveQueue.shift()!;
        startLayerRotation(next.axis, next.layer, next.angle, 190);
      }

      // 2. Handle Whole-Cube Rotation (Auto-Spin, Inactivity Timer, and Manual Damping)
      const isInteracting = isPointerDown || !!activeMove || moveQueue.length > 0;
      const inactiveDuration = now - lastInteractionTime;

      if (isNavigatingToFace) {
        // Smoothly bring selected face to front
        cubeRoot.quaternion.slerp(targetQuaternion, 0.08);
        if (cubeRoot.quaternion.angleTo(targetQuaternion) < 0.005) {
          cubeRoot.quaternion.copy(targetQuaternion);
          isNavigatingToFace = false;
          lastInteractionTime = now;
        }
      } else if (isPointerDown) {
        // Active manual dragging: orbit is applied immediately in onPointerMove
      } else {
        // Inertial damping of manual orbit
        if (Math.abs(orbitVelocity.x) > 0.0001 || Math.abs(orbitVelocity.y) > 0.0001) {
          const rotY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), orbitVelocity.x);
          const rotX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), orbitVelocity.y);
          cubeRoot.quaternion.multiplyQuaternions(rotY, cubeRoot.quaternion);
          cubeRoot.quaternion.multiplyQuaternions(rotX, cubeRoot.quaternion);
          orbitVelocity.x *= 0.90;
          orbitVelocity.y *= 0.90;
          lastInteractionTime = now;
        } else {
          // Stationary state:
          // Resume automatic spinning:
          // - If cursor is out of the box, resume rotating immediately!
          // - If cursor is inside the box, resume after approximately 3 seconds of inactivity
          const canSpin = !isInteracting && (!isCursorInBox || inactiveDuration >= 3000);
          if (canSpin) {
            // Smoothly ease in auto-spin over 400ms when resuming
            const ramp = !isCursorInBox ? 1.0 : Math.min(1, (inactiveDuration - 3000) / 400);
            const currentSpeed = autoSpinSpeed * ramp;
            const spinQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), currentSpeed);
            cubeRoot.quaternion.premultiply(spinQuat);
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('contextmenu', onContextMenu);
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      setFaceTargetRef.current = null;

      renderer.dispose();
      cubieGeo.dispose();
      coreMat.dispose();
      stickerGeo.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTexture.dispose();

      Object.values(plainMaterials).forEach(m => m.dispose());
      Object.values(centerMaterials).forEach(m => m.dispose());
      Object.values(centerTextures).forEach(t => t.dispose());

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};
