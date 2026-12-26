// ============================================================================
//  ĐỒNG HỒ TRONG GAME — một buổi Chủ Nhật ở xứ đoàn
// ============================================================================
//  1 phút thật ≈ 10 phút trong game (sửa ở noidung/cauhinh.js).
//  Mỗi khung giờ, NPC đứng chỗ khác và luật chơi đổi theo (tài liệu mục 1.3).
// ============================================================================

import { LICH_CHU_NHAT, PHUT_GAME_MOI_PHUT_THAT, THUONG_DU_LE } from './noidung/cauhinh.js';

export class DongHoGame {
  constructor(G) {
    this.G = G;
    this.phut = LICH_CHU_NHAT[0].gio * 60 + LICH_CHU_NHAT[0].phut;
    this.khungIdx = 0;
    this.chay = true;
    this.banDem = false;          // Nhiệm vụ 4 — đêm lửa trại
    this.daDuLe = false;
    this.onDoiKhung = null;
  }

  get gio() { return Math.floor(this.phut / 60) % 24; }
  get phutTrongGio() { return Math.floor(this.phut % 60); }
  get khung() { return LICH_CHU_NHAT[this.khungIdx]; }
  get luat() { return this.banDem ? 'DEM' : this.khung.luat; }
  get tenKhung() { return this.banDem ? 'Đêm lửa trại' : this.khung.ten; }

  chuoi() {
    const h = String(this.gio).padStart(2, '0');
    const m = String(this.phutTrongGio).padStart(2, '0');
    return h + ':' + m;
  }

  // dt giây thật → dt/60 phút thật → nhân hệ số ra phút trong game
  update(dt) {
    if (!this.chay || this.banDem) return;
    this.phut += (dt / 60) * PHUT_GAME_MOI_PHUT_THAT;
    this._kiemTraKhung();
  }

  _kiemTraKhung() {
    let idx = this.khungIdx;
    for (let i = LICH_CHU_NHAT.length - 1; i >= 0; i--) {
      const k = LICH_CHU_NHAT[i];
      if (this.phut >= k.gio * 60 + k.phut) { idx = i; break; }
    }
    if (idx !== this.khungIdx) {
      this.khungIdx = idx;
      this._doiKhung(LICH_CHU_NHAT[idx]);
    }
  }

  _doiKhung(k) {
    const G = this.G;
    if (G.ui) {
      G.ui.capNhatGio(this.chuoi(), this.tenKhung);
      G.ui.nhacNgan(this.chuoi() + ' — ' + k.ten);
    }
    if (G.audio) G.audio.chuong(k.luat === 'THANH_LE' ? 3 : 1);
    // Thánh lễ: game không mô phỏng, chuyển cảnh nhẹ nhàng sang giờ kế tiếp
    if (k.luat === 'THANH_LE') this.quaThanhLe();
    if (this.onDoiKhung) this.onDoiKhung(k);
  }

  // Chuyển cảnh qua Thánh lễ (tài liệu mục 1.3)
  async quaThanhLe() {
    const G = this.G;
    this.chay = false;
    const coMat = !!(G.player && G.player.z < 40);
    if (G.ui) await G.ui.manChuyenCanh(
      'Thánh lễ Thiếu nhi',
      coMat ? 'Bạn vào nhà thờ dự lễ. Hát to, quỳ ngay ngắn, không nói chuyện riêng.'
        : 'Bạn đang ở ngoài sân nên vào lễ muộn. Lần sau nhớ vào sớm nhé.',
    );
    if (coMat && !this.daDuLe) {
      this.daDuLe = true;
      if (G.inv) G.inv.themPhieu(THUONG_DU_LE);
      if (G.ui) G.ui.nhacNgan('Có mặt đầy đủ Thánh lễ: +' + THUONG_DU_LE + ' Phiếu Bé Ngoan.');
    }
    // nhảy sang khung kế tiếp
    const sau = LICH_CHU_NHAT[this.khungIdx + 1];
    if (sau) { this.phut = sau.gio * 60 + sau.phut; this.khungIdx++; }
    if (G.ui) G.ui.capNhatGio(this.chuoi(), this.tenKhung);
    // đưa người chơi về cửa lớp Giáo lý
    if (G.player && G.theGioi) {
      const m = G.theGioi.moc.CUA_LOP_HOC;
      G.player.datViTri(m[0] - 2, m[1], Math.PI / 2);
    }
    this.chay = true;
    if (this.onDoiKhung) this.onDoiKhung(this.khung);
  }

  // Đặt thẳng một khung giờ (nhiệm vụ 3 buổi chiều, nhiệm vụ 4 buổi tối)
  datKhung(luat) {
    const i = LICH_CHU_NHAT.findIndex((k) => k.luat === luat);
    if (i < 0) return;
    this.khungIdx = i;
    this.phut = LICH_CHU_NHAT[i].gio * 60 + LICH_CHU_NHAT[i].phut;
    this.banDem = false;
    if (this.G.ui) this.G.ui.capNhatGio(this.chuoi(), this.tenKhung);
  }

  datBanDem(on) {
    this.banDem = on;
    this.phut = on ? 19 * 60 + 30 : 10 * 60 + 15;
    if (this.G.ui) this.G.ui.capNhatGio(on ? '19:30' : this.chuoi(), this.tenKhung);
  }

  xuat() { return { phut: this.phut, khungIdx: this.khungIdx, banDem: this.banDem, daDuLe: this.daDuLe }; }
  nhap(d) {
    if (!d) return;
    this.phut = d.phut === undefined ? this.phut : d.phut;
    this.khungIdx = d.khungIdx || 0;
    this.banDem = !!d.banDem;
    this.daDuLe = !!d.daDuLe;
  }
}
