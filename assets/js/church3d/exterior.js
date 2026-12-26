// Ngoại thất Đền Thánh Bác Trạch: mặt tiền Gothic 2 tháp, hông cổ điển, vòm chóp, mặt hậu
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { D, Batch, mat, norm, boxMM, extrude, archOpeningShape, archRingShape, archRise, pinnacleGeo, gableGeo, statueGeo, wingsGeo, columnParts } from './util.js';
import { ATLAS, toAtlas } from './materials.js';

const F = D.F;
const Y1 = 17.3, Y2 = 30.2, Y3 = 39.0;
const UVW = { s: 3 }, UVT = { s: 1.5 };

// ---- khung toạ độ mặt tường: u ngang theo mặt, n hướng ra ngoài ----
function face(x, z, ry) { return { x, z, ry }; }
function fm(f, u, y, n, sx = 1, sy = 1, sz = 1, extraRy = 0) {
  const c = Math.cos(f.ry), s = Math.sin(f.ry);
  return mat(f.x + u * c + n * s, y, f.z - u * s + n * c, f.ry + extraRy, sx, sy, sz);
}
function unitUV(g) { // chuẩn hoá UV về 0..1 theo khung bao
  g.computeBoundingBox(); const b = g.boundingBox, uv = g.attributes.uv, p = g.attributes.position;
  const w = b.max.x - b.min.x || 1, h = b.max.y - b.min.y || 1;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - b.min.x) / w, (p.getY(i) - b.min.y) / h);
  return g;
}
const _cache = {};
function panel(w, hs, dR = 0, atlas = null) { // tấm vòm phẳng (mặt +z), đáy y=0
  const k = [w, hs, dR, atlas && atlas.join()].join('|');
  if (_cache[k]) return _cache[k];
  let g = norm(new THREE.ShapeGeometry(archOpeningShape(w, hs, dR, 14), 6));
  unitUV(g); if (atlas) toAtlas(g, atlas);
  return (_cache[k] = g);
}
function ringGeo(w, hs, t, depth, dR = 0) { // vành vòm + 2 trụ ốp, đáy y=0, z: 0..depth
  const k = ['r', w, hs, t, depth, dR].join('|');
  if (_cache[k]) return _cache[k];
  const parts = [norm(extrude(archRingShape(w, hs, t, dR, 14), depth))];
  if (hs > 0.01) { parts.push(norm(boxMM(-w / 2 - t, 0, 0, -w / 2, hs, depth))); parts.push(norm(boxMM(w / 2, 0, 0, w / 2 + t, hs, depth))); }
  return (_cache[k] = mergeGeometries(parts));
}
function disk(r, seg = 20) { const g = norm(new THREE.CircleGeometry(r, seg)); unitUV(g); return g; }

export function buildExterior(M, opts = {}) {
  const B = new Batch();
  const box = (k, x0, y0, z0, x1, y1, z1, uv = UVW) => B.add(k, boxMM(x0, y0, z0, x1, y1, z1), null, uv);
  const PIN = pinnacleGeo(1, 1);
  const pin = (x, y, z, r, h, k = 'trim') => B.add(k, PIN, mat(x, y, z, 0, r, h, r));
  const ST = statueGeo(), WG = wingsGeo();
  const statue = (x, y, z, h, ry = 0, k = 'white', wings = false) => { B.add(k, ST, mat(x, y, z, ry, h, h, h)); if (wings) B.add(k, WG, mat(x, y, z, ry, h, h, h)); };
  // vòm cửa trên mặt f: tâm u, đáy y, lồi n
  const lancet = (f, k, u, y, n, w, hs, dR, atlas) => B.add(k, panel(w, hs, dR, atlas), fm(f, u, y, n));
  const ring = (f, k, u, y, n, w, hs, t, depth, dR) => B.add(k, ringGeo(w, hs, t, depth, dR), fm(f, u, y, n), UVT);
  const gable = (f, k, u, y, n, w, h, t) => B.add(k, gableGeo(w, h, t), fm(f, u, y, n), UVT);

  // ========== MẶT TIỀN + 2 THÁP ==========
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    const cx = 10.7; // tâm mặt tháp
    // thân tháp
    box('wall', X(5), 0, -12, X(16.4), Y2, 0.6);
    box('wall', X(5.3), Y2, -11.7, X(16.1), Y3, 0.3);
    box('trim', X(4.8), Y1, -12.2, X(16.7), Y1 + 0.7, 0.9, UVT);
    box('trim', X(4.8), Y2 - 0.2, -12.0, X(16.6), Y2 + 0.5, 0.75, UVT);
    box('trim', X(5.1), Y3 - 0.4, -11.9, X(16.3), Y3 + 0.2, 0.5, UVT);
    // trụ đỡ mặt trước (trong + ngoài) nhiều bậc
    for (const [a, b] of [[5.0, 6.6], [14.8, 16.4]]) {
      box('trim', X(a), 0, 0.6, X(b), Y1, 1.8);
      box('trim', X(a + 0.1), Y1, 0.6, X(b - 0.1), Y2, 1.45);
      box('trim', X(a + 0.2), Y2, 0.3, X(b - 0.2), Y3 - 0.4, 1.0);
      box('wall', X(a - 0.15), 0, 1.5, X(b + 0.15), 1.4, 2.0); // chân trụ
      // tượng trong khám ở tầng đồng hồ
      const xm = X((a + b) / 2);
      box('trimL', xm - 0.55, 20.6, 1.45, xm + 0.55, 21.0, 2.1, UVT);
      statue(xm, 21.0, 1.8, 2.3);
      B.add('trim', gableGeo(1.5, 1.9, 0.3), mat(xm, 23.6, 1.85), UVT);
      pin(xm, Y1 + 0.7, 1.6, 0.28, 2.4); pin(xm, Y2 + 0.5, 1.25, 0.3, 3.0); pin(xm, Y3 - 0.4, 0.85, 0.3, 3.2);
      // trụ nhỏ dựng đứng (nét Gothic) trên mặt trụ đỡ
      for (const xx of [a + 0.16, b - 0.16]) {
        B.add('trimL', new THREE.CylinderGeometry(0.11, 0.11, Y2 - Y1 - 0.7, 6), mat(X(xx), (Y1 + 0.7 + Y2) / 2, 1.5));
        B.add('trimL', new THREE.CylinderGeometry(0.1, 0.1, Y3 - Y2 - 0.9, 6), mat(X(xx), (Y2 + 0.5 + Y3 - 0.4) / 2, 1.05));
        B.add('trimL', new THREE.CylinderGeometry(0.12, 0.12, Y1 - 1.4, 6), mat(X(xx), (1.4 + Y1) / 2, 1.85));
      }
    }
    // dải vòm mù ngang tầng 3
    for (let i = 0; i < 8; i++) { const xx = 7.0 + i * 1.04; B.add('dark', panel(0.56, 0.7, 0.3), mat(X(xx), Y2 + 0.7, 0.32)); B.add('trimL', ringGeo(0.56, 0.7, 0.09, 0.08, 0.3), mat(X(xx), Y2 + 0.7, 0.3), UVT); }
    // trụ đỡ mặt bên ngoài
    for (const [z0, z1] of [[-1.0, 0.6], [-12, -10.4]]) {
      box('trim', X(16.4), 0, z0, X(17.0), Y2, z1);
      pin(X(16.7), Y2, (z0 + z1) / 2, 0.3, 2.6);
    }
    const front = face(X(cx), 0.6, 0);
    // --- tầng 1: cổng chân tháp ---
    B.add('door', panel(2.8, 5.0, 0), fm(front, 0, F, 0.02));
    B.add('goldRel1', panel(2.8, 0.01, 0.35), fm(front, 0, F + 5.0, 0.04));
    for (let i = 0; i < 3; i++) ring(front, i === 2 ? 'trimL' : 'trim', 0, F, 0.0 + i * 0.3, 2.8 + i * 0.6, 5.0, 0.3, 0.32, 0.35 * 1.4 / (1.4 + i * 0.3));
    gable(front, 'trim', 0, F + 7.4, 1.2, 5.0, 5.0, 0.4);
    B.add('trimL', disk(0.85), fm(front, 0, F + 9.6, 1.42));
    B.add('goldRel1', disk(0.55), fm(front, 0, F + 9.6, 1.45));
    // --- tầng 2: cửa lá chớp đôi + vòm bao ---
    for (const du of [-1.15, 1.15]) { lancet(front, 'louver', du, 19.6, 0.03, 1.5, 5.7, 0.4); ring(front, 'trim', du, 19.6, 0, 1.5, 5.7, 0.18, 0.2, 0.4); }
    ring(front, 'trim', 0, 19.2, 0.05, 4.6, 5.8, 0.3, 0.3, 0.35);
    B.add('trimL', disk(0.55), fm(front, 0, 27.6, 0.2)); B.add('glassX', toAtlas(disk(0.42).clone(), ATLAS.rose(1)), fm(front, 0, 27.6, 0.24));
    // --- tầng 3: cửa đôi + đầu hồi ---
    const f3 = face(X(cx), 0.3, 0);
    for (const du of [-1.1, 1.1]) {
      lancet(f3, 'louver', du, 31.2, 0.03, 1.3, 4.4, 0.4); ring(f3, 'trim', du, 31.2, 0, 1.3, 4.4, 0.16, 0.2, 0.4);
      gable(f3, 'trim', du, 36.2, 0.3, 2.0, 3.4, 0.25);
    }
    pin(X(cx), Y3 - 0.4, 0.5, 0.25, 3.0);
    // mặt bên ngoài tháp (tầng 2, 3)
    const side = face(X(16.4), -5.7, s * Math.PI / 2);
    for (const du of [-1.15, 1.15]) {
      lancet(side, 'louver', du, 19.6, 0.03, 1.5, 5.7, 0.4); ring(side, 'trim', du, 19.6, 0, 1.5, 5.7, 0.18, 0.2, 0.4);
      lancet(side, 'louver', du, 31.2, 0.33, 1.3, 4.4, 0.4); ring(side, 'trim', du, 31.2, 0.3, 1.3, 4.4, 0.16, 0.2, 0.4);
      gable(side, 'trim', du, 36.2, 0.6, 2.0, 3.4, 0.25);
    }
    // --- đỉnh tháp (vương miện) ---
    const bx0 = 6.0, bx1 = 15.4, bz0 = -11.0, bz1 = -0.6, TOP = 50.6;
    box('wall', X(bx0), Y3, bz0, X(bx1), TOP, bz1);
    box('trim', X(bx0 - 0.3), TOP - 0.5, bz0 - 0.3, X(bx1 + 0.3), TOP, bz1 + 0.3, UVT);
    const bcx = (bx0 + bx1) / 2, bcz = (bz0 + bz1) / 2, hw = (bx1 - bx0) / 2, hd = (bz1 - bz0) / 2;
    const faces4 = [face(X(bcx), bz1, 0), face(X(bcx), bz0, Math.PI), face(X(bx1), bcz, s * Math.PI / 2), face(X(bx0), bcz, -s * Math.PI / 2)];
    for (const f of faces4) {
      lancet(f, 'louver', 0, 40.4, 0.03, 1.9, 7.2, 0.4); ring(f, 'trim', 0, 40.4, 0, 1.9, 7.2, 0.22, 0.25, 0.4);
      for (const du of [-2.9, 2.9]) { lancet(f, 'louver', du, 41.5, 0.03, 1.0, 5.6, 0.4); ring(f, 'trim', du, 41.5, 0, 1.0, 5.6, 0.14, 0.18, 0.4); }
      gable(f, 'trim', 0, 48.6, 0.35, 4.4, 4.8, 0.35);
      B.add('trimL', disk(0.55), fm(f, 0, 50.5, 0.55));
      for (const du of [-2.2, 2.2]) pin(...pos(f, du, TOP, 0.0), 0.28, 3.2);
    }
    // 4 tháp nhỏ góc (bát giác) + chóp nhọn
    const OCT = new THREE.CylinderGeometry(1.1, 1.2, TOP + 1.2 - Y3, 8);
    for (const [px, pz] of [[bx0, bz1], [bx1, bz1], [bx0, bz0], [bx1, bz0]]) {
      B.add('trim', OCT, mat(X(px), (Y3 + TOP + 1.2) / 2, pz, Math.PI / 8), UVT);
      for (let k = 0; k < 3; k++) box('trimL', X(px) - 1.25, Y3 + 2 + k * 3.4, pz - 1.25, X(px) + 1.25, Y3 + 2.25 + k * 3.4, pz + 1.25, UVT);
      pin(X(px), TOP + 1.2, pz, 0.85, 4.2);
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; pin(X(px) + Math.cos(a) * 1.1, TOP + 0.9, pz + Math.sin(a) * 1.1, 0.18, 1.8); }
    }
    // cột thu lôi
    B.add('dark', new THREE.CylinderGeometry(0.05, 0.07, 9.5, 5), mat(X(bcx), TOP + 4.75, bcz));
  }
  function pos(f, u, y, n) { const c = Math.cos(f.ry), s = Math.sin(f.ry); return [f.x + u * c + n * s, y, f.z - u * s + n * c]; }

  // ---- khoang giữa ----
  const fc = face(0, 0, 0);
  { // tường tầng 1 có lỗ cửa chính
    const sh = new THREE.Shape(); sh.moveTo(-5, 0); sh.lineTo(5, 0); sh.lineTo(5, Y1); sh.lineTo(-5, Y1); sh.lineTo(-5, 0);
    const hole = new THREE.Path(); hole.moveTo(-1.8, F); hole.lineTo(-1.8, F + 6.0); hole.lineTo(1.8, F + 6.0); hole.lineTo(1.8, F); hole.lineTo(-1.8, F); sh.holes.push(hole);
    const g = extrude(sh, 1.4); g.translate(0, 0, -1.4); B.add('wall', g, null, UVW);
    box('wall', -5, Y1, -12, 5, Y2, 0);
    box('wall', -4.4, Y2, -12, 4.4, 37.8, -0.4);
    box('trim', -5, Y1 - 0.1, -0.2, 5, Y1 + 0.6, 0.5, UVT);
  }
  // cổng chính: tympanum vàng + 4 lớp vòm + khung cửa
  B.add('goldRel0', panel(3.6, 0.01, 0.39), fm(fc, 0, F + 6.0, 0.03));
  box('trimL', -1.95, F + 5.85, -0.1, 1.95, F + 6.15, 0.2, UVT);
  for (let i = 0; i < 4; i++) ring(fc, i % 2 ? 'trimL' : 'trim', 0, F, i * 0.33, 3.6 + i * 0.7, 6.0, 0.35, 0.35, 0.39 * 1.8 / (1.8 + i * 0.35));
  for (let i = 0; i < 4; i++) for (const sg of [-1, 1]) B.add('white', new THREE.CylinderGeometry(0.11, 0.11, 6.0, 8), mat(sg * (2.0 + i * 0.35), F + 3.0, 0.2 + i * 0.33));
  for (const sg of [-1, 1]) { // 2 cột trắng + tượng thiên thần
    const cp = columnParts(0.26, 7.4, { seg: 10 });
    B.add('white', cp.shaft, mat(sg * 3.75, F, 1.55)); for (const p of [...cp.base, ...cp.cap]) B.add('white', p, mat(sg * 3.75, F, 1.55));
    statue(sg * 3.75, F + 7.45, 1.55, 1.9, 0, 'white', true);
  }
  gable(fc, 'trim', 0, F + 9.2, 1.25, 7.6, 6.4, 0.5);
  B.add('trimL', disk(1.25), fm(fc, 0, F + 11.6, 1.52)); B.add('goldRel1', disk(1.0), fm(fc, 0, F + 11.6, 1.55));
  for (const sg of [-1, 1]) pin(sg * 4.1, F + 8.4, 1.2, 0.3, 4.6);
  // tầng 2: đồng hồ trong vòm nhọn lớn
  ring(fc, 'trim', 0, Y1 + 0.7, 0, 8.0, 4.6, 0.5, 0.6, 0.28);
  const CLK = new THREE.Vector3(0, 23.6, 0.36);
  B.add('trimL', new THREE.RingGeometry(2.2, 3.55, 32, 1), mat(CLK.x, CLK.y, CLK.z));
  B.add('trim', new THREE.TorusGeometry(3.55, 0.13, 6, 40), mat(CLK.x, CLK.y, CLK.z + 0.02));
  B.add('trim', new THREE.TorusGeometry(2.25, 0.1, 6, 40), mat(CLK.x, CLK.y, CLK.z + 0.02));
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; B.add('white', disk(0.36, 12), mat(CLK.x + Math.cos(a) * 2.9, CLK.y + Math.sin(a) * 2.9, CLK.z + 0.05)); B.add('trim', new THREE.TorusGeometry(0.38, 0.05, 4, 14), mat(CLK.x + Math.cos(a) * 2.9, CLK.y + Math.sin(a) * 2.9, CLK.z + 0.05)); }
  B.add('clock', disk(2.2, 40), mat(CLK.x, CLK.y, CLK.z + 0.06));
  // băng ngang trên tầng 2 (lan can nhỏ)
  box('trim', -5, Y2 - 0.3, -0.6, 5, Y2 + 0.3, 0.4, UVT);
  for (let i = 0; i < 12; i++) box('trimL', -4.6 + i * 0.84, Y2 + 0.3, -0.2, -4.4 + i * 0.84, Y2 + 1.1, 0.1, UVT);
  box('trim', -5, Y2 + 1.1, -0.35, 5, Y2 + 1.35, 0.25, UVT);
  // tầng 3: hốc tượng Chúa Lòng Thương Xót + đầu hồi + thánh giá
  lancet(fc, 'dark', 0, 31.4, -0.38, 2.6, 4.0, 0.38);
  ring(fc, 'trimL', 0, 31.4, -0.4, 2.6, 4.0, 0.28, 0.5, 0.38);
  statue(0, 31.6, -0.1, 2.8);
  B.add('raysR', new THREE.PlaneGeometry(0.5, 1.0), mat(-0.18, 32.2, 0.24, 0, 1, 1, 1, 0, 0.18));
  B.add('raysW', new THREE.PlaneGeometry(0.5, 1.0), mat(0.18, 32.2, 0.24, 0, 1, 1, 1, 0, -0.18));
  for (const sg of [-1, 1]) { box('trimL', sg * 3.2 - 0.5, 31.2, -0.6, sg * 3.2 + 0.5, 31.6, 0.3, UVT); statue(sg * 3.2, 31.6, -0.2, 2.0); pin(sg * 3.95, Y2 + 1.35, -0.1, 0.42, 13); }
  gable(fc, 'trim', 0, 37.5, -0.1, 6.8, 7.4, 0.6);
  B.add('trimL', disk(0.7), fm(fc, 0, 40.0, 0.22));
  box('trimL', -0.17, 45.1, -0.27, 0.17, 47.9, 0.07, UVT); box('trimL', -0.8, 46.6, -0.27, 0.8, 46.95, 0.07, UVT);

  // ---- sân thềm + bậc + tượng thiên thần ----
  box('steps', -19, 0, 0.6, 19, F, 10, { s: 2 });
  for (let k = 1; k <= 5; k++) box('steps', -19 - k * 0.4, 0, 0.6 - 0, 19 + k * 0.4, F - 0.2 * k, 10 + 0.4 * k, { s: 2 });
  box('red', -1.62, F, 0.6, -1.5, F + 0.01, 10, null); box('red', 1.5, F, 0.6, 1.62, F + 0.01, 10, null);
  for (const sg of [-1, 1]) {
    box('stone', sg * 17.5 - 0.8, F, 7.7, sg * 17.5 + 0.8, F + 3.4, 9.3, { s: 1 });
    box('trim', sg * 17.5 - 1.0, F + 3.4, 7.5, sg * 17.5 + 1.0, F + 3.7, 9.5, UVT);
    statue(sg * 17.5, F + 3.7, 8.5, 2.7, 0, 'white', true);
  }

  // ========== HAI BÊN HÔNG (cổ điển) ==========
  const zA = -12, zB = -61, bays = [];
  for (let k = 0; k < 7; k++) bays.push(-15.5 - 7 * k);
  const portico = new Set([1, 4]);
  const BAL = new THREE.CylinderGeometry(0.09, 0.07, 0.75, 6);
  const balustrade = (x0, z0, x1, z1, y, step = 0.36) => { // lan can thẳng
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / step), ry = Math.atan2(x1 - x0, z1 - z0);
    B.add('trimL', boxMM(-0.18, 0, 0, 0.18, 0.18, L), mat(x0, y, z0, ry), UVT);
    B.add('trimL', boxMM(-0.2, 0.93, 0, 0.2, 1.1, L), mat(x0, y, z0, ry), UVT);
    for (let i = 1; i < n; i++) { const t = i / n; B.add('trimL', BAL, mat(x0 + (x1 - x0) * t, y + 0.555, z0 + (z1 - z0) * t)); }
  };
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    const sf = face(X(15), 0, s * Math.PI / 2), U = (z) => (s > 0 ? -z : z);
    box('wall', X(14), 0, zB, X(15), 20.3, zA);
    box('trim', X(15), 0, zB, X(15.3), 1.5, zA, UVT);
    box('trim', X(15), 12.9, zB, X(15.6), 13.7, zA, UVT);
    box('trim', X(15), 19.7, zB, X(15.55), 20.35, zA, UVT);
    for (let k = 0; k <= 7; k++) {
      const z = zA - 7 * k;
      box('trim', X(15), 0, z - 0.5, X(15.35), 19.7, z + 0.5);
      box('trimL', X(15), 12.4, z - 0.65, X(15.5), 12.9, z + 0.65, UVT);
      box('trim', X(14.95), 20.35, z - 0.4, X(15.45), 21.6, z + 0.4, UVT);
      statue(X(15.2), 21.6, z, 2.1, s * Math.PI / 2);
    }
    balustrade(X(15.2), zA, X(15.2), zB, 20.35);
    bays.forEach((zc, k) => {
      const u = U(zc);
      // tầng trên: cặp cửa sổ vòm
      for (const du of [-1.05, 1.05]) { lancet(sf, 'glassX', u + du, 14.4, 0.03, 1.3, 2.7, 0, ATLAS.lancet(k + (du > 0 ? 3 : 0))); ring(sf, 'trim', u + du, 14.4, 0, 1.3, 2.7, 0.16, 0.18, 0); }
      box('trim', X(15), 14.3, zc - 0.18, X(15.25), 17.8, zc + 0.18, UVT);
      if (portico.has(k)) return;
      // tầng dưới: cặp cửa chớp + ô quạt kính, vòm bao, ô tròn
      for (const du of [-0.95, 0.95]) {
        B.add('shutter', panel(1.5, 4.4, 0), fm(sf, u + du, F, 0.03));
        lancet(sf, 'glassX', u + du, F + 4.4, 0.035, 1.5, 0.01, 0, ATLAS.fan(k));
        ring(sf, 'trimL', u + du, F + 4.4, 0, 1.5, 0.01, 0.14, 0.12, 0);
      }
      box('trim', X(15), F, zc - 0.14, X(15.22), F + 4.6, zc + 0.14, UVT);
      ring(sf, 'trim', u, F, 0, 4.4, 5.1, 0.35, 0.25, 0);
      B.add('glassX', toAtlas(disk(0.72).clone(), ATLAS.rose(k)), fm(sf, u, 9.5, 0.04));
      B.add('trimL', new THREE.RingGeometry(0.72, 1.0, 24), fm(sf, u, 9.5, 0.06));
    });
    // --- 2 hiên cột Corinth + trán tường ---
    for (const k of portico) {
      const zc = bays[k], u = U(zc);
      box('steps', X(15), 0, zc - 4.2, X(18.9), F, zc + 4.2, { s: 2 });
      for (let i = 1; i <= 5; i++) box('steps', X(18.9), 0, zc - 4.2 + i * 0.15, X(18.9 + i * 0.4), F - 0.2 * i, zc + 4.2 - i * 0.15, { s: 2 });
      const cp = columnParts(0.56, 10.6, { seg: 14, capH: 1.3 });
      for (const dz of [-2.1, 2.1]) {
        B.add('white', cp.shaft, mat(X(17.9), F, zc + dz)); for (const p of [...cp.base, ...cp.cap]) B.add('white', p, mat(X(17.9), F, zc + dz));
        box('trimL', X(15), F, zc + dz - 0.55, X(15.45), F + 10.6, zc + dz + 0.55, UVT);
      }
      box('trim', X(15), F + 10.6, zc - 3.0, X(18.75), F + 12.5, zc + 3.0, UVT);
      box('trimL', X(15), F + 10.6, zc - 2.95, X(18.8), F + 11.1, zc + 2.95, UVT);
      for (let i = 0; i < 9; i++) box('white', X(18.75), F + 11.5, zc - 2.6 + i * 0.65, X(18.85), F + 11.9, zc - 2.3 + i * 0.65, null);
      // trán tường tam giác
      const tri = new THREE.Shape(); tri.moveTo(-3.15, 0); tri.lineTo(3.15, 0); tri.lineTo(0, 2.35); tri.lineTo(-3.15, 0);
      const pf = face(X(15), zc, s * Math.PI / 2);
      B.add('trim', extrude(tri, 3.75), fm(pf, 0, F + 12.5, 0), UVT);
      const tri2 = new THREE.Shape(); tri2.moveTo(-2.6, 0); tri2.lineTo(2.6, 0); tri2.lineTo(0, 1.85); tri2.lineTo(-2.6, 0);
      const tg = norm(new THREE.ShapeGeometry(tri2)); unitUV(tg); B.add('relief', tg, fm(pf, 0, F + 12.62, 3.77));
      const slope = Math.atan2(2.35, 3.15), L = Math.hypot(2.35, 3.15) + 0.35;
      for (const sg of [-1, 1]) {
        const g1 = boxMM(-L / 2, -0.1, -0.05, L / 2, 0.25, 3.95); g1.rotateZ(-sg * slope); B.add('trimL', g1, fm(pf, sg * 1.575, F + 12.5 + 1.175, 0), UVT);
        const g2 = boxMM(-L / 2, 0.25, -0.1, L / 2, 0.4, 4.0); g2.rotateZ(-sg * slope); B.add('roof', g2, fm(pf, sg * 1.575, F + 12.5 + 1.175, 0));
      }
      // cửa hông: cửa gỗ + tympanum vàng + vòm nhiều lớp
      B.add('door', panel(2.4, 4.6, 0), fm(sf, u, F, 0.04));
      B.add('goldRel1', panel(2.4, 0.01, 0), fm(sf, u, F + 4.6, 0.05));
      for (let i = 0; i < 3; i++) ring(sf, i === 1 ? 'trimL' : 'trim', u, F, i * 0.22, 2.4 + i * 0.5, 4.6, 0.25, 0.22, 0);
      for (const du of [-3.3, 3.3]) {
        B.add('shutter', panel(1.1, 4.0, 0), fm(sf, u + du, F, 0.03));
        lancet(sf, 'glassX', u + du, F + 4.0, 0.035, 1.1, 0.01, 0, ATLAS.fan(k + 1));
        ring(sf, 'trimL', u + du, F, 0, 1.1, 4.0, 0.12, 0.12, 0);
        B.add('glassX', toAtlas(disk(0.5).clone(), ATLAS.rose(k + 2)), fm(sf, u + du, 8.8, 0.04));
        B.add('trimL', new THREE.RingGeometry(0.5, 0.7, 20), fm(sf, u + du, 8.8, 0.06));
      }
      // mái cong nhỏ phía trên (đầu hồi cong có huy hiệu)
      box('trim', X(14.9), 20.35, zc - 1.6, X(15.5), 23.2, zc + 1.6, UVT);
      B.add('gold', new THREE.TorusGeometry(0.55, 0.12, 6, 18), fm(sf, u, 21.9, 0.62));
      statue(X(15.2), 23.2, zc, 2.2, s * Math.PI / 2);
    }
    // ---- tường cao lòng chính (clerestory) + lan can + tượng ----
    box('wall', X(7.0), 20.3, -12, X(7.6), 26.0, -59.5);
    box('trim', X(7.0), 25.8, -12, X(7.9), 26.3, -59.5, UVT);
    const cf = face(X(7.6), 0, s * Math.PI / 2);
    bays.forEach((zc, k) => { for (const du of [-1.0, 1.0]) { lancet(cf, 'glassX', U(zc) + du, 22.0, 0.03, 1.0, 2.2, 0, ATLAS.lancet(k + 2)); ring(cf, 'trim', U(zc) + du, 22.0, 0, 1.0, 2.2, 0.12, 0.12, 0); } });
    for (let k = 0; k <= 7; k++) { const z = zA - 7 * k; if (z < -59.5) continue; box('trim', X(7.5), 26.3, z - 0.35, X(8.0), 27.5, z + 0.35, UVT); statue(X(7.75), 27.5, z, 1.9, s * Math.PI / 2); }
    balustrade(X(7.75), -12, X(7.75), -59.5, 26.3);
    // mái lòng bên (dốc thấp)
    const ar = boxMM(-0.08, 0, zB + 0.5, 0.08, 7.5, zA - 0.2); ar.rotateZ(-s * (Math.PI / 2 + 0.11)); ar.translate(X(7.4), 20.95, 0); B.add('roof', ar, null, { s: 2 });
  }
  // mái lòng chính
  {
    const ang = Math.atan2(2.3, 7.8), L = Math.hypot(2.3, 7.8) + 0.2;
    for (const s of [-1, 1]) {
      const g = boxMM(-L / 2, -0.12, -59.5, L / 2, 0.12, -11.5); g.rotateZ(-s * ang); g.translate(s * 3.9, 27.15, 0); B.add('roof', g, null, { s: 2 });
    }
    box('trim', -0.25, 28.2, -59.5, 0.25, 28.55, -11.5, UVT);
  }

  // ========== CÁNH NGANG (transept) ==========
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    box('wall', X(8), 0, -75, X(21), 26, -61);
    box('trim', X(21), 0, -75, X(21.3), 1.6, -61, UVT);
    for (const z of [-61, -75]) box('trim', X(20.6), 0, z - 0.6, X(21.45), 26, z + 0.6);
    box('trim', X(21), 25.6, -75.6, X(21.6), 26.4, -60.4, UVT);
    box('trim', X(14.9), 25.6, -60.7, X(21.4), 26.4, -60.2, UVT); box('trim', X(14.9), 25.6, -75.8, X(21.4), 26.4, -75.3, UVT);
    const ef = face(X(21), -68, s * Math.PI / 2);
    // tầng dưới: 3 cửa gỗ đỏ sẫm
    for (const du of [-3.4, 0, 3.4]) { B.add('door', panel(1.8, 4.2, 0), fm(ef, du, F, 0.04)); ring(ef, 'trim', du, F, 0, 1.8, 4.2, 0.22, 0.25, 0); }
    box('trim', X(21), 7.4, -74, X(21.45), 7.9, -62, UVT);
    // tầng giữa: cặp cửa chớp + ô tròn
    for (const du of [-3.4, 3.4]) {
      for (const d2 of [-0.7, 0.7]) { B.add('shutter', panel(1.1, 3.0, 0), fm(ef, du + d2, 8.4, 0.03)); lancet(ef, 'glassX', du + d2, 11.4, 0.035, 1.1, 0.01, 0, ATLAS.fan(2)); ring(ef, 'trimL', du + d2, 8.4, 0, 1.1, 3.0, 0.12, 0.12, 0); }
      B.add('glassX', toAtlas(disk(0.55).clone(), ATLAS.rose(3)), fm(ef, du, 13.6, 0.04)); B.add('trimL', new THREE.RingGeometry(0.55, 0.78, 20), fm(ef, du, 13.6, 0.06));
    }
    B.add('glassX', toAtlas(disk(0.6).clone(), ATLAS.rose(0)), fm(ef, 0, 10.5, 0.04)); B.add('trimL', new THREE.RingGeometry(0.6, 0.85, 20), fm(ef, 0, 10.5, 0.06));
    box('trim', X(21), 15.3, -74, X(21.5), 15.8, -62, UVT);
    // tầng trên: vòm lớn + 5 cửa kính màu bậc thang + ô tròn
    ring(ef, 'trim', 0, 16.0, 0, 9.6, 3.2, 0.45, 0.4, 0);
    const steps5 = [[-3.6, 3.2], [-1.8, 4.2], [0, 5.0], [1.8, 4.2], [3.6, 3.2]];
    steps5.forEach(([du, h], i) => { lancet(ef, 'glassX', du, 16.4, 0.04, 1.4, h, 0, ATLAS.lancet(i + 1)); ring(ef, 'trimL', du, 16.4, 0.02, 1.4, h, 0.14, 0.15, 0); });
    B.add('glassX', toAtlas(disk(0.8).clone(), ATLAS.rose(2)), fm(ef, 0, 23.7, 0.04)); B.add('trimL', new THREE.RingGeometry(0.8, 1.1, 24), fm(ef, 0, 23.7, 0.06));
    // trán tường + thánh giá vàng
    const tri = new THREE.Shape(); tri.moveTo(-7.6, 0); tri.lineTo(7.6, 0); tri.lineTo(0, 4.4); tri.lineTo(-7.6, 0);
    B.add('trim', extrude(tri, 13.2), fm(ef, 0, 26.4, -13.0), UVT);
    const tri2 = new THREE.Shape(); tri2.moveTo(-6.4, 0); tri2.lineTo(6.4, 0); tri2.lineTo(0, 3.6); tri2.lineTo(-6.4, 0);
    const tg = norm(new THREE.ShapeGeometry(tri2)); unitUV(tg); B.add('relief', tg, fm(ef, 0, 26.6, 0.22));
    const ang = Math.atan2(4.4, 7.6), L = Math.hypot(4.4, 7.6) + 0.3;
    for (const sg of [-1, 1]) { const g = boxMM(-L / 2, 0, -13.2, L / 2, 0.16, 0.3); g.rotateZ(-sg * ang); B.add('roof', g, fm(ef, sg * 3.8, 26.4 + 2.25, 0)); }
    B.add('gold', boxMM(-0.15, 0, -0.15, 0.15, 2.6, 0.15), fm(ef, 0, 30.8, 0)); B.add('gold', boxMM(-0.7, 1.55, -0.15, 0.7, 1.85, 0.15), fm(ef, 0, 30.8, 0));
    for (const z of [-61, -75]) turret(X(21), z, 26.4);
    // mặt bên cánh ngang (phía trước/sau)
    for (const [z, ry] of [[-61, 0], [-75, Math.PI]]) {
      const ff = face(X(18), z, ry);
      for (const du of [-1.0, 1.0]) { lancet(ff, 'glassX', du, 14.4, 0.03, 1.3, 2.7, 0, ATLAS.lancet(5)); B.add('shutter', panel(1.1, 4.0, 0), fm(ff, du * 1.2, F, 0.03)); }
    }
  }
  function turret(x, z, y0) { // tháp góc nhỏ: thân bát giác + vòm tròn + thánh giá vàng
    B.add('trim', new THREE.CylinderGeometry(0.75, 0.85, 3.2, 8), mat(x, y0 + 1.6, z), UVT);
    B.add('trimL', new THREE.CylinderGeometry(0.95, 0.95, 0.25, 8), mat(x, y0 + 3.3, z), UVT);
    B.add('trim', new THREE.SphereGeometry(0.8, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(x, y0 + 3.4, z, 0, 1, 1.5, 1), UVT);
    B.add('gold', boxMM(-0.07, 0, -0.07, 0.07, 1.1, 0.07), mat(x, y0 + 4.5, z)); B.add('gold', boxMM(-0.35, 0.65, -0.07, 0.35, 0.8, 0.07), mat(x, y0 + 4.5, z));
  }

  // ========== VÒM CHÓP GIAO ĐIỂM ==========
  {
    const zc = -68;
    box('wall', -8.6, 26, zc - 8.6, 8.6, 29.5, zc + 8.6);
    box('trim', -8.9, 29.3, zc - 8.9, 8.9, 29.9, zc + 8.9, UVT);
    for (const [x, z] of [[-8.6, zc - 8.6], [8.6, zc - 8.6], [-8.6, zc + 8.6], [8.6, zc + 8.6]]) turret(x, z, 29.9);
    B.add('wall', new THREE.CylinderGeometry(7.6, 7.6, 5.6, 32, 1, true), mat(0, 32.7, zc), UVW);
    B.add('trim', new THREE.CylinderGeometry(8.1, 8.1, 0.6, 32), mat(0, 35.6, zc), UVT);
    B.add('trim', new THREE.CylinderGeometry(7.9, 7.9, 0.4, 32), mat(0, 30.1, zc), UVT);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + Math.PI / 16, f = face(Math.sin(a) * 7.6, zc + Math.cos(a) * 7.6, a);
      lancet(f, 'glassX', 0, 31.0, 0.02, 1.1, 2.4, 0, ATLAS.lancet(i));
      ring(f, 'trimL', 0, 31.0, 0, 1.1, 2.4, 0.12, 0.12, 0);
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, x = Math.sin(a) * 8.0, z = zc + Math.cos(a) * 8.0;
      B.add('trim', boxMM(-0.45, 0, -0.5, 0.45, 5.8, 0.5), mat(x, 30.0, z, a), UVT);
      statue(x, 35.9, z, 1.9, a);
    }
    // vỏ vòm (hơi nhọn) + gân + cửa mái
    const prof = [];
    for (let i = 0; i <= 18; i++) { const t = i / 18, th = t * Math.PI / 2; prof.push(new THREE.Vector2(Math.max(0.01, 7.5 * Math.cos(th) * (1 - 0.06 * t)), 35.9 + 7.4 * Math.pow(Math.sin(th), 0.85))); }
    B.add('trim', new THREE.LatheGeometry(prof, 32), mat(0, 0, zc), { s: 2 });
    const ribPts = prof.map((p) => new THREE.Vector3(p.x + 0.12, p.y, 0));
    const ribG = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 18, 0.16, 5, false);
    for (let i = 0; i < 12; i++) B.add('trimL', ribG, mat(0, 0, zc, (i / 12) * Math.PI * 2));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 12, r = 6.3, y = 39.3;
      const g = mergeGeometries([norm(boxMM(-0.55, 0, -0.4, 0.55, 1.2, 0.4)), norm(gableGeo(1.3, 0.8, 0.8).translate(0, 1.2, 0))]);
      B.add('trim', g, mat(Math.sin(a) * r, y, zc + Math.cos(a) * r, a), UVT);
      B.add('dark', panel(0.6, 0.6, 0), mat(Math.sin(a) * (r + 0.42), y + 0.15, zc + Math.cos(a) * (r + 0.42), a));
    }
    // đèn lồng + chóp + thánh giá vàng
    B.add('trimL', new THREE.CylinderGeometry(1.45, 1.55, 3.0, 8), mat(0, 44.2, zc, Math.PI / 8), UVT);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; B.add('dark', panel(0.55, 1.4, 0), mat(Math.sin(a) * 1.47, 43.3, zc + Math.cos(a) * 1.47, a)); }
    B.add('trim', new THREE.CylinderGeometry(1.7, 1.7, 0.3, 8), mat(0, 45.8, zc, Math.PI / 8), UVT);
    B.add('trim', new THREE.SphereGeometry(1.4, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0, 45.9, zc, 0, 1, 0.9, 1), UVT);
    B.add('trimL', new THREE.ConeGeometry(0.45, 2.6, 8), mat(0, 48.3, zc));
    B.add('gold', new THREE.SphereGeometry(0.3, 8, 6), mat(0, 49.6, zc));
    B.add('gold', boxMM(-0.1, 0, -0.1, 0.1, 1.8, 0.1), mat(0, 49.8, zc)); B.add('gold', boxMM(-0.6, 1.1, -0.1, 0.6, 1.3, 0.1), mat(0, 49.8, zc));
  }

  // ========== PHẦN HẬU (cung thánh) ==========
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    box('wall', X(10), 0, -84, X(15), 14.5, -75);
    box('trim', X(10), 14.3, -84.4, X(15.5), 14.9, -75, UVT);
    balustrade(X(15.2), -75.2, X(15.2), -84.2, 14.9);
    const af = face(X(15), -79.5, s * Math.PI / 2);
    for (const du of [-1.6, 1.6]) { B.add('shutter', panel(1.2, 4.0, 0), fm(af, du, F, 0.03)); lancet(af, 'glassX', du, 7.5, 0.03, 1.2, 2.6, 0, ATLAS.lancet(6)); }
  }
  box('wall', -10, 0, D.zRear, 10, 26, -75);
  box('trim', -10.4, 25.6, D.zRear - 0.4, 10.4, 26.5, -75, UVT);
  for (const x of [-10, 10]) box('trim', x - 0.6, 0, D.zRear - 0.5, x + 0.6, 26, D.zRear + 0.6);
  {
    const rf = face(0, D.zRear, Math.PI);
    // hiên 4 cột trắng + cửa hậu
    box('steps', -5.2, 0, D.zRear - 3.2, 5.2, F, D.zRear, { s: 2 });
    for (let i = 1; i <= 5; i++) box('steps', -5.2 - i * 0.2, 0, D.zRear - 3.2 - i * 0.4, 5.2 + i * 0.2, F - 0.2 * i, D.zRear - 3.2 - (i - 1) * 0.4, { s: 2 });
    for (const x of [-3.4, -1.5, 1.5, 3.4]) { const cp = columnParts(0.38, 6.8, { seg: 12 }); B.add('white', cp.shaft, mat(x, F, D.zRear - 2.3)); for (const p of [...cp.base, ...cp.cap]) B.add('white', p, mat(x, F, D.zRear - 2.3)); }
    box('trim', -4.4, F + 6.8, D.zRear - 3.0, 4.4, F + 7.9, D.zRear, UVT);
    balustrade(-4.3, D.zRear - 2.9, 4.3, D.zRear - 2.9, F + 7.9);
    B.add('door', panel(2.4, 4.6, 0), fm(rf, 0, F, 0.03));
    B.add('goldRel1', disk(0.7), fm(rf, 0, F + 5.5, 0.04));
    // vòm lớn có tranh khảm Đức Mẹ
    B.add('mosaic', panel(7.4, 4.2, 0), fm(rf, 0, 10.4, 0.03));
    ring(rf, 'trim', 0, 9.8, 0, 7.6, 4.8, 0.6, 0.6, 0);
    box('trimL', -4.6, 9.4, D.zRear - 0.9, 4.6, 10.0, D.zRear, UVT);
    B.add('glassX', toAtlas(disk(1.3).clone(), ATLAS.rose(1)), fm(rf, 0, 22.4, 0.04)); B.add('trimL', new THREE.RingGeometry(1.3, 1.7, 28), fm(rf, 0, 22.4, 0.06));
    // trán tường hậu + mái
    const tri = new THREE.Shape(); tri.moveTo(-10.6, 0); tri.lineTo(10.6, 0); tri.lineTo(0, 5.0); tri.lineTo(-10.6, 0);
    B.add('trim', extrude(tri, 16.3), fm(rf, 0, 26.5, -16.3), UVT);
    const tri2 = new THREE.Shape(); tri2.moveTo(-9.2, 0); tri2.lineTo(9.2, 0); tri2.lineTo(0, 4.1); tri2.lineTo(-9.2, 0);
    const tg = norm(new THREE.ShapeGeometry(tri2)); unitUV(tg); B.add('relief', tg, fm(rf, 0, 26.7, 0.02));
    const ang = Math.atan2(5.0, 10.6), L = Math.hypot(5.0, 10.6) + 0.3;
    for (const sg of [-1, 1]) { const g = boxMM(-L / 2, 0, -16.3, L / 2, 0.16, 0.3); g.rotateZ(-sg * ang); B.add('roof', g, fm(rf, sg * 5.3, 26.5 + 2.55, 0)); }
    B.add('gold', boxMM(-0.17, 0, -0.17, 0.17, 3.0, 0.17), fm(rf, 0, 31.5, 0)); B.add('gold', boxMM(-0.85, 1.8, -0.17, 0.85, 2.15, 0.17), fm(rf, 0, 31.5, 0));
    for (const x of [-10, 10]) turret(x, D.zRear, 26.5);
  }

  const shadow = { wall: { c: 1, r: 1 }, trim: { c: 1, r: 1 }, trimL: { c: 1, r: 1 }, white: { c: 1, r: 1 }, roof: { c: 1, r: 1 }, steps: { r: 1 }, stone: { c: 1, r: 1 }, gold: { c: 1 } };
  const grp = B.build(M, { shadow });
  grp.name = 'exterior';
  return { group: grp, tris: B.tris };
}

// Cánh cửa chính (động) – trả về nhóm có 2 cánh xoay quanh bản lề
export function buildMainDoor(M) {
  const g = new THREE.Group();
  const leaves = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(s * 1.8, D.F, -0.5);
    const geo = new THREE.BoxGeometry(1.8, 6.0, 0.12); geo.translate(-s * 0.9, 3.0, 0);
    const uv = geo.attributes.uv; // nửa trái/phải của texture cửa
    for (let i = 0; i < uv.count; i++) uv.setX(i, s < 0 ? uv.getX(i) * 0.5 : 0.5 + uv.getX(i) * 0.5);
    const m = new THREE.Mesh(geo, M.door); m.castShadow = true;
    pivot.add(m); g.add(pivot); leaves.push({ pivot, s });
  }
  g.userData.setOpen = (t) => { for (const l of leaves) l.pivot.rotation.y = l.s * t * 1.45; };
  return g;
}
