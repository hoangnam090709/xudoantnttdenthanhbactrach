// ============================================================================
//  NGƯỜI CHƠI — máy trạng thái, di chuyển, thể lực, leo trèo, lái xe
// ============================================================================
//  Máy trạng thái (tài liệu mục 11.5):
//
//    DUNG_YEN ⇄ DI_BO ⇄ CHAY ──hết thể lực──→ DI_BO
//                  │
//                  └─ C ──→ LEN_LUT ──nhả C──→ DI_BO
//
//    Từ DUNG_YEN / DI_BO, bấm E:
//       gần thang ──→ LEO_TREO ──lên tới mái──→ THANG_BANG ──xuống──→ DI_BO
//       gần xe ────→ LAI_XE ──bấm E──→ DUNG_YEN
//       gần NPC ───→ HOI_THOAI (khoá điều khiển)
//
//    Bất kỳ trạng thái nào, bị áp sát khi ≥ 3 sao ──→ BI_TOM
// ============================================================================

import * as THREE from 'three';
import { clamp } from '../church3d/util.js';
import { taoDoanSinh } from './nhanvat.js';

export const TOC_DO = {
  DUNG_YEN: 0, DI_BO: 3, CHAY: 6, LEN_LUT: 1.5,
  LEO_TREO: 1, THANG_BANG: 1.2, ROI: 0, LAI_XE: 0, HOI_THOAI: 0, BI_TOM: 0,
};

// Vùng trang nghiêm: thềm và mặt tiền Đền Thánh (tài liệu mục 1.4).
export function trongVungTrangNghiem(x, z) {
  return z < 13.2 && z > -96 && x > -22 && x < 22;
}

export class NguoiChoi {
  constructor(kho, theGioi, nganhCfg) {
    this.tg = theGioi;
    this.nganh = nganhCfg;
    this.rig = taoDoanSinh(kho, {
      cao: nganhCfg.cao,
      mauKhan: nganhCfg.mau_khan,
      mu: false,
    });
    this.g = this.rig.g;

    this.x = 43.6; this.z = 68; this.y = 0.25;
    this.yaw = Math.PI;                 // hướng thân người
    this.vy = 0;
    this.r = 0.34;                      // bán kính va chạm
    this.state = 'DUNG_YEN';

    this.theLucToiDa = nganhCfg.the_luc;
    this.theLuc = this.theLucToiDa;
    this.khongTutTheLuc = 0;            // giây miễn tụt thể lực (uống trà tắc)
    this.dangVac = null;                 // tên đồ đang vác, ví dụ 'THANG_GO'
    this.xe = null;                      // phương tiện đang lái
    this.dangBiKhoa = false;             // cắt cảnh / hội thoại

    this.deoKhan = true;                 // có khăn quàng hay không
    this.soVin = true;
    this.thang = null;                   // { x, z, yTop, yaw } khi thang đã dựng
    this.dangLeo = null;
    this.khongDungVatPham = false;

    this.soLanNga = 0;
    this.dungHinh = 0;                   // giây bị đứng hình (buốt óc vì kem)
    this.tocDoThat = 0;                  // tốc độ đo được, dùng cho hoạt cảnh
    this.game = null;                    // app gán vào: { wanted, npc, quest, ui, audio, inv }

    this._p = new THREE.Vector3();
    this.capNhatHinh(0);
  }

  // -------------------------------------------------------------------------
  //  TIỆN ÍCH
  // -------------------------------------------------------------------------
  get viTri() { return this._p.set(this.x, this.y, this.z); }
  get viTriDau() { return new THREE.Vector3(this.x, this.y + 1.5 * this.nganh.cao, this.z); }

  datViTri(x, z, yaw) {
    this.x = x; this.z = z;
    if (yaw !== undefined) this.yaw = yaw;
    // đặt chân xuống mặt đất, không bao giờ lên nóc mái hiên
    this.y = this.tg.sanCaoNhat(x, z);
    this.y = this.tg.caoSan(x, z, this.y);
    this.vy = 0;
    this.capNhatHinh(0);
  }

  doiState(moi) {
    if (this.state === moi) return;
    this.state = moi;
    if (moi !== 'LEO_TREO' && moi !== 'THANG_BANG') this.dangLeo = null;
  }

  // Đang vi phạm gì ở thời điểm này? Trả về mã vi phạm hoặc null.
  viPhamHienTai() {
    const G = this.game;
    if (!this.deoKhan) return 'QUEN_KHAN';
    if (!this.soVin) return 'QUEN_SO_VIN';
    if (this.xe && this.xe.dangBocDau) return 'BOC_DAU';
    if (this.xe && !this.xe.daMoKhoa && !this.xe.doNhiemVu) return 'MUON_XE';
    // chạy trong hành lang nhà Giáo lý
    if (this.state === 'CHAY' && this.x > 40.6 && this.x < 46.2 && this.z > 39 && this.z < 95) return 'CHAY_TRONG_HANH_LANG';
    // chạy ồn ở khu ca đoàn đang tập
    if (this.state === 'CHAY' && G && G.suKien && G.suKien.caDoanDangTap && this.z < 30) return 'CHAY_GAN_CA_DOAN';
    // trốn tiết: ra khỏi khu lớp trong giờ Giáo lý
    if (G && G.gameTime && G.gameTime.luat === 'HOC_GIAO_LY' && !G.quest.dangLam('Q2') && this.z > 100) return 'TRON_TIET';
    return null;
  }

  dangViPham() { return this.viPhamHienTai() !== null; }

  // -------------------------------------------------------------------------
  //  VA CHẠM — đẩy ra khỏi vật cản, có xét cao độ
  // -------------------------------------------------------------------------
  giaiVaCham(x, z, y) {
    const col = this.tg.colliders;
    const r = this.r;
    for (let it = 0; it < 3; it++) {
      for (const b of col.rects) {
        const yTran = b[4] === undefined ? 99 : b[4];
        if (y >= yTran - 0.12) continue;          // đang ở trên nóc thì không cản
        const nx = clamp(x, b[0], b[2]), nz = clamp(z, b[1], b[3]);
        const dx = x - nx, dz = z - nz, d2 = dx * dx + dz * dz;
        if (d2 < r * r) {
          if (d2 > 1e-8) { const d = Math.sqrt(d2), p = (r - d) / d; x += dx * p; z += dz * p; }
          else {
            const l = x - b[0], rr = b[2] - x, t = z - b[1], bb = b[3] - z;
            const m = Math.min(l, rr, t, bb);
            if (m === l) x = b[0] - r; else if (m === rr) x = b[2] + r;
            else if (m === t) z = b[1] - r; else z = b[3] + r;
          }
        }
      }
      for (const c of col.circles) {
        const yTran = c[3] === undefined ? 99 : c[3];
        if (y >= yTran - 0.12) continue;
        const dx = x - c[0], dz = z - c[1], d = Math.hypot(dx, dz), m = c[2] + r;
        if (d < m && d > 1e-6) { x = c[0] + (dx / d) * m; z = c[1] + (dz / d) * m; }
      }
    }
    return [x, z];
  }

  // -------------------------------------------------------------------------
  //  TỐC ĐỘ
  // -------------------------------------------------------------------------
  tocDo() {
    let v = TOC_DO[this.state] ?? 0;
    const G = this.game;
    if (this.state === 'LAI_XE' && this.xe) v = this.xe.tocDo;
    if (this.state === 'CHAY' && G && G.wanted && G.wanted.sao > 0 && G.inv && G.inv.co('DEP_TO_ONG')) v *= 1.25;
    if (this.dangVac) v *= this.nganh.cham_vac;
    if (this.state !== 'LAI_XE' && trongVungTrangNghiem(this.x, this.z)) v = Math.min(v, 1.5);
    if (G && G.suKien && G.suKien.sanTron) v *= 0.82;     // mưa rào, sân trơn
    return v;
  }

  // -------------------------------------------------------------------------
  //  CẬP NHẬT MỖI KHUNG HÌNH
  // -------------------------------------------------------------------------
  //  dk = DieuKhien, yawCam = hướng nhìn camera
  update(dt, dk, yawCam) {
    const G = this.game;

    if (this.dungHinh > 0) { this.dungHinh -= dt; this.capNhatHinh(dt); return; }

    if (this.state === 'BI_TOM' || this.state === 'HOI_THOAI' || this.dangBiKhoa) {
      this.tocDoThat = 0;
      this.capNhatHinh(dt);
      return;
    }

    // --- leo thang ---
    if (this.state === 'LEO_TREO') { this.leoThang(dt, dk); this.capNhatHinh(dt); return; }

    // --- chuyển trạng thái theo input ---
    switch (this.state) {
      case 'DUNG_YEN':
        if (dk.coHuong) this.doiState('DI_BO');
        else if (dk.ngoi) this.doiState('LEN_LUT');
        break;
      case 'DI_BO':
        if (!dk.coHuong && !dk.ngoi) this.doiState('DUNG_YEN');
        else if (dk.ngoi) this.doiState('LEN_LUT');
        else if (dk.chay && this.theLuc > 8 && !this.dangVac) this.doiState('CHAY');
        break;
      case 'CHAY':
        if (this.khongTutTheLuc <= 0) this.theLuc -= 12 * dt;
        if (!dk.chay || !dk.coHuong || this.theLuc <= 0) this.doiState(dk.coHuong ? 'DI_BO' : 'DUNG_YEN');
        else if (dk.ngoi) this.doiState('LEN_LUT');
        break;
      case 'LEN_LUT':
        if (!dk.ngoi) this.doiState(dk.coHuong ? 'DI_BO' : 'DUNG_YEN');
        break;
      case 'THANG_BANG':
        if (dk.chay) { /* trên mái không chạy được */ }
        break;
      case 'LAI_XE':
        if (dk.tuongTac) this.xuongXe();
        break;
      default: break;
    }

    // hồi thể lực khi không chạy
    if (this.state !== 'CHAY') this.theLuc = Math.min(this.theLucToiDa, this.theLuc + 8 * dt);
    this.khongTutTheLuc = Math.max(0, this.khongTutTheLuc - dt);

    // --- di chuyển theo hướng camera ---
    const v = this.tocDo();
    let moved = 0;
    if (dk.coHuong && v > 0) {
      // hướng tiến của camera trên mặt phẳng ngang
      const fx = -Math.sin(yawCam), fz = -Math.cos(yawCam);
      const rx = Math.cos(yawCam), rz = -Math.sin(yawCam);
      let ex = fx * dk.huong.y + rx * dk.huong.x;
      let ez = fz * dk.huong.y + rz * dk.huong.x;
      const L = Math.hypot(ex, ez);
      if (L > 1e-6) {
        ex /= L; ez /= L;
        // thân người quay dần về hướng đi
        const muon = Math.atan2(ex, ez);
        let d = muon - this.yaw;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        this.yaw += d * Math.min(1, dt * (this.state === 'LAI_XE' ? 6 : 13));

        const b = v * dt;
        let nx = this.x + ex * b, nz = this.z + ez * b;

        // không vào nhà thờ khi đang bị đuổi (tài liệu mục 1.4)
        if (G && G.wanted && G.wanted.sao >= 3 && trongVungTrangNghiem(nx, nz) && !trongVungTrangNghiem(this.x, this.z)) {
          nx = this.x; nz = this.z;
          if (G.ui) G.ui.nhacNgan('Đang bị đuổi thì không được vào nhà thờ!');
        }
        [nx, nz] = this.giaiVaCham(nx, nz, this.y);
        moved = Math.hypot(nx - this.x, nz - this.z);
        this.x = nx; this.z = nz;
      }
    }
    this.tocDoThat = dt > 0 ? moved / dt : 0;

    // --- trọng lực / rơi ---
    const san = this.tg.caoSan(this.x, this.z, this.y);
    if (this.y > san + 0.06) {
      this.vy -= 19 * dt;
      this.y += this.vy * dt;
      if (this.y <= san) { this.chamDat(san); }
      else if (this.state !== 'ROI' && this.y > san + 0.5) {
        this.caoLucRoi = Math.max(this.caoLucRoi || 0, this.y - san);
        this.doiState('ROI');
      }
    } else {
      if (this.state === 'ROI') this.chamDat(san);
      this.y = san; this.vy = 0;
    }

    this.capNhatHinh(dt, dk);
  }

  chamDat(san) {
    const cao = this.caoLucRoi || 0;
    this.y = san; this.vy = 0; this.caoLucRoi = 0;
    if (this.state === 'ROI') {
      this.doiState('DUNG_YEN');
      if (cao > 2.2) {
        // ngã từ mái: không đau, rơi trúng đống lá bác bảo vệ vừa quét
        this.soLanNga++;
        this.dungHinh = 1.2;
        const G = this.game;
        if (G) {
          if (G.cam) G.cam.rung = 0.35;
          if (G.audio) G.audio.nga();
          if (G.quest) G.quest.suKien('NGA');
          if (G.ui) G.ui.nhacNgan('Rơi trúng đống lá bác bảo vệ vừa quét. Không đau, chỉ mất mặt.');
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  //  LEO THANG
  // -------------------------------------------------------------------------
  batDauLeo(thang) {
    this.dangLeo = thang;
    this.doiState('LEO_TREO');
    this.x = thang.x; this.z = thang.z;
    this.yaw = thang.yaw;
    this.vy = 0;
  }

  leoThang(dt, dk) {
    const t = this.dangLeo;
    if (!t) { this.doiState('DUNG_YEN'); return; }
    const nhanh = t.coNguoiGiu ? 2.0 : 1.0;
    this.y += dk.huong.y * TOC_DO.LEO_TREO * nhanh * dt;
    this.tocDoThat = Math.abs(dk.huong.y) * TOC_DO.LEO_TREO;
    if (this.y >= t.yTop) {
      // lên tới mái: bước vào, chuyển sang đi thăng bằng
      this.y = t.yTop;
      this.x = t.x + Math.sin(t.yaw) * 0.75;
      this.z = t.z + Math.cos(t.yaw) * 0.75;
      this.doiState('THANG_BANG');
      const G = this.game;
      if (G && G.ui) G.ui.nhacNgan('Lên được mái hiên rồi. Đi chậm thôi, mái tôn trượt lắm.');
      if (G && G.quest) G.quest.suKien('LEN_MAI');
    } else if (this.y <= t.yChan + 0.02) {
      this.y = t.yChan;
      this.doiState('DUNG_YEN');
    }
    if (dk.tuongTac) { this.doiState('DUNG_YEN'); this.y = Math.max(t.yChan, this.y); }
  }

  // -------------------------------------------------------------------------
  //  PHƯƠNG TIỆN
  // -------------------------------------------------------------------------
  lenXe(xe) {
    if (this.dangVac) return false;
    this.xe = xe;
    xe.nguoiLai = this;
    this.doiState('LAI_XE');
    this.x = xe.x; this.z = xe.z; this.yaw = xe.yaw;
    const G = this.game;
    if (G && !xe.daMoKhoa && !xe.doNhiemVu && G.npc) {
      const ai = G.npc.aiDangThay();
      if (ai) G.wanted.baoViPham('MUON_XE', ai);
    }
    if (G && G.ui) G.ui.nhacNgan(xe.ten + (xe.daMoKhoa ? '' : ' — mượn mà chưa xin phép đấy nhé'));
    // nhiệm vụ nào yêu cầu "lấy xe ..." thì tính bước ở đây
    if (G && G.quest) G.quest.suKien('NHAT', xe.ma);
    return true;
  }

  xuongXe() {
    if (!this.xe) return;
    const xe = this.xe;
    xe.nguoiLai = null;
    xe.x = this.x; xe.z = this.z; xe.yaw = this.yaw;
    this.xe = null;
    this.doiState('DUNG_YEN');
    const G = this.game;
    if (G && G.phuongTien) G.phuongTien.kiemTraTraXe(xe);
  }

  vacDo(ten) {
    this.dangVac = ten;
    if (this.state === 'CHAY') this.doiState('DI_BO');
  }
  thoiVac() { const t = this.dangVac; this.dangVac = null; return t; }

  // -------------------------------------------------------------------------
  //  HOẠT CẢNH
  // -------------------------------------------------------------------------
  capNhatHinh(dt, dk) {
    const g = this.g;
    g.position.set(this.x, this.y, this.z);
    g.rotation.y = this.yaw;
    this.rig.capNhat(dt, {
      tocDo: this.state === 'LAI_XE' ? 0 : this.tocDoThat,
      chay: this.state === 'CHAY',
      ngoi: this.state === 'LEN_LUT',
      vac: !!this.dangVac,
      leo: this.state === 'LEO_TREO',
      nhinX: 0, nhinY: 0,
    });
    // ngồi lên xe thì ẩn chân đạp xuống, nâng người lên yên
    if (this.state === 'LAI_XE' && this.xe) {
      g.position.y = this.y + this.xe.caoYen;
      this.rig.g.userData.chanT.rotation.x = Math.sin(performance.now() / 160) * 0.6 - 0.5;
      this.rig.g.userData.chanP.rotation.x = -Math.sin(performance.now() / 160) * 0.6 - 0.5;
    }
  }

  // Đổi khăn quàng (khi chọn lại ngành, khi dùng khăn dự phòng)
  datKhan(co) {
    this.deoKhan = co;
    const dk2 = this.g.userData.duoiKhan;
    if (dk2) dk2.visible = co;
  }
}
