// ============================================================================
//  LƯU TIẾN TRÌNH — localStorage của trình duyệt
// ============================================================================
//  Lưu mỗi lần hoàn thành nhiệm vụ hoặc nói chuyện với chị Sổ (tài liệu 11.9).
//  Nếu trình duyệt chặn localStorage (chế độ ẩn danh) thì game vẫn chơi được,
//  chỉ là không giữ được tiến trình.
// ============================================================================

import { DANH_HIEU } from './noidung/cauhinh.js';

const KHOA = 'tntt-bactrach-game-v1';

function mac() {
  return {
    ten: '', tenThanh: 'Giuse', nganh: 'THIEU_NHI',
    phieuMangTheo: 0, phieuGuiChiSo: 0, tien: 10,
    capSach: [], danSungNuoc: 0, daMuaOQuan: 0, banhMiPateChoVang: 0,
    daMoKhoa: [], nhiemVuXong: [], danhHieu: [],
    boHoaDaNop: 0, lanBiTom: 0, lanTuThu: 0,
    cauDoDung: 0, dem: {},
    thoiGian: null, daChoi: 0,
  };
}

export class LuuGame {
  constructor(G) {
    this.G = G;
    this.d = mac();
    this.coLuuDuoc = true;
    this._hen = 0;
    this.diemNhiemVu = null;
  }

  // -------------------------------------------------------------------------
  //  ĐỌC / GHI
  // -------------------------------------------------------------------------
  coBanLuu() {
    try { return !!localStorage.getItem(KHOA); } catch (e) { return false; }
  }

  tai() {
    try {
      const s = localStorage.getItem(KHOA);
      if (!s) return false;
      const d = JSON.parse(s);
      this.d = Object.assign(mac(), d);
      return true;
    } catch (e) { return false; }
  }

  luu() {
    const G = this.G;
    // gom dữ liệu từ các hệ thống
    if (G.inv) Object.assign(this.d, G.inv.xuat());
    if (G.wanted) Object.assign(this.d, G.wanted.xuat());
    if (G.gameTime) this.d.thoiGian = G.gameTime.xuat();
    try {
      localStorage.setItem(KHOA, JSON.stringify(this.d));
      this.coLuuDuoc = true;
    } catch (e) {
      this.coLuuDuoc = false;
    }
    return this.coLuuDuoc;
  }

  // Lưu có hoãn, tránh ghi liên tục mỗi khung hình
  luuNhanh() {
    if (this._hen) return;
    this._hen = setTimeout(() => { this._hen = 0; this.luu(); }, 1200);
  }

  xoa() {
    try { localStorage.removeItem(KHOA); } catch (e) { /* bỏ qua */ }
    this.d = mac();
  }

  // -------------------------------------------------------------------------
  //  MỞ KHOÁ
  // -------------------------------------------------------------------------
  moKhoa(ma) {
    if (!ma || this.d.daMoKhoa.includes(ma)) return false;
    this.d.daMoKhoa.push(ma);
    this.luuNhanh();
    return true;
  }
  daMoKhoa(ma) { return this.d.daMoKhoa.includes(ma); }

  xongNhiemVu(id) {
    if (!this.d.nhiemVuXong.includes(id)) this.d.nhiemVuXong.push(id);
    this.luuNhanh();
  }
  daXong(id) { return this.d.nhiemVuXong.includes(id); }

  // -------------------------------------------------------------------------
  //  DANH HIỆU
  // -------------------------------------------------------------------------
  moDanhHieu(ma) {
    if (!DANH_HIEU[ma] || this.d.danhHieu.includes(ma)) return false;
    this.d.danhHieu.push(ma);
    if (this.G.ui) this.G.ui.khoeDanhHieu(DANH_HIEU[ma].ten);
    this.luuNhanh();
    return true;
  }
  coDanhHieu(ma) { return this.d.danhHieu.includes(ma); }

  // Danh hiệu cần đếm: gọi với số lần hiện tại
  demDanhHieu(ma, soLan) {
    const dh = DANH_HIEU[ma];
    if (!dh) return;
    if (dh.can && soLan >= dh.can) this.moDanhHieu(ma);
  }
  // Danh hiệu cần đếm nhưng tự tăng bộ đếm riêng
  tangDanhHieu(ma) {
    const k = 'dh_' + ma;
    this.d.dem[k] = (this.d.dem[k] || 0) + 1;
    this.demDanhHieu(ma, this.d.dem[k]);
    this.luuNhanh();
  }

  tangDem(k, n = 1) {
    this.d.dem[k] = (this.d.dem[k] || 0) + n;
    return this.d.dem[k];
  }
  layDem(k) { return this.d.dem[k] || 0; }

  // -------------------------------------------------------------------------
  //  ĐIỂM LƯU TRONG NHIỆM VỤ
  // -------------------------------------------------------------------------
  luuDiemNhiemVu() {
    const G = this.G;
    if (!G.player) return;
    this.diemNhiemVu = {
      x: G.player.x, z: G.player.z, yaw: G.player.yaw,
      phieu: G.inv ? G.inv.phieu : 0,
      tien: G.inv ? G.inv.tien : 0,
      mon: G.inv ? G.inv.mon.slice() : [],
      thoiGian: G.gameTime ? G.gameTime.xuat() : null,
    };
  }

  taiDiemNhiemVu() {
    const G = this.G;
    const d = this.diemNhiemVu;
    if (!d || !G.player) return false;
    G.player.datViTri(d.x, d.z, d.yaw);
    if (G.inv) { G.inv.phieu = d.phieu; G.inv.tien = d.tien; G.inv.mon = d.mon.slice(); G.inv._dongBo(); }
    if (G.gameTime && d.thoiGian) G.gameTime.nhap(d.thoiGian);
    if (G.wanted) { G.wanted.sao = 0; G.wanted.anNap = 0; if (G.ui) G.ui.capNhatSao(0); }
    if (G.npc) G.npc.capNhatBaoDong(0);
    if (G.cam) G.cam.datNgay(d.yaw, 0.28);
    return true;
  }
}
