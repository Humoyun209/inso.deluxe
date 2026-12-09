/**
 * Procedural Signed-Distance-Field (SDF) + Surface Nets generator for a smooth,
 * anatomically proportioned human upper-body mesh (waist up: cranium, face profile,
 * neck, clavicles, thorax, pectorals, waist cut, shoulders, upper arms, forearms).
 *
 * Uses analytical SDF gradient normals after Laplacian smoothing so WebGL Fresnel /
 * medical-glass shading renders without faceted seams or polygon joints.
 */

export interface AnatomyMeshData {
  positions: Float32Array;
  normals: Float32Array;
  indices: Uint32Array;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smin(a: number, b: number, k: number): number {
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1);
  return b + (a - b) * h - k * h * (1 - h);
}

function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function sdEllipsoid(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number
): number {
  const qx = px - cx;
  const qy = py - cy;
  const qz = pz - cz;
  const ux = qx / rx;
  const uy = qy / ry;
  const uz = qz / rz;
  const k0 = Math.hypot(ux, uy, uz);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);
  const k1 = Math.hypot(qx / (rx * rx), qy / (ry * ry), qz / (rz * rz));
  return (k0 * (k0 - 1)) / Math.max(k1, 1e-6);
}

function sdTaperedCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  ra: number,
  rb: number
): number {
  const pax = px - ax;
  const pay = py - ay;
  const paz = pz - az;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const dotBA = bax * bax + bay * bay + baz * baz;
  const h = clamp((pax * bax + pay * bay + paz * baz) / Math.max(dotBA, 1e-6), 0, 1);
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  const r = ra + (rb - ra) * h;
  return Math.hypot(dx, dy, dz) - r;
}

/**
 * Signed distance field for an adult human upper body (from waist y = -0.92 up to crown y = +1.12).
 * Symmetric across X = 0 for clean bilateral posture.
 */
export function sdfUpperBody(x: number, y: number, z: number): number {
  const ax = Math.abs(x);

  // 1. Head: cranial vault + sculpted jaw/chin + serene nasal bridge + subtle ears
  const cranium = sdEllipsoid(x, y, z, 0, 0.89, -0.025, 0.182, 0.228, 0.212);
  const jaw = sdTaperedCapsule(ax, y, z, 0.0, 0.82, 0.035, 0.0, 0.605, 0.072, 0.145, 0.068);
  const jawAngle = sdEllipsoid(ax, y, z, 0.095, 0.69, 0.005, 0.065, 0.072, 0.082);
  const nose = sdTaperedCapsule(ax, y, z, 0.0, 0.85, 0.175, 0.0, 0.745, 0.205, 0.022, 0.017);
  const ear = sdEllipsoid(ax, y, z, 0.182, 0.815, -0.025, 0.024, 0.048, 0.032);

  let head = smin(cranium, jaw, 0.055);
  head = smin(head, jawAngle, 0.05);
  head = smin(head, nose, 0.028);
  head = smin(head, ear, 0.022);

  // 2. Neck & Sternocleidomastoid / Trapezius
  const neck = sdTaperedCapsule(x, y, z, 0, 0.66, -0.025, 0, 0.37, -0.02, 0.112, 0.132);
  const trapezius = sdTaperedCapsule(ax, y, z, 0.06, 0.50, -0.055, 0.38, 0.345, -0.035, 0.095, 0.088);

  // 3. Thorax, Chest, Ribcage, Waist & Pelvis top (waist-up anatomy)
  const upperChest = sdEllipsoid(x, y, z, 0, 0.22, 0.01, 0.385, 0.23, 0.212);
  const midRibcage = sdEllipsoid(x, y, z, 0, -0.08, 0.0, 0.345, 0.30, 0.195);
  const waistCore = sdEllipsoid(x, y, z, 0, -0.52, -0.005, 0.298, 0.34, 0.178);
  const iliacBase = sdEllipsoid(x, y, z, 0, -0.86, -0.01, 0.335, 0.22, 0.192);

  // Subtle pectorals & clavicles for authentic upper-body musculature
  const pectoral = sdTaperedCapsule(ax, y, z, 0.11, 0.17, 0.125, 0.31, 0.225, 0.085, 0.085, 0.072);
  const clavicle = sdTaperedCapsule(ax, y, z, 0.035, 0.365, 0.118, 0.375, 0.355, 0.04, 0.026, 0.024);

  let torso = smin(upperChest, midRibcage, 0.12);
  torso = smin(torso, waistCore, 0.14);
  torso = smin(torso, iliacBase, 0.11);
  torso = smin(torso, pectoral, 0.065);
  torso = smin(torso, clavicle, 0.035);

  // 4. Arms above waist (deltoids -> upper arms -> elbows -> forearms to wrist near waist)
  const deltoid = sdEllipsoid(ax, y, z, 0.435, 0.27, -0.015, 0.132, 0.135, 0.125);
  const upperArm = sdTaperedCapsule(ax, y, z, 0.445, 0.24, -0.015, 0.545, -0.25, -0.045, 0.114, 0.094);
  const forearm = sdTaperedCapsule(ax, y, z, 0.545, -0.25, -0.045, 0.515, -0.82, 0.065, 0.092, 0.064);

  let arms = smin(deltoid, upperArm, 0.06);
  arms = smin(arms, forearm, 0.045);

  // Combine head -> neck/traps -> torso -> arms seamlessly
  let body = smin(head, neck, 0.045);
  body = smin(body, trapezius, 0.065);
  body = smin(body, torso, 0.085);
  body = smin(body, arms, 0.065);

  // Cleanly beveled waist plane cut at y = -0.92 ("выше пояса")
  const waistPlane = -0.92 - y;
  body = smax(body, waistPlane, 0.035);

  return body;
}

function sdfNormal(x: number, y: number, z: number): [number, number, number] {
  const h = 0.008;
  const nx = sdfUpperBody(x + h, y, z) - sdfUpperBody(x - h, y, z);
  const ny = sdfUpperBody(x, y + h, z) - sdfUpperBody(x, y - h, z);
  const nz = sdfUpperBody(x, y, z + h) - sdfUpperBody(x, y, z - h);
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

let cachedMesh: AnatomyMeshData | null = null;

/**
 * Generates (and caches) a smooth watertight Surface Nets mesh of the human upper body.
 * Runs once (~20 ms) and reuses the typed arrays across brand transitions.
 */
export function getUpperBodyAnatomyMesh(): AnatomyMeshData {
  if (cachedMesh) return cachedMesh;

  const minX = -0.74;
  const maxX = 0.74;
  const minY = -1.02;
  const maxY = 1.22;
  const minZ = -0.34;
  const maxZ = 0.34;

  const nx = 54;
  const ny = 76;
  const nz = 34;

  const dx = (maxX - minX) / (nx - 1);
  const dy = (maxY - minY) / (ny - 1);
  const dz = (maxZ - minZ) / (nz - 1);

  const totalSamples = nx * ny * nz;
  const scalar = new Float32Array(totalSamples);

  const idx3 = (ix: number, iy: number, iz: number) => ix + nx * (iy + ny * iz);

  for (let iz = 0; iz < nz; iz++) {
    const z = minZ + iz * dz;
    for (let iy = 0; iy < ny; iy++) {
      const y = minY + iy * dy;
      for (let ix = 0; ix < nx; ix++) {
        const x = minX + ix * dx;
        scalar[idx3(ix, iy, iz)] = sdfUpperBody(x, y, z);
      }
    }
  }

  // Edge table inside a voxel cube: pairs of corner indices 0..7
  const EDGE_CORNERS: [number, number][] = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [0, 2],
    [1, 3],
    [4, 6],
    [5, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];

  const CORNER_OFFSETS: [number, number, number][] = [
    [0, 0, 0],
    [1, 0, 0],
    [0, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
    [1, 0, 1],
    [0, 1, 1],
    [1, 1, 1],
  ];

  const cellToVert = new Int32Array((nx - 1) * (ny - 1) * (nz - 1));
  cellToVert.fill(-1);
  const cellIdx = (ix: number, iy: number, iz: number) =>
    ix + (nx - 1) * (iy + (ny - 1) * iz);

  const verts: number[] = [];

  for (let iz = 0; iz < nz - 1; iz++) {
    for (let iy = 0; iy < ny - 1; iy++) {
      for (let ix = 0; ix < nx - 1; ix++) {
        const vals = [
          scalar[idx3(ix, iy, iz)],
          scalar[idx3(ix + 1, iy, iz)],
          scalar[idx3(ix, iy + 1, iz)],
          scalar[idx3(ix + 1, iy + 1, iz)],
          scalar[idx3(ix, iy, iz + 1)],
          scalar[idx3(ix + 1, iy, iz + 1)],
          scalar[idx3(ix, iy + 1, iz + 1)],
          scalar[idx3(ix + 1, iy + 1, iz + 1)],
        ];

        let mask = 0;
        for (let c = 0; c < 8; c++) {
          if (vals[c] < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;

        let sx = 0;
        let sy = 0;
        let sz = 0;
        let count = 0;

        for (let e = 0; e < 12; e++) {
          const [c0, c1] = EDGE_CORNERS[e];
          const v0 = vals[c0];
          const v1 = vals[c1];
          if ((v0 < 0) === (v1 < 0)) continue;

          const t = v0 / (v0 - v1);
          const o0 = CORNER_OFFSETS[c0];
          const o1 = CORNER_OFFSETS[c1];

          sx += o0[0] + (o1[0] - o0[0]) * t;
          sy += o0[1] + (o1[1] - o0[1]) * t;
          sz += o0[2] + (o1[2] - o0[2]) * t;
          count++;
        }

        if (count === 0) continue;

        const vx = minX + (ix + sx / count) * dx;
        const vy = minY + (iy + sy / count) * dy;
        const vz = minZ + (iz + sz / count) * dz;

        const vIndex = verts.length / 3;
        verts.push(vx, vy, vz);
        cellToVert[cellIdx(ix, iy, iz)] = vIndex;
      }
    }
  }

  const indicesArr: number[] = [];

  // Connect quads across X edges
  for (let iz = 1; iz < nz - 1; iz++) {
    for (let iy = 1; iy < ny - 1; iy++) {
      for (let ix = 0; ix < nx - 1; ix++) {
        const s0 = scalar[idx3(ix, iy, iz)];
        const s1 = scalar[idx3(ix + 1, iy, iz)];
        if ((s0 < 0) === (s1 < 0)) continue;

        const v00 = cellToVert[cellIdx(ix, iy - 1, iz - 1)];
        const v10 = cellToVert[cellIdx(ix, iy, iz - 1)];
        const v11 = cellToVert[cellIdx(ix, iy, iz)];
        const v01 = cellToVert[cellIdx(ix, iy - 1, iz)];
        if (v00 < 0 || v10 < 0 || v11 < 0 || v01 < 0) continue;

        if (s0 < 0) {
          indicesArr.push(v00, v10, v11, v00, v11, v01);
        } else {
          indicesArr.push(v00, v11, v10, v00, v01, v11);
        }
      }
    }
  }

  // Connect quads across Y edges
  for (let iz = 1; iz < nz - 1; iz++) {
    for (let iy = 0; iy < ny - 1; iy++) {
      for (let ix = 1; ix < nx - 1; ix++) {
        const s0 = scalar[idx3(ix, iy, iz)];
        const s1 = scalar[idx3(ix, iy + 1, iz)];
        if ((s0 < 0) === (s1 < 0)) continue;

        const v00 = cellToVert[cellIdx(ix - 1, iy, iz - 1)];
        const v10 = cellToVert[cellIdx(ix, iy, iz - 1)];
        const v11 = cellToVert[cellIdx(ix, iy, iz)];
        const v01 = cellToVert[cellIdx(ix - 1, iy, iz)];
        if (v00 < 0 || v10 < 0 || v11 < 0 || v01 < 0) continue;

        if (s0 < 0) {
          indicesArr.push(v00, v01, v11, v00, v11, v10);
        } else {
          indicesArr.push(v00, v11, v01, v00, v10, v11);
        }
      }
    }
  }

  // Connect quads across Z edges
  for (let iz = 0; iz < nz - 1; iz++) {
    for (let iy = 1; iy < ny - 1; iy++) {
      for (let ix = 1; ix < nx - 1; ix++) {
        const s0 = scalar[idx3(ix, iy, iz)];
        const s1 = scalar[idx3(ix, iy, iz + 1)];
        if ((s0 < 0) === (s1 < 0)) continue;

        const v00 = cellToVert[cellIdx(ix - 1, iy - 1, iz)];
        const v10 = cellToVert[cellIdx(ix, iy - 1, iz)];
        const v11 = cellToVert[cellIdx(ix, iy, iz)];
        const v01 = cellToVert[cellIdx(ix - 1, iy, iz)];
        if (v00 < 0 || v10 < 0 || v11 < 0 || v01 < 0) continue;

        if (s0 < 0) {
          indicesArr.push(v00, v10, v11, v00, v11, v01);
        } else {
          indicesArr.push(v00, v11, v10, v00, v01, v11);
        }
      }
    }
  }

  // Two light Laplacian smoothing passes to eliminate any residual grid stepping
  const vertCount = verts.length / 3;
  const positions = new Float32Array(verts);
  const accum = new Float32Array(verts.length);
  const counts = new Uint16Array(vertCount);

  for (let pass = 0; pass < 2; pass++) {
    accum.fill(0);
    counts.fill(0);

    for (let i = 0; i < indicesArr.length; i += 3) {
      const a = indicesArr[i];
      const b = indicesArr[i + 1];
      const c = indicesArr[i + 2];

      const pairs: [number, number][] = [
        [a, b],
        [b, c],
        [c, a],
      ];
      for (const [p, q] of pairs) {
        accum[p * 3] += positions[q * 3];
        accum[p * 3 + 1] += positions[q * 3 + 1];
        accum[p * 3 + 2] += positions[q * 3 + 2];
        counts[p]++;

        accum[q * 3] += positions[p * 3];
        accum[q * 3 + 1] += positions[p * 3 + 1];
        accum[q * 3 + 2] += positions[p * 3 + 2];
        counts[q]++;
      }
    }

    for (let v = 0; v < vertCount; v++) {
      const c = counts[v];
      if (!c) continue;
      const yVal = positions[v * 3 + 1];
      // Keep bottom waist edge plane crisp while smoothing body contours
      const alpha = yVal < -0.9 ? 0.14 : 0.42;
      positions[v * 3] += (accum[v * 3] / c - positions[v * 3]) * alpha;
      positions[v * 3 + 1] += (accum[v * 3 + 1] / c - positions[v * 3 + 1]) * alpha;
      positions[v * 3 + 2] += (accum[v * 3 + 2] / c - positions[v * 3 + 2]) * alpha;
    }
  }

  // Compute smooth analytical SDF gradient normals
  const normals = new Float32Array(verts.length);
  for (let v = 0; v < vertCount; v++) {
    const [gx, gy, gz] = sdfNormal(
      positions[v * 3],
      positions[v * 3 + 1],
      positions[v * 3 + 2]
    );
    normals[v * 3] = gx;
    normals[v * 3 + 1] = gy;
    normals[v * 3 + 2] = gz;
  }

  cachedMesh = {
    positions,
    normals,
    indices: new Uint32Array(indicesArr),
  };
  return cachedMesh;
}
