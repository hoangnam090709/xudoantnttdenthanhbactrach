// ============================================================================
//  HỆ THỐNG NHIỆM VỤ
// ============================================================================
//    KHOA ─đủ điều kiện→ SAN_SANG ─nói với người giao→ DANG_LAM
//                           ↑                             │
//                           │          xong hết các bước ─┼→ HOAN_THANH
//                           └── chơi lại ── THAT_BAI ←─────┘
//
//  Mỗi nhiệm vụ là một đối tượng dữ liệu (xem quests.js). Thêm nhiệm vụ mới
//  không cần sửa file này.
//
//  Kiểu bước:
//    DEN      — tới gần một mốc (mucTieu = tên mốc, banKinh mét)
//    NHAT     — nhận sự kiện 'NHAT' với mucTieu khớp
//    DAT      — nhận sự kiện 'DAT' với mucTieu khớp
//    SU_KIEN  — nhận một sự kiện tên bất kỳ (mucTieu bỏ trống hoặc khớp)
//    HAM      — tự kiểm tra bằng hàm kiemTra(G) mỗi khung hình
// ============================================================================

import { DO_KHO } from './noidung/cauhinh.js';

export class QuanLyNhiemVu {
  constructor(G) {
    this.G = G;
    this.dsNV = new Map();        // id -> định nghĩa
    this.hienTai = null;
    this.buocIdx = 0;
    this.conLai = 0;
    this.dem = {};
    this.bien = {};               // biến riêng của nhiệm vụ đang chạy
    this.dinhChi = false;
  }

  dangKy(ds) { for (const q of ds) this.dsNV.set(q.id, q); }
  lay(id) { return this.dsNV.get(id) || null; }

  get khongTinhSao() { return this.hienTai ? !!this.hienTai.khongTinhSao : false; }
  dangLam(id) { return !!this.hienTai && this.hienTai.id === id; }

  // -------------------------------------------------------------------------
  //  ĐIỀU KIỆN MỞ
  // -------------------------------------------------------------------------
  moDuoc(q) {
    const S = this.G.save;
    if (!q) return false;
    if (S && S.daXong(q.id) && !q.lapLai) return false;
    for (const dk of (q.dieuKienMo || [])) {
      if (!S) return false;
      if (!S.daXong(dk) && !S.daMoKhoa(dk)) return false;
    }
    if (q.dieuKienKhac && !q.dieuKienKhac(this.G)) return false;
    return true;
  }

  // Nhiệm vụ nào đang sẵn sàng ở chỗ người giao này?
  sanSangCuaNguoi(maNguoi) {
    for (const q of this.dsNV.values()) {
      if (q.nguoiGiao === maNguoi && this.moDuoc(q)) return q;
    }
    return null;
  }

  dsSanSang() {
    const out = [];
    for (const q of this.dsNV.values()) if (this.moDuoc(q)) out.push(q);
    return out;
  }

  // -------------------------------------------------------------------------
  //  BẮT ĐẦU
  // -------------------------------------------------------------------------
  async batDau(idHoacQ) {
    const G = this.G;
    const q = typeof idHoacQ === 'string' ? this.lay(idHoacQ) : idHoacQ;
    if (!q || this.hienTai) return false;

    this.hienTai = q;
    this.buocIdx = 0;
    this.dem = {};
    this.bien = {};
    this.conLai = q.thoiGian ? q.thoiGian * DO_KHO.he_so_thoi_gian : 0;
    if (G.save) G.save.luuDiemNhiemVu();

    if (G.ui) G.ui.moNhiemVu(q.ten);
    if (q.chuanBi) await q.chuanBi(G, this);
    if (q.catCanhMoDau && G.dialogue) await G.dialogue.chay(q.catCanhMoDau);
    if (q.sauCatCanh) await q.sauCatCanh(G, this);

    this.capNhatMucTieu();
    if (G.audio) G.audio.khoiDong();
    return true;
  }

  capNhatMucTieu() {
    const G = this.G;
    const q = this.hienTai;
    if (!q) { if (G.ui) G.ui.capNhatMucTieu(null); return; }
    const b = q.buoc[this.buocIdx];
    if (!b) return;
    if (G.ui) {
      G.ui.capNhatMucTieu(b.moTa, this.buocIdx + 1, q.buoc.length);
      const m = b.mocChiDan || (b.loai === 'DEN' ? b.mucTieu : null);
      G.ui.datMocChiDan(m && G.theGioi.moc[m] ? G.theGioi.moc[m] : null);
    }
  }

  // -------------------------------------------------------------------------
  //  MỖI KHUNG HÌNH
  // -------------------------------------------------------------------------
  update(dt) {
    const G = this.G;
    const q = this.hienTai;
    if (!q || this.dinhChi) return;
    if (G.dialogue && G.dialogue.dangChay) return;

    // đồng hồ đếm ngược
    if (q.thoiGian) {
      this.conLai -= dt;
      if (G.ui) G.ui.dongHoNguoc(Math.max(0, this.conLai));
      if (this.conLai <= 0) { this.suKien('HET_GIO'); return; }
    }

    // logic riêng của nhiệm vụ
    if (q.capNhat) q.capNhat(G, this, dt);
    if (!this.hienTai) return;

    // bước kiểu DEN / HAM tự kiểm tra
    const b = q.buoc[this.buocIdx];
    if (!b) return;
    if (b.loai === 'DEN') {
      const m = G.theGioi.moc[b.mucTieu];
      if (m) {
        const d = Math.hypot(G.player.x - m[0], G.player.z - m[1]);
        if (d < (b.banKinh || 2.6)) this.xongBuoc();
      }
    } else if (b.loai === 'HAM' && b.kiemTra && b.kiemTra(G, this)) {
      this.xongBuoc();
    }
  }

  xongBuoc() {
    const G = this.G;
    const q = this.hienTai;
    if (!q) return;
    const b = q.buoc[this.buocIdx];
    if (b && b.khiXong) b.khiXong(G, this);
    this.buocIdx++;
    if (G.audio) G.audio.viecTot();
    if (this.buocIdx >= q.buoc.length) this.hoanThanh();
    else this.capNhatMucTieu();
  }

  // -------------------------------------------------------------------------
  //  SỰ KIỆN TỪ CÁC HỆ THỐNG KHÁC
  // -------------------------------------------------------------------------
  suKien(ten, duLieu) {
    const q = this.hienTai;
    if (!q) return;
    this.dem[ten] = (this.dem[ten] || 0) + 1;

    // điều kiện thua
    for (const dk of (q.thua || [])) {
      const loai = dk.loai || dk;
      const soLan = dk.soLan || 1;
      if (loai === ten && this.dem[ten] >= soLan) { this.thatBai(ten); return; }
    }

    // nhiệm vụ tự xử lý sự kiện
    if (q.suKien) q.suKien(this.G, this, ten, duLieu);
    if (!this.hienTai) return;

    // bước hiện tại
    const b = q.buoc[this.buocIdx];
    if (!b) return;
    const khop = (b.loai === ten || (b.loai === 'SU_KIEN' && b.suKien === ten));
    if (khop && (b.mucTieu === undefined || b.mucTieu === duLieu)) this.xongBuoc();
  }

  // -------------------------------------------------------------------------
  //  KẾT THÚC
  // -------------------------------------------------------------------------
  async hoanThanh() {
    const G = this.G;
    const q = this.hienTai;
    if (!q) return;
    this.hienTai = null;
    if (G.ui) { G.ui.capNhatMucTieu(null); G.ui.datMocChiDan(null); G.ui.dongHoNguoc(null); }

    let phieu = (q.thuong && q.thuong.phieu) || 0;
    let themMoTa = '';
    if (q.thuThachPhu && !this.dem[q.thuThachPhu.hong]) {
      phieu += q.thuThachPhu.thuong;
      themMoTa = 'Hoàn thành thử thách phụ: ' + q.thuThachPhu.moTa + ' (+' + q.thuThachPhu.thuong + ' Phiếu)';
      if (q.thuThachPhu.danhHieu && G.save) G.save.moDanhHieu(q.thuThachPhu.danhHieu);
    }
    // thưởng cộng thêm do nhiệm vụ tự tính (ví dụ trừ Phiếu mỗi cốc trà tắc đổ)
    if (this.bien.phieuThem) phieu += this.bien.phieuThem;
    phieu = Math.max(0, phieu);

    if (q.ketThuc) await q.ketThuc(G, this);
    if (q.catCanhKet && G.dialogue) await G.dialogue.chay(q.catCanhKet);

    if (G.inv) {
      G.inv.themPhieu(phieu);
      if (q.thuong && q.thuong.tien) G.inv.themTien(q.thuong.tien);
    }
    if (G.save) {
      G.save.xongNhiemVu(q.id);
      for (const ma of ((q.thuong && q.thuong.moKhoa) || [])) G.save.moKhoa(ma);
      if (q.thuong && q.thuong.danhHieu) G.save.moDanhHieu(q.thuong.danhHieu);
      // danh hiệu Bàn Tay Sạch: xong nhiệm vụ cốt truyện mà không dính sao nào
      if (q.cotTruyen && !this.dem['BI_PHAT_HIEN']) G.save.moDanhHieu('BAN_TAY_SACH');
      G.save.luu();
    }
    if (G.audio) G.audio.thuong();
    if (G.ui) G.ui.xongNhiemVu(q.ten, phieu, themMoTa, (q.thuong && q.thuong.moTaMoKhoa) || '');
    this.bien = {};
  }

  async thatBai(lyDo) {
    const G = this.G;
    const q = this.hienTai;
    if (!q) return;
    this.hienTai = null;
    if (G.ui) { G.ui.capNhatMucTieu(null); G.ui.datMocChiDan(null); G.ui.dongHoNguoc(null); }
    if (q.khiThatBai) await q.khiThatBai(G, this, lyDo);

    const vi = {
      HET_GIO: 'Hết giờ rồi!',
      BI_TOM: 'Bị tóm giữa đường.',
      NGA: 'Ngã nhiều quá.',
      DO_HET_TRA_TAC: 'Đổ hết cả 5 cốc trà tắc.',
      TRANG_NGHIEM_VE_0: 'Đội hình vỡ, kèn thổi lệch tông.',
      HET_PIN: 'Hết pin đèn giữa đường.',
      SAI_CAU_DAO: 'Gạt sai cầu dao ba lần.',
    }[lyDo] || 'Nhiệm vụ thất bại.';

    if (G.ui) {
      await G.ui.manThatBai(q.ten, vi);
    }
    if (G.save) G.save.taiDiemNhiemVu();
    this.bien = {};
    // cho chơi lại ngay từ điểm lưu
    if (G.ui) G.ui.nhacNgan('Thử lại nhé. Nhiệm vụ đang chờ ở chỗ ' + (q.tenNguoiGiao || 'người giao') + '.');
  }

  // Bỏ nhiệm vụ đang làm (người chơi chủ động)
  bo() {
    if (!this.hienTai) return;
    const G = this.G;
    this.hienTai = null;
    this.bien = {};
    if (G.ui) { G.ui.capNhatMucTieu(null); G.ui.datMocChiDan(null); G.ui.dongHoNguoc(null); }
  }
}
