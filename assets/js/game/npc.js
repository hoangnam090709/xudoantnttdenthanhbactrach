// ============================================================================
//  NPC — Huynh trưởng tuần tra, Ban Hành Giáo, và thế giới sống
// ============================================================================
//  Máy trạng thái truy đuổi (tài liệu mục 11.7):
//
//   TUAN_TRA ─thấy vi phạm→ NGHI_NGO ─dấu "?" đầy→ CANH_BAO (1–2 sao: tới nhắc)
//      ↑  ↑                   │ hết nghi              │ bỏ chạy, lên 3 sao
//      │  └───────────────────┘                       ↓
//      └─6 giây không thấy─ TIM_KIEM ←mất dấu 4 giây─ TRUY_DUOI ─áp sát→ BỊ TÓM
//
//  Người chơi LUÔN biết mình sắp bị lộ: dấu "?" trên đầu NPC đầy dần, đầy thì
//  thành "!" (tài liệu mục 5.2).
// ============================================================================

import * as THREE from 'three';
import { clamp } from '../church3d/util.js';
import { taoDoanSinh, taoCho, MAU } from './nhanvat.js';
import { TOC_DO } from './player.js';
import { NGANH, PHAT_HIEN, CACH_BI_TOM, DO_KHO } from './noidung/cauhinh.js';
import { CAU_NGAU_NHIEN } from './noidung/thoai.js';

// ---------------------------------------------------------------------------
//  DẤU "?" / "!" TRÊN ĐẦU
// ---------------------------------------------------------------------------
let _texHoi = null, _texThan = null;
function texDau(ky) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 64, 64);
  g.fillStyle = ky === '!' ? '#e8262c' : '#f5c23a';
  g.beginPath(); g.arc(32, 32, 28, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#2b2118'; g.lineWidth = 4; g.stroke();
  g.fillStyle = '#2b2118'; g.font = 'bold 44px system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ky, 32, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function dauHieu() {
  if (!_texHoi) { _texHoi = texDau('?'); _texThan = texDau('!'); }
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: _texHoi, transparent: true, depthTest: false }));
  m.scale.set(0.5, 0.5, 1);
  m.visible = false;
  m.renderOrder = 10;
  return m;
}

function chonNgau(ds) { return ds[Math.floor(Math.random() * ds.length)]; }

// ===========================================================================
//  NPC NỀN — mọi NPC đều kế thừa
// ===========================================================================
export class NPC {
  constructor(G, cfg) {
    this.G = G;
    this.ten = cfg.ten || 'NPC';
    this.ma = cfg.ma || '';
    this.loai = cfg.loai || 'DOAN_SINH';
    this.rig = cfg.cho ? taoCho(G.kho, cfg.rig || {}) : taoDoanSinh(G.kho, cfg.rig || {});
    this.g = this.rig.g;
    this.x = cfg.x || 0; this.z = cfg.z || 0; this.y = 0;
    this.yaw = cfg.yaw || 0;
    this.r = cfg.cho ? 0.3 : 0.34;
    this.tocDoDi = cfg.tocDoDi || TOC_DO.DI_BO;
    this.wps = cfg.wps || null;          // mảng [x, z] điểm tuần tra
    this.wpIdx = 0;
    this.dungTai = 0;                     // giây còn phải dừng
    this.tocDoThat = 0;
    this.noiCho = 0;                      // giây nghỉ trước câu nói kế
    this.hienThi = true;
    this.coDinh = !!cfg.coDinh;
    this.nhomCau = cfg.nhomCau || null;
    this.boGoc = cfg.boGoc || 0;          // hướng đứng cố định
    this.g.position.set(this.x, 0, this.z);
    this.g.rotation.y = this.yaw;
  }

  cach(o) { return Math.hypot(this.x - o.x, this.z - o.z); }

  // Góc lệch giữa hướng đang nhìn và hướng tới điểm (x,z), radian tuyệt đối
  gocToi(x, z) {
    const a = Math.atan2(x - this.x, z - this.z);
    let d = a - this.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return Math.abs(d);
  }

  nhinVe(x, z, dt, nhanh = 7) {
    const a = Math.atan2(x - this.x, z - this.z);
    let d = a - this.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw += d * Math.min(1, dt * nhanh);
  }

  // Đi tới (tx,tz) với tốc độ v. Trả về true nếu đã tới gần hơn `tới`.
  diToi(tx, tz, v, dt, toi = 0.8) {
    const dx = tx - this.x, dz = tz - this.z;
    const d = Math.hypot(dx, dz);
    if (d < toi) { this.tocDoThat = 0; return true; }
    this.nhinVe(tx, tz, dt, 8);
    const b = v * dt;
    let nx = this.x + (dx / d) * b, nz = this.z + (dz / d) * b;
    [nx, nz] = this.G.theGioi.giaiVaCham(nx, nz, this.y, this.r);
    const di = Math.hypot(nx - this.x, nz - this.z);
    // bị kẹt sát tường: trượt sang bên
    if (di < b * 0.25) {
      const px = -(dz / d), pz = dx / d;
      let sx = this.x + px * b, sz = this.z + pz * b;
      [sx, sz] = this.G.theGioi.giaiVaCham(sx, sz, this.y, this.r);
      if (Math.hypot(sx - this.x, sz - this.z) > di) { nx = sx; nz = sz; }
    }
    this.tocDoThat = dt > 0 ? Math.hypot(nx - this.x, nz - this.z) / dt : 0;
    this.x = nx; this.z = nz;
    return false;
  }

  diTheoWps(dt, v = this.tocDoDi) {
    if (!this.wps || this.wps.length === 0) {
      this.tocDoThat = 0;
      if (this.coDinh) this.yaw += (this.boGoc - this.yaw) * Math.min(1, dt * 3);
      return;
    }
    if (this.dungTai > 0) { this.dungTai -= dt; this.tocDoThat = 0; return; }
    const w = this.wps[this.wpIdx];
    if (this.diToi(w[0], w[1], v, dt, 1.0)) {
      this.wpIdx = (this.wpIdx + 1) % this.wps.length;
      this.dungTai = w[2] || 0;
    }
  }

  noi(cau) {
    const G = this.G;
    if (this.noiCho > 0) return;
    this.noiCho = 4 + Math.random() * 5;
    if (G.ui) G.ui.bongNoi(this, cau);
  }

  noiNgau(dt) {
    this.noiCho = Math.max(0, this.noiCho - dt);
    if (!this.nhomCau || this.noiCho > 0) return;
    const G = this.G;
    if (!G.player) return;
    if (this.cach(G.player) > 11) return;
    if (Math.random() > dt * 0.1) return;
    const ds = CAU_NGAU_NHIEN[this.nhomCau];
    if (ds && ds.length) this.noi(G.ui ? G.ui.thayTen(chonNgau(ds)) : chonNgau(ds));
  }

  capNhat(dt) {
    this.diTheoWps(dt);
    this.noiNgau(dt);
    this.dongBoHinh(dt);
  }

  dongBoHinh(dt) {
    this.y = this.G.theGioi.sanCaoNhat(this.x, this.z);
    this.g.position.set(this.x, this.y, this.z);
    this.g.rotation.y = this.yaw;
    this.rig.capNhat(dt, { tocDo: this.tocDoThat, chay: this.tocDoThat > 4 });
  }
}

// ===========================================================================
//  HUYNH TRƯỞNG
// ===========================================================================
export class HuynhTruong extends NPC {
  constructor(G, cfg) {
    super(G, Object.assign({
      loai: 'HUYNH_TRUONG',
      nhomCau: 'HT_TUAN_TRA',
      rig: { cao: NGANH.HUYNH_TRUONG.cao, mauKhan: NGANH.HUYNH_TRUONG.mau_khan, coi: true, mu: cfg.mu },
    }, cfg));
    const P = cfg.thongSo || PHAT_HIEN.HUYNH_TRUONG;
    this.P = P;
    this.state = 'TUAN_TRA';
    this.nghiNgo = 0;
    this.matDau = 0;
    this.timKiem = 0;
    this.viTriCuoi = null;
    this.truot = 0;                 // giây bị trượt chân (súng nước)
    this.bamVao = 0;                // giây bị vây (nhờ đánh lạc hướng)
    this.dau = dauHieu();
    this.dau.position.y = 1.95 * (cfg.rig && cfg.rig.cao ? cfg.rig.cao : NGANH.HUYNH_TRUONG.cao);
    this.g.add(this.dau);
    this.laLuuDong = !!cfg.laLuuDong;     // Huynh trưởng E, chỉ xuất hiện từ 2 sao
    this.chanLoi = null;                   // điểm được phân công chặn
    this.wpsGoc = this.wps;
  }

  // ---- phát hiện ----
  thayNguoiChoi() {
    const G = this.G;
    const pl = G.player;
    if (!pl || pl.state === 'BI_TOM') return false;
    const d = this.cach(pl);
    const heSo = (G.wanted && G.wanted.sao >= 2) ? (this.P.tam_nhin_khi_co_sao / this.P.tam_nhin) : 1;
    const tam = this.P.tam_nhin * heSo * DO_KHO.he_so_tam_nhin;
    if (d > tam) return false;
    // nghe tiếng dép khi ở rất gần, trừ khi đang ngồi thụp
    const ngheThay = d <= this.P.nghe_dep && pl.state !== 'LEN_LUT';
    if (!ngheThay && this.gocToi(pl.x, pl.z) > (this.P.goc_nhin * Math.PI / 180) / 2) return false;
    // trốn trong lùm cây / gầm sân khấu
    if (!ngheThay && G.theGioi.oDiemTron(pl.x, pl.z, pl.nganh)) return false;
    // vật cản che
    if (G.theGioi.biChe(this.x, this.y + 1.5, this.z, pl.x, pl.y + 1.2, pl.z)) return false;
    this.viTriCuoi = { x: pl.x, z: pl.z };
    return true;
  }

  chuyen(moi) {
    if (this.state === moi) return;
    this.state = moi;
    this.nghiNgo = 0; this.matDau = 0; this.timKiem = 0;
    this.capNhatDau();
    if (moi === 'TRUY_DUOI') { this.nhomCau = 'HT_RUOT'; this.noiCho = 0; }
    else if (moi === 'TIM_KIEM') { this.nhomCau = 'HT_MAT_DAU'; this.noiCho = 0; }
    else if (moi === 'TUAN_TRA') this.nhomCau = 'HT_TUAN_TRA';
  }

  capNhatDau() {
    const t = this.nghiNgo;
    if (this.state === 'TRUY_DUOI' || this.state === 'CANH_BAO') {
      this.dau.visible = true; this.dau.material.map = _texThan;
      this.dau.scale.set(0.58, 0.58, 1);
    } else if (t > 0.03) {
      this.dau.visible = true; this.dau.material.map = _texHoi;
      const s = 0.3 + t * 0.3;
      this.dau.scale.set(s, s, 1);
      this.dau.material.opacity = 0.45 + t * 0.55;
    } else {
      this.dau.visible = false;
    }
    this.dau.material.needsUpdate = true;
  }

  thoiCoi() { if (this.G.audio) this.G.audio.coi(); }

  capNhat(dt) {
    const G = this.G;
    const pl = G.player;
    const sao = G.wanted ? G.wanted.sao : 0;

    // Huynh trưởng lưu động chỉ ra sân từ 2 sao
    if (this.laLuuDong) {
      const nen = sao >= 2;
      if (this.g.visible !== nen) { this.g.visible = nen; this.hienThi = nen; }
      if (!nen) { this.chuyen('TUAN_TRA'); return; }
    }

    // bị trượt chân / bị vây thì đứng im
    if (this.truot > 0) { this.truot -= dt; this.tocDoThat = 0; this.dongBoHinh(dt); return; }
    if (this.bamVao > 0) {
      this.bamVao -= dt; this.tocDoThat = 0;
      if (pl) this.nhinVe(pl.x + 2, pl.z + 2, dt, 2);
      this.dongBoHinh(dt); return;
    }
    // tạm dừng khi cha xứ đi ngang (tài liệu mục 5.4)
    if (G.suKien && G.suKien.chaXuDangDiNgang > 0) {
      this.tocDoThat = 0; this.yaw += (0 - this.yaw) * Math.min(1, dt * 2);
      this.dongBoHinh(dt); return;
    }

    const thay = this.thayNguoiChoi();
    const viPham = pl ? pl.dangViPham() : false;

    switch (this.state) {
      case 'TUAN_TRA': {
        this.diTheoWps(dt);
        if (thay && sao >= 3) this.chuyen('TRUY_DUOI');
        else if (thay && (viPham || sao > 0)) this.chuyen('NGHI_NGO');
        this.noiNgau(dt);
        break;
      }
      case 'NGHI_NGO': {
        this.nhinVe(pl.x, pl.z, dt, 5);
        this.tocDoThat = 0;
        const dang = thay && (viPham || sao > 0);
        const tLo = pl.nganh.t_lo * this.P.he_so_lo;
        this.nghiNgo += (dang ? dt : -dt * 0.8) / Math.max(0.2, tLo);
        this.capNhatDau();
        if (this.nghiNgo >= 1) {
          this.thoiCoi();
          const loai = pl.viPhamHienTai();
          if (loai) G.wanted.baoViPham(loai, this);
          this.chuyen(G.wanted.sao >= 3 ? 'TRUY_DUOI' : 'CANH_BAO');
        } else if (this.nghiNgo <= 0) this.chuyen('TUAN_TRA');
        break;
      }
      case 'CANH_BAO': {
        // ở 1–2 sao Huynh trưởng chỉ đi tới nhắc nhở, không rượt
        this.diToi(pl.x, pl.z, TOC_DO.DI_BO, dt, 1.2);
        if (sao >= 3) { this.chuyen('TRUY_DUOI'); break; }
        if (sao === 0) { this.chuyen('TUAN_TRA'); break; }
        if (this.cach(pl) < 1.6) {
          // đứng lại nghe nhắc → về 0 sao nhưng bị ghi sổ
          this.noiCho = 0;
          this.noi(G.ui ? G.ui.thayTen(chonNgau(CAU_NGAU_NHIEN.HT_NHAC_NHO)) : CAU_NGAU_NHIEN.HT_NHAC_NHO[0]);
          G.wanted.nhacNho(this);
          this.chuyen('TUAN_TRA');
        } else if (thay && pl.state === 'CHAY') {
          G.wanted.baoViPham('BO_CHAY', this);
        }
        this.noiNgau(dt);
        break;
      }
      case 'TRUY_DUOI': {
        const dich = thay ? pl : (this.viTriCuoi || pl);
        this.diToi(dich.x, dich.z, TOC_DO.CHAY * this.P.ti_le_toc_do, dt, 0.4);
        if (this.cach(pl) < CACH_BI_TOM && sao >= 3) { G.wanted.biTom('bị ' + this.ten + ' tóm'); this.chuyen('TUAN_TRA'); break; }
        this.matDau = thay ? 0 : this.matDau + dt;
        if (sao < 3) this.chuyen(sao > 0 ? 'CANH_BAO' : 'TUAN_TRA');
        else if (this.matDau > this.P.giay_mat_dau) this.chuyen('TIM_KIEM');
        // gọi đủ cả tên thánh lẫn họ tên: biết là sắp có chuyện
        if (Math.random() < dt * 0.08) this.noi(G.ui ? G.ui.thayTen(CAU_NGAU_NHIEN.HT_GOI_DU_TEN[0]) : 'Đứng lại!');
        else this.noiNgau(dt);
        break;
      }
      case 'TIM_KIEM': {
        const v = this.viTriCuoi;
        if (v) this.diToi(v.x, v.z, TOC_DO.DI_BO * 1.3, dt, 1.0);
        this.timKiem += dt;
        // nhìn quanh
        this.yaw += Math.sin(this.timKiem * 2.2) * dt * 1.6;
        if (thay && sao >= 3) this.chuyen('TRUY_DUOI');
        else if (this.timKiem > 6) this.chuyen('TUAN_TRA');
        this.noiNgau(dt);
        break;
      }
      default: break;
    }

    this.dongBoHinh(dt);
  }
}

// ===========================================================================
//  BAN HÀNH GIÁO — boss tối thượng: đi chậm, đuổi dai, có bước hắng giọng
// ===========================================================================
export class BanHanhGiao extends HuynhTruong {
  constructor(G, cfg) {
    super(G, Object.assign({
      loai: 'BAN_HANH_GIAO',
      nhomCau: 'BAC_TRUM_DI_DAO',
      thongSo: PHAT_HIEN.BAN_HANH_GIAO,
      tocDoDi: 1.7,
      rig: {
        cao: 1.02, mauKhan: 0, mauAo: MAU.aoBaCo, mauQuan: MAU.quanNau,
        mauToc: 0xb9b4ad, tayChapSauLung: true, beo: 1.12,
      },
    }, cfg));
    this.hangGiong = 0;
    this.daHangGiong = false;
  }

  capNhat(dt) {
    const G = this.G;
    const pl = G.player;
    // Xe tới gần: hắng giọng cảnh báo 1 giây. Xuống xe dắt bộ kịp thì được tha.
    const xeToiGan = this.state === 'TUAN_TRA' && pl && pl.state === 'LAI_XE'
      && this.cach(pl) < 5 && this.thayNguoiChoi();

    if (xeToiGan) {
      if (this.hangGiong === 0) {
        if (G.audio) G.audio.hangGiong();
        this.noiCho = 0; this.noi('E hèm.');
      }
      this.hangGiong += dt;
      this.nhinVe(pl.x, pl.z, dt, 5);
      this.tocDoThat = 0;
      if (this.hangGiong > 1.0) {
        if (pl.xe && pl.xe.tocDoThat > 2) {
          G.wanted.baoViPham('LUOT_QUA_BAN_HANH_GIAO', this);
          this.noiCho = 0; this.noi('Cháu con nhà ai thế nhỉ?');
          this.chuyen('TRUY_DUOI');
        }
        this.hangGiong = 0;
      }
      this.dongBoHinh(dt);
      return;
    }
    if (this.hangGiong > 0) {
      // đã xuống xe dắt bộ kịp → bác gật đầu
      if (pl && pl.state !== 'LAI_XE') {
        this.noiCho = 0; this.noi('Ừ, đi chậm thế là phải.');
        if (G.save) G.save.demDanhHieu('CON_NGOAN_BAC_TRUM', G.save.tangDem('datBoQuaBacTrum'));
      }
      this.hangGiong = 0;
    }
    super.capNhat(dt);
  }
}

// ===========================================================================
//  EM ẤU NHI — tai mắt, thấy vi phạm là đi mách
// ===========================================================================
export class AuNhi extends NPC {
  constructor(G, cfg) {
    super(G, Object.assign({
      loai: 'AU_NHI', nhomCau: 'AU_NHI_THAY', tocDoDi: 2.2,
      rig: { cao: NGANH.AU_NHI.cao, mauKhan: NGANH.AU_NHI.mau_khan, mauDa: MAU.da[1] },
    }, cfg));
    this.demMach = -1;              // >= 0 là đang chuẩn bị đi mách
    this.dichMach = null;
    this.daQuen = false;
  }

  capNhat(dt) {
    const G = this.G;
    const pl = G.player;
    if (this.daQuen) { this.daQuen = Math.max(0, this.daQuen - dt) || false; }

    // thấy vi phạm trong 8 m và có hướng nhìn
    if (this.demMach < 0 && !this.daQuen && pl && pl.dangViPham() && this.cach(pl) < 8
      && !G.theGioi.biChe(this.x, this.y + 1.2, this.z, pl.x, pl.y + 1.1, pl.z)) {
      this.demMach = 0;
      this.noiCho = 0; this.noi(chonNgau(CAU_NGAU_NHIEN.AU_NHI_THAY));
    }

    if (this.demMach >= 0) {
      this.demMach += dt;
      if (this.demMach < 1.2) {
        if (pl) this.nhinVe(pl.x, pl.z, dt, 6);
        this.tocDoThat = 0;
      } else {
        // chạy tới Huynh trưởng gần nhất
        if (!this.dichMach) this.dichMach = G.npc.huynhTruongGanNhat(this.x, this.z);
        if (!this.dichMach) { this.demMach = -1; }
        else if (this.diToi(this.dichMach.x, this.dichMach.z, 2.6, dt, 1.4)) {
          // mách thành công
          const loai = pl ? pl.viPhamHienTai() : null;
          if (loai) G.wanted.baoViPham(loai, this.dichMach);
          if (G.ui) G.ui.nhacNgan('Em Ấu Nhi mách rồi!');
          this.demMach = -1; this.dichMach = null;
        }
      }
      // quá 10 giây mà chưa tới được thì thôi
      if (this.demMach > 12) { this.demMach = -1; this.dichMach = null; }
      this.dongBoHinh(dt);
      return;
    }

    super.capNhat(dt);
  }

  // Cho em mượn bóng bay thì em quên mất mình định mách gì.
  tangBongBay() {
    this.demMach = -1; this.dichMach = null; this.daQuen = 45;
    this.noiCho = 0; this.noi('Ơ... em quên mất em định nói gì rồi.');
    if (this.rig.vayTay) this.rig.vayTay();
  }
}

// ===========================================================================
//  EM CHIÊN CON — chướng ngại di động, va phải là khóc
// ===========================================================================
export class ChienCon extends NPC {
  constructor(G, cfg) {
    super(G, Object.assign({
      loai: 'CHIEN_CON', nhomCau: 'CHIEN_CON', tocDoDi: 2.4,
      rig: { cao: NGANH.CHIEN_CON.cao, mauKhan: NGANH.CHIEN_CON.mau_khan, mauDa: MAU.da[3] },
    }, cfg));
    this.dich = null;
    this.khoc = 0;
    this.goc = { x: this.x, z: this.z };
    this.banKinh = cfg.banKinh || 14;
  }

  moiDich() {
    const a = Math.random() * Math.PI * 2, r = Math.random() * this.banKinh;
    this.dich = [this.goc.x + Math.cos(a) * r, this.goc.z + Math.sin(a) * r];
  }

  lamKhoc() {
    const G = this.G;
    if (this.khoc > 0) return;
    this.khoc = 5;
    this.noiCho = 0; this.noi('Oa oa oa...');
    if (G.audio) G.audio.treKhoc();
    // mọi Huynh trưởng trong 15 m quay lại nhìn
    if (G.npc) for (const n of G.npc.ds) {
      if (n.loai === 'HUYNH_TRUONG' && n.cach(this) < 15 && n.state === 'TUAN_TRA') {
        n.nhinVe(this.x, this.z, 0.5, 9);
        n.dungTai = 1.6;
      }
    }
    if (G.quest) G.quest.suKien('LAM_KHOC_CHIEN_CON');
  }

  doHet() { this.khoc = 0; this.noiCho = 0; this.noi('Hết khóc rồi!'); if (this.rig.vayTay) this.rig.vayTay(); }

  capNhat(dt) {
    const G = this.G;
    if (this.khoc > 0) {
      this.khoc -= dt; this.tocDoThat = 0;
      this.g.rotation.z = Math.sin(performance.now() / 90) * 0.07;
      this.dongBoHinh(dt);
      this.g.rotation.z = 0;
      return;
    }
    // va phải người chơi đang chạy
    const pl = G.player;
    if (pl && (pl.state === 'CHAY' || pl.state === 'LAI_XE') && this.cach(pl) < 0.95) this.lamKhoc();

    if (!this.dich) this.moiDich();
    if (this.diToi(this.dich[0], this.dich[1], this.tocDoDi, dt, 1.0)) { this.dich = null; this.dungTai = Math.random() * 1.5; }
    this.noiNgau(dt);
    this.dongBoHinh(dt);
  }
}

// ===========================================================================
//  CON VÀNG
// ===========================================================================
export class ConVang extends NPC {
  constructor(G, cfg) {
    super(G, Object.assign({ loai: 'CHO', cho: true, tocDoDi: 3.2, ten: 'Con Vàng' }, cfg));
    this.dich = null;
    this.goc = { x: this.x, z: this.z };
    this.theoMui = null;            // vị trí bánh mì đang dụ
    this.vuiVe = false;
    this.doNgam = null;
  }

  duBangBanhMi(x, z, coPate) {
    // Con Vàng chỉ chịu ăn bánh mì có pate
    if (!coPate) { this.noiCho = 0; if (this.G.ui) this.G.ui.bongNoi(this, 'Hừ.'); return false; }
    this.theoMui = [x, z]; this.vuiVe = true;
    return true;
  }

  capNhat(dt) {
    if (this.theoMui) {
      if (this.diToi(this.theoMui[0], this.theoMui[1], 4.2, dt, 0.8)) {
        this.theoMui = null;
        if (this.doNgam) { this.doNgam = null; this.rig.nhaRa(); }
        this.dungTai = 3;
      }
    } else if (this.dich) {
      if (this.diToi(this.dich[0], this.dich[1], this.tocDoDi, dt, 1.2)) { this.dich = null; this.dungTai = 1 + Math.random() * 2; }
    } else if (this.dungTai > 0) { this.dungTai -= dt; this.tocDoThat = 0; }
    else {
      const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 16;
      this.dich = [this.goc.x + Math.cos(a) * r, this.goc.z + Math.sin(a) * r];
    }
    this.y = this.G.theGioi.sanCaoNhat(this.x, this.z);
    this.g.position.set(this.x, this.y, this.z);
    this.g.rotation.y = this.yaw;
    this.rig.capNhat(dt, { tocDo: this.tocDoThat, vuiVe: this.vuiVe });
    if (this.vuiVe && !this.theoMui) this.vuiVe = false;
  }
}

// ===========================================================================
//  QUẢN LÝ NPC
// ===========================================================================
export class QuanLyNPC {
  constructor(G) {
    this.G = G;
    this.ds = [];
    this.nhom = new THREE.Group();
    this.nhom.name = 'npc';
    this.baoDong = 0;
    // Xa hơn khoảng này thì ẩn hẳn và không cập nhật. Mọi luật phát hiện đều
    // trong vòng 12 m nên cắt ở đây không ảnh hưởng lối chơi, chỉ nhẹ máy.
    this.xaToiDa = 62;
  }

  them(npc) { this.ds.push(npc); this.nhom.add(npc.g); return npc; }

  tim(ma) { return this.ds.find((n) => n.ma === ma) || null; }
  locLoai(loai) { return this.ds.filter((n) => n.loai === loai); }

  huynhTruongGanNhat(x, z) {
    let best = null, bd = 1e9;
    for (const n of this.ds) {
      if (n.loai !== 'HUYNH_TRUONG' || !n.hienThi) continue;
      const d = Math.hypot(n.x - x, n.z - z);
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }

  // Có NPC nào (Huynh trưởng / Ban Hành Giáo) đang thấy người chơi?
  coAiThayNguoiChoi() {
    for (const n of this.ds) {
      if (!n.hienThi) continue;
      if (n.loai !== 'HUYNH_TRUONG' && n.loai !== 'BAN_HANH_GIAO') continue;
      if (n.thayNguoiChoi && n.thayNguoiChoi()) return true;
    }
    return false;
  }

  // NPC đầu tiên đang thấy người chơi — dùng khi cần "người làm chứng".
  aiDangThay() {
    for (const n of this.ds) {
      if (!n.hienThi) continue;
      if (n.loai !== 'HUYNH_TRUONG' && n.loai !== 'BAN_HANH_GIAO') continue;
      if (n.thayNguoiChoi && n.thayNguoiChoi()) return n;
    }
    return null;
  }

  // Nhờ một nhóm bạn vây Huynh trưởng gần nhất (mục 4.2).
  danhLacHuong(giay = 10) {
    const G = this.G;
    const ht = this.huynhTruongGanNhat(G.player.x, G.player.z);
    if (!ht) return false;
    ht.bamVao = giay;
    ht.chuyen('TUAN_TRA');
    // vài đoàn sinh kéo tới
    const ban = this.locLoai('DOAN_SINH').filter((n) => n.cach(G.player) < 22).slice(0, 4);
    for (const b of ban) { b.dich = [ht.x + (Math.random() - 0.5) * 3, ht.z + (Math.random() - 0.5) * 3]; b.dungTai = 0; }
    if (G.ui) G.ui.bongNoi(ht, chonNgau(CAU_NGAU_NHIEN.HOI_DANH_LAC_HUONG));
    return true;
  }

  // Làm ướt một khoảng sân: NPC chạy qua trượt chân (súng bắn nước).
  lamUot(x, z, r = 3, giay = 10) {
    this.vungUot = { x, z, r, con: giay };
  }

  // -------------------------------------------------------------------------
  //  PHỐI HỢP THEO SỐ SAO (mục 11.7)
  // -------------------------------------------------------------------------
  capNhatBaoDong(sao) {
    if (this.baoDong === sao) return;
    this.baoDong = sao;
    const G = this.G;
    const hts = this.locLoai('HUYNH_TRUONG').filter((n) => n.hienThi);
    const bhg = this.locLoai('BAN_HANH_GIAO');

    if (sao >= 3) {
      // 3 Huynh trưởng gần nhất đuổi: một đuổi thẳng, hai chặn lối thoát
      const gan = hts.slice().sort((a, b) => a.cach(G.player) - b.cach(G.player)).slice(0, 3);
      const loiThoat = [G.theGioi.moc.Z01_CONG_CHINH, G.theGioi.moc.Z02_CONG_PHU];
      gan.forEach((n, i) => {
        if (i === 0) n.chuyen('TRUY_DUOI');
        else {
          n.chanLoi = loiThoat[(i - 1) % loiThoat.length];
          n.wps = [[n.chanLoi[0], n.chanLoi[1], 99]];
          n.wpIdx = 0;
          n.chuyen('TRUY_DUOI');
        }
      });
    }
    if (sao >= 4) {
      // các bác chặn lối tắt thay vì chạy theo
      for (const b of bhg) { b.hienThi = true; b.g.visible = true; }
    }
    if (sao >= 5) {
      // báo động đỏ: phong toả cổng
      for (const n of hts) {
        const m = n.ma === 'HT_A' || n.ma === 'HT_B' ? G.theGioi.moc.Z01_CONG_CHINH : null;
        if (m) { n.wps = [[m[0], m[1], 99]]; n.wpIdx = 0; }
      }
      if (G.audio) G.audio.batNhacRuot(5);
      if (G.ui) G.ui.baoDongDo(true);
    }
    if (sao < 5 && G.ui) G.ui.baoDongDo(false);
    if (sao === 0) {
      // trả mọi người về lộ trình cũ
      for (const n of hts) { n.wps = n.wpsGoc; n.wpIdx = 0; n.chanLoi = null; n.chuyen('TUAN_TRA'); }
      for (const b of bhg) if (b.ma === 'BHG_2') { b.hienThi = false; b.g.visible = false; }
      if (G.audio) G.audio.tatNhacRuot();
    }
  }

  capNhat(dt) {
    const G = this.G;
    const px = G.player ? G.player.x : 0, pz = G.player ? G.player.z : 0;

    // vũng nước: NPC chạy qua thì trượt chân
    if (this.vungUot) {
      this.vungUot.con -= dt;
      if (this.vungUot.con <= 0) this.vungUot = null;
      else for (const n of this.ds) {
        if (n.truot !== undefined && n.truot <= 0 && n.tocDoThat > 2
          && Math.hypot(n.x - this.vungUot.x, n.z - this.vungUot.z) < this.vungUot.r) {
          n.truot = 3;
          if (G.ui) G.ui.bongNoi(n, 'Ối!');
        }
      }
    }

    for (const n of this.ds) {
      const d = Math.hypot(n.x - px, n.z - pz);
      // xa quá thì ẩn và bỏ qua cho nhẹ máy
      const nen = d < this.xaToiDa && (n.hienThi !== false);
      if (n.g.visible !== nen && !(n.laLuuDong || n.ma === 'BHG_2')) n.g.visible = nen;
      if (d > this.xaToiDa) continue;
      // NPC xa thì cập nhật thưa hơn
      n._acc = (n._acc || 0) + dt;
      const buoc = d > 45 ? 0.1 : 0;
      if (n._acc < buoc) continue;
      const step = n._acc; n._acc = 0;
      n.capNhat(step);
    }
  }
}
