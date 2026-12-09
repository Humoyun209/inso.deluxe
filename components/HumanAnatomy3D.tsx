'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getUpperBodyAnatomyMesh } from '@/lib/anatomySdfMesh';
import type { OrganTarget } from '@/lib/brandsData';
import type { Language } from '@/lib/insopharm-data';

export interface ProjectedAnchor {
  x: number; // 0..460 SVG viewport coordinates
  y: number; // 0..320 SVG viewport coordinates
}

interface CameraGoal {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

// Camera frames the full waist-up model cleanly left-of-center (~34% of frame)
// so the entire figure from waist ring to crown stays unobstructed by the product card.
const CAMERA_GOALS: Record<OrganTarget, CameraGoal> = {
  'lungs-gi': { pos: [0.68, 0.14, 4.32], lookAt: [0.54, 0.08, 0] },
  'stomach-gi': { pos: [0.64, -0.14, 3.88], lookAt: [0.48, -0.16, 0.02] },
  'heart-vessels': { pos: [0.78, 0.12, 3.68], lookAt: [0.46, 0.06, 0.04] },
  'brain-cns': { pos: [0.66, 0.72, 3.25], lookAt: [0.38, 0.56, 0.02] },
  'blood-hematology': { pos: [0.68, 0.14, 4.26], lookAt: [0.54, 0.08, 0] },
  'muscles-motor': { pos: [1.05, 0.16, 3.92], lookAt: [0.5, 0.08, 0.02] },
  vitality: { pos: [0.66, 0.14, 4.36], lookAt: [0.54, 0.08, 0] },
  'systemic-gmp': { pos: [0.68, 0.14, 4.32], lookAt: [0.54, 0.08, 0] },
};

// Exact 3D anchor inside the upper-body model for callout leader line tracking
const ORGAN_WORLD_ANCHORS: Record<OrganTarget, [number, number, number]> = {
  'lungs-gi': [0.13, 0.1, 0.05],
  'stomach-gi': [-0.07, -0.24, 0.06],
  'heart-vessels': [-0.05, 0.06, 0.08],
  'brain-cns': [0.02, 0.89, 0.04],
  'blood-hematology': [0.0, 0.08, 0.1],
  'muscles-motor': [0.34, 0.22, 0.06],
  vitality: [0.0, 0.06, 0.08],
  'systemic-gmp': [0.0, 0.08, 0.12],
};

const DRAG_HINT: Record<Language, string> = {
  ru: '3D · Можно вращать',
  uz: '3D · Aylantirish mumkin',
  en: '3D · Drag to rotate',
  zh: '3D · 可拖拽旋转',
};

function createVariableTube(
  curve: THREE.CatmullRomCurve3,
  radiusFn: (t: number) => number,
  tubularSegments = 36,
  radialSegments = 14
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, pt);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const r = radiusFn(t);

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      normal.x = cos * N.x + sin * B.x;
      normal.y = cos * N.y + sin * B.y;
      normal.z = cos * N.z + sin * B.z;
      normal.normalize();

      vertex.x = pt.x + r * normal.x;
      vertex.y = pt.y + r * normal.y;
      vertex.z = pt.z + r * normal.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(normal.x, normal.y, normal.z);
    }
  }

  for (let j = 1; j <= tubularSegments; j++) {
    for (let i = 1; i <= radialSegments; i++) {
      const a = (radialSegments + 1) * (j - 1) + (i - 1);
      const b = (radialSegments + 1) * j + (i - 1);
      const c = (radialSegments + 1) * j + i;
      const d = (radialSegments + 1) * (j - 1) + i;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  return geo;
}

/**
 * Deforms a high-subdivision sphere into a folded cortical hemisphere with gyri & sulci.
 */
function createBrainHemisphereGeometry(side: 1 | -1): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(0.112, 4);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    v.x *= 0.66;
    v.y *= 0.86;
    v.z *= 1.24;

    if (v.x * side < 0) {
      v.x *= 0.35;
    }

    const fold =
      Math.sin(v.x * 52 + v.y * 38) * Math.cos(v.z * 46 - v.y * 28) * 0.0085 +
      Math.sin(v.z * 68 + v.x * 24) * 0.004;

    v.addScaledVector(v.clone().normalize(), fold);

    if (v.y < -0.02 && v.z > 0.02) {
      v.x *= 1.05;
    }

    pos.setXYZ(i, v.x, v.y, v.z);

    const t = THREE.MathUtils.clamp((fold + 0.01) / 0.02, 0, 1);
    const c = new THREE.Color().setRGB(
      THREE.MathUtils.lerp(0.68, 0.99, t),
      THREE.MathUtils.lerp(0.32, 0.64, t),
      THREE.MathUtils.lerp(0.46, 0.74, t)
    );
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted anatomical lung geometry (tapered apex, diaphragmatic concavity, left cardiac notch).
 */
function createLungGeometry(isLeft: boolean): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.14, 32, 24);
  const pos = geo.attributes.position;
  const side = isLeft ? -1 : 1;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const yn = y / 0.14;
    const widthScale = THREE.MathUtils.lerp(1.08, 0.56, (yn + 1) * 0.5);
    x *= widthScale * (isLeft ? 0.86 : 0.94);
    z *= THREE.MathUtils.lerp(1.14, 0.72, (yn + 1) * 0.5);
    y *= 1.56;

    if (y < -0.14) {
      y = -0.14 + (y + 0.14) * 0.25;
    }

    if (isLeft && x > 0.01 && y < 0.06 && z > -0.02) {
      x -= 0.048 * Math.max(0, 1 - Math.abs(y + 0.05) * 4);
    }

    const fissure = Math.exp(-Math.pow((y - (-0.02 + z * 0.35)) * 18, 2));
    x -= side * fissure * 0.008;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted anatomical 3D heart tilted toward left-anterior cardiac apex.
 */
function createHeartChamberGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.088, 32, 24);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const yn = y / 0.088;
    const taper = THREE.MathUtils.lerp(0.32, 1.06, Math.pow((yn + 1) * 0.5, 0.65));
    x *= taper * 0.94;
    z *= taper * 0.88;
    y *= 1.18;

    const groove = Math.exp(-Math.pow((x - 0.01) * 32, 2)) * 0.007;
    z -= groove;

    x -= (1 - (yn + 1) * 0.5) * 0.028;
    z += (1 - (yn + 1) * 0.5) * 0.018;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted two-lobe Liver geometry sitting beneath the right diaphragm.
 */
function createLiverGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.11, 28, 20);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    x *= 1.38;
    y *= 0.62;
    z *= 0.96;

    if (x < 0) {
      const t = THREE.MathUtils.clamp(-x / 0.15, 0, 1);
      y *= 1 - t * 0.55;
      z *= 1 - t * 0.42;
      y += t * 0.022;
    }

    if (y < 0) {
      y *= 0.72;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

export default function HumanAnatomy3D({
  target,
  vitality,
  reducedMotion,
  lang,
  onProjectAnchor,
}: {
  target: OrganTarget;
  vitality: boolean;
  reducedMotion: boolean;
  lang: Language;
  onProjectAnchor?: (pt: ProjectedAnchor) => void;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const fallbackRef = useRef<HTMLDivElement | null>(null);

  const targetRef = useRef<OrganTarget>(target);
  const vitalityRef = useRef<boolean>(vitality);
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  const onProjectRef = useRef(onProjectAnchor);

  useEffect(() => {
    targetRef.current = target;
  }, [target]);

  useEffect(() => {
    vitalityRef.current = vitality;
  }, [vitality]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    onProjectRef.current = onProjectAnchor;
  }, [onProjectAnchor]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cleanupScene: (() => void) | null = null;
    let isVisible = false;
    let hasSize = container.clientWidth > 0 && container.clientHeight > 0;

    const mountScene = () => {
      if (cleanupScene || !isVisible || !hasSize) return;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        fallbackRef.current?.classList.remove('hidden');
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 30);
      const initGoal = CAMERA_GOALS[targetRef.current];
      const currentCamPos = new THREE.Vector3(...initGoal.pos);
      const currentLookAt = new THREE.Vector3(...initGoal.lookAt);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // 3-Point Medical Studio Lighting
      const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 1.35);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
      keyLight.position.set(2.2, 2.8, 3.2);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x67e8f9, 1.45);
      rimLight.position.set(-2.6, 1.5, -2.0);
      scene.add(rimLight);

      const warmFill = new THREE.DirectionalLight(0xfda4af, 0.65);
      warmFill.position.set(-1.6, -1.2, 2.2);
      scene.add(warmFill);

      const organLight = new THREE.PointLight(0xff6b8b, 1.4, 2.4);
      organLight.position.set(0.05, 0.08, 0.45);
      scene.add(organLight);

      const bodyRig = new THREE.Group();
      scene.add(bodyRig);

      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      // =========================================================================
      // 1. TRANSPARENT SCULPTURAL UPPER-BODY SHELL (Fresnel Medical Glass)
      // =========================================================================
      const meshData = getUpperBodyAnatomyMesh();
      const shellGeo = track(new THREE.BufferGeometry());
      shellGeo.setAttribute('position', new THREE.BufferAttribute(meshData.positions, 3));
      shellGeo.setAttribute('normal', new THREE.BufferAttribute(meshData.normals, 3));
      shellGeo.setIndex(new THREE.BufferAttribute(meshData.indices, 1));

      const shellUniforms = {
        uRimColor: { value: new THREE.Color('#7DD3FC') },
        uCoreColor: { value: new THREE.Color('#0E2A4F') },
        uSpecularColor: { value: new THREE.Color('#E0F2FE') },
        uOpacity: { value: 0.72 },
      };

      const shellMaterial = track(
        new THREE.ShaderMaterial({
          uniforms: shellUniforms,
          transparent: true,
          depthWrite: false,
          side: THREE.FrontSide,
          vertexShader: `
            varying vec3 vNormalWorld;
            varying vec3 vViewDir;
            varying float vPosY;
            void main() {
              vec4 worldPos = modelMatrix * vec4(position, 1.0);
              vNormalWorld = normalize(mat3(modelMatrix) * normal);
              vViewDir = normalize(cameraPosition - worldPos.xyz);
              vPosY = position.y;
              gl_Position = projectionMatrix * viewMatrix * worldPos;
            }
          `,
          fragmentShader: `
            uniform vec3 uRimColor;
            uniform vec3 uCoreColor;
            uniform vec3 uSpecularColor;
            uniform float uOpacity;
            varying vec3 vNormalWorld;
            varying vec3 vViewDir;
            varying float vPosY;

            void main() {
              vec3 N = normalize(vNormalWorld);
              vec3 V = normalize(vViewDir);
              float ndotv = max(dot(N, V), 0.0);
              float fresnel = pow(1.0 - ndotv, 2.35);

              vec3 L = normalize(vec3(0.55, 0.75, 0.85));
              vec3 H = normalize(L + V);
              float spec = pow(max(dot(N, H), 0.0), 36.0) * 0.42;

              float waistRim = smoothstep(-0.84, -0.94, vPosY) * 0.45;

              vec3 color = mix(uCoreColor, uRimColor, clamp(fresnel * 1.15 + waistRim, 0.0, 1.0));
              color += uSpecularColor * spec;

              float alpha = clamp(0.065 + fresnel * uOpacity + spec * 0.45 + waistRim * 0.35, 0.0, 0.86);
              gl_FragColor = vec4(color, alpha);
            }
          `,
        })
      );

      const shellMesh = new THREE.Mesh(shellGeo, shellMaterial);
      shellMesh.renderOrder = 10;
      bodyRig.add(shellMesh);

      // Waist holographic plinth rings ("выше пояса" anatomical base)
      const waistRingMat = track(
        new THREE.MeshBasicMaterial({
          color: '#67E8F9',
          transparent: true,
          opacity: 0.38,
        })
      );
      const waistOuterRing = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.36, 0.005, 12, 64)),
        waistRingMat
      );
      waistOuterRing.rotation.x = Math.PI / 2;
      waistOuterRing.scale.set(1, 0.64, 1);
      waistOuterRing.position.y = -0.92;
      waistOuterRing.renderOrder = 9;
      bodyRig.add(waistOuterRing);

      const waistInnerRing = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.47, 0.003, 10, 64)),
        track(
          new THREE.MeshBasicMaterial({
            color: '#38BDF8',
            transparent: true,
            opacity: 0.16,
          })
        )
      );
      waistInnerRing.rotation.x = Math.PI / 2;
      waistInnerRing.scale.set(1, 0.66, 1);
      waistInnerRing.position.y = -0.94;
      waistInnerRing.renderOrder = 9;
      bodyRig.add(waistInnerRing);

      // =========================================================================
      // 2. INTERNAL SKELETAL FRAME (Spine, Ribcage, Clavicles, Sternum)
      // =========================================================================
      const skeletonGroup = new THREE.Group();
      bodyRig.add(skeletonGroup);

      const boneMat = track(
        new THREE.MeshPhysicalMaterial({
          color: '#BFDBFE',
          emissive: '#38BDF8',
          emissiveIntensity: 0.14,
          roughness: 0.35,
          transparent: true,
          opacity: 0.17,
          depthWrite: false,
        })
      );

      for (let i = 0; i < 17; i++) {
        const t = i / 16;
        const y = THREE.MathUtils.lerp(-0.78, 0.56, t);
        const z = -0.095 + Math.sin(t * Math.PI * 1.6) * 0.028;
        const vertMesh = new THREE.Mesh(
          track(new THREE.CylinderGeometry(0.032 - t * 0.008, 0.034 - t * 0.008, 0.044, 12)),
          boneMat
        );
        vertMesh.position.set(0, y, z);
        vertMesh.renderOrder = 1;
        skeletonGroup.add(vertMesh);
      }

      for (let r = 0; r < 7; r++) {
        const t = r / 6;
        const yTop = THREE.MathUtils.lerp(0.27, -0.15, t);
        const halfW = THREE.MathUtils.lerp(0.18, 0.255, Math.sin(t * Math.PI * 0.72 + 0.35));
        const depth = THREE.MathUtils.lerp(0.115, 0.155, Math.sin(t * Math.PI * 0.72 + 0.35));

        for (const side of [-1, 1] as const) {
          const ribCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(side * 0.025, yTop + 0.025, -0.095),
            new THREE.Vector3(side * halfW * 0.78, yTop + 0.01, -0.06),
            new THREE.Vector3(side * halfW, yTop - 0.025, 0.015),
            new THREE.Vector3(side * halfW * 0.65, yTop - 0.055, depth),
            new THREE.Vector3(side * (r > 4 ? 0.08 : 0.032), yTop - 0.045, depth + 0.015),
          ]);
          const ribMesh = new THREE.Mesh(
            track(new THREE.TubeGeometry(ribCurve, 22, 0.0075, 8, false)),
            boneMat
          );
          ribMesh.renderOrder = 1;
          skeletonGroup.add(ribMesh);
        }
      }

      for (const side of [-1, 1] as const) {
        const clavCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.026, 0.36, 0.11),
          new THREE.Vector3(side * 0.16, 0.385, 0.115),
          new THREE.Vector3(side * 0.36, 0.355, 0.035),
        ]);
        const clav = new THREE.Mesh(
          track(new THREE.TubeGeometry(clavCurve, 18, 0.011, 8, false)),
          boneMat
        );
        clav.renderOrder = 1;
        skeletonGroup.add(clav);
      }

      const sternumMesh = new THREE.Mesh(track(new THREE.BoxGeometry(0.044, 0.27, 0.018)), boneMat);
      sternumMesh.position.set(0, 0.18, 0.145);
      sternumMesh.rotation.x = -0.09;
      sternumMesh.renderOrder = 1;
      skeletonGroup.add(sternumMesh);

      // =========================================================================
      // 3. REALISTIC COLORED 3D ANATOMICAL ORGANS
      // =========================================================================
      const makeOrganMat = (
        color: string,
        emissive: string,
        opts?: { vertexColors?: boolean; clearcoat?: number; roughness?: number; opacity?: number }
      ) =>
        track(
          new THREE.MeshPhysicalMaterial({
            color,
            emissive,
            emissiveIntensity: 0.22,
            roughness: opts?.roughness ?? 0.34,
            metalness: 0.02,
            clearcoat: opts?.clearcoat ?? 0.52,
            clearcoatRoughness: 0.25,
            vertexColors: opts?.vertexColors ?? false,
            transparent: true,
            opacity: opts?.opacity ?? 0.96,
          })
        );

      // --- 3A. BRAIN & CNS ---
      const brainGroup = new THREE.Group();
      bodyRig.add(brainGroup);

      const brainMat = makeOrganMat('#F8B4C4', '#F472B6', {
        vertexColors: true,
        clearcoat: 0.4,
        roughness: 0.38,
      });
      const leftHemi = new THREE.Mesh(track(createBrainHemisphereGeometry(-1)), brainMat);
      leftHemi.position.set(-0.044, 0.905, -0.022);
      leftHemi.renderOrder = 4;
      brainGroup.add(leftHemi);

      const rightHemi = new THREE.Mesh(track(createBrainHemisphereGeometry(1)), brainMat);
      rightHemi.position.set(0.044, 0.905, -0.022);
      rightHemi.renderOrder = 4;
      brainGroup.add(rightHemi);

      const cerebellumMat = makeOrganMat('#E598A8', '#EC4899', { clearcoat: 0.35 });
      for (const side of [-1, 1] as const) {
        const cereb = new THREE.Mesh(track(new THREE.SphereGeometry(0.042, 18, 14)), cerebellumMat);
        cereb.scale.set(1.05, 0.72, 0.95);
        cereb.position.set(side * 0.042, 0.8, -0.088);
        cereb.renderOrder = 4;
        brainGroup.add(cereb);
      }

      const spinalCordCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.85, -0.045),
        new THREE.Vector3(0, 0.68, -0.055),
        new THREE.Vector3(0, 0.42, -0.082),
        new THREE.Vector3(0, 0.05, -0.095),
        new THREE.Vector3(0, -0.45, -0.085),
      ]);
      const spinalCordMat = makeOrganMat('#F9A8D4', '#EC4899', { clearcoat: 0.45 });
      const spinalCord = new THREE.Mesh(
        track(new THREE.TubeGeometry(spinalCordCurve, 28, 0.011, 10, false)),
        spinalCordMat
      );
      spinalCord.renderOrder = 3;
      brainGroup.add(spinalCord);

      const neuralMat = track(
        new THREE.MeshBasicMaterial({
          color: '#FCE7F3',
          transparent: true,
          opacity: 0.7,
        })
      );
      [
        [
          new THREE.Vector3(-0.07, 0.92, 0.05),
          new THREE.Vector3(-0.04, 0.96, -0.02),
          new THREE.Vector3(0.03, 0.95, -0.04),
          new THREE.Vector3(0.08, 0.89, 0.03),
        ],
        [
          new THREE.Vector3(0.01, 0.86, -0.04),
          new THREE.Vector3(-0.06, 0.89, -0.07),
          new THREE.Vector3(-0.08, 0.93, 0.0),
        ],
      ].forEach((pts) => {
        const nCurve = new THREE.CatmullRomCurve3(pts);
        const nTube = new THREE.Mesh(
          track(new THREE.TubeGeometry(nCurve, 18, 0.0032, 6, false)),
          neuralMat
        );
        nTube.renderOrder = 5;
        brainGroup.add(nTube);
      });

      // --- 3B. LUNGS & TRACHEA ---
      const lungsGroup = new THREE.Group();
      bodyRig.add(lungsGroup);

      const lungMat = makeOrganMat('#E98690', '#FB7185', {
        clearcoat: 0.48,
        roughness: 0.36,
        opacity: 0.9,
      });
      const tracheaMat = makeOrganMat('#FBCFE8', '#F472B6', {
        clearcoat: 0.3,
        roughness: 0.45,
        opacity: 0.92,
      });

      const rightLung = new THREE.Mesh(track(createLungGeometry(false)), lungMat);
      rightLung.position.set(0.132, 0.11, -0.01);
      rightLung.rotation.z = -0.07;
      rightLung.renderOrder = 4;
      lungsGroup.add(rightLung);

      const leftLung = new THREE.Mesh(track(createLungGeometry(true)), lungMat);
      leftLung.position.set(-0.138, 0.115, -0.012);
      leftLung.rotation.z = 0.08;
      leftLung.renderOrder = 4;
      lungsGroup.add(leftLung);

      const tracheaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.49, 0.015),
        new THREE.Vector3(0, 0.34, 0.012),
        new THREE.Vector3(0, 0.23, 0.004),
      ]);
      const tracheaMesh = new THREE.Mesh(
        track(new THREE.TubeGeometry(tracheaCurve, 16, 0.017, 12, false)),
        tracheaMat
      );
      tracheaMesh.renderOrder = 3;
      lungsGroup.add(tracheaMesh);

      for (const side of [-1, 1] as const) {
        const bronchus = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0.235, 0.004),
          new THREE.Vector3(side * 0.085, 0.16, -0.005),
          new THREE.Vector3(side * 0.14, 0.08, -0.012),
        ]);
        const bMesh = new THREE.Mesh(
          track(createVariableTube(bronchus, (t) => 0.014 * (1 - t * 0.55), 16, 10)),
          tracheaMat
        );
        bMesh.renderOrder = 5;
        lungsGroup.add(bMesh);
      }

      // --- 3C. HEART & VASCULAR SYSTEM ---
      const heartGroup = new THREE.Group();
      bodyRig.add(heartGroup);

      const heartPivot = new THREE.Group();
      heartPivot.position.set(-0.048, 0.072, 0.052);
      heartGroup.add(heartPivot);

      const heartMat = makeOrganMat('#C81E3A', '#E11D48', {
        clearcoat: 0.72,
        roughness: 0.24,
      });
      const heartMesh = new THREE.Mesh(track(createHeartChamberGeometry()), heartMat);
      heartMesh.rotation.set(0.14, 0.18, 0.36);
      heartMesh.renderOrder = 5;
      heartPivot.add(heartMesh);

      const arteryMat = makeOrganMat('#E11D48', '#FB7185', { clearcoat: 0.65, roughness: 0.28 });
      const veinMat = makeOrganMat('#2563EB', '#38BDF8', { clearcoat: 0.55, roughness: 0.3 });

      const aorticArchCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.015, 0.06, 0.015),
        new THREE.Vector3(0.012, 0.16, 0.012),
        new THREE.Vector3(-0.015, 0.19, -0.025),
        new THREE.Vector3(-0.032, 0.08, -0.065),
      ]);
      const aorticArch = new THREE.Mesh(
        track(createVariableTube(aorticArchCurve, (t) => THREE.MathUtils.lerp(0.022, 0.016, t), 22, 12)),
        arteryMat
      );
      aorticArch.renderOrder = 5;
      heartPivot.add(aorticArch);

      const svcCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.065, 0.21, -0.01),
        new THREE.Vector3(0.055, 0.09, 0.002),
        new THREE.Vector3(0.038, 0.02, 0.008),
      ]);
      const svcMesh = new THREE.Mesh(
        track(new THREE.TubeGeometry(svcCurve, 14, 0.015, 10, false)),
        veinMat
      );
      svcMesh.renderOrder = 5;
      heartPivot.add(svcMesh);

      const vesselsGroup = new THREE.Group();
      bodyRig.add(vesselsGroup);

      const arterialRoutes: [number, number, number][][] = [
        [
          [-0.04, 0.12, -0.02],
          [-0.02, -0.15, -0.045],
          [-0.01, -0.55, -0.04],
          [-0.01, -0.84, -0.03],
        ],
        [
          [0.02, 0.25, 0.04],
          [0.048, 0.45, 0.01],
          [0.055, 0.72, 0.0],
        ],
        [
          [-0.02, 0.25, 0.04],
          [-0.048, 0.45, 0.01],
          [-0.055, 0.72, 0.0],
        ],
        [
          [0.03, 0.27, 0.03],
          [0.24, 0.3, 0.01],
          [0.44, 0.23, -0.015],
          [0.52, -0.22, -0.035],
          [0.5, -0.76, 0.055],
        ],
        [
          [-0.03, 0.27, 0.03],
          [-0.24, 0.3, 0.01],
          [-0.44, 0.23, -0.015],
          [-0.52, -0.22, -0.035],
          [-0.5, -0.76, 0.055],
        ],
      ];

      const vesselCurves: THREE.CatmullRomCurve3[] = [];
      arterialRoutes.forEach((pts) => {
        const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
        vesselCurves.push(curve);
        const art = new THREE.Mesh(
          track(createVariableTube(curve, (t) => 0.0085 * (1 - t * 0.42), 26, 8)),
          arteryMat
        );
        art.renderOrder = 3;
        vesselsGroup.add(art);

        const veinCurve = new THREE.CatmullRomCurve3(
          pts.map((p) => new THREE.Vector3(p[0] + (p[0] >= 0 ? 0.014 : -0.014), p[1], p[2] + 0.01))
        );
        const vn = new THREE.Mesh(
          track(createVariableTube(veinCurve, (t) => 0.0075 * (1 - t * 0.42), 26, 8)),
          veinMat
        );
        vn.renderOrder = 3;
        vesselsGroup.add(vn);
      });

      // --- 3D. GI / HEPATOBILIARY (Liver, Stomach, Pancreas) ---
      const giGroup = new THREE.Group();
      bodyRig.add(giGroup);

      const liverMat = makeOrganMat('#8B2635', '#9F1239', {
        clearcoat: 0.62,
        roughness: 0.26,
      });
      const liverMesh = new THREE.Mesh(track(createLiverGeometry()), liverMat);
      liverMesh.position.set(0.088, -0.17, 0.048);
      liverMesh.rotation.set(0.08, -0.14, 0.16);
      liverMesh.renderOrder = 4;
      giGroup.add(liverMesh);

      const stomachMat = makeOrganMat('#EA7C58', '#FB923C', {
        clearcoat: 0.52,
        roughness: 0.32,
      });
      const stomachCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.01, 0.25, -0.01),
        new THREE.Vector3(-0.025, -0.05, 0.01),
        new THREE.Vector3(-0.11, -0.19, 0.055),
        new THREE.Vector3(-0.1, -0.29, 0.068),
        new THREE.Vector3(-0.02, -0.28, 0.055),
        new THREE.Vector3(0.03, -0.34, 0.035),
      ]);
      const stomachMesh = new THREE.Mesh(
        track(
          createVariableTube(
            stomachCurve,
            (t) => {
              if (t < 0.35) return 0.013;
              const bell = Math.sin(((t - 0.35) / 0.5) * Math.PI);
              return 0.016 + Math.max(0, bell) * 0.054;
            },
            38,
            16
          )
        ),
        stomachMat
      );
      stomachMesh.renderOrder = 4;
      giGroup.add(stomachMesh);

      const pancreasMat = makeOrganMat('#F59E0B', '#FBBF24', { clearcoat: 0.45, roughness: 0.35 });
      const pancreasCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.01, -0.31, 0.025),
        new THREE.Vector3(-0.07, -0.28, 0.018),
        new THREE.Vector3(-0.16, -0.24, 0.005),
      ]);
      const pancreasMesh = new THREE.Mesh(
        track(createVariableTube(pancreasCurve, (t) => 0.026 * (1 - t * 0.45), 18, 12)),
        pancreasMat
      );
      pancreasMesh.renderOrder = 5;
      giGroup.add(pancreasMesh);

      // --- 3E. HEMATOLOGY / SPLEEN + MARROW + FLOWING BLOOD CELLS ---
      const hematologyGroup = new THREE.Group();
      bodyRig.add(hematologyGroup);

      const spleenMat = makeOrganMat('#881337', '#EF4444', { clearcoat: 0.65 });
      const spleenMesh = new THREE.Mesh(track(new THREE.SphereGeometry(0.048, 20, 16)), spleenMat);
      spleenMesh.scale.set(0.85, 1.28, 0.68);
      spleenMesh.position.set(-0.2, -0.21, -0.025);
      spleenMesh.rotation.z = 0.25;
      spleenMesh.renderOrder = 4;
      hematologyGroup.add(spleenMesh);

      const marrowMat = makeOrganMat('#DC2626', '#F87171', { clearcoat: 0.4, opacity: 0.85 });
      const marrowCore = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.014, 0.19, 8, 14)), marrowMat);
      marrowCore.position.set(0, 0.16, 0.145);
      marrowCore.renderOrder = 5;
      hematologyGroup.add(marrowCore);

      const FLOW_COUNT = 34;
      const flowParticlesGeo = track(new THREE.SphereGeometry(0.009, 8, 8));
      const flowParticlesMat = track(
        new THREE.MeshBasicMaterial({
          color: '#FDA4AF',
          transparent: true,
          opacity: 0.9,
        })
      );
      const flowParticles: { mesh: THREE.Mesh; curveIdx: number; offset: number; speed: number }[] =
        [];
      for (let i = 0; i < FLOW_COUNT; i++) {
        const m = new THREE.Mesh(flowParticlesGeo, flowParticlesMat);
        m.renderOrder = 6;
        hematologyGroup.add(m);
        flowParticles.push({
          mesh: m,
          curveIdx: i % vesselCurves.length,
          offset: (i / FLOW_COUNT) % 1,
          speed: 0.22 + (i % 4) * 0.04,
        });
      }

      // --- 3F. MUSCLES & MOTOR NERVES ---
      const musclesGroup = new THREE.Group();
      bodyRig.add(musclesGroup);

      const muscleMat = makeOrganMat('#BE123C', '#FB7185', {
        clearcoat: 0.45,
        roughness: 0.38,
        opacity: 0.86,
      });
      const nerveMat = track(
        new THREE.MeshBasicMaterial({
          color: '#FBBF24',
          transparent: true,
          opacity: 0.95,
        })
      );

      for (const side of [-1, 1] as const) {
        const pec = new THREE.Mesh(track(new THREE.SphereGeometry(0.11, 20, 16)), muscleMat);
        pec.scale.set(1.25, 0.82, 0.48);
        pec.position.set(side * 0.19, 0.17, 0.105);
        pec.rotation.z = -side * 0.14;
        pec.renderOrder = 4;
        musclesGroup.add(pec);

        const delt = new THREE.Mesh(track(new THREE.SphereGeometry(0.088, 18, 14)), muscleMat);
        delt.scale.set(0.82, 1.32, 0.88);
        delt.position.set(side * 0.425, 0.24, -0.01);
        delt.rotation.z = side * 0.22;
        delt.renderOrder = 4;
        musclesGroup.add(delt);

        const bicep = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.048, 0.2, 8, 14)), muscleMat);
        bicep.position.set(side * 0.49, 0.0, -0.02);
        bicep.rotation.z = side * 0.19;
        bicep.renderOrder = 4;
        musclesGroup.add(bicep);

        const nerveCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.02, 0.44, -0.06),
          new THREE.Vector3(side * 0.22, 0.34, -0.02),
          new THREE.Vector3(side * 0.43, 0.22, 0.01),
          new THREE.Vector3(side * 0.51, -0.18, -0.01),
          new THREE.Vector3(side * 0.5, -0.7, 0.06),
        ]);
        const nerveTube = new THREE.Mesh(
          track(createVariableTube(nerveCurve, (t) => 0.0065 * (1 - t * 0.4), 24, 8)),
          nerveMat
        );
        nerveTube.renderOrder = 6;
        musclesGroup.add(nerveTube);
      }

      // --- 3G. VITALITY BIO-ORBITAL NODES ---
      const vitalityGroup = new THREE.Group();
      bodyRig.add(vitalityGroup);

      const orbitMat = track(
        new THREE.MeshBasicMaterial({
          color: '#6EE7B7',
          transparent: true,
          opacity: 0.45,
        })
      );
      const vitOrbit1 = new THREE.Mesh(track(new THREE.TorusGeometry(0.52, 0.004, 10, 72)), orbitMat);
      vitOrbit1.position.set(0, 0.05, 0);
      vitOrbit1.rotation.set(Math.PI / 2.6, 0.25, 0);
      vitalityGroup.add(vitOrbit1);

      const vitOrbit2 = new THREE.Mesh(track(new THREE.TorusGeometry(0.46, 0.0035, 10, 72)), orbitMat);
      vitOrbit2.position.set(0, 0.08, 0);
      vitOrbit2.rotation.set(Math.PI / 2.4, -0.45, 0.2);
      vitalityGroup.add(vitOrbit2);

      const nodeGeo = track(new THREE.SphereGeometry(0.022, 14, 14));
      const nodeMat = track(
        new THREE.MeshBasicMaterial({
          color: '#FBBF24',
          transparent: true,
          opacity: 0.92,
        })
      );
      const orbitNodes: {
        mesh: THREE.Mesh;
        radius: number;
        angle: number;
        yOff: number;
        tilt: number;
      }[] = [];
      for (let i = 0; i < 6; i++) {
        const n = new THREE.Mesh(nodeGeo, nodeMat);
        n.renderOrder = 11;
        vitalityGroup.add(n);
        orbitNodes.push({
          mesh: n,
          radius: 0.46 + (i % 2) * 0.08,
          angle: (i / 6) * Math.PI * 2,
          yOff: (i % 3) * 0.14 - 0.1,
          tilt: i % 2 === 0 ? 0.26 : -0.32,
        });
      }

      // --- 3H. SYSTEMIC GMP SHIELD ---
      const gmpGroup = new THREE.Group();
      bodyRig.add(gmpGroup);

      const gmpMat = track(
        new THREE.MeshBasicMaterial({
          color: '#93C5FD',
          wireframe: true,
          transparent: true,
          opacity: 0.34,
        })
      );
      const gmpShield = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.32, 0.28, 0.56, 6, 3, true)),
        gmpMat
      );
      gmpShield.position.set(0, 0.04, 0.02);
      gmpShield.renderOrder = 11;
      gmpGroup.add(gmpShield);

      // =========================================================================
      // 4. INTERACTIVE DRAG ROTATION & RESPONSIVE RESIZE
      // =========================================================================
      let isDragging = false;
      let lastPointerX = 0;
      let lastPointerY = 0;
      let userYaw = -0.14;
      let userPitch = 0.02;
      let targetYaw = -0.14;
      let targetPitch = 0.02;
      let lastInteractionTime = 0;

      const canvas = renderer.domElement;
      canvas.style.cursor = 'grab';

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        canvas.style.cursor = 'grabbing';
        canvas.setPointerCapture(e.pointerId);
        lastInteractionTime = performance.now();
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        targetYaw = THREE.MathUtils.clamp(targetYaw + dx * 0.0085, -1.25, 1.25);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0045, -0.32, 0.32);
        lastInteractionTime = performance.now();
      };

      const onPointerUp = (e: PointerEvent) => {
        if (!isDragging) return;
        isDragging = false;
        canvas.style.cursor = 'grab';
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        lastInteractionTime = performance.now();
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);

      const onInnerResize = () => {
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const innerRO = new ResizeObserver(onInnerResize);
      innerRO.observe(container);

      // =========================================================================
      // 5. ANIMATION & VISUAL STATE LOOP
      // =========================================================================
      let rafId = 0;
      const startTime = performance.now();
      const tmpGoalPos = new THREE.Vector3();
      const tmpGoalLook = new THREE.Vector3();
      const tmpAnchorWorld = new THREE.Vector3();
      const tmpFlowPos = new THREE.Vector3();

      const applyVisualFocus = (
        t: number,
        activeTarget: OrganTarget,
        isVitality: boolean,
        isReduced: boolean
      ) => {
        if (isVitality) {
          shellUniforms.uRimColor.value.set('#6EE7B7');
          shellUniforms.uCoreColor.value.set('#0B352D');
          shellUniforms.uSpecularColor.value.set('#FDE68A');
          waistRingMat.color.set('#34D399');
        } else if (activeTarget === 'muscles-motor') {
          shellUniforms.uRimColor.value.set('#FDA4AF');
          shellUniforms.uCoreColor.value.set('#1E1B38');
          shellUniforms.uSpecularColor.value.set('#FFE4E6');
          waistRingMat.color.set('#FB7185');
        } else {
          shellUniforms.uRimColor.value.set('#7DD3FC');
          shellUniforms.uCoreColor.value.set('#0C264A');
          shellUniforms.uSpecularColor.value.set('#E0F2FE');
          waistRingMat.color.set('#67E8F9');
        }

        const brainActive = activeTarget === 'brain-cns';
        const lungsActive = activeTarget === 'lungs-gi';
        const heartActive = activeTarget === 'heart-vessels';
        const giActive = activeTarget === 'stomach-gi' || activeTarget === 'lungs-gi';
        const bloodActive = activeTarget === 'blood-hematology' || activeTarget === 'heart-vessels';
        const muscleActive = activeTarget === 'muscles-motor';
        const gmpActive = activeTarget === 'systemic-gmp';

        const setGroupDim = (
          mat: THREE.MeshPhysicalMaterial,
          highlighted: boolean,
          baseEmissive: number,
          baseOpacity: number
        ) => {
          if (isVitality) {
            mat.emissiveIntensity = baseEmissive * 1.15;
            mat.opacity = Math.max(0.75, baseOpacity);
          } else if (highlighted) {
            mat.emissiveIntensity = baseEmissive * 1.75;
            mat.opacity = baseOpacity;
          } else {
            mat.emissiveIntensity = 0.05;
            mat.opacity = 0.24;
          }
        };

        setGroupDim(brainMat, brainActive, 0.25, 0.98);
        setGroupDim(cerebellumMat, brainActive, 0.2, 0.94);
        setGroupDim(spinalCordMat, brainActive || muscleActive, 0.28, 0.95);
        neuralMat.opacity = brainActive ? 0.85 : 0.1;

        setGroupDim(lungMat, lungsActive, 0.22, 0.88);
        setGroupDim(tracheaMat, lungsActive, 0.24, 0.9);

        setGroupDim(heartMat, heartActive, 0.34, 0.98);
        setGroupDim(arteryMat, bloodActive, 0.26, 0.94);
        setGroupDim(veinMat, bloodActive, 0.22, 0.9);

        setGroupDim(liverMat, giActive, 0.24, 0.95);
        setGroupDim(stomachMat, activeTarget === 'stomach-gi' || lungsActive, 0.28, 0.96);
        setGroupDim(pancreasMat, activeTarget === 'stomach-gi', 0.35, 0.97);

        setGroupDim(spleenMat, activeTarget === 'blood-hematology', 0.34, 0.96);
        setGroupDim(marrowMat, activeTarget === 'blood-hematology', 0.42, 0.92);
        flowParticlesMat.opacity = bloodActive ? 0.95 : isVitality ? 0.55 : 0.18;

        musclesGroup.visible = muscleActive;
        vitalityGroup.visible = isVitality;
        gmpGroup.visible = gmpActive;

        if (!isReduced) {
          const breath = 1 + Math.sin(t * 1.45) * 0.025;
          rightLung.scale.set(breath, 1 + Math.sin(t * 1.45) * 0.015, breath);
          leftLung.scale.set(breath, 1 + Math.sin(t * 1.45) * 0.015, breath);

          const beatWave = Math.pow(Math.max(0, Math.sin(t * 3.6)), 8);
          const beatScale = 1 + beatWave * 0.055;
          heartPivot.scale.set(beatScale, beatScale, beatScale);

          flowParticles.forEach((p) => {
            const u = (p.offset + t * p.speed) % 1;
            vesselCurves[p.curveIdx].getPointAt(u, tmpFlowPos);
            p.mesh.position.copy(tmpFlowPos);
          });

          if (isVitality) {
            vitOrbit1.rotation.z = t * 0.35;
            vitOrbit2.rotation.z = -t * 0.28;
            orbitNodes.forEach((n, idx) => {
              const a = n.angle + t * (idx % 2 === 0 ? 0.55 : -0.45);
              n.mesh.position.set(
                Math.cos(a) * n.radius,
                n.yOff + Math.sin(a) * n.radius * n.tilt,
                Math.sin(a) * n.radius
              );
            });
          }

          if (gmpActive) {
            gmpShield.rotation.y = t * 0.28;
          }
        }

        if (isVitality) {
          organLight.color.set('#34D399');
          organLight.position.set(0, 0.06, 0.45);
        } else if (brainActive) {
          organLight.color.set('#F472B6');
          organLight.position.set(0, 0.9, 0.4);
        } else if (activeTarget === 'stomach-gi') {
          organLight.color.set('#FB923C');
          organLight.position.set(-0.04, -0.22, 0.45);
        } else {
          organLight.color.set('#FB7185');
          organLight.position.set(0, 0.08, 0.45);
        }
      };

      const tick = () => {
        const now = performance.now();
        const t = (now - startTime) * 0.001;
        const activeTarget = targetRef.current;
        const isVitality = vitalityRef.current;
        const isReduced = reducedMotionRef.current;

        const goal = CAMERA_GOALS[activeTarget];
        tmpGoalPos.set(...goal.pos);
        tmpGoalLook.set(...goal.lookAt);

        const lerpAlpha = isReduced ? 1 : 0.075;
        currentCamPos.lerp(tmpGoalPos, lerpAlpha);
        currentLookAt.lerp(tmpGoalLook, lerpAlpha);
        camera.position.copy(currentCamPos);
        camera.lookAt(currentLookAt);

        const idleElapsed = (now - lastInteractionTime) * 0.001;
        if (!isDragging && !isReduced && idleElapsed > 2.8) {
          const baseYaw =
            activeTarget === 'muscles-motor'
              ? -0.28
              : activeTarget === 'heart-vessels'
              ? -0.1
              : -0.14;
          targetYaw = baseYaw + Math.sin(t * 0.42) * 0.16;
          targetPitch = 0.02 + Math.cos(t * 0.35) * 0.03;
        }

        userYaw += (targetYaw - userYaw) * (isReduced ? 1 : 0.09);
        userPitch += (targetPitch - userPitch) * (isReduced ? 1 : 0.09);
        bodyRig.rotation.y = userYaw;
        bodyRig.rotation.x = userPitch;

        applyVisualFocus(t, activeTarget, isVitality, isReduced);

        renderer.render(scene, camera);

        if (onProjectRef.current) {
          const anchorLocal = ORGAN_WORLD_ANCHORS[activeTarget];
          tmpAnchorWorld.set(...anchorLocal).applyMatrix4(bodyRig.matrixWorld);
          tmpAnchorWorld.project(camera);
          const sx = THREE.MathUtils.clamp(((tmpAnchorWorld.x + 1) * 0.5) * 460, 28, 332);
          const sy = THREE.MathUtils.clamp(((1 - tmpAnchorWorld.y) * 0.5) * 320, 32, 290);
          onProjectRef.current({ x: sx, y: sy });
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);

      cleanupScene = () => {
        cancelAnimationFrame(rafId);
        innerRO.disconnect();
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerUp);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    };

    const unmountScene = () => {
      if (cleanupScene) {
        cleanupScene();
        cleanupScene = null;
      }
    };

    const syncLifecycle = () => {
      if (isVisible && hasSize) {
        mountScene();
      } else {
        unmountScene();
      }
    };

    const sizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      hasSize = Boolean(rect && rect.width > 10 && rect.height > 10);
      syncLifecycle();
    });
    sizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        syncLifecycle();
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(container);

    return () => {
      io.disconnect();
      sizeObserver.disconnect();
      unmountScene();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className="w-full h-full touch-pan-y select-none"
        aria-label="Interactive 3D anatomical upper-body model"
      />
      <div
        ref={fallbackRef}
        className="hidden absolute inset-0 items-center justify-center flex text-white/40 text-xs"
      >
        WebGL 3D View Unavailable
      </div>
      <div className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#0A162B]/70 border border-white/15 px-2.5 py-1 text-[0.625rem] font-medium tracking-wider uppercase text-white/70 backdrop-blur-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-300/80" />
        <span>{DRAG_HINT[lang]}</span>
      </div>
    </div>
  );
}
