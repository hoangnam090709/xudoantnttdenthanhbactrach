// ============================================================================
//  SAO KỶ LUẬT — và Bó Hoa Thiêng, Sổ điểm danh, trạng thái BỊ TÓM
// ============================================================================
//  Tài liệu mục 3. Năm mức sao hiện bằng năm khăn quàng ở góc màn hình.
//
//  Ba luật cốt lõi:
//   1. PHẢI CÓ NGƯỜI THẤY. Vi phạm không ai thấy thì không bị tính.
//   2. NHẢY MỨC. Mỗi vi phạm có một mức; mức cao hơn số sao hiện tại thì
//      nhảy thẳng lên mức đó.
//   3. TÁI PHẠM. Mức bằng hoặc thấp hơn số sao hiện tại thì cộng thêm 1.
// ============================================================================

import {
  VI_PHAM, TEN_VI_PHAM, GIAY_MIEN_CONG, GIAY_LAN_DIEM_TRON,
  SO_DONG_GHI_SO, HOA_MOI_BO, THUONG_BO_HOA, VIEC_TOT,
} from './noidung/cauhinh.js';

export class SaoKyLuat {
  constructor(game) {
    this.G = game;
    this.sao = 0;
    this.anNap = 0;              // giây đã lặn liên tục
    this.mienCong = 0;           // giây nghỉ không bị cộng sao
    this.ghiSo = 0;              // số dòng bị ghi vào Sổ điểm danh
    this.duocThaMotLan = false;  // phần thưởng Bó Hoa Thiêng
    this.hoa = 0;                // bông hoa trong buổi này
    this.boHoaDaNop = 0;
    this.viecTotDaLam = new Set();
    this.lanBiTom = 0;
    this.lanTuThu = 0;
    this.dungVatPhamTrongPhaNay = false;
    this.daLen5Sao = false;
    this.viPhamCuoi = null;
  }

  // -------------------------------------------------------------------------
  //  BÁO VI PHẠM
  // -------------------------------------------------------------------------
  //  loai      : mã trong VI_PHAM
  //  nguoiThay : NPC đã nhìn thấy. Không có thì không tính (luật 1).
  baoViPham(loai, nguoiThay) {
    const G = this.G;
    if (!nguoiThay) return false;
    if (G.quest && G.quest.khongTinhSao) return false;
    if (this.mienCong > 0) return false;

    const muc = VI_PHAM[loai];
    if (!muc) return false;

    // Bó Hoa Thiêng: được tha một lỗi 1 sao
    if (muc === 1 && this.sao === 0 && this.duocThaMotLan) {
      this.duocThaMotLan = false;
      if (G.dialogue) G.dialogue.noiNhanh(nguoiThay, 'Hôm nay em ngoan, anh nhắc thôi nhé.');
      if (G.ui) G.ui.nhacNgan('Bó Hoa Thiêng đã cứu bạn một lần.');
      return false;
    }

    const truoc = this.sao;
    this.sao = Math.min(5, muc > this.sao ? muc : this.sao + 1);
    this.anNap = 0;
    this.mienCong = GIAY_MIEN_CONG;
    this.viPhamCuoi = loai;
    this.dungVatPhamTrongPhaNay = false;

    if (this.sao >= 5) this.daLen5Sao = true;
    if (G.npc) G.npc.capNhatBaoDong(this.sao);
    if (G.ui) {
      G.ui.capNhatSao(this.sao);
      G.ui.baoViPham(TEN_VI_PHAM[loai] || loai, this.sao);
    }
    if (G.audio) { G.audio.coi(); if (this.sao >= 3 && truoc < 3) G.audio.batNhacRuot(this.sao); }
    if (G.quest) G.quest.suKien('BI_PHAT_HIEN', loai);
    if (G.save) G.save.luuNhanh();
    return true;
  }

  // -------------------------------------------------------------------------
  //  MỖI KHUNG HÌNH
  // -------------------------------------------------------------------------
  update(dt) {
    const G = this.G;
    this.mienCong = Math.max(0, this.mienCong - dt);
    if (this.sao === 0) { this.anNap = 0; return; }

    if (G.npc && G.npc.coAiThayNguoiChoi()) { this.anNap = 0; return; }

    this.anNap += dt;
    const oDiemTron = G.theGioi && G.theGioi.oDiemTron
      ? G.theGioi.oDiemTron(G.player.x, G.player.z, G.player.nganh)
      : false;
    const dungTrongHang = this.dangDungTrongHang();
    const can = (oDiemTron || dungTrongHang) ? GIAY_LAN_DIEM_TRON : G.player.nganh.t_lan;
    if (this.anNap >= can) this.giamSao();
  }

  // Đứng nghiêm trong ô xếp hàng của ngành mình cũng là một điểm trốn.
  dangDungTrongHang() {
    const G = this.G;
    if (!G.player || G.player.state === 'CHAY') return false;
    const o = G.theGioi && G.theGioi.oCuaMinh;
    if (!o) return false;
    return G.player.x > o[0] && G.player.x < o[2] && G.player.z > o[1] && G.player.z < o[3];
  }

  // -------------------------------------------------------------------------
  //  GIẢM SAO
  // -------------------------------------------------------------------------
  giamSao(n = 1) {
    const G = this.G;
    const truoc = this.sao;
    this.sao = Math.max(0, this.sao - n);
    this.anNap = 0;
    if (G.npc) G.npc.capNhatBaoDong(this.sao);
    if (G.ui) G.ui.capNhatSao(this.sao);
    if (truoc >= 3 && this.sao < 3) {
      if (G.audio) G.audio.tatNhacRuot();
      // danh hiệu: thoát 3 sao mà không dùng vật phẩm
      if (!this.dungVatPhamTrongPhaNay && G.save) G.save.tangDanhHieu('CHAN_DEP_TO_ONG');
    }
    if (truoc === 5 && this.sao < 5 && G.save) G.save.moDanhHieu('NAM_SAO_VE_NHA');
    return this.sao;
  }

  // -------------------------------------------------------------------------
  //  VIỆC TỐT VÀ BÓ HOA THIÊNG (mục 3.5)
  // -------------------------------------------------------------------------
  lamViecTot(ma) {
    const G = this.G;
    const ten = VIEC_TOT[ma] || 'việc tốt';
    this.viecTotDaLam.add(ma);
    this.hoa++;
    if (G.inv) G.inv.themPhieu(2);
    this.giamSao();
    if (G.ui) {
      G.ui.capNhatHoa(this.hoa);
      G.ui.nhacNgan('Việc tốt: ' + ten + '. +1 bông hoa, +2 Phiếu, giảm 1 sao.');
    }
    if (G.audio) G.audio.viecTot();
    if (this.hoa >= HOA_MOI_BO && G.ui) G.ui.nhacNgan('Đủ 5 bông! Mang Bó Hoa Thiêng nộp cho chị Sổ đi.');
    if (G.quest) G.quest.suKien('VIEC_TOT', ma);
    if (G.save) G.save.luuNhanh();
    return ten;
  }

  coBoHoaDayDu() { return this.hoa >= HOA_MOI_BO; }

  nopBoHoa() {
    const G = this.G;
    if (this.hoa < HOA_MOI_BO) return false;
    this.hoa -= HOA_MOI_BO;
    this.boHoaDaNop++;
    this.duocThaMotLan = true;
    if (G.inv) G.inv.themPhieu(THUONG_BO_HOA);
    if (G.ui) {
      G.ui.capNhatHoa(this.hoa);
      G.ui.nhacNgan('Nộp Bó Hoa Thiêng: +' + THUONG_BO_HOA + ' Phiếu. Huynh trưởng sẽ bỏ qua lỗi nhỏ kế tiếp.');
    }
    if (G.save) { G.save.demDanhHieu('BO_HOA_DAY', this.boHoaDaNop); G.save.luuNhanh(); }
    return true;
  }

  // -------------------------------------------------------------------------
  //  KHĂN DỰ PHÒNG / TỰ THÚ / BỊ NHẮC
  // -------------------------------------------------------------------------
  dungKhanDuPhong() {
    const G = this.G;
    if (!G.inv || !G.inv.dung('KHAN_DU_PHONG')) return false;
    this.dungVatPhamTrongPhaNay = true;
    if (!G.player.deoKhan) G.player.datKhan(true);
    this.giamSao();
    if (G.ui) G.ui.nhacNgan('Thắt khăn dự phòng. Giảm 1 sao.');
    return true;
  }

  // Tự đến gặp Huynh trưởng xin lỗi khi đang ở 1–2 sao.
  tuThu(nguoi) {
    const G = this.G;
    if (this.sao === 0 || this.sao > 2) return false;
    this.sao = 0; this.anNap = 0;
    this.lanTuThu++;
    if (G.npc) G.npc.capNhatBaoDong(0);
    if (G.ui) { G.ui.capNhatSao(0); G.ui.nhacNgan('Bạn tự thú. Không bị ghi sổ. Nghe một câu dặn dò là xong.'); }
    if (G.dialogue && nguoi) G.dialogue.noiNhanh(nguoi, 'Biết nhận là tốt. Lần sau nhớ nhé.');
    if (G.save) { G.save.demDanhHieu('THAT_THA', this.lanTuThu); G.save.luuNhanh(); }
    return true;
  }

  // Đứng lại nghe nhắc nhở ở 1–2 sao: về 0 sao nhưng bị ghi một dòng.
  nhacNho(nguoi) {
    const G = this.G;
    this.sao = 0; this.anNap = 0;
    this.ghiSo++;
    if (G.npc) G.npc.capNhatBaoDong(0);
    if (G.ui) {
      G.ui.capNhatSao(0);
      G.ui.capNhatGhiSo(this.ghiSo);
      G.ui.nhacNgan('Bị ghi một dòng vào Sổ điểm danh (' + this.ghiSo + '/' + SO_DONG_GHI_SO + ').');
    }
    if (this.ghiSo >= SO_DONG_GHI_SO) {
      if (G.ui) G.ui.nhacNgan('Đủ ' + SO_DONG_GHI_SO + ' dòng. Chị Sổ mời phụ huynh...');
      this.biTom('ghi sổ');
      return;
    }
    if (G.save) G.save.luuNhanh();
  }

  // -------------------------------------------------------------------------
  //  BỊ TÓM (mục 3.6)
  // -------------------------------------------------------------------------
  biTom(lyDo = '') {
    const G = this.G;
    if (G.player.state === 'BI_TOM') return;
    this.lanBiTom++;
    this.sao = 0; this.ghiSo = 0; this.anNap = 0;
    const mat = G.inv ? G.inv.matNuaPhieu() : 0;

    G.player.doiState('BI_TOM');
    if (G.npc) G.npc.capNhatBaoDong(0);
    if (G.audio) { G.audio.tatNhacRuot(); G.audio.biTom(); }
    if (G.cam) G.cam.rung = 0.5;
    if (G.ui) { G.ui.capNhatSao(0); G.ui.capNhatGhiSo(0); }
    if (G.save) { G.save.demDanhHieu('CHEP_PHAT_PRO', this.lanBiTom); }

    const xong = () => {
      G.player.doiState('DUNG_YEN');
      const m = G.theGioi.moc.Z05_NHA_GIAO_LY;
      G.player.datViTri(m[0], m[1], Math.PI);
      if (G.cam) G.cam.datNgay(Math.PI, 0.28);
      if (G.quest) G.quest.suKien('BI_TOM', lyDo);
      if (G.save) G.save.luuNhanh();
    };

    if (G.ui && G.ui.manHinhBiTom) G.ui.manHinhBiTom(mat).then(xong);
    else xong();
  }

  // -------------------------------------------------------------------------
  //  SANG BUỔI MỚI: xoá sổ, xoá hoa
  // -------------------------------------------------------------------------
  buoiMoi() {
    this.ghiSo = 0; this.hoa = 0; this.sao = 0; this.anNap = 0;
    this.viecTotDaLam.clear();
    const G = this.G;
    if (G.ui) { G.ui.capNhatSao(0); G.ui.capNhatGhiSo(0); G.ui.capNhatHoa(0); }
  }

  // Dữ liệu để lưu
  xuat() {
    return { boHoaDaNop: this.boHoaDaNop, lanBiTom: this.lanBiTom, lanTuThu: this.lanTuThu };
  }
  nhap(d) {
    if (!d) return;
    this.boHoaDaNop = d.boHoaDaNop || 0;
    this.lanBiTom = d.lanBiTom || 0;
    this.lanTuThu = d.lanTuThu || 0;
  }
}
