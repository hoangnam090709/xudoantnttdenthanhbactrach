// ============================================================================
//  HỘI THOẠI VÀ CẮT CẢNH
// ============================================================================
//  Đọc dữ liệu từ noidung/thoai.js. Mỗi dòng có thể là:
//     { ai, loi, hd }          — một nhân vật nói, hd là mô tả hành động
//     { canh: '...' }          — mô tả cảnh, không ai nói
//     { chu: '...' }           — dòng chữ bài học hiện giữa màn hình
//     { chon: [{loi, ma}] }    — người chơi chọn
//
//  chay() trả về Promise. Nếu trong đoạn có dòng chọn, Promise trả về mã của
//  lựa chọn cuối cùng; không có thì trả về null.
// ============================================================================

import { TEN_NHAN_VAT } from './noidung/thoai.js';

export class HoiThoai {
  constructor(G, els) {
    this.G = G;
    this.els = els;            // { hop, ten, loi, hd, chon, chu, bong }
    this.dangChay = false;
    this._tiep = null;
    this._bongs = [];
    this._bind();
  }

  _bind() {
    const tiep = (e) => {
      if (!this.dangChay || !this._tiep) return;
      if (e && e.target && e.target.closest && e.target.closest('.g-chon-nut')) return;
      this._tiep();
    };
    if (this.els.hop) this.els.hop.addEventListener('pointerdown', tiep);
    this._onKey = (e) => {
      if (!this.dangChay) return;
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') { e.preventDefault(); tiep(); }
      const n = ['Digit1', 'Digit2', 'Digit3'].indexOf(e.code);
      if (n >= 0 && this._chonDang) {
        const nut = this.els.chon.children[n];
        if (nut) { e.preventDefault(); nut.click(); }
      }
    };
    window.addEventListener('keydown', this._onKey);
  }

  // Thay {ten}, {tenthanh}, {nganh} bằng thông tin người chơi
  thayTen(s) {
    const G = this.G;
    const hs = (G.save && G.save.d) || {};
    return String(s)
      .replace(/\{ten\}/g, hs.ten || 'bạn')
      .replace(/\{tenthanh\}/g, hs.tenThanh || 'Giuse')
      .replace(/\{nganh\}/g, (G.player && G.player.nganh && G.player.nganh.ten) || 'Thiếu Nhi');
  }

  tenHienThi(ma) { return this.thayTen(TEN_NHAN_VAT[ma] || ma || ''); }

  // -------------------------------------------------------------------------
  //  CHẠY MỘT ĐOẠN THOẠI
  // -------------------------------------------------------------------------
  chay(ds) {
    if (!ds || !ds.length) return Promise.resolve(null);
    const G = this.G;
    this.dangChay = true;
    if (G.player) G.player.dangBiKhoa = true;
    if (G.dk) G.dk.tat();
    this.els.hop.hidden = false;
    this.els.hop.classList.add('on');

    let i = 0, ketQua = null;

    return new Promise((xong) => {
      const ket = () => {
        this.dangChay = false;
        this._tiep = null; this._chonDang = false;
        this.els.hop.classList.remove('on');
        this.els.hop.hidden = true;
        this.els.chon.innerHTML = '';
        if (G.player) G.player.dangBiKhoa = false;
        if (G.dk && !G.tamDung) G.dk.bat();
        xong(ketQua);
      };

      const buoc = () => {
        if (i >= ds.length) return ket();
        const d = ds[i++];

        if (d.chu !== undefined) {
          this.els.hop.hidden = true;
          this.hienChu(this.thayTen(d.chu)).then(() => { this.els.hop.hidden = false; buoc(); });
          return;
        }

        this.els.chon.innerHTML = '';
        this._chonDang = false;

        if (d.chon) {
          this.els.ten.textContent = '';
          this.els.loi.textContent = 'Bạn chọn:';
          this.els.hd.textContent = '';
          this._chonDang = true;
          this._tiep = null;
          d.chon.forEach((c, k) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'g-chon-nut';
            b.innerHTML = '<b>' + (k + 1) + '.</b> ' + this.thayTen(c.loi);
            b.addEventListener('click', (e) => { e.stopPropagation(); ketQua = c.ma; buoc(); });
            this.els.chon.appendChild(b);
          });
          if (this.els.chon.firstChild) this.els.chon.firstChild.focus();
          return;
        }

        if (d.canh !== undefined) {
          this.els.ten.textContent = '';
          this.els.loi.innerHTML = '<i>' + this.thayTen(d.canh) + '</i>';
          this.els.hd.textContent = '';
        } else {
          this.els.ten.textContent = this.tenHienThi(d.ai);
          this.els.loi.textContent = this.thayTen(d.loi || '');
          this.els.hd.textContent = d.hd ? '(' + this.thayTen(d.hd) + ')' : '';
          if (this.G.audio) this.G.audio.thoai();
        }
        this.els.tiepTuc.hidden = false;
        this._tiep = buoc;
      };

      buoc();
    });
  }

  // Dòng chữ bài học hiện giữa màn hình
  hienChu(s, giay = 3.2) {
    const el = this.els.chu;
    el.textContent = s;
    el.hidden = false;
    el.classList.add('on');
    return new Promise((r) => setTimeout(() => {
      el.classList.remove('on');
      setTimeout(() => { el.hidden = true; r(); }, 400);
    }, giay * 1000));
  }

  // -------------------------------------------------------------------------
  //  BONG BÓNG THOẠI TRÊN ĐẦU NPC (không khoá điều khiển)
  // -------------------------------------------------------------------------
  noiNhanh(npc, cau) {
    if (this.G.ui) this.G.ui.bongNoi(npc, this.thayTen(cau));
  }

  huy() {
    window.removeEventListener('keydown', this._onKey);
  }
}
