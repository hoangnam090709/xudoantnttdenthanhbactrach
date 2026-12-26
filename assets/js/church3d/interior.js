// Nội thất: lòng chính + 2 lòng bên, vòm sườn, giao điểm có vòm chóp, hậu cung, retable đỏ–vàng, ghế, kính màu
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { D, Batch, mat, norm, boxMM, extrude, resampleArc, archOpeningShape, archRingShape, pinnacleGeo, gableGeo, statueGeo, columnParts, clamp } from './util.js';
import { ATLAS, toAtlas } from './materials.js';

const F = D.F;
const CAP = F + 9.6, SPR = F + 18.6, CROWN = F + 26.0;
const NAVE_A = 6.0;           // nửa nhịp vòm lòng chính (mặt trong tường)
const COLS = [-19, -26, -33, -40, -47, -54];
const S = F + D.sanctY;       // cao độ cung thánh
const ZC = -68;               // tâm giao điểm

// mặt cắt vòm: nhọn nếu rise>=a, ngược lại elip
function prof(a, rise) {
  if (rise >= a - 1e-6) { const d = (rise * rise - a * a) / (2 * a), R = a + d; return (x) => { const u = Math.min(Math.abs(x), a) + d; return Math.sqrt(Math.max(0, R * R - u * u)); }; }
  return (x) => rise * Math.sqrt(Math.max(0, 1 - (x / a) * (x / a)));
}
function unitUV(g) { g.computeBoundingBox(); const b = g.boundingBox, uv = g.attributes.uv, p = g.attributes.position; const w = b.max.x - b.min.x || 1, h = b.max.y - b.min.y || 1; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - b.min.x) / w, (p.getY(i) - b.min.y) / h); return g; }
const _pc = {};
function panel(w, hs, dR = 0, atlas = null) { const k = [w, hs, dR, atlas && atlas.join()].join('|'); if (_pc[k]) return _pc[k]; const g = norm(new THREE.ShapeGeometry(archOpeningShape(w, hs, dR, 14), 6)); unitUV(g); if (atlas) toAtlas(g, atlas); return (_pc[k] = g); }
function ringG(w, hs, t, depth, dR = 0) { const parts = [norm(extrude(archRingShape(w, hs, t, dR, 14), depth))]; if (hs > 0.01) { parts.push(norm(boxMM(-w / 2 - t, 0, 0, -w / 2, hs, depth))); parts.push(norm(boxMM(w / 2, 0, 0, w / 2 + t, hs, depth))); } return mergeGeometries(parts); }
function disk(r, seg = 20) { const g = norm(new THREE.CircleGeometry(r, seg)); unitUV(g); return g; }

// lưới vòm sườn y = ys + max(H(xl), G(zl)), mặt nhìn từ dưới lên
function vaultGeo(cx, cz, a, b, ys, H, G, nx = 22, nz = 18, swap = false) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
    const xl = -a + (2 * a * i) / nx, zl = -b + (2 * b * j) / nz;
    const y = ys + Math.max(H(xl), G(zl));
    if (!swap) pos.push(cx + xl, y, cz + zl); else pos.push(cx + zl, y, cz + xl);
    uv.push((cx + xl) / 3, (cz + zl) / 3);
  }
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const p = i * (nz + 1) + j, q = p + nz + 1;
    if (!swap) idx.push(p, q, p + 1, q, q + 1, p + 1); else idx.push(p, p + 1, q, q, p + 1, q + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function tube(pts, r, seg = 24) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 5, false); }
// lật mặt để nhìn từ bên trong (đảo thứ tự đỉnh + đảo pháp tuyến)
function inside(geo) {
  const g = norm(geo), p = g.attributes.position.array, n = g.attributes.normal.array, uv = g.attributes.uv.array;
  for (let i = 0; i < p.length; i += 9) for (let k = 0; k < 3; k++) { const a = i + 3 + k, b = i + 6 + k; [p[a], p[b]] = [p[b], p[a]]; [n[a], n[b]] = [n[b], n[a]]; }
  for (let i = 0; i < n.length; i++) n[i] = -n[i];
  for (let i = 0; i < uv.length; i += 6) { [uv[i + 2], uv[i + 4]] = [uv[i + 4], uv[i + 2]]; [uv[i + 3], uv[i + 5]] = [uv[i + 5], uv[i + 3]]; }
  return g;
}

export function buildInterior(M, quality) {
  const B = new Batch();
  const box = (k, x0, y0, z0, x1, y1, z1, uv = { s: 3 }) => B.add(k, boxMM(x0, y0, z0, x1, y1, z1), null, uv);
  const ST = statueGeo(), PIN = pinnacleGeo(1, 1);
  const statue = (x, y, z, h, ry = 0, k = 'statue') => B.add(k, ST, mat(x, y, z, ry, h, h, h));
  const pin = (x, y, z, r, h, k = 'redL') => B.add(k, PIN, mat(x, y, z, 0, r, h, r));
  const lights = [];

  // ========== SÀN ==========
  const fl = new THREE.PlaneGeometry(40, 83); fl.rotateX(-Math.PI / 2); fl.translate(0, F, -1.4 - 41.5);
  B.add('floor', fl, null, { s: 4 });
  // ========== TƯỜNG BAO ==========
  box('iwall', -14.6, F, -1.4, -14, F + 14, -61); box('iwall', 14, F, -1.4, 14.6, F + 14, -61);
  { // tường hồi (cửa vào) có lỗ cửa chính
    const sh = new THREE.Shape(); sh.moveTo(-14, F); sh.lineTo(14, F); sh.lineTo(14, F + 27); sh.lineTo(-14, F + 27); sh.lineTo(-14, F);
    const h = new THREE.Path(); h.moveTo(-1.8, F); h.lineTo(-1.8, F + 6); h.lineTo(1.8, F + 6); h.lineTo(1.8, F); h.lineTo(-1.8, F); sh.holes.push(h);
    const g = extrude(sh, 0.4); g.translate(0, 0, -1.4); g.rotateY(0); B.add('iwall', g, mat(0, 0, -0.4), { s: 3 });
    for (const x of [-10.7, 10.7]) { B.add('door', panel(2.6, 4.6, 0), mat(x, F, -1.38)); }
    B.add('marble', ringG(3.6, 6.0, 0.45, 0.2, 0), mat(0, F, -1.38), { s: 2 });
  }
  // cánh ngang + nhà nguyện bên + hậu cung
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    box('iwall', X(20), F, -61, X(20.6), F + 27, -75);
    box('iwall', X(14), F, -60.6, X(20), F + 27, -61.0); box('iwall', X(14), F, -75.0, X(20), F + 27, -75.4);
    box('iwall', X(14), F, -75, X(14.4), F + 12, -84); box('iwall', X(7.6), F, -75.4, X(8.2), F + 12, -84); box('iwall', X(8), F, -84, X(14), F + 12, -84.4);
    box('vault', X(8), F + 11.8, -75, X(14.2), F + 12.2, -84.2);
    box('iwall', X(7.0), F + 13.6, -61, X(14), SPR + 3, -60.6); // trên vòm lòng bên tiếp giáp cánh ngang
    box('iwall', X(8.2), F + 9.6, -75.0, X(14), SPR + 3, -75.4);
    // vòm mở sang nhà nguyện bên (giả đá viền vàng) + phần tường tam giác hai góc
    B.add('marble', ringG(5.0, 6.9, 0.45, 0.5, 0), mat(X(11.1), F, -74.95), { s: 1.6 });
    B.add('gold', new THREE.TorusGeometry(2.95, 0.06, 4, 24, Math.PI), mat(X(11.1), F + 6.9, -74.42));
    for (const sg of [-1, 1]) { const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(0, 2.7); tri.lineTo(-sg * 2.7, 2.7); tri.lineTo(0, 0); B.add('iwall', extrude(tri, 0.4), mat(X(11.1) + sg * 2.95, F + 6.9, -75.3)); }
  }
  // ========== HÀNG CỘT + TƯỜNG VÒM CUỐN ==========
  const cp = columnParts(0.46, 9.6, { seg: 18, capH: 1.15 });
  const colAt = (x, z) => { B.add('marble', cp.shaft, mat(x, F, z), { s: 1.6 }); for (const p of cp.base) B.add('cream', p, mat(x, F, z)); for (const p of cp.cap) B.add('gold', p, mat(x, F, z)); };
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    for (const z of COLS) colAt(X(6.5), z);
    // trụ đầu & cuối (gắn tường)
    box('marble', X(5.7), F, -13.0, X(7.3), CAP, -11.6, { s: 1.6 }); box('gold', X(5.55), CAP - 1.0, -13.15, X(7.45), CAP, -11.45, null);
    // tường vòm cuốn (dải giả đá trong lòng vòm)
    const sh = new THREE.Shape(); const u0 = 12, u1 = 61, ytop = F + 14.3;
    sh.moveTo(u0, ytop); sh.lineTo(u0, CAP);
    for (let k = 0; k < 7; k++) {
      const uc = u0 + 3.5 + 7 * k; sh.lineTo(uc - 3.0, CAP);
      const arc = resampleArc(3.0, 0.4, 16); for (const p of arc) sh.lineTo(uc + p[0], CAP + p[1]);
    }
    sh.lineTo(u1, CAP); sh.lineTo(u1, ytop); sh.lineTo(u0, ytop);
    const g = extrude(sh, 1.0); g.rotateY(Math.PI / 2); g.translate(s > 0 ? 6.0 : -7.0, 0, 0);
    B.add('marble', g, null, { s: 1.6 });
    // phủ màu kem phần tam giác giữa các vòm (hai mặt) + viền vàng
    const sp = new THREE.Shape(); sp.moveTo(u0, ytop); sp.lineTo(u0, CAP);
    for (let k = 0; k < 7; k++) {
      const uc = u0 + 3.5 + 7 * k, arc = resampleArc(3.55, 0.4, 16);
      for (const p of arc) { const uu = uc + p[0]; if (uu < uc - 3.5 || uu > uc + 3.5) continue; sp.lineTo(uu, CAP + p[1]); }
    }
    sp.lineTo(u1, CAP + 0.6); sp.lineTo(u1, ytop); sp.lineTo(u0, ytop);
    const spg = norm(new THREE.ShapeGeometry(sp)); spg.rotateY(Math.PI / 2);
    for (const xf of [5.99, 7.01]) B.add('creamDS', spg, mat(s * xf, 0, 0), { s: 3 });
    for (let k = 0; k < 7; k++) {
      const uc = 12 + 3.5 + 7 * k, arc = resampleArc(3.55, 0.4, 18).filter((p) => Math.abs(p[0]) <= 3.5);
      for (const xf of [5.97, 7.03]) B.add('gold', tube(arc.map((p) => new THREE.Vector3(s * xf, CAP + p[1], -(uc + p[0]))), 0.06, 20));
    }
    // gờ ngang + tầng hành lang + tường cao có cửa sổ
    box('cream', X(5.75), F + 14.3, -12, X(7.25), F + 14.95, -61, { s: 3 }); box('gold', X(5.7), F + 14.3, -12, X(5.78), F + 14.42, -61, null);
    const up = new THREE.Shape(); up.moveTo(12, F + 14.95);
    const G = prof(3.5, 4.6);
    up.lineTo(12, SPR);
    for (let k = 0; k < 7; k++) { const uc = 15.5 + 7 * k; for (let i = 0; i <= 14; i++) { const zl = -3.5 + (7 * i) / 14; up.lineTo(uc + zl, SPR + G(zl)); } }
    up.lineTo(61, F + 14.95); up.lineTo(12, F + 14.95);
    const ug = extrude(up, 0.6); ug.rotateY(Math.PI / 2); ug.translate(s > 0 ? 6.0 : -6.6, 0, 0);
    B.add('iwall', ug, null, { s: 3 });
    const tr = new THREE.PlaneGeometry(49, 3.4); const tuv = tr.attributes.uv;
    for (let i = 0; i < tuv.count; i++) tuv.setXY(i, tuv.getX(i) * 7, 0.56 + tuv.getY(i) * 0.34);
    B.add('trif', tr, mat(X(5.98), F + 16.65, -36.5, -s * Math.PI / 2));
    for (let k = 0; k < 7; k++) {
      const zc = -15.5 - 7 * k;
      for (const dz of [-1.25, 1.25]) {
        B.add('glassI', panel(1.1, 1.7, 0, ATLAS.lancet(k + (dz > 0 ? 4 : 0))), mat(X(5.97), F + 19.0, zc + dz, -s * Math.PI / 2));
        B.add('gold', ringG(1.1, 1.7, 0.12, 0.08, 0), mat(X(5.97), F + 19.0, zc + dz, -s * Math.PI / 2));
      }
      // trụ vòm giả đá lên chân vòm
      box('marble', X(5.7), CAP, zc - 3.5 - 0.35, X(6.0), SPR, zc - 3.5 + 0.35, { s: 1.6 });
      box('gold', X(5.6), SPR - 0.6, zc - 3.5 - 0.45, X(6.0), SPR, zc - 3.5 + 0.45, null);
    }
    box('marble', X(5.7), CAP, -61.35, X(6.0), SPR, -60.65, { s: 1.6 });
    // lòng bên: vòm sườn + vòm ngang + tường ngoài (cửa, ô kính, ô tròn, Đàng Thánh Giá, diềm)
    const Ha = prof(3.5, 3.8), Ga = prof(3.5, 3.8);
    for (let k = 0; k < 7; k++) {
      const zc = -15.5 - 7 * k;
      B.add('vault', vaultGeo(X(10.5), zc, 3.5, 3.5, CAP, Ha, Ga, 14, 14), null);
      // gân chéo + gân viền
      for (const sz of [-1, 1]) {
        const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16, xl = -3.5 + 7 * t, zl = sz * (-3.5 + 7 * t); pts.push(new THREE.Vector3(X(10.5) + xl, CAP + Math.max(Ha(xl), Ga(zl)) - 0.06, zc + zl)); }
        B.add('gold', tube(pts, 0.08, 20));
      }
      const tp = []; for (let i = 0; i <= 16; i++) { const xl = -3.5 + (7 * i) / 16; tp.push(new THREE.Vector3(X(10.5) + xl, CAP + Ha(xl) - 0.1, zc - 3.5)); }
      B.add('marble', tube(tp, 0.22, 20), null, { s: 1 });
      // tường ngoài
      const wf = (u, y, n = 0) => mat(X(14 - n), y, zc + u, -s * Math.PI / 2);
      for (const du of [-0.95, 0.95]) {
        B.add('glassI', panel(1.5, 4.4, 0, ATLAS.white()), wf(du, F, 0.03));
        for (const dd of [-0.38, 0, 0.38]) B.add('green', boxMM(-0.04, 0, -0.03, 0.04, 4.4, 0.03), wf(du + dd, F, 0.05));
        for (const yy of [1.2, 2.4, 3.6]) B.add('green', boxMM(-0.75, -0.04, -0.03, 0.75, 0.04, 0.03), wf(du, F + yy, 0.05));
        B.add('glassI', panel(1.5, 0.01, 0, ATLAS.fan(k + (du > 0 ? 1 : 0))), wf(du, F + 4.4, 0.03));
        B.add('gold', ringG(1.5, 4.4, 0.12, 0.08, 0), wf(du, F, 0.02));
      }
      B.add('cream', boxMM(-0.15, 0, -0.06, 0.15, 4.6, 0.06), wf(0, F, 0.06));
      B.add('sta' + (k % 4), boxMM(-0.45, 0, 0, 0.45, 1.15, 0.06), wf(0, F + 5.55, 0.02));
      B.add('gold', boxMM(-0.52, -0.07, -0.01, 0.52, 1.22, 0.05), wf(0, F + 5.55, 0.0));
      B.add('glassI', toAtlas(disk(0.62).clone(), ATLAS.rose(k)), wf(0, F + 8.3, 0.03));
      B.add('gold', new THREE.TorusGeometry(0.72, 0.1, 6, 24), wf(0, F + 8.3, 0.06));
      const fr = new THREE.PlaneGeometry(7, 1.0); const fuv = fr.attributes.uv; for (let i = 0; i < fuv.count; i++) fuv.setX(i, fuv.getX(i) * 2);
      B.add('frieze', fr, wf(0, CAP + 0.95, 0.02));
      box('marble', X(13.7), F, zc - 3.5 - 0.4, X(14), CAP, zc - 3.5 + 0.4, { s: 1.6 });
    }
    // vòm ngang lòng bên cuối (gần cánh ngang)
    const tp2 = []; for (let i = 0; i <= 16; i++) { const xl = -3.5 + (7 * i) / 16; tp2.push(new THREE.Vector3(X(10.5) + xl, CAP + Ha(xl) - 0.1, -61)); }
    B.add('marble', tube(tp2, 0.22, 20), null, { s: 1 });
    // khu dưới tháp (sau lòng bên): trần phẳng
    box('vault', X(7.0), F + 13.0, -1.4, X(14), F + 13.3, -12);
  }
  // ========== VÒM LÒNG CHÍNH ==========
  const H = prof(NAVE_A, CROWN - SPR), Gn = prof(3.5, 4.6);
  for (let k = 0; k < 7; k++) {
    const zc = -15.5 - 7 * k;
    B.add('vault', vaultGeo(0, zc, NAVE_A, 3.5, SPR, H, Gn, 26, 16), null);
    for (const sz of [-1, 1]) { // gân chéo
      const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, xl = -NAVE_A + 2 * NAVE_A * t, zl = sz * (-3.5 + 7 * t); pts.push(new THREE.Vector3(xl, SPR + Math.max(H(xl), Gn(zl)) - 0.05, zc + zl)); }
      B.add('gold', tube(pts, 0.1, 32));
    }
    const rp = []; for (let i = 0; i <= 6; i++) rp.push(new THREE.Vector3(0, SPR + H(0) - 0.05, zc - 3.5 + (7 * i) / 6));
    B.add('gold', tube(rp, 0.09, 6));
    B.add('gold', new THREE.SphereGeometry(0.42, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(0, SPR + H(0) - 0.02, zc));
    // vòm ngang giả đá giữa các nhịp
    const w = 2 * (NAVE_A - 0.5), d = ((CROWN - SPR) ** 2 - NAVE_A ** 2) / (2 * NAVE_A);
    const tg = extrude(archRingShape(w, 0, 0.5, d / (NAVE_A - 0.5), 22), 0.8); tg.translate(0, SPR, zc - 3.5 - 0.4);
    B.add('marble', tg, null, { s: 1.6 });
  }
  { // nhịp vòm dưới tháp (phía cửa vào)
    const zc = -6.7, b = 5.3;
    B.add('vault', vaultGeo(0, zc, NAVE_A, b, SPR, H, prof(b, 4.6), 26, 16), null);
    box('iwall', -6.6, F + 13.0, -1.4, -6.0, SPR + 4.6, -12); box('iwall', 6.0, F + 13.0, -1.4, 6.6, SPR + 4.6, -12);
    const w = 2 * (NAVE_A - 0.5), d = ((CROWN - SPR) ** 2 - NAVE_A ** 2) / (2 * NAVE_A);
    const tg = extrude(archRingShape(w, 0, 0.5, d / (NAVE_A - 0.5), 22), 0.8); tg.translate(0, SPR, -12.4); B.add('marble', tg, null, { s: 1.6 });
    // gác đàn (ca đoàn)
    box('cream', -14, F + 6.6, -1.4, 14, F + 7.1, -10.6);
    box('cream', -14, F + 7.1, -10.75, 14, F + 7.3, -10.45);
    box('cream', -14, F + 8.1, -10.8, 14, F + 8.3, -10.4); box('gold', -14, F + 7.95, -10.82, 14, F + 8.05, -10.38, null);
    for (let i = 0; i < 70; i++) B.add('cream', new THREE.CylinderGeometry(0.07, 0.06, 0.8, 6), mat(-13.8 + i * 0.4, F + 7.7, -10.6));
    for (const x of [-6.5, 6.5]) { box('marble', x - 1.0, F, -7.0, x + 1.0, F + 6.6, -5.0, { s: 1.6 }); box('gold', x - 1.1, F + 6.0, -7.1, x + 1.1, F + 6.6, -4.9, null); }
    box('marble', -14, F + 5.9, -6.4, 14, F + 6.6, -5.6, { s: 1.6 });
  }
  // ========== GIAO ĐIỂM: 4 trụ, 4 vòm lớn, lá vòm, trống, vòm chóp ==========
  const yc = F + 18.5, Rr = 7;
  for (const [x, z] of [[-7, -61], [7, -61], [-7, -75], [7, -75]]) {
    B.add('marble', new THREE.CylinderGeometry(1.0, 1.05, yc - F - 1.9, 22, 1, true), mat(x, F + 0.7 + (yc - F - 1.9) / 2, z), { s: 1.6 });
    for (const p of columnParts(1.0, yc - F, { seg: 22, capH: 1.6 }).cap) B.add('gold', p, mat(x, F, z));
    box('cream', x - 1.35, F, z - 1.35, x + 1.35, F + 0.7, z + 1.35);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c2 = columnParts(0.35, yc - F, { seg: 12, capH: 0.9 }); B.add('marble', c2.shaft, mat(x + dx * 1.25, F, z + dz * 1.25), { s: 1.6 }); for (const p of c2.cap) B.add('gold', p, mat(x + dx * 1.25, F, z + dz * 1.25)); }
  }
  for (const [ry, cx, cz] of [[0, 0, -61], [0, 0, -75], [Math.PI / 2, -7, ZC], [Math.PI / 2, 7, ZC]]) {
    const g = extrude(archRingShape(2 * Rr - 1.2, 0, 0.6, 0, 28), 1.6); g.translate(0, yc, -0.8);
    B.add('marble', g, mat(cx, 0, cz, ry), { s: 1.6 });
  }
  // bích hoạ thiên thần trong lòng vòm phía cung thánh
  {
    const pts = resampleArc(Rr - 0.62, 0, 30); const pos = [], uv = [], idx = [];
    pts.forEach((p, i) => { for (const dz of [-0.78, 0.78]) { pos.push(p[0], yc + p[1], -75 + dz); uv.push(i / (pts.length - 1) * 3, dz < 0 ? 0 : 1); } });
    for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    B.add('fresco', g);
  }
  { // lá vòm (pendentive): mặt cầu bán kính 7√2
    const Rp = Rr * Math.SQRT2, pos = [], uv = [], idx = [], NT = 64, NS = 8;
    for (let i = 0; i <= NT; i++) {
      const th = (i / NT) * Math.PI * 2, c = Math.cos(th), s2 = Math.sin(th), rsq = Rr / Math.max(Math.abs(c), Math.abs(s2));
      for (let j = 0; j <= NS; j++) { const r = Rr + (rsq - Rr) * (j / NS); pos.push(c * r, yc + Math.sqrt(Math.max(0, Rp * Rp - r * r)), ZC + s2 * r); uv.push(i / 8, j / NS); }
    }
    for (let i = 0; i < NT; i++) for (let j = 0; j < NS; j++) { const p = i * (NS + 1) + j, q = p + NS + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    B.add('vault', g);
    for (let i = 0; i < 4; i++) { // tranh tròn 4 thánh sử
      const a = Math.PI / 4 + (i * Math.PI) / 2, r = 8.25, y = yc + Math.sqrt(Rp * Rp - r * r) - 0.08;
      const m = new THREE.Matrix4().lookAt(new THREE.Vector3(Math.cos(a) * r, y, ZC + Math.sin(a) * r), new THREE.Vector3(0, yc + 2, ZC), new THREE.Vector3(0, 1, 0));
      m.setPosition(Math.cos(a) * r * 0.985, y - 0.05, ZC + Math.sin(a) * r * 0.985);
      const dg = disk(1.05, 24); dg.rotateY(Math.PI); B.add('med' + i, dg, m);
      const tor = new THREE.TorusGeometry(1.1, 0.09, 6, 28); B.add('gold', tor, m);
    }
  }
  { // trống tròn + vòm chóp + chim bồ câu
    const y0 = yc + Rr;
    B.add('cream', inside(new THREE.CylinderGeometry(Rr + 0.3, Rr + 0.3, 0.6, 48, 1, true)), mat(0, y0 + 0.3, ZC), { s: 2 });
    B.add('gold', new THREE.TorusGeometry(Rr - 0.05, 0.12, 6, 64), mat(0, y0 + 0.62, ZC, 0, 1, 1, 1, Math.PI / 2));
    const drum = inside(new THREE.CylinderGeometry(Rr, Rr, 5.0, 48, 1, true));
    B.add('iwall', drum, mat(0, y0 + 3.1, ZC), { s: 3 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, x = Math.sin(a) * (Rr - 0.04), z = ZC + Math.cos(a) * (Rr - 0.04);
      B.add('glassI', panel(1.0, 2.2, 0, ATLAS.white()), mat(x, y0 + 1.4, z, a + Math.PI));
      B.add('gold', ringG(1.0, 2.2, 0.1, 0.06, 0), mat(x, y0 + 1.4, z, a + Math.PI));
      const b2 = a + Math.PI / 16; B.add('cream', boxMM(-0.25, 0, -0.15, 0.25, 4.6, 0.15), mat(Math.sin(b2) * (Rr - 0.1), y0 + 0.6, ZC + Math.cos(b2) * (Rr - 0.1), b2));
    }
    B.add('gold', new THREE.TorusGeometry(Rr - 0.05, 0.14, 6, 64), mat(0, y0 + 5.6, ZC, 0, 1, 1, 1, Math.PI / 2));
    const dome = inside(new THREE.SphereGeometry(Rr, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2));
    B.add('domeIn', dome, mat(0, y0 + 5.6, ZC));
    const dv = disk(2.6, 32); dv.rotateX(Math.PI / 2); B.add('dove', dv, mat(0, y0 + 5.6 + Rr - 0.25, ZC));
  }
  // ========== CÁNH NGANG: vòm bán nguyệt dọc trục x + kính màu ==========
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    const Ht = prof(7, 7), G0 = () => 0;
    B.add('vault', vaultGeo(X(13.5), ZC, 6.5, 7, yc, () => 0, Ht, 6, 20, false), null);
    for (const sz of [-1, 1]) { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20, xl = -6.5 + 13 * t, zl = sz * (-7 + 14 * t); pts.push(new THREE.Vector3(X(13.5) + xl, yc + Ht(zl) - 0.05, ZC + zl)); } B.add('gold', tube(pts, 0.09, 24)); }
    // tường đầu cánh ngang: 5 cửa kính bậc thang + hoa hồng
    const ef = (u, y, n = 0) => mat(X(20 - n), y, ZC + u, -s * Math.PI / 2);
    [[-3.6, 3.2], [-1.8, 4.2], [0, 5.0], [1.8, 4.2], [3.6, 3.2]].forEach(([du, h], i) => { B.add('glassI', panel(1.4, h, 0, ATLAS.lancet(i + 1)), ef(du, F + 13.5, 0.03)); B.add('gold', ringG(1.4, h, 0.12, 0.08, 0), ef(du, F + 13.5, 0.02)); });
    B.add('glassI', toAtlas(disk(1.1).clone(), ATLAS.rose(2)), ef(0, F + 21.6, 0.03)); B.add('gold', new THREE.TorusGeometry(1.2, 0.12, 6, 28), ef(0, F + 21.6, 0.05));
    for (const du of [-3.4, 3.4]) { B.add('glassI', panel(1.2, 3.0, 0, ATLAS.white()), ef(du, F + 0.0, 0.03)); B.add('glassI', panel(1.2, 0.01, 0, ATLAS.fan(3)), ef(du, F + 3.0, 0.03)); }
    // khám thờ đỏ–vàng ở đầu cánh ngang
    shrine(X(11.2), -63.2, 0, 2.6, 7.2, s < 0 ? 'robeBrown' : 'robeBlue');
  }
  // ========== CUNG THÁNH ==========
  // bậc + sàn cung thánh
  for (let i = 0; i < 7; i++) { const z0 = -67.5 - i * 0.3; box('stepsI', -7, F, z0 - 0.3, 7, F + (i + 1) * (D.sanctY / 7), z0, { s: 2 }); }
  box('floor', -7.6, F, -82.5, 7.6, S, -69.6, { s: 4 });
  for (let i = 0; i < 7; i++) { const z0 = -67.5 - i * 0.3; box('carpet', -1.3, F + (i + 1) * (D.sanctY / 7), z0 - 0.3, 1.3, F + (i + 1) * (D.sanctY / 7) + 0.015, z0, null); }
  box('carpet', -1.3, S, -73.0, 1.3, S + 0.015, -69.6, null);
  // lan can gỗ chạm hai bên bậc
  for (const s of [-1, 1]) { box('pew', s * 2.0, S, -69.95, s * 6.9, S + 0.95, -69.7, { s: 1 }); box('gold', s * 2.0, S + 0.9, -70.0, s * 6.9, S + 1.0, -69.65, null); }
  // hậu cung: tường bán nguyệt, cửa sổ đôi, gờ vàng, nửa vòm có gân
  {
    const wall = inside(new THREE.CylinderGeometry(Rr, Rr, yc - S, 40, 1, true, Math.PI / 2, Math.PI));
    B.add('iwall', wall, mat(0, (S + yc) / 2, -75), { s: 3 });
    B.add('gold', new THREE.TorusGeometry(Rr - 0.2, 0.2, 6, 40, Math.PI), mat(0, F + 13.4, -75, 0, 1, 1, 1, -Math.PI / 2));
    B.add('cream', inside(new THREE.CylinderGeometry(Rr - 0.05, Rr - 0.05, 0.5, 40, 1, true, Math.PI / 2, Math.PI)), mat(0, F + 13.1, -75));
    for (let i = 0; i < 7; i++) {
      const a = Math.PI / 2 + ((i + 0.5) / 7) * Math.PI, x = Math.sin(a) * (Rr - 0.05), z = -75 + Math.cos(a) * (Rr - 0.05);
      for (const du of [-0.42, 0.42]) B.add('glassI', panel(0.7, 2.9, 0, ATLAS.lancet(i + (du > 0 ? 3 : 0))), mat(x + Math.cos(a) * du, F + 13.9, z - Math.sin(a) * du, a + Math.PI));
      B.add('gold', ringG(1.7, 2.9, 0.1, 0.06, 0), mat(x, F + 13.9, z, a + Math.PI));
      B.add('niche', panel(0.8, 1.5, 0), mat(Math.sin(a) * (Rr - 0.04), F + 10.4, -75 + Math.cos(a) * (Rr - 0.04), a + Math.PI));
      B.add('gold', ringG(0.8, 1.5, 0.08, 0.05, 0), mat(Math.sin(a) * (Rr - 0.05), F + 10.4, -75 + Math.cos(a) * (Rr - 0.05), a + Math.PI));
    }
    const half = inside(new THREE.SphereGeometry(Rr, 32, 12, Math.PI, Math.PI, 0, Math.PI / 2));
    B.add('vault', half, mat(0, yc, -75));
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI / 2 + (i / 6) * Math.PI, pts = [];
      for (let j = 0; j <= 12; j++) { const t = (j / 12) * Math.PI / 2, r = (Rr - 0.08) * Math.cos(t); pts.push(new THREE.Vector3(Math.sin(a) * r, yc + (Rr - 0.08) * Math.sin(t), -75 + Math.cos(a) * r)); }
      B.add('gold', tube(pts, 0.1, 14));
    }
  }
  // retable đỏ son thếp vàng (3 khối: giữa + 2 cánh theo đường cong hậu cung)
  reredos(B, M);
  // bàn thờ, nhà tạm, thánh giá, giảng đài, đèn chầu, nến, hoa
  box('cream', -1.4, S, -74.1, 1.4, S + 1.0, -72.9); box('gold', -1.45, S + 0.92, -74.15, 1.45, S + 1.02, -72.85, null);
  box('cloth', -1.5, S + 1.02, -74.2, 1.5, S + 1.06, -72.8, null);
  for (const x of [-1.0, 0, 1.0]) box('gold', x - 0.22, S + 0.2, -72.88, x + 0.22, S + 0.75, -72.84, null);
  { // giảng đài thếp vàng
    const g = new THREE.CylinderGeometry(0.55, 0.45, 1.15, 6); B.add('gold', g, mat(-5.2, S + 0.58, -70.9));
    B.add('redL', new THREE.CylinderGeometry(0.42, 0.42, 0.9, 6), mat(-5.2, S + 0.55, -70.9));
    const top = boxMM(-0.45, 0, -0.3, 0.45, 0.06, 0.3); top.rotateX(-0.35); B.add('gold', top, mat(-5.2, S + 1.2, -70.85));
  }
  // nến + hoa
  const candle = (x, y, z, h) => { B.add('cloth', new THREE.CylinderGeometry(0.035, 0.035, h, 8), mat(x, y + h / 2, z)); B.add('flame', new THREE.ConeGeometry(0.025, 0.07, 6), mat(x, y + h + 0.04, z)); B.add('gold', new THREE.CylinderGeometry(0.07, 0.12, 0.25, 8), mat(x, y + 0.02, z)); };
  for (const x of [-1.15, -0.75, 0.75, 1.15]) candle(x, S + 1.06, -73.9, 0.45);
  for (const x of [-2.2, 2.2]) { B.add('gold', new THREE.CylinderGeometry(0.06, 0.18, 1.4, 8), mat(x, S + 0.7, -73.2)); candle(x, S + 1.4, -73.2, 0.6); }
  const flower = new THREE.IcosahedronGeometry(0.4, 1);
  for (const [x, z, sc] of [[-2.9, -70.4, 1], [2.9, -70.4, 1], [-1.6, -79.2, 0.8], [1.6, -79.2, 0.8], [-3.6, -73.0, 0.9], [3.6, -73.0, 0.9]]) { B.add('leafI', flower, mat(x, S + 0.45 * sc, z, 0, sc, sc * 0.9, sc)); B.add('cloth', new THREE.IcosahedronGeometry(0.22, 0), mat(x, S + 0.8 * sc, z, 0, sc, sc, sc)); B.add('gold', new THREE.CylinderGeometry(0.22, 0.16, 0.45, 8), mat(x, S + 0.22, z)); }
  // đèn chầu (đỏ) bên trái nhà tạm
  B.add('gold', new THREE.CylinderGeometry(0.04, 0.12, 1.5, 8), mat(-2.6, S + 0.75, -77.6)); B.add('lampRed', new THREE.CylinderGeometry(0.11, 0.08, 0.22, 10), mat(-2.6, S + 1.62, -77.6));
  // bàn thờ phụ trong 2 nhà nguyện bên
  for (const s of [-1, 1]) sideAltar(B, s * 11, -83.6, s < 0);
  // ========== GHẾ (InstancedMesh) ==========
  const pewGeo = (() => {
    const L = 1.0; const parts = [boxMM(-0.5, 0.42, -0.22, 0.5, 0.47, 0.22), boxMM(-0.5, 0.47, 0.18, 0.5, 0.98, 0.24), boxMM(-0.5, 0.1, -0.5, 0.5, 0.16, -0.38), boxMM(-0.5, 0.75, -0.5, 0.5, 0.9, -0.44)];
    return mergeGeometries(parts.map(norm));
  })();
  const ends = mergeGeometries([norm(boxMM(-0.04, 0, -0.5, 0.04, 1.0, 0.26))]);
  const pews = [], pewEnds = [];
  const zGroups = [[-13.8, -21.0], [-24.2, -42.0], [-45.2, -59.6]];
  const blocks = [[1.4, 5.6], [7.6, 12.6]];
  const rects = [];
  for (const s of [-1, 1]) for (const [a, b] of blocks) for (const [z0, z1] of zGroups) {
    const xa = s * a, xb = s * b, n = Math.floor((z0 - z1) / 1.02);
    for (let i = 0; i < n; i++) { const z = z0 - 0.5 - i * 1.02; pews.push([(xa + xb) / 2, z, Math.abs(xb - xa)]); pewEnds.push([xa, z]); pewEnds.push([xb, z]); }
    rects.push([Math.min(xa, xb) - 0.05, z1 - 0.1, Math.max(xa, xb) + 0.05, z0]);
  }
  const pewMesh = new THREE.InstancedMesh(pewGeo, M.pew, pews.length);
  pews.forEach((p, i) => pewMesh.setMatrixAt(i, mat(p[0], F, p[1], 0, p[2], 1, 1)));
  const endMesh = new THREE.InstancedMesh(ends, M.pew, pewEnds.length);
  pewEnds.forEach((p, i) => endMesh.setMatrixAt(i, mat(p[0], F, p[1])));
  // ========== QUẠT + ĐÈN TRÊN CỘT ==========
  for (const s of [-1, 1]) for (const z of COLS) {
    const x = s * (6.5 - 0.6);
    B.add('gold', boxMM(-0.05, 0, -0.05, 0.05, 0.5, 0.05), mat(x, F + 6.2, z));
    B.add('bulb', new THREE.SphereGeometry(0.16, 10, 8), mat(x - s * 0.12, F + 6.85, z));
    if (z === -26 || z === -40 || z === -54) {
      const fan = new THREE.Group();
      B.add('fan', new THREE.CylinderGeometry(0.32, 0.32, 0.12, 16), mat(x - s * 0.1, F + 3.3, z + 0.0, 0, 1, 1, 1, 0, Math.PI / 2));
      B.add('fan', new THREE.TorusGeometry(0.34, 0.025, 4, 18), mat(x - s * 0.18, F + 3.3, z, Math.PI / 2));
    }
  }
  // ========== ÁNH SÁNG (chỉ là dữ liệu; app3d dùng bộ đèn cố định để khỏi biên dịch lại shader) ==========
  const L = [
    { pos: [0, S + 6.5, -73.5], color: 0xffd9a0, intensity: 70, distance: 24 },
    { pos: [0, F + 12, -40], color: 0xffe8c8, intensity: 60, distance: 40 },
  ];

  const grp = B.build(M, { shadow: {} });
  grp.add(pewMesh, endMesh);
  grp.name = 'interior';
  grp.visible = false;

  // ========== VA CHẠM ==========
  const circles = [];
  for (const s of [-1, 1]) for (const z of COLS) circles.push([s * 6.5, z, 0.55]);
  for (const s of [-1, 1]) {
    rects.push([s > 0 ? 5.6 : -7.4, -13.2, s > 0 ? 7.4 : -5.6, -11.4]);
    rects.push([s > 0 ? 5.4 : -7.6, -7.1, s > 0 ? 7.6 : -5.4, -4.9]);
    for (const z of [-61, -75]) rects.push([s * 7 - 1.4, z - 1.4, s * 7 + 1.4, z + 1.4]);
    rects.push([s > 0 ? 1.9 : -7.0, -70.05, s > 0 ? 7.0 : -1.9, -69.6]);
    rects.push([s > 0 ? 8.6 : -13.4, -84.2, s > 0 ? 13.4 : -8.6, -82.6]);
    rects.push([s > 0 ? 9.7 : -12.7, -63.9, s > 0 ? 12.7 : -9.7, -62.5]);
    rects.push([s > 0 ? 3.2 : -6.8, -81.5, s > 0 ? 6.8 : -3.2, -78.2]);
  }
  rects.push([-1.5, -74.25, 1.5, -72.75], [-5.8, -71.5, -4.6, -70.3], [-3.4, -82.5, 3.4, -79.4], [-2.8, -78.0, -2.4, -77.2]);
  const regions = [[-14, -61.2, 14, -1.4], [-20, -75, 20, -61], [-14, -84, -8, -75], [8, -84, 14, -75]];
  const bound = (x, z, r) => {
    let best = null, bd = 1e9;
    for (const g of regions) {
      const nx = clamp(x, g[0] + r, g[2] - r), nz = clamp(z, g[1] + r, g[3] - r), d = (nx - x) ** 2 + (nz - z) ** 2;
      if (d < bd) { bd = d; best = [nx, nz]; }
    }
    // hậu cung (bán nguyệt)
    const dx = x, dz = z + 75, d = Math.hypot(dx, dz), m = Rr - 0.6;
    if (z < -75 && Math.abs(x) < 7.6 && d <= m) return [x, z];
    if (z < -75 && Math.abs(x) < 8 && bd > 1e-9) { const k = d > 1e-6 ? m / d : 0; const p = [dx * k, -75 + dz * k]; const dp = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (dp < bd) return p; }
    return best;
  };
  const floor = (x, z) => {
    if (Math.abs(x) <= 7.2) { if (z <= -69.6) return S; if (z < -67.5) return F + D.sanctY * ((-67.5 - z) / 2.1); }
    return F;
  };
  return { group: grp, lights: L, colliders: { rects, circles, bound, floor }, tris: B.tris };

  // ---- khám thờ đỏ–vàng đứng ----
  function shrine(x, z, ry, w, h, robe) {
    const m = (u, y, n) => { const c = Math.cos(ry), s2 = Math.sin(ry); return mat(x + u * c + n * s2, y, z - u * s2 + n * c, ry); };
    B.add('redGold', boxMM(-w / 2, 0, -0.5, w / 2, 1.2, 0.4), m(0, F, 0), { s: 1.5 });
    B.add('redL', boxMM(-w / 2, 0, -0.5, w / 2, h - 1.2, -0.2), m(0, F + 1.2, 0));
    B.add('niche', panel(w * 0.55, 2.4, 0.4), m(0, F + 1.5, -0.18));
    B.add('gold', ringG(w * 0.55, 2.4, 0.12, 0.25, 0.4), m(0, F + 1.5, -0.2));
    const sm = (h) => { const c = Math.cos(ry), s2 = Math.sin(ry); return mat(x - 0.05 * s2, F + 1.25, z - 0.05 * c, ry, h, h, h); };
    B.add('statue', ST, sm(2.0));
    B.add(robe, new THREE.LatheGeometry([[0.2, 0.08], [0.21, 0.3], [0.19, 0.6], [0.16, 0.76], [0.1, 0.82]].map((p) => new THREE.Vector2(p[0], p[1])), 10, Math.PI * 0.4, Math.PI * 1.2), sm(2.08));
    for (const u of [-w / 2 + 0.15, w / 2 - 0.15]) { B.add('redL', boxMM(-0.15, 0, -0.15, 0.15, h - 1.2, 0.15), m(u, F + 1.2, 0.1)); B.add('redL', PIN, m(u, F + h, 0.1)); }
    B.add('redL', gableGeo(w, 1.8, 0.3), m(0, F + h - 1.6, 0.2));
    B.add('gold', boxMM(-w / 2, 0, -0.5, w / 2, 0.08, 0.42), m(0, F + 1.2, 0));
  }
}

function sideAltar(B, x, z, mary) {
  const ST = statueGeo(), PIN = pinnacleGeo(1, 1);
  B.add('redGold', boxMM(-2.0, 0, -0.6, 2.0, 1.1, 0.5), mat(x, F, z), { s: 1.5 });
  B.add('redL', boxMM(-2.2, 1.1, -0.6, 2.2, 6.5, -0.3), mat(x, F, z));
  B.add('niche', panel(1.5, 2.4, 0.4), mat(x, F + 1.5, z - 0.28));
  B.add('gold', ringG(1.5, 2.4, 0.12, 0.25, 0.4), mat(x, F + 1.5, z - 0.3));
  B.add('statue', ST, mat(x, F + 1.2, z - 0.05, 0, 1.75, 1.75, 1.75));
  if (mary) B.add('robeBlue', new THREE.LatheGeometry([[0.2, 0.06], [0.21, 0.3], [0.19, 0.6], [0.16, 0.78], [0.1, 0.83]].map((p) => new THREE.Vector2(p[0], p[1])), 12, Math.PI * 0.35, Math.PI * 1.3), mat(x, F + 1.2, z - 0.05, 0, 1.8, 1.75, 1.8));
  else B.add('dark', new THREE.LatheGeometry([[0.205, 0.06], [0.215, 0.3], [0.19, 0.6], [0.16, 0.78], [0.1, 0.83]].map((p) => new THREE.Vector2(p[0], p[1])), 12, Math.PI * 0.3, Math.PI * 1.4), mat(x, F + 1.2, z - 0.05, 0, 1.8, 1.75, 1.8));
  for (const u of [-1.9, -1.0, 1.0, 1.9]) { B.add('redL', boxMM(-0.13, 0, -0.13, 0.13, 5.6, 0.13), mat(x + u, F + 1.1, z - 0.2)); B.add('gold', PIN, mat(x + u, F + 6.7, z - 0.2, 0, 0.16, 1.3, 0.16)); }
  B.add('redL', gableGeo(2.4, 2.0, 0.25), mat(x, F + 4.7, z - 0.15));
  B.add('gold', gableGeo(1.3, 1.3, 0.1), mat(x, F + 4.9, z + 0.0));
  B.add('gold', boxMM(-2.05, 1.05, -0.62, 2.05, 1.15, 0.52), mat(x, F, z));
}

// Retable lớn trong hậu cung
function reredos(B) {
  const S = D.F + D.sanctY;
  const ST = statueGeo(), PIN = pinnacleGeo(1, 1);
  const sections = [
    { w: 6.8, x: 0, z: -80.9, ry: 0, niches: [[0, 2.2, 4.4, 'center'], [-2.35, 1.4, 3.3, 'robeRed'], [2.35, 1.4, 3.3, 'robeBlue']] },
    { w: 3.4, x: 4.64, z: -79.74, ry: -0.75, niches: [[0, 1.3, 3.0, 'robeBrown']] },
    { w: 3.4, x: -4.64, z: -79.74, ry: 0.75, niches: [[0, 1.3, 3.0, 'robeBlue']] },
  ];
  for (const sec of sections) {
    const c = Math.cos(sec.ry), s2 = Math.sin(sec.ry);
    const m = (u, y, n, sx = 1, sy = 1, sz = 1) => mat(sec.x + u * c + n * s2, y, sec.z - u * s2 + n * c, sec.ry, sx, sy, sz);
    const W = sec.w, top1 = sec.ry === 0 ? 8.2 : 7.2;
    // bệ (predella) + tường lưng
    B.add('redGold', boxMM(-W / 2, 0, 0, W / 2, 1.6, 1.2), m(0, S, 0), { s: 1.4 });
    B.add('gold', boxMM(-W / 2 - 0.05, 1.55, -0.02, W / 2 + 0.05, 1.7, 1.25), m(0, S, 0));
    B.add('redGold', boxMM(-W / 2, 0, 0, W / 2, top1, 0.35), m(0, S + 1.7, 0), { s: 1.4 });
    // tầng chính: hốc tượng
    for (const [u, nw, nh, robe] of sec.niches) {
      B.add('niche', panel(nw, nh, 0.4), m(u, S + 1.9, 0.37));
      B.add('gold', ringG(nw, nh, 0.1, 0.12, 0.4), m(u, S + 1.9, 0.36));
      B.add('redL', ringG(nw + 0.2, nh, 0.22, 0.3, 0.4), m(u, S + 1.9, 0.33));
      if (robe === 'center') { // Chúa Giêsu Lòng Thương Xót: áo trắng + tia đỏ – trắng
        B.add('statue', ST, m(u, S + 1.95, 0.75, 2.5, 2.5, 2.5));
        const ray = new THREE.PlaneGeometry(0.34, 1.5); ray.translate(0, -0.75, 0);
        B.add('raysR', ray, mat(0, 0, 0).multiplyMatrices(m(u - 0.1, S + 1.95 + 1.62, 1.08), mat(0, 0, 0, 0, 1, 1, 1, 0, -0.32)));
        B.add('raysW', ray, mat(0, 0, 0).multiplyMatrices(m(u + 0.1, S + 1.95 + 1.62, 1.08), mat(0, 0, 0, 0, 1, 1, 1, 0, 0.32)));
        B.add('gold', new THREE.TorusGeometry(0.2, 0.025, 4, 16), m(u, S + 1.95 + 2.27, 0.66));
      } else {
        const h = nh * 0.62; B.add('statue', ST, m(u, S + 1.95, 0.7, h, h, h));
        B.add(robe, new THREE.LatheGeometry([[0.2, 0.08], [0.21, 0.3], [0.19, 0.6], [0.16, 0.76], [0.1, 0.82]].map((p) => new THREE.Vector2(p[0], p[1])), 10, Math.PI * 0.4, Math.PI * 1.2), m(u, S + 1.95, 0.7, h * 1.05, h, h * 1.05));
      }
      // đầu hồi nhọn + chóp
      B.add('redL', gableGeo(nw + 0.8, nw * 0.9 + 0.6, 0.22), m(u, S + 1.9 + nh + nw * 0.45, 0.42));
      B.add('gold', gableGeo(nw + 0.3, nw * 0.7 + 0.4, 0.06), m(u, S + 1.9 + nh + nw * 0.45 + 0.1, 0.55));
    }
    // trụ đỏ giữa các hốc + chóp vàng
    const posts = sec.ry === 0 ? [-3.25, -1.45, 1.45, 3.25] : [-1.55, 1.55];
    for (const u of posts) {
      B.add('redL', boxMM(-0.17, 0, -0.17, 0.17, top1 - 0.3, 0.17), m(u, S + 1.7, 0.55));
      B.add('gold', boxMM(-0.2, 0, -0.2, 0.2, 0.12, 0.2), m(u, S + 1.7 + top1 - 0.3, 0.55));
      B.add('redL', PIN, m(u, S + 1.7 + top1 - 0.2, 0.55, 0.26, 2.4, 0.26));
      B.add('gold', PIN, m(u, S + 1.7 + top1 + 1.6, 0.55, 0.1, 0.9, 0.1));
    }
    // tầng trên
    if (sec.ry === 0) {
      B.add('redGold', boxMM(-2.6, 0, 0, 2.6, 4.6, 0.32), m(0, S + 1.7 + top1, 0), { s: 1.4 });
      for (const [u, nw, nh] of [[0, 1.6, 2.8], [-1.75, 0.95, 2.0], [1.75, 0.95, 2.0]]) {
        B.add('niche', panel(nw, nh, 0.4), m(u, S + 2.2 + top1, 0.34));
        B.add('gold', ringG(nw, nh, 0.09, 0.1, 0.4), m(u, S + 2.2 + top1, 0.33));
        const h = nh * 0.62; B.add('statue', ST, m(u, S + 2.25 + top1, 0.55, h, h, h));
        B.add('redL', gableGeo(nw + 0.5, nw * 0.9 + 0.5, 0.2), m(u, S + 2.2 + top1 + nh + nw * 0.4, 0.38));
      }
      // tháp giữa + thánh giá
      B.add('redL', boxMM(-0.7, 0, -0.1, 0.7, 2.6, 0.5), m(0, S + 1.7 + top1 + 4.6, 0));
      B.add('redL', PIN, m(0, S + 1.7 + top1 + 7.0, 0.2, 0.55, 3.4, 0.55));
      B.add('gold', boxMM(-0.07, 0, -0.07, 0.07, 1.0, 0.07), m(0, S + 1.7 + top1 + 10.3, 0.2)); B.add('gold', boxMM(-0.35, 0.6, -0.07, 0.35, 0.72, 0.07), m(0, S + 1.7 + top1 + 10.3, 0.2));
      for (const u of [-2.4, 2.4]) { B.add('redL', PIN, m(u, S + 1.7 + top1 + 4.4, 0.3, 0.3, 3.0, 0.3)); }
      // nhà tạm vàng + Thánh Giá
      B.add('gold', boxMM(-0.5, 0, 0, 0.5, 0.95, 0.6), m(0, S + 1.7, 1.2 - 0.6 + 0.02));
      B.add('gold', new THREE.SphereGeometry(0.42, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), m(0, S + 2.65, 0.92));
      B.add('pew', boxMM(-0.07, 0, -0.07, 0.07, 2.2, 0.07), m(0, S + 2.75, 1.05)); B.add('pew', boxMM(-0.55, 1.45, -0.07, 0.55, 1.57, 0.07), m(0, S + 2.75, 1.05));
      B.add('statue', ST, m(0, S + 3.35, 1.13, 1.05, 1.05, 0.6));
    } else {
      for (const u of [-0.8, 0.8]) B.add('redL', PIN, m(u, S + 1.7 + top1, 0.3, 0.22, 2.2, 0.22));
    }
    // nến trên bệ
    for (let i = 0; i < (sec.ry === 0 ? 6 : 2); i++) {
      const u = sec.ry === 0 ? -2.6 + i * 1.04 + (i >= 3 ? 0.04 : 0) : -0.9 + i * 1.8;
      if (sec.ry === 0 && Math.abs(u) < 0.7) continue;
      B.add('cloth', new THREE.CylinderGeometry(0.035, 0.035, 0.5, 8), m(u, S + 1.95, 0.95)); B.add('flame', new THREE.ConeGeometry(0.03, 0.08, 6), m(u, S + 2.24, 0.95)); B.add('gold', new THREE.CylinderGeometry(0.06, 0.1, 0.25, 8), m(u, S + 1.72, 0.95));
    }
  }
}
