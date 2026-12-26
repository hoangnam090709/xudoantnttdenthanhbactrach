// ============================================================================
//  CẶP SÁCH, PHIẾU BÉ NGOAN, TIỀN TIÊU VẶT
// ============================================================================
//  Hai loại tiền (tài liệu mục 4.1):
//    Phiếu Bé Ngoan — đổi ở bàn chị Sổ: vật phẩm đặc biệt, phương tiện
//    Tiền tiêu vặt  — mua đồ ăn, vật phẩm ở quán cổng
//
//  Phiếu GỬI CHỊ SỔ GIỮ HỘ thì không bị trừ khi BỊ TÓM. Đây là "ngân hàng"
//  của game (tài liệu mục 3.6).
// ============================================================================

import { VAT_PHAM, CAP_SACH_TOI_DA, TIEN_ME_CHO } from './noidung/cauhinh.js';

export class CapSach {
  constructor(G) {
    this.G = G;
    this.phieu = 0;              // đang mang theo — BỊ TÓM là mất một nửa
    this.phieuGui = 0;           // gửi chị Sổ giữ hộ — an toàn
    this.tien = TIEN_ME_CHO;
    this.mon = [];               // mã vật phẩm, tối đa CAP_SACH_TOI_DA
    this.danSungNuoc = 0;
    this.oNhanh = ['KHAN_DU_PHONG', 'SUNG_NUOC', 'BONG_BAY', 'XIEN_BAN'];
    this.daMuaOQuan = 0;         // đếm cho danh hiệu Khách Quen
    this.banhMiPateChoVang = 0;
  }

  // -------------------------------------------------------------------------
  //  PHIẾU
  // -------------------------------------------------------------------------
  themPhieu(n) {
    if (n <= 0) return;
    this.phieu += n;
    this._bao('+' + n + ' Phiếu Bé Ngoan');
    this._dongBo();
  }
  truPhieu(n) {
    if (this.phieu < n) return false;
    this.phieu -= n; this._dongBo(); return true;
  }
  get tongPhieu() { return this.phieu + this.phieuGui; }

  matNuaPhieu() {
    const mat = Math.floor(this.phieu / 2);
    this.phieu -= mat;
    this._dongBo();
    return mat;
  }

  guiChiSo(n) {
    n = Math.min(n, this.phieu);
    if (n <= 0) return 0;
    this.phieu -= n; this.phieuGui += n;
    this._bao('Gửi chị Sổ giữ hộ ' + n + ' Phiếu. Bị tóm cũng không mất.');
    this._dongBo();
    return n;
  }
  rutVe(n) {
    n = Math.min(n, this.phieuGui);
    if (n <= 0) return 0;
    this.phieuGui -= n; this.phieu += n;
    this._dongBo();
    return n;
  }

  // -------------------------------------------------------------------------
  //  TIỀN
  // -------------------------------------------------------------------------
  themTien(n) { this.tien += n; this._dongBo(); }
  truTien(n) { if (this.tien < n) return false; this.tien -= n; this._dongBo(); return true; }

  // -------------------------------------------------------------------------
  //  VẬT PHẨM
  // -------------------------------------------------------------------------
  get day() { return this.mon.length >= CAP_SACH_TOI_DA; }
  co(ma) { return this.mon.includes(ma); }
  dem(ma) { return this.mon.filter((m) => m === ma).length; }

  them(ma, n = 1) {
    const vp = VAT_PHAM[ma];
    if (!vp) return false;
    let da = 0;
    for (let i = 0; i < n; i++) {
      if (this.day) break;
      this.mon.push(ma); da++;
    }
    if (ma === 'SUNG_NUOC') this.danSungNuoc += (vp.dan || 10) * n;
    if (da < n) this._bao('Cặp sách đầy rồi (tối đa ' + CAP_SACH_TOI_DA + ' món).');
    else this._bao('Nhận: ' + vp.ten);
    this._dongBo();
    return da > 0;
  }

  // Dùng một món. Món "dùng mãi" thì không mất.
  dung(ma) {
    const vp = VAT_PHAM[ma];
    if (!vp || !this.co(ma)) return false;
    if (vp.mot_lan) {
      const i = this.mon.indexOf(ma);
      this.mon.splice(i, 1);
    }
    this._dongBo();
    return true;
  }

  // -------------------------------------------------------------------------
  //  MUA
  // -------------------------------------------------------------------------
  //  oQuan = true: trả bằng tiền tiêu vặt. false: trả bằng Phiếu ở bàn chị Sổ.
  mua(ma, oQuan) {
    const vp = VAT_PHAM[ma];
    if (!vp) return { ok: false, vi: 'Không có món này.' };
    if (this.day && vp.mot_lan !== false) return { ok: false, vi: 'Cặp sách đầy rồi.' };

    if (oQuan) {
      if (vp.gia_tien === undefined) return { ok: false, vi: 'Món này quán không bán, phải đổi Phiếu ở bàn chị Sổ.' };
      if (!this.truTien(vp.gia_tien)) return { ok: false, vi: 'Không đủ tiền. Còn ' + this.tien + ' nghìn.' };
      this.daMuaOQuan++;
      if (this.G.save) this.G.save.demDanhHieu('KHACH_QUEN', this.daMuaOQuan);
    } else {
      if (vp.gia_phieu === undefined) return { ok: false, vi: 'Món này mua ở quán cổng bằng tiền tiêu vặt.' };
      if (!this.truPhieu(vp.gia_phieu)) return { ok: false, vi: 'Không đủ Phiếu. Đang mang ' + this.phieu + '.' };
    }
    this.them(ma);
    if (this.G.audio) this.G.audio.mua();
    return { ok: true, vi: 'Mua ' + vp.ten + '.' };
  }

  // -------------------------------------------------------------------------
  //  DÙNG VẬT PHẨM THEO Ô NHANH
  // -------------------------------------------------------------------------
  dungONhanh(o) {
    const ma = this.oNhanh[o - 1];
    if (!ma) return;
    this.dungVatPham(ma);
  }

  dungVatPham(ma) {
    const G = this.G;
    const vp = VAT_PHAM[ma];
    if (!vp) return false;
    if (!this.co(ma)) { this._bao('Không có ' + vp.ten + ' trong cặp.'); return false; }
    if (G.player && G.player.khongDungVatPham) { this._bao('Trong nhà thờ thì không dùng vật phẩm.'); return false; }

    switch (ma) {
      case 'KHAN_DU_PHONG':
        return G.wanted.dungKhanDuPhong();

      case 'SUNG_NUOC': {
        if (this.danSungNuoc <= 0) { this._bao('Hết nước rồi.'); return false; }
        this.danSungNuoc--;
        const p = G.player;
        const x = p.x + Math.sin(p.yaw) * 3, z = p.z + Math.cos(p.yaw) * 3;
        G.npc.lamUot(x, z, 3, 10);
        if (G.hieuUng) G.hieuUng.vungNuoc(x, z, 3, 10);
        if (G.audio) G.audio.banNuoc();
        // bắn trúng Huynh trưởng thì +1 sao
        const ht = G.npc.huynhTruongGanNhat(x, z);
        if (ht && Math.hypot(ht.x - x, ht.z - z) < 1.6) G.wanted.baoViPham('BAN_NUOC_TRUNG_TRUONG', ht);
        // tưới cây quanh đài Đức Mẹ cũng được tính là việc tốt
        if (Math.hypot(x + 31, z - 20) < 9 && !G.wanted.viecTotDaLam.has('TUOI_CAY')) G.wanted.lamViecTot('TUOI_CAY');
        G.wanted.dungVatPhamTrongPhaNay = true;
        return true;
      }

      case 'BONG_BAY': {
        this.dung(ma);
        const p = G.player;
        if (G.hieuUng) G.hieuUng.thaBongBay(p.x, p.y, p.z);
        // em Chiên Con đang khóc thì nín ngay; em Ấu Nhi thì quên mách
        let daTang = false;
        for (const n of G.npc.ds) {
          if (n.cach(p) > 6) continue;
          if (n.loai === 'CHIEN_CON' && n.khoc > 0) { n.doHet(); daTang = true; break; }
          if (n.loai === 'AU_NHI' && n.demMach >= 0) { n.tangBongBay(); daTang = true; break; }
        }
        if (!daTang) {
          // không có ai cần thì bóng làm NPC quanh đó nhìn theo 4 giây
          for (const n of G.npc.ds) if (n.cach(p) < 8 && n.dungTai !== undefined) n.dungTai = Math.max(n.dungTai, 4);
          this._bao('Thả bóng bay. Mọi người nhìn theo.');
        }
        G.wanted.dungVatPhamTrongPhaNay = true;
        return true;
      }

      case 'XUC_XICH': {
        this.dung(ma);
        if (G.player) G.player.theLuc = Math.min(G.player.theLucToiDa, G.player.theLuc + G.player.theLucToiDa * 0.3);
        // mời một nhóm bạn để nhờ đánh lạc hướng
        if (G.npc.danhLacHuong(10)) this._bao('Mời cả nhóm một cây xúc xích. Cả nhóm kéo tới vây Huynh trưởng.');
        G.wanted.dungVatPhamTrongPhaNay = true;
        return true;
      }

      case 'TRA_TAC': {
        this.dung(ma);
        const p = G.player;
        p.theLuc = p.theLucToiDa;
        p.khongTutTheLuc = 10;
        this._bao('Trà tắc mát lạnh. Thể lực đầy, 10 giây không tụt.');
        return true;
      }

      case 'KEM_DA': {
        this.dung(ma);
        const p = G.player;
        p.theLuc = Math.min(p.theLucToiDa, p.theLuc + p.theLucToiDa * 0.2);
        if (p.state === 'CHAY') { p.dungHinh = 1; this._bao('Vừa chạy vừa ăn kem: buốt óc, đứng hình 1 giây!'); }
        return true;
      }

      case 'XIEN_BAN': {
        this.dung(ma);
        const p = G.player;
        p.theLuc = Math.min(p.theLucToiDa, p.theLuc + p.theLucToiDa * 0.5);
        this._bao('Ăn xiên bẩn. Hồi 50% thể lực.');
        return true;
      }

      case 'BANH_MI':
      case 'BANH_MI_PATE': {
        this.dung(ma);
        const p = G.player;
        const x = p.x + Math.sin(p.yaw) * 5, z = p.z + Math.cos(p.yaw) * 5;
        const coPate = ma === 'BANH_MI_PATE';
        let duoc = false;
        for (const n of G.npc.ds) {
          if (n.loai !== 'CHO' || n.cach(p) > 24) continue;
          if (n.duBangBanhMi(x, z, n.ma === 'CON_VANG' ? coPate : true)) duoc = true;
        }
        if (coPate) {
          this.banhMiPateChoVang++;
          if (G.save) G.save.demDanhHieu('BAN_CON_VANG', this.banhMiPateChoVang);
        }
        this._bao(duoc ? 'Ném bánh mì. Chó chạy theo rồi!' : (coPate ? 'Ném bánh mì pate.' : 'Con Vàng chê bánh mì không pate.'));
        if (G.quest) G.quest.suKien('NEM_BANH_MI', ma);
        return true;
      }

      case 'TIN_MAT': {
        this.dung(ma);
        if (G.ui) G.ui.batTinMat(60);
        this._bao('Tin mật: vị trí mọi Huynh trưởng hiện trên bản đồ 60 giây.');
        return true;
      }

      case 'DEP_TO_ONG':
        this._bao('Dép tổ ong đang dưới chân rồi. Có sao thì chạy nhanh hơn 25%.');
        return false;

      default:
        return false;
    }
  }

  _bao(s) { if (this.G.ui) this.G.ui.nhacNgan(s); }
  _dongBo() { if (this.G.ui) this.G.ui.capNhatTien(this.phieu, this.phieuGui, this.tien); }

  xuat() {
    return {
      phieuMangTheo: this.phieu, phieuGuiChiSo: this.phieuGui, tien: this.tien,
      capSach: this.mon.slice(), danSungNuoc: this.danSungNuoc,
      daMuaOQuan: this.daMuaOQuan, banhMiPateChoVang: this.banhMiPateChoVang,
    };
  }
  nhap(d) {
    if (!d) return;
    this.phieu = d.phieuMangTheo || 0;
    this.phieuGui = d.phieuGuiChiSo || 0;
    this.tien = d.tien === undefined ? TIEN_ME_CHO : d.tien;
    this.mon = Array.isArray(d.capSach) ? d.capSach.slice(0, CAP_SACH_TOI_DA) : [];
    this.danSungNuoc = d.danSungNuoc || 0;
    this.daMuaOQuan = d.daMuaOQuan || 0;
    this.banhMiPateChoVang = d.banhMiPateChoVang || 0;
    this._dongBo();
  }
}
