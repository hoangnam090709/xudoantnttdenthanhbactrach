// ============================================================================
//  PHƯƠNG TIỆN — xe đạp mini, xe đạp điện, xe đẩy loa, xe lôi ba bánh
// ============================================================================
//  Tài liệu mục 4.3. Xe chưa mở khoá vẫn lấy được nhưng bị thấy là +1 sao vì
//  mượn không xin phép. Trả xe về đúng chỗ ở bãi xe thì +1 Phiếu và tính là
//  một việc tốt.
// ============================================================================

import * as THREE from 'three';
import { PHUONG_TIEN } from './noidung/cauhinh.js';

// ---------------------------------------------------------------------------
//  HÌNH HỌC CÁC LOẠI XE
// ---------------------------------------------------------------------------
function banhXe(kho, r, day = 0.05) {
  const g = new THREE.Group();
  const vanh = new THREE.Mesh(new THREE.TorusGeometry(r, day, 5, 14), kho.lay(0x24262a));
  g.add(vanh);
  const truc = new THREE.Mesh(new THREE.CylinderGeometry(day * 0.6, day * 0.6, 0.1, 6), kho.lay(0x9aa0a6, true));
  truc.rotation.z = Math.PI / 2; g.add(truc);
  for (let i = 0; i < 4; i++) {
    const n = new THREE.Mesh(new THREE.BoxGeometry(0.012, r * 1.9, 0.012), kho.lay(0xc8ccd0, true));
    n.rotation.z = (i / 4) * Math.PI; g.add(n);
  }
  g.rotation.y = Math.PI / 2;
  return g;
}

function xeDapGeo(kho, dien) {
  const g = new THREE.Group();
  const khung = kho.lay(dien ? 0xc8161d : 0x2f7fb5, true);
  const R = 0.30;
  const bt = banhXe(kho, R); bt.position.set(0, R, 0.52); g.add(bt);
  const bs = banhXe(kho, R); bs.position.set(0, R, -0.52); g.add(bs);
  g.userData.banh = [bt, bs];
  // khung sườn
  const ong = (x0, y0, z0, x1, y1, z1, d = 0.028) => {
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
    const L = Math.hypot(dx, dy, dz);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(d, d, L, 6), khung);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz).normalize());
    g.add(m); return m;
  };
  ong(0, R, 0.52, 0, 0.62, 0.06);
  ong(0, 0.62, 0.06, 0, 0.30, -0.10);
  ong(0, 0.30, -0.10, 0, R, -0.52);
  ong(0, 0.62, 0.06, 0, 0.70, -0.34);
  ong(0, 0.70, -0.34, 0, R, -0.52);
  // yên
  const yen = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.26), kho.lay(0x23262a));
  yen.position.set(0, 0.74, -0.34); g.add(yen);
  // ghi đông
  const gh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.028, 0.028), kho.lay(0x3a3f45, true));
  gh.position.set(0, 0.68, 0.08); g.add(gh);
  // bàn đạp
  const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), kho.lay(0x2b2e33));
  bd.rotation.z = Math.PI / 2; bd.position.set(0, 0.30, -0.10); g.add(bd);
  if (dien) {
    // hộp bình điện + còi ngân
    const hop = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.3), kho.lay(0x23262a));
    hop.position.set(0, 0.42, -0.14); g.add(hop);
    const coi = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.07, 10), kho.lay(0xd9ae48, true));
    coi.rotation.x = Math.PI / 2; coi.position.set(0.14, 0.66, 0.1); g.add(coi);
    // mũ bảo hiểm treo ở ghi đông — người chơi tự đội khi lên xe
    const mu = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.58), kho.lay(0xf4f2ec));
    mu.position.set(-0.2, 0.62, 0.08); mu.rotation.z = 0.5; g.add(mu);
    g.userData.mu = mu;
  }
  return g;
}

function xeLoaGeo(kho) {
  const g = new THREE.Group();
  const R = 0.14;
  for (const s of [-1, 1]) { const b = banhXe(kho, R, 0.04); b.position.set(s * 0.26, R, -0.2); g.add(b); }
  const b2 = banhXe(kho, R * 0.8, 0.035); b2.position.set(0, R * 0.8, 0.3); g.add(b2);
  g.userData.banh = [b2];
  const san = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 0.9), kho.lay(0x6a4428));
  san.position.set(0, 0.3, 0); g.add(san);
  // thùng loa kéo
  const loa = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.78, 0.4), kho.lay(0x23262a));
  loa.position.set(0, 0.74, -0.05); g.add(loa);
  for (const y of [0.56, 0.92]) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 14), kho.lay(0x15171a));
    m.rotation.x = Math.PI / 2; m.position.set(0, y, 0.16); g.add(m);
  }
  const den = new THREE.Mesh(new THREE.SphereGeometry(0.035, 7, 5), new THREE.MeshBasicMaterial({ color: 0x4fe08a }));
  den.position.set(0.18, 1.08, 0.16); g.add(den);
  g.userData.den = den;
  // tay đẩy
  const tay = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.03), kho.lay(0x3a3f45, true));
  tay.position.set(0, 1.0, -0.3); g.add(tay);
  return g;
}

function xeLoiGeo(kho) {
  const g = new THREE.Group();
  const R = 0.22;
  const bt = banhXe(kho, R); bt.position.set(0, R, 0.62); g.add(bt);
  for (const s of [-1, 1]) { const b = banhXe(kho, R); b.position.set(s * 0.38, R, -0.5); g.add(b); }
  g.userData.banh = [bt];
  const san = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.07, 1.1), kho.lay(0x6a4428));
  san.position.set(0, 0.42, -0.3); g.add(san);
  for (const [sx, sz, w, d] of [[0, -0.85, 0.9, 0.06], [-0.46, -0.3, 0.06, 1.1], [0.46, -0.3, 0.06, 1.1]]) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), kho.lay(0x7a5a3a));
    t.position.set(sx, 0.6, sz); g.add(t);
  }
  const yen = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.3), kho.lay(0x23262a));
  yen.position.set(0, 0.66, 0.18); g.add(yen);
  const gh = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.03), kho.lay(0x3a3f45, true));
  gh.position.set(0, 0.66, 0.56); g.add(gh);
  return g;
}

// ---------------------------------------------------------------------------
//  MỘT CHIẾC XE
// ---------------------------------------------------------------------------
export class Xe {
  constructor(G, ma, x, z, yaw = 0) {
    const cfg = PHUONG_TIEN[ma];
    this.G = G;
    this.ma = ma;
    this.ten = cfg.ten;
    this.tocDoGoc = cfg.toc_do;
    this.moBoi = cfg.mo_boi || null;
    this.giaPhieu = cfg.gia_phieu || null;
    this.x = x; this.z = z; this.yaw = yaw; this.y = 0;
    this.choDau = [x, z, yaw];
    this.nguoiLai = null;
    this.doNhiemVu = false;        // xe do nhiệm vụ giao thì không bị tính sao
    this.dangBocDau = false;
    this.bocDauCho = 0;
    this.tuotXich = 0;             // giây đang tuột xích (xe đạp mini)
    this.nhacBat = false;          // xe loa đang bật nhạc
    this.tocDoThat = 0;
    this.phaBanh = 0;

    this.g = ma === 'XE_LOA' ? xeLoaGeo(G.kho)
      : ma === 'XE_LOI' ? xeLoiGeo(G.kho)
        : xeDapGeo(G.kho, ma === 'XE_DAP_DIEN');
    this.g.position.set(x, 0, z);
    this.g.rotation.y = yaw;
    this.caoYen = ma === 'XE_LOA' ? 0 : (ma === 'XE_LOI' ? 0.66 : 0.74);
  }

  get daMoKhoa() {
    const S = this.G.save;
    if (!S) return false;
    if (this.giaPhieu) return S.daMoKhoa(this.ma);
    if (this.moBoi) return S.daXong(this.moBoi) || S.daMoKhoa(this.ma);
    return true;
  }

  get tocDo() {
    if (this.tuotXich > 0) return 0.6;
    let v = this.tocDoGoc;
    if (this.dangBocDau) v *= 0.75;
    return v;
  }

  // Xe loa bật nhạc: đoàn sinh quanh đó nhảy theo, che tầm nhìn Huynh trưởng
  batNhac(on) {
    this.nhacBat = on;
    if (this.g.userData.den) this.g.userData.den.material.color.setHex(on ? 0x4fe08a : 0x2a4a38);
    const G = this.G;
    if (on && G.ui) G.ui.nhacNgan('Bật loa. Mọi người nhảy theo — Huynh trưởng khó thấy bạn hơn.');
  }

  // Xe đạp điện: bốc đầu (4 sao nếu bị thấy)
  bocDau() {
    if (this.ma !== 'XE_DAP_DIEN' || this.bocDauCho > 0) return false;
    this.dangBocDau = true;
    this.bocDauCho = 2.2;
    const G = this.G;
    const ai = G.npc ? G.npc.aiDangThay() : null;
    if (ai) G.wanted.baoViPham('BOC_DAU', ai);
    if (G.quest) G.quest.suKien('BOC_DAU');
    return true;
  }

  // Còi ngân dài: NPC trong 10 m quay lại nhìn
  coiNgan() {
    const G = this.G;
    if (this.ma !== 'XE_DAP_DIEN') return;
    if (G.audio) { G.audio.conKen(523); G.audio.conKen(659); }
    for (const n of G.npc.ds) {
      if (n.cach(this) < 10 && n.dungTai !== undefined) { n.nhinVe(this.x, this.z, 0.4, 9); n.dungTai = Math.max(n.dungTai, 1.5); }
    }
  }

  capNhat(dt) {
    const G = this.G;
    if (this.nguoiLai) {
      const p = this.nguoiLai;
      this.x = p.x; this.z = p.z; this.yaw = p.yaw;
      this.tocDoThat = p.tocDoThat;
      // xe đạp mini đôi lúc tuột xích
      if (this.ma === 'XE_DAP_MINI' && this.tuotXich <= 0 && Math.random() < dt * 0.012) {
        this.tuotXich = 3;
        if (G.ui) G.ui.nhacNgan('Tuột xích! Bấm E liên tục để lắp lại.');
      }
      if (this.tuotXich > 0) {
        this.tuotXich -= dt;
        if (G.dk && G.dk.tuongTac) this.tuotXich -= 0.6;
        if (this.tuotXich <= 0 && G.ui) G.ui.nhacNgan('Lắp xích xong. Đi tiếp!');
      }
      if (this.bocDauCho > 0) {
        this.bocDauCho -= dt;
        if (this.bocDauCho <= 0) this.dangBocDau = false;
      }
    } else {
      this.tocDoThat = 0;
      this.dangBocDau = false;
    }

    this.y = G.theGioi.sanCaoNhat(this.x, this.z);
    this.g.position.set(this.x, this.y, this.z);
    this.g.rotation.y = this.yaw;
    this.g.rotation.x = this.dangBocDau ? -0.42 : 0;
    this.g.visible = !this.nguoiLai || true;

    // bánh xe lăn
    this.phaBanh += this.tocDoThat * dt * 3.4;
    const bs = this.g.userData.banh;
    if (bs) for (const b of bs) b.rotation.x = this.phaBanh;
    // mũ bảo hiểm: lên xe là tự đội (ẩn trên ghi đông)
    if (this.g.userData.mu) this.g.userData.mu.visible = !this.nguoiLai;
  }

  oChoDau() {
    return Math.hypot(this.x - this.choDau[0], this.z - this.choDau[1]) < 3.2;
  }
}

// ---------------------------------------------------------------------------
//  QUẢN LÝ
// ---------------------------------------------------------------------------
export class QuanLyPhuongTien {
  constructor(G) {
    this.G = G;
    this.ds = [];
    this.nhom = new THREE.Group();
    this.nhom.name = 'phuongtien';
  }

  taoTatCa() {
    const M = this.G.theGioi.moc;
    const dat = (ma, mocTen, yaw) => {
      const m = M[mocTen];
      if (!m) return;
      const xe = new Xe(this.G, ma, m[0], m[1], yaw === undefined ? Math.PI / 2 : yaw);
      this.ds.push(xe); this.nhom.add(xe.g);
    };
    dat('XE_DAP_MINI', 'XE_DAP_MINI');
    dat('XE_DAP_DIEN', 'XE_DAP_DIEN');
    dat('XE_LOA', 'XE_LOA', 0);
    dat('XE_LOI', 'XE_LOI');
  }

  tim(ma) { return this.ds.find((x) => x.ma === ma) || null; }

  ganNhat(x, z, trong = 2.4) {
    let best = null, bd = trong;
    for (const xe of this.ds) {
      if (xe.nguoiLai) continue;
      const d = Math.hypot(xe.x - x, xe.z - z);
      if (d < bd) { bd = d; best = xe; }
    }
    return best;
  }

  // Trả xe đã mượn về đúng chỗ: +1 Phiếu và tính là một việc tốt.
  kiemTraTraXe(xe) {
    const G = this.G;
    if (!xe.oChoDau()) return false;
    if (!xe.daMoKhoa && !xe.doNhiemVu) return false;
    if (xe._daTra) return false;
    xe._daTra = true;
    if (G.inv) G.inv.themPhieu(1);
    if (G.wanted && !G.wanted.viecTotDaLam.has('TRA_XE')) G.wanted.lamViecTot('TRA_XE');
    else if (G.ui) G.ui.nhacNgan('Trả xe về đúng chỗ. +1 Phiếu.');
    setTimeout(() => { xe._daTra = false; }, 4000);
    return true;
  }

  capNhat(dt) { for (const xe of this.ds) xe.capNhat(dt); }
}
