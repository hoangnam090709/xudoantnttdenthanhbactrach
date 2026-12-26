// Tiện ích hình học dùng chung cho mô hình Đền Thánh Bác Trạch (Three.js r160)
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const D = {
  F: 1.2,            // cao độ nền trong nhà thờ / sân thềm
  colX: 6.5,         // trục hàng cột lòng chính
  aisleIn: 14,       // mặt trong tường lòng bên
  aisleOut: 15,      // mặt ngoài tường lòng bên
  zBack: -12,        // mặt trong khối tháp (đầu lòng chính)
  bay: 7,            // nhịp cột
  nBays: 7,
  zCross0: -61,      // bắt đầu giao điểm
  zCross1: -75,      // cuối giao điểm / tâm hậu cung
  crossHalf: 7,
  transIn: 20,       // mặt trong đầu cánh ngang
  apseR: 7,
  zRear: -91.3,      // mặt hậu
  springN: 18.6,     // chân vòm lòng chính (so với F)
  capN: 9.6,         // đỉnh đầu cột (so với F)
  sanctY: 1.2,       // cung thánh cao hơn nền
};

let _seed = 1234567;
export function srand(s) { _seed = s >>> 0 || 1; }
export function rnd() { _seed = (_seed * 1664525 + 1013904223) >>> 0; return _seed / 4294967296; }
export function rr(a, b) { return a + (b - a) * rnd(); }

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
export function mat(x = 0, y = 0, z = 0, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _s.set(sx, sy, sz); _p.set(x, y, z);
  return new THREE.Matrix4().compose(_p, _q, _s);
}

// Đưa hình về dạng không chỉ mục, chỉ giữ position/normal/uv
export function norm(g) {
  let n = g.index ? g.toNonIndexed() : g;
  if (n === g) n = g.clone();
  for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') n.deleteAttribute(k);
  if (!n.attributes.normal) n.computeVertexNormals();
  if (!n.attributes.uv) n.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2));
  n.clearGroups();
  return n;
}

// UV chiếu hộp theo toạ độ thế giới (mét / s)
export function boxUV(g, s = 1, ou = 0, ov = 0) {
  const p = g.attributes.position.array, uv = g.attributes.uv.array;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < p.length; i += 9) {
    a.fromArray(p, i); b.fromArray(p, i + 3); c.fromArray(p, i + 6);
    n.subVectors(c, b).cross(a.clone().sub(b)).normalize();
    const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    for (let k = 0; k < 3; k++) {
      const x = p[i + k * 3], y = p[i + k * 3 + 1], z = p[i + k * 3 + 2];
      let u, v;
      if (ay >= ax && ay >= az) { u = x; v = z; }
      else if (ax >= az) { u = z * Math.sign(n.x || 1); v = y; }
      else { u = x * -Math.sign(n.z || 1); v = y; }
      const j = (i / 3 + k) * 2; uv[j] = u / s + ou; uv[j + 1] = v / s + ov;
    }
  }
  g.attributes.uv.needsUpdate = true;
  return g;
}

// Gom hình theo vật liệu rồi trộn thành ít mesh
export class Batch {
  constructor() { this.m = new Map(); this.tris = 0; }
  add(key, geo, matrix, uv) {
    const g = norm(geo);
    if (matrix) g.applyMatrix4(matrix);
    if (uv) boxUV(g, uv.s || 1, uv.u || 0, uv.v || 0);
    if (!this.m.has(key)) this.m.set(key, []);
    this.m.get(key).push(g);
    this.tris += g.attributes.position.count / 3;
    return g;
  }
  build(mats, opts = {}) {
    const grp = new THREE.Group();
    for (const [k, list] of this.m) {
      if (!list.length) continue;
      const mg = mergeGeometries(list, false);
      list.forEach((g) => g.dispose());
      mg.computeBoundingSphere();
      const mesh = new THREE.Mesh(mg, mats[k] || mats.default);
      mesh.name = k;
      const sh = opts.shadow && opts.shadow[k];
      mesh.castShadow = !!(sh && sh.c); mesh.receiveShadow = !!(sh && sh.r);
      mesh.matrixAutoUpdate = false; mesh.updateMatrix();
      grp.add(mesh);
    }
    this.m.clear();
    return grp;
  }
}

// ---- Đường cong vòm ----
// Vòm nhọn: nửa nhịp a, độ lệch tâm d (0 = bán nguyệt).
export function archRise(a, d = 0) { return Math.sqrt((a + d) * (a + d) - d * d); }
// Chiều cao vòm tại hoành độ x (|x|<=a)
export function archY(x, a, d = 0) { const R = a + d, u = Math.abs(x) + d; return Math.sqrt(Math.max(0, R * R - u * u)); }
// Các điểm [x,y] trên vòm từ chân trái (-a,0) qua đỉnh tới chân phải (a,0)
export function resampleArc(a, d, n) {
  // tham số theo góc để đều hơn
  const R = a + d, top = archRise(a, d), th = Math.PI - Math.atan2(top, d); // góc từ tâm (+d,0) tới đỉnh (0,top)
  const pts = [];
  const half = Math.ceil(n / 2);
  for (let i = 0; i <= half; i++) { // nửa trái: tâm (+d,0), góc từ PI tới th
    const ang = Math.PI - (Math.PI - th) * (i / half);
    pts.push([d + R * Math.cos(ang), R * Math.sin(ang)]);
  }
  for (let i = half - 1; i >= 0; i--) pts.push([-pts[i][0], pts[i][1]]);
  return pts;
}

// Hình mở cửa vòm (mặt cắt phẳng XY): rộng w, cao chân vòm hs, d tỉ lệ nhọn
export function archOpeningShape(w, hs, dRatio = 0, n = 20, x0 = 0, y0 = 0) {
  const a = w / 2, d = a * dRatio, s = new THREE.Shape();
  s.moveTo(x0 - a, y0); s.lineTo(x0 + a, y0); s.lineTo(x0 + a, y0 + hs);
  const c = resampleArc(a, d, n);
  for (let i = c.length - 1; i >= 0; i--) s.lineTo(x0 + c[i][0], y0 + hs + c[i][1]);
  s.lineTo(x0 - a, y0);
  return s;
}
export function archOpeningPath(w, hs, dRatio = 0, n = 20, x0 = 0, y0 = 0) {
  const a = w / 2, d = a * dRatio, p = new THREE.Path();
  p.moveTo(x0 - a, y0); p.lineTo(x0 - a, y0 + hs);
  const c = resampleArc(a, d, n);
  for (let i = 1; i < c.length; i++) p.lineTo(x0 + c[i][0], y0 + hs + c[i][1]);
  p.lineTo(x0 + a, y0); p.lineTo(x0 - a, y0);
  return p;
}
// Vành vòm (archivolt) dày t quanh lỗ rộng w
export function archRingShape(w, hs, t, dRatio = 0, n = 20) {
  const a = w / 2, d = a * dRatio, A = a + t;
  const D2 = d; // giữ cùng tâm
  const s = new THREE.Shape();
  const outer = resampleArc(A, D2, n), inner = resampleArc(a, d, n);
  s.moveTo(-A, hs);
  for (const q of outer) s.lineTo(q[0], hs + q[1]);
  s.lineTo(a, hs);
  for (let i = inner.length - 1; i >= 0; i--) s.lineTo(inner[i][0], hs + inner[i][1]);
  s.lineTo(-A, hs);
  return s;
}

export function extrude(shape, depth, bevel = 0, curveSeg = 12) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: curveSeg });
  return g;
}

// Hộp nhanh theo toạ độ min/max
export function boxMM(x0, y0, z0, x1, y1, z1) {
  const g = new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return g;
}

// Tháp nhọn nhỏ (pinnacle) cao h, bán kính r
export function pinnacleGeo(r, h, seg = 8) {
  const parts = [];
  const sh = new THREE.CylinderGeometry(r, r * 1.08, h * 0.42, seg); sh.translate(0, h * 0.21, 0); parts.push(norm(sh));
  const band = new THREE.CylinderGeometry(r * 1.25, r * 1.25, h * 0.05, seg); band.translate(0, h * 0.44, 0); parts.push(norm(band));
  const cone = new THREE.ConeGeometry(r * 1.05, h * 0.5, seg); cone.translate(0, h * 0.71, 0); parts.push(norm(cone));
  const fin = new THREE.SphereGeometry(r * 0.32, 6, 4); fin.translate(0, h * 0.97, 0); parts.push(norm(fin));
  // móc lá (crocket) dọc chóp
  for (let i = 0; i < 3; i++) {
    const y = h * (0.52 + i * 0.13), rr2 = r * 1.05 * (1 - (y - h * 0.46) / (h * 0.5));
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + i * 0.4;
      const c = new THREE.SphereGeometry(r * 0.22, 4, 3); c.translate(Math.cos(a) * rr2, y, Math.sin(a) * rr2); parts.push(norm(c));
    }
  }
  return mergeGeometries(parts);
}

// Đầu hồi nhọn (wimperg) phẳng: rộng w, cao h, dày t, có móc lá dọc mép
export function gableGeo(w, h, t, crockets = 4) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0);
  const parts = [norm(extrude(s, t))];
  parts[0].translate(0, 0, -t / 2);
  for (let i = 1; i <= crockets; i++) {
    const f = i / (crockets + 1);
    for (const sg of [-1, 1]) {
      const c = new THREE.ConeGeometry(t * 0.45, t * 1.1, 4); c.rotateZ(sg * -0.9);
      c.translate(sg * (w / 2) * (1 - f), h * f + t * 0.25, 0); parts.push(norm(c));
    }
  }
  const fin = new THREE.ConeGeometry(t * 0.5, t * 2.2, 6); fin.translate(0, h + t * 0.9, 0); parts.push(norm(fin));
  return mergeGeometries(parts);
}

// Tượng đứng giản lược (cao 1 đơn vị), áo choàng + đầu
let _statue = null;
export function statueGeo() {
  if (_statue) return _statue;
  const prof = [[0, 0], [0.2, 0], [0.21, 0.04], [0.18, 0.3], [0.16, 0.55], [0.17, 0.7], [0.15, 0.78], [0.09, 0.82], [0.06, 0.84], [0, 0.845]];
  const lathe = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 10);
  const head = new THREE.SphereGeometry(0.075, 8, 6); head.translate(0, 0.9, 0);
  const armL = new THREE.CylinderGeometry(0.045, 0.05, 0.36, 5); armL.rotateZ(0.5); armL.rotateX(-0.6); armL.translate(-0.11, 0.66, 0.1);
  const armR = armL.clone(); armR.scale(-1, 1, 1);
  _statue = mergeGeometries([norm(lathe), norm(head), norm(armL), norm(armR)]);
  return _statue;
}
// Cánh thiên thần
export function wingsGeo() {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.quadraticCurveTo(0.35, 0.25, 0.42, 0.62); s.quadraticCurveTo(0.22, 0.42, 0.04, 0.3); s.lineTo(0, 0);
  const g1 = norm(extrude(s, 0.03)); g1.translate(0.05, 0.5, -0.12);
  const g2 = g1.clone(); g2.scale(-1, 1, 1);
  return mergeGeometries([g1, g2]);
}

// Cột tròn có đế vuông + đầu cột Corinth giản lược. h = tổng cao, r = bán kính thân
export function columnParts(r, h, opts = {}) {
  const baseH = opts.baseH ?? Math.max(0.35, r * 1.1), capH = opts.capH ?? r * 2.2;
  const shaft = new THREE.CylinderGeometry(r * 0.94, r, h - baseH - capH, opts.seg || 16, 1, true);
  shaft.translate(0, baseH + (h - baseH - capH) / 2, 0);
  const plinth = new THREE.BoxGeometry(r * 2.6, baseH * 0.55, r * 2.6); plinth.translate(0, baseH * 0.275, 0);
  const torus = new THREE.CylinderGeometry(r * 1.12, r * 1.2, baseH * 0.45, opts.seg || 16); torus.translate(0, baseH * 0.775, 0);
  const capProf = [[r * 0.94, 0], [r * 1.0, capH * 0.08], [r * 1.18, capH * 0.45], [r * 1.42, capH * 0.78], [r * 1.5, capH * 0.82], [0, capH * 0.82]];
  const cap = new THREE.LatheGeometry(capProf.map((p) => new THREE.Vector2(p[0], p[1])), opts.seg || 16);
  cap.translate(0, h - capH, 0);
  const abacus = new THREE.BoxGeometry(r * 3.0, capH * 0.18, r * 3.0); abacus.translate(0, h - capH * 0.09, 0);
  // lá acanthus: các mấu nhô quanh đầu cột
  const leaves = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const l = new THREE.SphereGeometry(r * 0.32, 5, 4); l.scale(1, 1.6, 0.6);
    l.translate(0, 0, r * 1.18); l.rotateY(a); l.translate(0, h - capH * 0.55, 0); leaves.push(norm(l));
    const l2 = new THREE.SphereGeometry(r * 0.26, 5, 4); l2.scale(1, 1.4, 0.6);
    l2.translate(0, 0, r * 1.38); l2.rotateY(a + Math.PI / 8); l2.translate(0, h - capH * 0.3, 0); leaves.push(norm(l2));
  }
  return { shaft, base: [plinth, torus], cap: [cap, abacus, ...leaves] };
}

// Hộp có mặt đáy chạm y0, trả về hình (tiện)
export function plane(w, h) { return new THREE.PlaneGeometry(w, h); }

// chờ 1 khung hình (có dự phòng khi tab bị hạn chế requestAnimationFrame)
export function nextFrame() { return new Promise((r) => { let done = false; const f = () => { if (!done) { done = true; r(); } }; requestAnimationFrame(f); setTimeout(f, 120); }); }
export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
