// Khuôn viên: quảng trường, cây cọ, cột đèn, nhà dân xung quanh, đài Đức Mẹ La Vang
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { D, Batch, mat, norm, boxMM, statueGeo, srand, rnd, rr } from './util.js';

export const LAVANG = { x: -31, z: 20, ry: Math.PI / 2 }; // vị trí giả định (xem reference-notes)

function frondGeo() {
  const g = new THREE.PlaneGeometry(1.1, 4.6, 1, 5);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 2.3; const t = y / 4.6; p.setXYZ(i, p.getX(i), 0, y); p.setY(i, 0.9 * t - 2.1 * t * t); }
  g.computeVertexNormals();
  return g;
}
let _palm = null;
function palmGeo() {
  if (_palm) return _palm;
  const fr = frondGeo(), parts = [];
  for (let i = 0; i < 9; i++) { const f = norm(fr); f.rotateX(-0.15 * (i % 2)); f.rotateY((i / 9) * Math.PI * 2); parts.push(f); }
  _palm = mergeGeometries(parts); return _palm;
}

export function buildSite(M) {
  const B = new Batch(); srand(4242);
  const F = D.F;
  // nền cỏ rộng
  const ground = new THREE.CircleGeometry(520, 48); ground.rotateX(-Math.PI / 2);
  B.add('grass', ground, null, { s: 6 });
  // sân lát đá quanh nhà thờ
  const pave = (x0, z0, x1, z1, y = 0.02, k = 'plaza') => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); B.add(k, g, null, { s: 6 }); };
  pave(-34, -102, 34, 30);
  // quảng trường phía trước: trục giữa + 2 dải bên + 4 vườn tròn
  pave(-8, 30, 8, 132, 0.03);
  pave(-34, 30, -30, 132, 0.03); pave(30, 30, 34, 132, 0.03);
  pave(-30, 64.5, 30, 69.5, 0.03); pave(-30, 101, 30, 105, 0.03);
  for (const x of [-19, 19]) for (const z of [48, 86]) {
    const g = new THREE.PlaneGeometry(21, 21); g.rotateX(-Math.PI / 2); g.translate(x, 0.04, z); B.add('parterre', g);
    // gờ viền vườn
    B.add('steps', boxMM(x - 10.6, 0, z - 10.6, x + 10.6, 0.25, z - 10.3), null, { s: 2 }); B.add('steps', boxMM(x - 10.6, 0, z + 10.3, x + 10.6, 0.25, z + 10.6), null, { s: 2 });
    B.add('steps', boxMM(x - 10.6, 0, z - 10.6, x - 10.3, 0.25, z + 10.6), null, { s: 2 }); B.add('steps', boxMM(x + 10.3, 0, z - 10.6, x + 10.6, 0.25, z + 10.6), null, { s: 2 });
    B.add('white', statueGeo(), mat(x, 0.6, z, 0, 1.3, 1.3, 1.3)); B.add('stone', new THREE.CylinderGeometry(0.55, 0.65, 0.6, 10), mat(x, 0.3, z));
  }
  // cây cọ hai bên
  const PALM = palmGeo();
  const palm = (x, z, h) => {
    const tr = new THREE.CylinderGeometry(0.17, 0.26, h, 7); tr.translate(0, h / 2, 0); B.add('trunk', tr, mat(x, 0, z, 0, 1, 1, 1, rr(-0.04, 0.04), rr(-0.04, 0.04)));
    B.add('palm', PALM, mat(x, h, z, rnd() * 6, 1, 1, 1));
  };
  for (let z = -95; z <= 128; z += 9) { palm(-38, z, rr(7, 9.5)); palm(38, z, rr(7, 9.5)); }
  for (let z = 36; z <= 128; z += 12) { palm(-10.5, z, rr(6.5, 8)); palm(10.5, z, rr(6.5, 8)); }
  // cây tán tròn rải rác
  const crown = new THREE.IcosahedronGeometry(1, 1);
  const tree = (x, z, s) => { const tr = new THREE.CylinderGeometry(0.2, 0.3, s * 1.2, 6); tr.translate(0, s * 0.6, 0); B.add('trunk', tr, mat(x, 0, z)); B.add('leaf', crown, mat(x, s * 1.6, z, rnd() * 3, s, s * 0.8, s)); };
  for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, r = rr(70, 150); tree(Math.cos(a) * r * 0.8, -20 + Math.sin(a) * r, rr(2.5, 4.5)); }
  for (const [x, z] of [[-27, -95], [27, -95], [-27, 5], [27, 5], [-26, -40], [26, -40]]) tree(x, z, 2.2);
  // cột đèn chùm 4 bóng
  const lampPost = (x, z) => {
    B.add('lampPost', new THREE.CylinderGeometry(0.08, 0.13, 4.2, 6), mat(x, 2.1, z));
    B.add('lampPost', boxMM(-0.7, 3.9, -0.05, 0.7, 4.0, 0.05), mat(x, 0, z)); B.add('lampPost', boxMM(-0.05, 3.9, -0.7, 0.05, 4.0, 0.7), mat(x, 0, z));
    const glb = new THREE.SphereGeometry(0.24, 10, 8);
    for (const [dx, dz] of [[0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]]) B.add('lamp', glb, mat(x + dx, 4.22, z + dz));
    B.add('lamp', glb, mat(x, 4.55, z));
  };
  for (let z = 36; z <= 126; z += 15) { lampPost(-7.3, z); lampPost(7.3, z); }
  for (const z of [-20, -50, -80]) { lampPost(-24, z); lampPost(24, z); }
  for (const x of [-24, 24]) lampPost(x, 14);
  // tượng thiên thần dọc hai bên hông
  for (const z of [-15, -33, -54]) for (const s of [-1, 1]) { B.add('stone', boxMM(-0.7, 0, -0.7, 0.7, 2.4, 0.7), mat(s * 22, 0, z)); B.add('white', statueGeo(), mat(s * 22, 2.4, z, -s * Math.PI / 2, 2.2, 2.2, 2.2)); }
  // đá khắc tên quảng trường
  {
    const rock = new THREE.IcosahedronGeometry(1, 1); B.add('rock', rock, mat(-14, 1.0, 36, 0.3, 3.4, 1.3, 0.9));
    const pl = new THREE.PlaneGeometry(4.6, 0.6); B.add('plaqueQT', pl, mat(-14, 1.25, 36.85, 0, 1, 1, 1, -0.12));
  }
  // nhà dân xung quanh (khối đơn giản, mái ngói đỏ / tôn xanh)
  const houseAt = (x, z, ry) => {
    const w = rr(6, 10), d = rr(8, 14), h = rr(3.5, 9);
    B.add('house', boxMM(-w / 2, 0, -d / 2, w / 2, h, d / 2), mat(x, 0, z, ry));
    const rf = new THREE.ConeGeometry(Math.hypot(w, d) / 2 * 1.02, rr(1.6, 2.8), 4); rf.rotateY(Math.PI / 4); rf.scale(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414);
    B.add(rnd() < 0.7 ? 'houseRoof' : 'houseRoof2', rf, mat(x, h + 0.8, z, ry));
  };
  for (let i = 0; i < 46; i++) {
    let x, z; const side = i % 4;
    if (side === 0) { x = rr(-120, -52); z = rr(-130, 150); } else if (side === 1) { x = rr(52, 120); z = rr(-130, 150); }
    else if (side === 2) { x = rr(-50, 50); z = rr(140, 175); } else { x = rr(-50, 50); z = rr(-150, -118); }
    houseAt(x, z, (rnd() < 0.5 ? 0 : Math.PI / 2) + rr(-0.05, 0.05));
  }
  // ===== Đài Đức Mẹ La Vang =====
  lavang(B, M);
  const grp = B.build(M, { shadow: { trunk: { c: 1 }, palm: { c: 1 }, leaf: { c: 1 }, white: { c: 1, r: 1 }, stone: { c: 1, r: 1 }, plaza: { r: 1 }, grass: { r: 1 }, parterre: { r: 1 }, steps: { r: 1 }, house: { c: 1, r: 1 }, bark: { c: 1, r: 1 }, tile: { r: 1 }, lampPost: { c: 1 } } });
  grp.name = 'site';
  return grp;
}

function lavang(B) {
  const { x: X0, z: Z0, ry: RY } = LAVANG;
  const c = Math.cos(RY), s = Math.sin(RY);
  const P = (u, y, n, extra = 0, sx = 1, sy = 1, sz = 1) => mat(X0 + u * c + n * s, y, Z0 - u * s + n * c, RY + extra, sx, sy, sz);
  // hệ toạ độ: n hướng về phía người viếng (ra sân), u ngang
  const add = (k, g, m) => B.add(k, g, m);
  add('tile', boxMM(-8, 0, -1, 8, 0.06, 12), P(0, 0, 0));
  // bậc ốp gạch đỏ + bệ
  for (let i = 0; i < 3; i++) add('brick', boxMM(-4.6 + i * 0.3, 0, -4.2, 4.6 - i * 0.3, 0.2 * (i + 1), -1.0 - i * 0.45), P(0, 0, 0));
  add('tile', boxMM(-4.0, 0.6, -4.2, 4.0, 0.62, -1.9), P(0, 0, 0));
  // bàn thờ đá
  add('stone', boxMM(-1.8, 1.45, -2.45, 1.8, 1.58, -1.65), P(0, 0, 0));
  for (const u of [-1.3, 1.3]) add('stone', boxMM(-0.18, 0.62, -2.2, 0.18, 1.45, -1.9), P(u, 0, 0));
  // bệ tượng granite 2 tầng + bảng Ave Maria
  add('stone', boxMM(-0.75, 0.62, -3.85, 0.75, 2.3, -2.75), P(0, 0, 0));
  add('stone', boxMM(-0.58, 2.3, -3.72, 0.58, 3.2, -2.88), P(0, 0, 0));
  add('plaqueAve', new THREE.PlaneGeometry(1.0, 0.25), P(0, 2.95, -2.87));
  // tượng Đức Mẹ áo dài xanh – trắng, bế Chúa Hài Đồng
  const h = 2.3, y0 = 3.2, n0 = -3.3;
  add('white', statueGeo(), P(0, y0, n0, 0, h, h, h));
  const mantle = new THREE.LatheGeometry([[0.2, 0.06], [0.215, 0.3], [0.2, 0.55], [0.185, 0.7], [0.17, 0.78], [0.1, 0.83]].map((p) => new THREE.Vector2(p[0], p[1])), 12, Math.PI * 0.35, Math.PI * 1.3);
  add('maryBlue', mantle, P(0, y0, n0, 0, h * 1.04, h, h * 1.04));
  add('skin', new THREE.SphereGeometry(0.075, 8, 6), P(0, y0 + 0.9 * h, n0 + 0.01, 0, h, h, h));
  add('gold', new THREE.TorusGeometry(0.14 * h, 0.012 * h, 4, 20), P(0, y0 + 0.92 * h, n0 - 0.12));
  add('pink', statueGeo(), P(0.12, y0 + 0.5 * h, n0 + 0.3, 0, 0.75, 0.75, 0.75));
  add('gold', new THREE.TorusGeometry(0.07, 0.008, 4, 14), P(0.12, y0 + 0.5 * h + 0.7, n0 + 0.25));
  // cây giả đắp vữa phía sau (thân chữ Y) + 2 thân lớn hai bên
  const trunk = new THREE.CylinderGeometry(0.75, 1.0, 6.5, 10); trunk.translate(0, 3.25, 0);
  add('bark', trunk, P(0, 0.6, -5.0));
  const br = new THREE.CylinderGeometry(0.35, 0.55, 4.2, 8); br.translate(0, 2.1, 0);
  add('bark', br.clone().rotateZ(0.55), P(-0.5, 6.0, -5.0));
  add('bark', br.clone().rotateZ(-0.55), P(0.5, 6.0, -5.0));
  for (const u of [-6.2, 6.2]) { const t = new THREE.CylinderGeometry(1.0, 1.25, 9.5, 10); t.translate(0, 4.75, 0); add('bark', t, P(u, 0, -3.2)); }
  const leafy = new THREE.IcosahedronGeometry(1, 1);
  for (const [u, y, sc] of [[-2.6, 9.8, 2.2], [2.6, 9.8, 2.2], [0, 11.2, 2.4], [-6.2, 10.6, 3.0], [6.2, 10.6, 3.0]]) add('leaf', leafy, P(u, y, -4.6, 0, sc * 1.2, sc * 0.55, sc));
  // 2 bình sứ men lam
  const vase = new THREE.LatheGeometry([[0, 0], [0.22, 0], [0.26, 0.15], [0.38, 0.55], [0.3, 0.9], [0.14, 1.1], [0.17, 1.3], [0, 1.3]].map((p) => new THREE.Vector2(p[0], p[1])), 14);
  for (const u of [-2.6, 2.6]) add('vase', vase, P(u, 0.62, -2.4));
  add('gold', new THREE.CylinderGeometry(0.28, 0.2, 0.35, 10), P(0, 1.75, -2.05));
  for (const u of [-1.3, 1.3]) { add('leaf', new THREE.IcosahedronGeometry(0.35, 0), P(u, 1.95, -2.1, 0, 1, 1.3, 1)); add('white', new THREE.CylinderGeometry(0.1, 0.12, 0.35, 8), P(u, 1.6, -2.1)); }
}
