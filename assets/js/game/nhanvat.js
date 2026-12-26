// ============================================================================
//  NHÂN VẬT — đoàn sinh low-poly, khăn quàng phất phơ, hoạt cảnh bằng code
// ============================================================================
//  Mô hình Đền Thánh được dựng hoàn toàn bằng hình khối, nên nhân vật cũng
//  dựng bằng hình khối cho cùng một phong cách. Không dùng file ngoài.
//
//  Mỗi nhân vật là một THREE.Group gồm 7 mesh:
//     chanT, chanP, than (đã gộp khăn cổ), dau, tayT, tayP, duoiKhan
//  Hoạt cảnh là thủ tục: lấy pha bước chân theo tốc độ rồi xoay các khớp.
//  Không có xương, không có file animation — nhẹ và sửa được bằng số.
//
//  Tỉ lệ: người lớn cao 1.62 m. Đầu hơi to cho vui (tài liệu mục 10).
// ============================================================================

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { norm, boxMM, clamp } from '../church3d/util.js';

// ---------------------------------------------------------------------------
//  KHO VẬT LIỆU — dùng lại theo mã màu để không tạo trùng
// ---------------------------------------------------------------------------
export class KhoVatLieu {
  constructor() { this.m = new Map(); }
  lay(mau, bong = false) {
    const k = mau + (bong ? 'b' : '');
    if (!this.m.has(k)) {
      this.m.set(k, bong
        ? new THREE.MeshPhongMaterial({ color: mau, shininess: 40 })
        : new THREE.MeshLambertMaterial({ color: mau }));
    }
    return this.m.get(k);
  }
  // vật liệu hai mặt cho khăn quàng (nhìn từ cả hai phía)
  layVai(mau) {
    const k = 'v' + mau;
    if (!this.m.has(k)) this.m.set(k, new THREE.MeshLambertMaterial({ color: mau, side: THREE.DoubleSide }));
    return this.m.get(k);
  }
  xoa() { for (const v of this.m.values()) v.dispose(); this.m.clear(); }
}

// ---------------------------------------------------------------------------
//  MÀU MẶC ĐỊNH
// ---------------------------------------------------------------------------
export const MAU = {
  aoTrang: 0xf4f2ec,
  quanXanh: 0x2d3a5c,
  quanNau: 0x4a3b2c,
  da: [0xf0d0b0, 0xe2b48c, 0xc99467, 0xf7dcc0],
  tocDen: 0x241d18,
  tocNau: 0x3d2a1c,
  dep: 0x3b4149,
  aoMuaTrang: 0xeef1f3,
  aoBaCo: 0x8f9aa6,
};

// hình học dùng lại (tạo một lần cho cả game)
const _geo = {};
function g(key, lam) { if (!_geo[key]) _geo[key] = lam(); return _geo[key]; }

// ---------------------------------------------------------------------------
//  MỘT ĐOÀN SINH / HUYNH TRƯỞNG / BÁC BAN HÀNH GIÁO
// ---------------------------------------------------------------------------
//  cfg = {
//    cao: 1,              // tỉ lệ chiều cao (Chiên Con 0.72, Nghĩa Sĩ 1.0)
//    mauKhan: 0x2f62b5,   // màu khăn quàng theo ngành; 0 = không đeo khăn
//    mauAo: , mauQuan: , mauDa: , mauToc: ,
//    coi: false,          // Huynh trưởng có còi ở cổ
//    mu: false,           // mũ lưỡi trai
//    aoMua: false,        // bác bảo vệ mặc áo mưa trắng
//    tayChapSauLung: false, // bác Ban Hành Giáo
//    beo: 1,              // bề ngang thân
//  }
export function taoDoanSinh(kho, cfg = {}) {
  const c = Object.assign({
    cao: 1, mauKhan: 0x2f62b5, mauAo: MAU.aoTrang, mauQuan: MAU.quanXanh,
    mauDa: MAU.da[0], mauToc: MAU.tocDen, coi: false, mu: false, aoMua: false,
    tayChapSauLung: false, beo: 1,
  }, cfg);

  const S = c.cao;                 // hệ số cao
  const W = c.beo;                 // hệ số ngang
  const mAo = kho.lay(c.aoMua ? MAU.aoMuaTrang : c.mauAo);
  const mQuan = kho.lay(c.mauQuan);
  const mDa = kho.lay(c.mauDa);
  const mToc = kho.lay(c.mauToc);
  const mDep = kho.lay(MAU.dep);

  const root = new THREE.Group();
  root.name = 'nhanvat';

  // --- thân (cả người từ hông lên, trừ đầu và tay) ---
  const than = new THREE.Group(); than.position.y = 0.64 * S; root.add(than);

  // áo: khối thuôn, hơi rộng vai
  {
    const geo = g('than', () => {
      const parts = [];
      // ngực + bụng
      parts.push(norm(boxMM(-0.17, 0, -0.10, 0.17, 0.42, 0.10)));
      // vai rộng hơn
      parts.push(norm(boxMM(-0.21, 0.30, -0.11, 0.21, 0.44, 0.11)));
      // cổ áo
      parts.push(norm(boxMM(-0.08, 0.44, -0.07, 0.08, 0.50, 0.07)));
      return mergeGeometries(parts);
    });
    const m = new THREE.Mesh(geo, mAo);
    m.scale.set(W, S, W); m.castShadow = true;
    than.add(m);
  }
  // đai lưng (sơ vin)
  {
    const m = new THREE.Mesh(g('dai', () => norm(boxMM(-0.175, 0, -0.105, 0.175, 0.05, 0.105))), kho.lay(0x2b2b2e));
    m.position.y = -0.01 * S; m.scale.set(W, S, W); than.add(m);
  }

  // --- khăn quàng ---
  let duoiKhan = null;
  if (c.mauKhan) {
    const mKhan = kho.layVai(c.mauKhan);
    // phần cổ: hai dải vắt qua vai
    const col = new THREE.Mesh(g('cokhan', () => {
      const parts = [];
      for (const s of [-1, 1]) {
        const b = norm(boxMM(-0.035, 0, -0.012, 0.035, 0.17, 0.012));
        b.rotateZ(s * 0.22); b.translate(s * 0.085, 0.33, 0.085);
        parts.push(b);
      }
      // nút buộc trước cổ
      const n = norm(new THREE.SphereGeometry(0.035, 6, 5)); n.translate(0, 0.33, 0.095);
      parts.push(n);
      return mergeGeometries(parts);
    }), mKhan);
    col.scale.set(W, S, W); than.add(col);

    // tam giác khăn rủ sau lưng + hai đuôi phất phơ
    duoiKhan = new THREE.Group();
    duoiKhan.position.set(0, 0.46 * S, -0.095 * W);
    than.add(duoiKhan);
    // khăn quàng là chi tiết nổi bật nhất trên mỗi nhân vật (tài liệu mục 10)
    const tri = new THREE.Mesh(g('khantam', () => {
      const sh = new THREE.Shape();
      sh.moveTo(-0.215, 0); sh.lineTo(0.215, 0); sh.lineTo(0, -0.54); sh.lineTo(-0.215, 0);
      return norm(new THREE.ShapeGeometry(sh));
    }), mKhan);
    tri.scale.set(W, S, 1); duoiKhan.add(tri);
    duoiKhan.userData.tri = tri;
  }

  // --- đầu ---
  const dau = new THREE.Group(); dau.position.y = 0.52 * S; than.add(dau);
  {
    const m = new THREE.Mesh(g('dau', () => {
      const d = norm(new THREE.SphereGeometry(0.135, 10, 8)); d.scale(1, 1.08, 0.95);
      return d;
    }), mDa);
    m.position.y = 0.12 * S; m.scale.setScalar(S); m.castShadow = true; dau.add(m);
    // tóc
    // chỏm tóc dừng trên lông mày để còn nhìn thấy mặt
    const t = new THREE.Mesh(g('toc', () => {
      const h = norm(new THREE.SphereGeometry(0.144, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.42));
      h.scale(1, 1.0, 0.98);
      return h;
    }), mToc);
    t.position.y = 0.125 * S; t.scale.setScalar(S); dau.add(t);
    // mắt
    const mMat = kho.lay(0x1a1a1a);
    for (const s of [-1, 1]) {
      const e = new THREE.Mesh(g('mat', () => norm(new THREE.SphereGeometry(0.022, 6, 5))), mMat);
      e.position.set(s * 0.05 * S, 0.125 * S, 0.118 * S); dau.add(e);
    }
    // miệng
    const mi = new THREE.Mesh(g('mieng', () => norm(boxMM(-0.03, -0.006, 0, 0.03, 0.006, 0.004))), kho.lay(0x8c4a42));
    mi.position.set(0, 0.075 * S, 0.126 * S); mi.scale.setScalar(S); dau.add(mi);
  }
  // mũ lưỡi trai
  if (c.mu) {
    const mMu = kho.lay(0x2f62b5);
    const crown = new THREE.Mesh(g('muc', () => { const s = norm(new THREE.SphereGeometry(0.145, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5)); return s; }), mMu);
    crown.position.y = 0.14 * S; crown.scale.setScalar(S); dau.add(crown);
    const vanh = new THREE.Mesh(g('muv', () => { const b = norm(boxMM(-0.11, -0.012, 0, 0.11, 0.012, 0.15)); return b; }), mMu);
    vanh.position.set(0, 0.138 * S, 0.1 * S); vanh.scale.setScalar(S); dau.add(vanh);
  }
  // còi ở cổ Huynh trưởng
  if (c.coi) {
    const day = new THREE.Mesh(g('daycoi', () => norm(new THREE.TorusGeometry(0.075, 0.006, 4, 12))), kho.lay(0x1f1f22));
    day.position.y = 0.40 * S; day.rotation.x = Math.PI / 2 - 0.25; than.add(day);
    const coi = new THREE.Mesh(g('coi', () => {
      const b = norm(boxMM(-0.02, -0.025, -0.012, 0.02, 0.025, 0.012));
      const t = norm(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 6)); t.rotateZ(Math.PI / 2); t.translate(0.03, 0.01, 0);
      return mergeGeometries([b, t]);
    }), kho.lay(0xd9ae48, true));
    coi.position.set(0.01, 0.30 * S, 0.10 * S); coi.scale.setScalar(S); than.add(coi);
    root.userData.coi = coi;
  }

  // --- tay ---
  const tay = {};
  for (const [ten, s] of [['tayT', -1], ['tayP', 1]]) {
    const kh = new THREE.Group();                       // khớp vai
    kh.position.set(s * 0.21 * W, 0.40 * S, 0);
    than.add(kh);
    const m = new THREE.Mesh(g('tay', () => {
      const parts = [];
      parts.push(norm(boxMM(-0.042, -0.26, -0.042, 0.042, 0.02, 0.042)));   // cánh + cẳng
      const b = norm(new THREE.SphereGeometry(0.045, 6, 5)); b.translate(0, -0.29, 0);
      parts.push(b);                                                         // bàn tay
      return mergeGeometries(parts);
    }), mAo);
    m.scale.set(1, S, 1); m.castShadow = true;
    // bàn tay màu da: thêm quả cầu riêng
    const ban = new THREE.Mesh(g('bantay', () => norm(new THREE.SphereGeometry(0.046, 6, 5))), mDa);
    ban.position.y = -0.29 * S;
    kh.add(m); kh.add(ban);
    tay[ten] = kh;
    root.userData[ten] = kh;
  }
  if (c.tayChapSauLung) {
    tay.tayT.rotation.set(-0.3, 0, -0.5); tay.tayP.rotation.set(-0.3, 0, 0.5);
  }

  // --- chân ---
  const chan = {};
  for (const [ten, s] of [['chanT', -1], ['chanP', 1]]) {
    const kh = new THREE.Group();                       // khớp hông
    kh.position.set(s * 0.085 * W, 0.64 * S, 0);
    root.add(kh);
    const m = new THREE.Mesh(g('chan', () => norm(boxMM(-0.055, -0.60, -0.055, 0.055, 0.02, 0.055))), mQuan);
    m.scale.set(1, S, 1); m.castShadow = true; kh.add(m);
    // dép tổ ong
    const d = new THREE.Mesh(g('dep', () => norm(boxMM(-0.062, -0.035, -0.055, 0.062, 0.015, 0.105))), mDep);
    d.position.y = -0.60 * S; kh.add(d);
    chan[ten] = kh;
    root.userData[ten] = kh;
  }

  // áo mưa trắng trùm ngoài (bác bảo vệ)
  if (c.aoMua) {
    const ao = new THREE.Mesh(g('aomua', () => {
      const prof = [[0.0, 0.62], [0.20, 0.60], [0.26, 0.35], [0.30, 0.0], [0.0, 0.0]];
      return norm(new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 10));
    }), kho.lay(MAU.aoMuaTrang));
    ao.position.y = 0.60 * S; ao.scale.setScalar(S); ao.castShadow = true; root.add(ao);
    // mũ trùm
    const tr = new THREE.Mesh(g('trum', () => norm(new THREE.SphereGeometry(0.17, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.62))), kho.lay(MAU.aoMuaTrang));
    tr.position.y = 0.15 * S; dau.add(tr);
  }

  root.userData.than = than;
  root.userData.dau = dau;
  root.userData.duoiKhan = duoiKhan;
  root.userData.S = S;

  // ---- trạng thái hoạt cảnh ----
  const st = { pha: 0, bob: 0, nghieng: 0, ngoi: 0, vungTay: 0, nhinX: 0, nhinY: 0, lac: 0 };

  // tt = { tocDo (m/s), chay, ngoi, vac, leo, nhinX, nhinY, dt }
  function capNhat(dt, tt = {}) {
    const v = tt.tocDo || 0;
    const chay = !!tt.chay;
    // pha bước chân: bước nhanh hơn khi chạy
    const nhip = v > 0.05 ? (chay ? 9.5 : 6.8) * clamp(v / (chay ? 6 : 3), 0.35, 1.5) : 0;
    st.pha += nhip * dt;
    if (nhip === 0) st.pha += dt * 0.8;                 // thở nhẹ khi đứng

    const bien = v > 0.05 ? clamp(v / 6, 0.12, 1) * (chay ? 0.85 : 0.55) : 0;
    const sw = Math.sin(st.pha);

    // chân
    chan.chanT.rotation.x = sw * bien;
    chan.chanP.rotation.x = -sw * bien;
    // tay (ngược pha chân); giữ nguyên nếu đang chắp sau lưng hoặc đang vác
    if (!c.tayChapSauLung) {
      if (tt.vac) {
        // hai tay giơ lên giữ thang
        tay.tayT.rotation.set(-2.0, 0, -0.25); tay.tayP.rotation.set(-2.0, 0, 0.25);
      } else if (tt.leo) {
        // leo thang: tay thay nhau với lên
        tay.tayT.rotation.set(-2.3 + sw * 0.5, 0, -0.2); tay.tayP.rotation.set(-2.3 - sw * 0.5, 0, 0.2);
        chan.chanT.rotation.x = sw * 0.5; chan.chanP.rotation.x = -sw * 0.5;
      } else {
        const b2 = bien * 1.15 + st.vungTay;
        tay.tayT.rotation.set(-sw * b2, 0, 0.06);
        tay.tayP.rotation.set(sw * b2, 0, -0.06);
      }
    }
    st.vungTay = Math.max(0, st.vungTay - dt * 1.6);

    // nhún người và nghiêng về trước khi chạy
    const bobDich = Math.abs(Math.sin(st.pha)) * bien * 0.055;
    st.bob += (bobDich - st.bob) * Math.min(1, dt * 14);
    const nghDich = chay && v > 0.1 ? 0.14 : 0;
    st.nghieng += (nghDich - st.nghieng) * Math.min(1, dt * 7);
    // ngồi thụp
    const ngoiDich = tt.ngoi ? 1 : 0;
    st.ngoi += (ngoiDich - st.ngoi) * Math.min(1, dt * 11);

    const S2 = 1 - st.ngoi * 0.34;
    than.position.y = (0.64 - st.ngoi * 0.26) * S + st.bob * S;
    than.rotation.x = st.nghieng + st.ngoi * 0.45;
    than.scale.y = S2 < 1 ? 1 : 1;
    for (const k of ['chanT', 'chanP']) {
      chan[k].position.y = (0.64 - st.ngoi * 0.26) * S;
      chan[k].scale.y = 1 - st.ngoi * 0.30;
    }

    // đầu nhìn theo
    st.nhinX += ((tt.nhinX || 0) - st.nhinX) * Math.min(1, dt * 8);
    st.nhinY += ((tt.nhinY || 0) - st.nhinY) * Math.min(1, dt * 8);
    dau.rotation.y = clamp(st.nhinX, -1.1, 1.1);
    dau.rotation.x = clamp(st.nhinY, -0.5, 0.6) - st.nghieng;

    // khăn quàng phất phơ: càng chạy càng bay
    if (duoiKhan) {
      st.lac += dt * (3 + v * 1.6);
      const bay = clamp(v / 6, 0, 1);
      duoiKhan.rotation.x = -bay * 0.95 - st.bob * 2 + Math.sin(st.lac) * 0.08 * (0.3 + bay);
      duoiKhan.rotation.z = Math.sin(st.lac * 0.7) * 0.14 * (0.4 + bay);
    }
    return root;
  }

  // vẫy tay (khi nói chuyện, khi reo hò)
  function vayTay() { st.vungTay = 0.8; }

  return { g: root, capNhat, vayTay, cfg: c, st };
}

// ---------------------------------------------------------------------------
//  CON VÀNG — chó đầu đàn
// ---------------------------------------------------------------------------
export function taoCho(kho, cfg = {}) {
  const c = Object.assign({ mau: 0xd9a24a, cao: 1 }, cfg);
  const S = c.cao;
  const m = kho.lay(c.mau);
  const root = new THREE.Group(); root.name = 'cho';

  const than = new THREE.Group(); than.position.y = 0.34 * S; root.add(than);
  // mình + cổ
  {
    const body = new THREE.Mesh(g('choThan', () => {
      const parts = [];
      const b = norm(boxMM(-0.11, -0.10, -0.30, 0.11, 0.11, 0.26)); parts.push(b);
      const co = norm(boxMM(-0.07, -0.02, 0.20, 0.07, 0.16, 0.34)); parts.push(co);
      return mergeGeometries(parts);
    }), m);
    body.scale.setScalar(S); body.castShadow = true; than.add(body);
  }
  // đầu + mõm + tai
  const dau = new THREE.Group(); dau.position.set(0, 0.14 * S, 0.33 * S); than.add(dau);
  {
    const d = new THREE.Mesh(g('choDau', () => {
      const parts = [];
      const h = norm(new THREE.SphereGeometry(0.105, 8, 6)); h.scale(1, 0.92, 1.05); parts.push(h);
      const mo = norm(boxMM(-0.045, -0.055, 0.08, 0.045, 0.025, 0.19)); parts.push(mo);
      return mergeGeometries(parts);
    }), m);
    d.scale.setScalar(S); d.castShadow = true; dau.add(d);
    const mui = new THREE.Mesh(g('choMui', () => norm(new THREE.SphereGeometry(0.026, 6, 5))), kho.lay(0x201a16));
    mui.position.set(0, -0.01 * S, 0.195 * S); dau.add(mui);
    const mMat = kho.lay(0x1a1a1a);
    for (const s of [-1, 1]) {
      const e = new THREE.Mesh(g('choMat', () => norm(new THREE.SphereGeometry(0.019, 6, 5))), mMat);
      e.position.set(s * 0.045 * S, 0.035 * S, 0.085 * S); dau.add(e);
      // tai cụp
      const t = new THREE.Mesh(g('choTai', () => norm(boxMM(-0.028, -0.085, -0.012, 0.028, 0.02, 0.012))), m);
      t.position.set(s * 0.082 * S, 0.075 * S, -0.01 * S); t.rotation.z = s * 0.4; dau.add(t);
    }
  }
  // bốn chân
  const chan = [];
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const kh = new THREE.Group();
    kh.position.set(sx * 0.082 * S, 0.34 * S, sz * 0.19 * S);
    root.add(kh);
    const l = new THREE.Mesh(g('choChan', () => norm(boxMM(-0.033, -0.33, -0.033, 0.033, 0.0, 0.033))), m);
    l.scale.set(1, S, 1); l.castShadow = true; kh.add(l);
    chan.push(kh);
  }
  // đuôi
  const duoi = new THREE.Group(); duoi.position.set(0, 0.42 * S, -0.30 * S); than.add(duoi);
  {
    const t = new THREE.Mesh(g('choDuoi', () => norm(boxMM(-0.025, -0.02, -0.26, 0.025, 0.025, 0.02))), m);
    t.scale.setScalar(S); duoi.add(t);
  }

  const st = { pha: 0, lac: 0 };
  // tt = { tocDo, dt, nhinX, vuiVe (vẫy đuôi mạnh) }
  function capNhat(dt, tt = {}) {
    const v = tt.tocDo || 0;
    st.pha += (v > 0.05 ? 11 * clamp(v / 4, 0.4, 1.6) : 0) * dt;
    const bien = v > 0.05 ? clamp(v / 4, 0.2, 1) * 0.6 : 0;
    const sw = Math.sin(st.pha);
    chan[0].rotation.x = sw * bien; chan[3].rotation.x = sw * bien;
    chan[1].rotation.x = -sw * bien; chan[2].rotation.x = -sw * bien;
    than.position.y = (0.34 + Math.abs(sw) * bien * 0.03) * S;
    // vẫy đuôi
    st.lac += dt * (6 + (tt.vuiVe ? 14 : 0) + v * 2);
    duoi.rotation.y = Math.sin(st.lac) * (tt.vuiVe ? 0.8 : 0.35);
    duoi.rotation.x = -0.5 - (tt.vuiVe ? 0.3 : 0);
    dau.rotation.y = clamp(tt.nhinX || 0, -0.9, 0.9);
    return root;
  }
  // ngậm đồ (dùi trống, dép, chùm chìa khoá)
  function ngam(obj) {
    if (!obj) return;
    obj.position.set(0, -0.03 * S, 0.22 * S);
    obj.rotation.set(0, Math.PI / 2, 0);
    dau.add(obj);
  }
  function nhaRa() {
    const ds = dau.children.filter((o) => o.userData && o.userData.laDoNgam);
    for (const o of ds) dau.remove(o);
    return ds;
  }

  return { g: root, capNhat, ngam, nhaRa, st, cfg: c };
}

// ---------------------------------------------------------------------------
//  ĐỒ VẬT NHỎ dùng chung (dùi trống, bóng bay, xiên, cốc trà tắc…)
// ---------------------------------------------------------------------------
export function taoDuiTrong(kho) {
  const m = new THREE.Mesh(
    g('dui', () => {
      const a = norm(new THREE.CylinderGeometry(0.012, 0.016, 0.34, 6));
      const b = norm(new THREE.SphereGeometry(0.028, 6, 5)); b.translate(0, 0.18, 0);
      return mergeGeometries([a, b]);
    }), kho.lay(0xcfa978));
  m.rotation.z = Math.PI / 2; m.userData.laDoNgam = true;
  return m;
}

export function taoBongBay(kho, mau = 0xd94f5c) {
  const grp = new THREE.Group();
  const q = new THREE.Mesh(g('bong', () => { const s = norm(new THREE.SphereGeometry(0.17, 10, 8)); s.scale(1, 1.18, 1); return s; }), kho.lay(mau, true));
  q.position.y = 0.17; grp.add(q);
  const d = new THREE.Mesh(g('daybong', () => norm(new THREE.CylinderGeometry(0.004, 0.004, 0.55, 4))), kho.lay(0xf0f0f0));
  d.position.y = -0.27; grp.add(d);
  return grp;
}

export function taoCocTraTac(kho) {
  const grp = new THREE.Group();
  const c = new THREE.Mesh(g('coc', () => norm(new THREE.CylinderGeometry(0.042, 0.032, 0.13, 10))), kho.lay(0xdfe6e8, true));
  grp.add(c);
  const n = new THREE.Mesh(g('nuoc', () => norm(new THREE.CylinderGeometry(0.038, 0.030, 0.09, 10))), kho.lay(0xc9d94f));
  n.position.y = -0.012; grp.add(n);
  const o = new THREE.Mesh(g('ongHut', () => norm(new THREE.CylinderGeometry(0.005, 0.005, 0.18, 5))), kho.lay(0xd94f5c));
  o.position.set(0.012, 0.09, 0); o.rotation.z = 0.2; grp.add(o);
  return grp;
}

export function taoXienCaVien(kho) {
  const grp = new THREE.Group();
  const x = new THREE.Mesh(g('xien', () => norm(new THREE.CylinderGeometry(0.006, 0.006, 0.30, 4))), kho.lay(0xd8c49a));
  grp.add(x);
  for (let i = 0; i < 4; i++) {
    const v = new THREE.Mesh(g('caVien', () => norm(new THREE.SphereGeometry(0.028, 7, 5))), kho.lay(0xc98a4a));
    v.position.y = 0.03 + i * 0.055; grp.add(v);
  }
  return grp;
}

// Chiếc khăn quàng rơi trên mái (Nhiệm vụ 1) / treo trên tháp chuông (Nhiệm vụ 4)
export function taoKhanRoi(kho, mau) {
  const grp = new THREE.Group();
  const m = kho.layVai(mau);
  const sh = new THREE.Shape();
  sh.moveTo(-0.26, 0); sh.lineTo(0.26, 0); sh.lineTo(0, -0.62); sh.lineTo(-0.26, 0);
  const t = new THREE.Mesh(norm(new THREE.ShapeGeometry(sh)), m);
  t.rotation.x = -Math.PI / 2 + 0.25; t.position.y = 0.02;
  grp.add(t);
  const nut = new THREE.Mesh(g('nutKhan', () => norm(new THREE.SphereGeometry(0.04, 6, 5))), m);
  nut.position.set(0, 0.04, 0.02); grp.add(nut);
  grp.userData.vai = t;
  return grp;
}

// Dọn hình học dùng chung khi rời trang
export function xoaHinhHoc() {
  for (const k of Object.keys(_geo)) { try { _geo[k].dispose(); } catch (e) { /* bỏ qua */ } delete _geo[k]; }
}
