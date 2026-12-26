// ============================================================================
//  BỐN NHIỆM VỤ CỐT TRUYỆN VÀ BẢY NHIỆM VỤ PHỤ
// ============================================================================
//  Mỗi nhiệm vụ là một đối tượng dữ liệu cho quest.js chạy. Lời thoại nằm ở
//  noidung/thoai.js, con số cân bằng nằm ở noidung/cauhinh.js.
//
//  Các móc (hook) một nhiệm vụ có thể dùng:
//     chuanBi(G, Q)            — chạy trước cắt cảnh mở đầu
//     sauCatCanh(G, Q)         — chạy sau cắt cảnh mở đầu
//     capNhat(G, Q, dt)        — mỗi khung hình
//     suKien(G, Q, ten, dl)    — khi có sự kiện
//     ketThuc(G, Q)            — trước cắt cảnh kết
//     khiThatBai(G, Q, lyDo)
// ============================================================================

import * as THREE from 'three';
import * as TH from './noidung/thoai.js';
import { taoKhanRoi, taoDuiTrong } from './nhanvat.js';

const d2 = (a, bx, bz) => Math.hypot(a.x - bx, a.z - bz);

// ===========================================================================
//  NHIỆM VỤ 1 — CHIẾN DỊCH GIẢI CỨU KHĂN QUÀNG
// ===========================================================================
const Q1 = {
  id: 'Q1', cotTruyen: true,
  ten: 'Chiến Dịch Giải Cứu Khăn Quàng',
  nguoiGiao: 'TI_SUN', tenNguoiGiao: 'Tí Sún',
  dieuKienMo: [],
  thoiGian: 180,
  khongTinhSao: false,
  catCanhMoDau: TH.Q1_MO_DAU,
  catCanhKet: TH.Q1_KET,
  buoc: [
    { moTa: 'Lách qua cổng, tới sau nhà xứ', loai: 'DEN', mucTieu: 'Z07_NHA_XU', banKinh: 7 },
    { moTa: 'Lấy chiếc thang gỗ (bấm E)', loai: 'NHAT', mucTieu: 'THANG_GO', mocChiDan: 'THANG_GO' },
    { moTa: 'Dựng thang vào hành lang nhà Giáo lý (bấm E)', loai: 'DAT', mucTieu: 'CHO_DUNG_THANG', mocChiDan: 'CHO_DUNG_THANG' },
    { moTa: 'Leo lên mái hiên lấy khăn', loai: 'NHAT', mucTieu: 'KHAN_TI_SUN', mocChiDan: 'KHAN_TREN_MAI' },
    { moTa: 'Vào đúng ô xếp hàng của ngành mình trước khi còi vang', loai: 'HAM',
      mocChiDan: 'HANG_CUA_MINH',
      kiemTra: (G) => {
        const o = G.theGioi.oCuaMinh;
        return !!o && G.player.x > o[0] && G.player.x < o[2] && G.player.z > o[1] && G.player.z < o[3];
      } },
  ],
  thua: ['HET_GIO', 'BI_TOM', { loai: 'NGA', soLan: 3 }],
  thuThachPhu: { moTa: 'Không để NPC nào hiện dấu "!"', hong: 'BI_PHAT_HIEN', thuong: 10, danhHieu: 'BAN_TAY_SACH' },
  thuong: { phieu: 30, moKhoa: ['KHAN_DU_PHONG', 'Q2'], moTaMoKhoa: 'Mở bán Khăn quàng dự phòng ở bàn chị Sổ.' },

  chuanBi(G, Q) {
    // Đầu nhiệm vụ: người chơi chưa có khăn quàng
    G.player.datKhan(false);
    G.gameTime.datKhung('DEN_NHA_THO');
    Q.bien.daBiAnhCoiHoi = false;
    Q.bien.daLayThang = false;
    Q.bien.thangDaDung = false;

    // Chiếc khăn của Tí Sún nằm trên mái hiên
    const m = G.theGioi.moc.KHAN_TREN_MAI;
    const khan = taoKhanRoi(G.kho, G.player.nganh.mau_khan);
    khan.position.set(m[0], G.theGioi.sanCaoNhat(m[0], m[1]) + 0.02, m[1]);
    G.scene.add(khan);
    Q.bien.khan = khan;

    // Điểm tương tác: lấy thang
    G.tuongTac.them({
      ma: 'LAY_THANG', mocTen: 'THANG_GO', r: 2.6, nhan: 'Lấy chiếc thang gỗ',
      dieuKien: () => Q.buocIdx === 1 && !G.player.dangVac,
      khi: () => {
        G.player.vacDo('THANG_GO');
        G.campus.thang.visible = false;
        Q.bien.daLayThang = true;
        G.ui.nhacNgan('Vác thang thì không chạy được, mà còn đi chậm nữa.');
        G.quest.suKien('NHAT', 'THANG_GO');
      },
    });

    // Điểm tương tác: dựng thang
    G.tuongTac.them({
      ma: 'DUNG_THANG', mocTen: 'CHO_DUNG_THANG', r: 3.2, nhan: 'Dựng thang vào hành lang',
      dieuKien: () => G.player.dangVac === 'THANG_GO',
      khi: () => {
        G.player.thoiVac();
        const c = G.theGioi.moc.CHO_DUNG_THANG;
        const t = G.campus.thang;
        t.visible = true;
        t.position.set(c[0] - 0.9, 0.25, c[1]);
        t.rotation.set(0, Math.PI / 2, -0.17);
        Q.bien.thangDaDung = true;
        // bật khả năng leo
        G.player.thang = {
          x: c[0] - 0.9, z: c[1], yaw: Math.PI / 2,
          yChan: 0.25, yTop: 3.52, coNguoiGiu: !!Q.bien.anhCoiGiuThang,
        };
        G.ui.nhacNgan('Thang đã dựng. Lại sát thang rồi bấm E để leo.');
        G.quest.suKien('DAT', 'CHO_DUNG_THANG');
      },
    });

    // Điểm tương tác: leo thang
    G.tuongTac.them({
      ma: 'LEO_THANG', theoHam: () => G.player.thang, r: 2.4, nhan: 'Leo thang (giữ W để lên)',
      dieuKien: () => !!G.player.thang && G.player.state !== 'LEO_TREO' && G.player.y < 1.2,
      khi: () => G.player.batDauLeo(G.player.thang),
    });

    // Điểm tương tác: nhặt khăn trên mái
    G.tuongTac.them({
      ma: 'NHAT_KHAN', mocTen: 'KHAN_TREN_MAI', r: 2.6, nhan: 'Nhặt chiếc khăn',
      dieuKien: () => Q.buocIdx === 3 && G.player.y > 3,
      khi: () => {
        if (Q.bien.khan) { G.scene.remove(Q.bien.khan); Q.bien.khan = null; }
        G.player.datKhan(true);
        G.dialogue.chay(TH.Q1_TREN_MAI);
        G.quest.suKien('NHAT', 'KHAN_TI_SUN');
      },
    });
  },

  sauCatCanh(G, Q) {
    G.player.datViTri(-58, 86, Math.PI / 2);      // vừa phi vào cổng phụ
    G.cam.datNgay(Math.PI / 2, 0.28);
    G.ui.nhacNgan('Còn 3 phút nữa chào cờ. Thang gỗ ở sau nhà xứ.');
  },

  capNhat(G, Q, dt) {
    // Anh Còi hỏi một lần khi đang vác thang
    if (!Q.bien.daBiAnhCoiHoi && G.player.dangVac === 'THANG_GO') {
      const coi = G.npc.tim('HT_COI');
      if (coi && coi.cach(G.player) < 7 && !G.theGioi.biChe(coi.x, coi.y + 1.5, coi.z, G.player.x, G.player.y + 1.2, G.player.z)) {
        Q.bien.daBiAnhCoiHoi = true;
        G.dialogue.chay(TH.Q1_ANH_COI_HOI).then((chon) => {
          if (chon === 'THAT') {
            G.dialogue.chay(TH.Q1_ANH_COI_THAT).then(() => {
              Q.bien.anhCoiGiuThang = true;
              if (G.player.thang) G.player.thang.coNguoiGiu = true;
              // anh dặn dò an toàn mất 15 giây
              Q.conLai -= 15;
              G.ui.nhacNgan('Anh Còi giữ thang: leo nhanh gấp đôi. Nhưng mất 15 giây nghe dặn dò.');
            });
          } else {
            G.dialogue.chay(TH.Q1_ANH_COI_CHONG_CHE).then(() => {
              G.wanted.baoViPham('CHAY_TRONG_HANH_LANG', coi);
            });
          }
        });
      }
    }
    // trên mái thì đi chậm, nhắc một lần
    if (G.player.state === 'THANG_BANG' && !Q.bien.daNhacMai) {
      Q.bien.daNhacMai = true;
      G.ui.nhacNgan('Giữ thăng bằng — đi về phía chiếc khăn.');
    }
  },

  suKien(G, Q, ten) {
    if (ten === 'NGA') {
      G.dialogue.noiNhanh(G.npc.tim('BAC_BAO_VE') || { x: G.player.x, z: G.player.z }, TH.Q1_NGA[0].loi);
    }
  },

  ketThuc(G, Q) {
    G.player.datKhan(true);
    if (Q.bien.khan) { G.scene.remove(Q.bien.khan); Q.bien.khan = null; }
    G.tuongTac.xoaNhom(['LAY_THANG', 'DUNG_THANG', 'LEO_THANG', 'NHAT_KHAN']);
    G.player.thang = null;
  },

  khiThatBai(G, Q, lyDo) {
    G.tuongTac.xoaNhom(['LAY_THANG', 'DUNG_THANG', 'LEO_THANG', 'NHAT_KHAN']);
    if (Q.bien.khan) { G.scene.remove(Q.bien.khan); Q.bien.khan = null; }
    G.player.thang = null;
    G.player.dangVac = null;
    G.campus.thang.visible = true;
    const t = G.theGioi.moc.THANG_GO;
    G.campus.thang.position.set(t[0], 0, t[1]);
    G.campus.thang.rotation.set(0, 0.4, Math.PI / 2 - 0.12);
    if (lyDo === 'HET_GIO') G.wanted.baoViPham('DI_MUON', G.npc.tim('HT_COI'));
  },
};

// ===========================================================================
//  NHIỆM VỤ 2 — ĐIỆP VỤ XÚC XÍCH GIỜ GIẢI LAO
// ===========================================================================
const Q2 = {
  id: 'Q2', cotTruyen: true,
  ten: 'Điệp Vụ Xúc Xích Giờ Giải Lao',
  nguoiGiao: 'TO_TRUONG_NA', tenNguoiGiao: 'Tổ trưởng Na',
  dieuKienMo: ['Q1'],
  thoiGian: 240,
  catCanhMoDau: TH.Q2_MO_DAU,
  catCanhKet: TH.Q2_KET,
  buoc: [
    { moTa: 'Lấy xe đạp mini ở bãi xe (bấm E)', loai: 'NHAT', mucTieu: 'XE_DAP_MINI', mocChiDan: 'XE_DAP_MINI' },
    { moTa: 'Ra cổng phụ', loai: 'DEN', mucTieu: 'Z02_CONG_PHU', banKinh: 4 },
    { moTa: 'Mua 10 xiên cá viên và 5 cốc trà tắc ở quán cô Xúc Xích', loai: 'SU_KIEN', suKien: 'MUA_XONG', mocChiDan: 'Z03_QUAN_CONG' },
    { moTa: 'Mang đồ về cửa lớp Giáo lý', loai: 'DEN', mucTieu: 'CUA_LOP_HOC', banKinh: 3.4 },
    { moTa: 'Giấu đồ trước khi chị Sổ bước vào', loai: 'SU_KIEN', suKien: 'GIAU_XONG' },
  ],
  thua: ['HET_GIO', 'BI_TOM', 'DO_HET_TRA_TAC'],
  thuThachPhu: { moTa: 'Không đổ cốc trà tắc nào và không làm em Chiên Con nào khóc', hong: 'HONG_THU_THACH', thuong: 10 },
  thuong: { phieu: 40, tien: 5, moKhoa: ['XE_DAP_MINI', 'Q3'], moTaMoKhoa: 'Mở khoá Xe đạp mini — từ giờ mượn thoải mái.' },

  chuanBi(G, Q) {
    G.gameTime.datKhung('GIAI_LAO');
    Q.bien.cocDo = 0;
    Q.bien.daMua = false;
    Q.bien.daGapTrum = false;
    Q.bien.daGapChienCon = false;
    Q.bien.phieuThem = 0;

    const xe = G.phuongTien.tim('XE_DAP_MINI');
    if (xe) xe.doNhiemVu = true;

    // Quán: mini-game nhớ đơn hàng
    G.tuongTac.them({
      ma: 'MUA_QUAN_NV', mocTen: 'Z03_QUAN_CONG', r: 4.5, nhan: 'Mua hàng cho tổ',
      dieuKien: () => Q.buocIdx === 2 && !Q.bien.daMua,
      khi: async () => {
        await G.dialogue.chay(TH.Q2_QUAN);
        const ok = await G.ui.mgDonHang({ XIEN: 10, COC: 5 });
        if (!ok) { G.ui.nhacNgan('Cô tính lại từ đầu! Nhớ cho đúng: 10 xiên, 5 cốc.'); return; }
        Q.bien.daMua = true;
        G.inv.themTien(-55 + 60);          // quỹ tổ 60 nghìn, hết 55, thừa 5
        G.ui.nhacNgan('Mua xong. 10 xiên, 5 cốc. Thừa 5 nghìn — của bạn đấy.');
        G.hieuUng.mangDoAn(true);
        G.quest.suKien('MUA_XONG');
      },
    });

    // Cửa lớp: mini-game giấu đồ 20 giây
    G.tuongTac.them({
      ma: 'GIAU_DO', mocTen: 'CUA_LOP_HOC', r: 3.4, nhan: 'Giấu đồ vào cặp',
      dieuKien: () => Q.buocIdx === 4,
      khi: async () => {
        const kq = await G.ui.mgGiauDo(20);
        Q.bien.cocDo += kq.cocDo || 0;
        if (kq.cocDo > 0) G.quest.suKien('HONG_THU_THACH');
        Q.bien.phieuThem = -(Q.bien.cocDo * 5);
        G.hieuUng.mangDoAn(false);
        G.quest.suKien('GIAU_XONG');
      },
    });
  },

  sauCatCanh(G, Q) {
    const m = G.theGioi.moc.CUA_LOP_HOC;
    G.player.datViTri(m[0] - 2.2, m[1], -Math.PI / 2);
    G.cam.datNgay(-Math.PI / 2, 0.28);
    G.ui.nhacNgan('Cổng chính đóng rồi. Lấy xe ở bãi xe, đi cổng phụ.');
  },

  capNhat(G, Q, dt) {
    const p = G.player;

    // cua gấp khi đang chở đồ thì đổ trà tắc
    if (Q.bien.daMua && p.state === 'LAI_XE') {
      const yaw = p.yaw;
      if (Q.bien.yawTruoc !== undefined) {
        let dy = yaw - Q.bien.yawTruoc;
        dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        const toc = Math.abs(dy) / Math.max(dt, 0.001);
        if (toc > 2.6 && p.tocDoThat > 3 && (Q.bien.choDo || 0) <= 0) {
          Q.bien.choDo = 2.5;
          Q.bien.cocDo++;
          Q.bien.phieuThem = -(Q.bien.cocDo * 5);
          G.quest.suKien('HONG_THU_THACH');
          G.ui.nhacNgan('Cua gấp quá — đổ một cốc trà tắc! (' + Q.bien.cocDo + '/5)');
          if (G.audio) G.audio.banNuoc();
          if (Q.bien.cocDo >= 5) G.quest.suKien('DO_HET_TRA_TAC');
        }
      }
      Q.bien.yawTruoc = yaw;
      Q.bien.choDo = Math.max(0, (Q.bien.choDo || 0) - dt);
    }

    // em Chiên Con chặn đầu xe, xin buộc dây giày
    if (!Q.bien.daGapChienCon && Q.buocIdx <= 1) {
      const cc = G.npc.locLoai('CHIEN_CON').find((n) => n.cach(p) < 3.2);
      if (cc) {
        Q.bien.daGapChienCon = true;
        G.dialogue.chay(TH.Q2_CHIEN_CON).then((chon) => {
          if (chon === 'BUOC') {
            Q.conLai -= 5;
            G.wanted.lamViecTot('BUOC_DAY_GIAY');
            G.dialogue.chay(TH.Q2_CHIEN_CON_BUOC);
          } else {
            cc.lamKhoc();
            G.quest.suKien('HONG_THU_THACH');
            G.dialogue.chay(TH.Q2_CHIEN_CON_DI_TIEP);
          }
        });
      }
    }

    // gặp bác Trùm trên đường về
    if (!Q.bien.daGapTrum && Q.bien.daMua) {
      const trum = G.npc.tim('BHG_TRUM');
      if (trum && trum.cach(p) < 6 && p.state !== 'LAI_XE') {
        Q.bien.daGapTrum = true;
        G.dialogue.chay(TH.Q2_BAC_TRUM);
      }
    }
  },

  suKien(G, Q, ten) {
    if (ten === 'LAM_KHOC_CHIEN_CON') G.quest.suKien('HONG_THU_THACH');
  },

  ketThuc(G, Q) {
    G.tuongTac.xoaNhom(['MUA_QUAN_NV', 'GIAU_DO']);
    G.hieuUng.mangDoAn(false);
    const xe = G.phuongTien.tim('XE_DAP_MINI');
    if (xe) xe.doNhiemVu = false;
  },

  khiThatBai(G, Q) {
    G.tuongTac.xoaNhom(['MUA_QUAN_NV', 'GIAU_DO']);
    G.hieuUng.mangDoAn(false);
  },
};

// ===========================================================================
//  NHIỆM VỤ 3 — SỰ CỐ ĐỘI KÈN ĐỒNG
// ===========================================================================
const Q3 = {
  id: 'Q3', cotTruyen: true,
  ten: 'Sự Cố Đội Kèn Đồng',
  nguoiGiao: 'ANH_KEN', tenNguoiGiao: 'Anh Kèn',
  dieuKienMo: ['Q2'],
  thoiGian: 0,
  khongTinhSao: true,                      // nhiệm vụ này người chơi cùng phe Huynh trưởng
  catCanhMoDau: TH.Q3_MO_DAU,
  catCanhKet: TH.Q3_KET,
  buoc: [
    { moTa: 'Lấy xe đẩy thùng loa (bấm E)', loai: 'NHAT', mucTieu: 'XE_LOA', mocChiDan: 'XE_LOA' },
    { moTa: 'Dẫn đoàn ra sân chính, giữ khoảng cách 5–10 m', loai: 'DEN', mucTieu: 'Z04_SAN_CHINH', banKinh: 6 },
    { moTa: 'Tắt nhạc sai và chọn lại bài hành khúc', loai: 'SU_KIEN', suKien: 'LOA_SUA' },
    { moTa: 'Ném bánh mì dụ đàn chó ra khỏi hàng', loai: 'SU_KIEN', suKien: 'CHO_DI_HET' },
    { moTa: 'Thương lượng với nhóm trẻ hàng xóm', loai: 'SU_KIEN', suKien: 'THUONG_LUONG_XONG' },
    { moTa: 'Dẫn đoàn về sân khấu', loai: 'DEN', mucTieu: 'Z10_SAN_KHAU', banKinh: 8 },
  ],
  thua: ['TRANG_NGHIEM_VE_0'],
  thuThachPhu: { moTa: 'Giữ thanh Trang nghiêm trên 80% suốt nhiệm vụ', hong: 'TRANG_NGHIEM_DUOI_80', thuong: 10 },
  thuong: { phieu: 50, moKhoa: ['XE_LOA', 'P_DOI_TRONG', 'Q4'], moTaMoKhoa: 'Mở khoá Xe đẩy thùng loa và nhiệm vụ phụ "Đội Trống Thiếu Một Tay".' },

  chuanBi(G, Q) {
    G.gameTime.datKhung('TU_DO');
    Q.bien.trangNghiem = 100;
    Q.bien.loaNham = false;
    Q.bien.daLoaNham = false;
    Q.bien.choConLai = 3;
    Q.bien.daThuongLuong = false;
    Q.bien.doan = G.hieuUng.taoDoanKen();      // đội kèn trống đi sau
    Q.bien.lo = [
      G.theGioi.moc.Z04_SAN_CHINH, G.theGioi.moc.Z08_DAI_DUC_ME, G.theGioi.moc.Z10_SAN_KHAU,
    ];
    const xe = G.phuongTien.tim('XE_LOA');
    if (xe) xe.doNhiemVu = true;
    G.ui.batThanhTrangNghiem(true);

    // đàn chó chạy rông
    Q.bien.chos = G.hieuUng.thaDanCho(3);
    // nhóm trẻ hàng xóm chặn đường
    Q.bien.co = G.hieuUng.taoThangCo();

    G.tuongTac.them({
      ma: 'SUA_LOA', theoHam: () => {
        const xe2 = G.phuongTien.tim('XE_LOA');
        return xe2 ? { x: xe2.x, z: xe2.z } : null;
      }, r: 3, nhan: 'Tắt nhạc sai, chọn lại bài hành khúc',
      dieuKien: () => Q.bien.loaNham,
      khi: async () => {
        const ok = await G.ui.mgBamNhanh(3, 6, 'Bấm nhanh để tắt loa rồi chọn lại bài hành khúc');
        if (!ok) { G.ui.nhacNgan('Chậm quá, nhạc vẫn đang phát!'); return; }
        Q.bien.loaNham = false;
        G.ui.nhacNgan('Đã chọn lại bài hành khúc. Đội hình thẳng lại rồi.');
        Q.bien.trangNghiem = Math.min(100, Q.bien.trangNghiem + 12);
        G.quest.suKien('LOA_SUA');
      },
    });

    G.tuongTac.them({
      ma: 'MOI_THANG_CO', theoHam: () => Q.bien.co ? { x: Q.bien.co.x, z: Q.bien.co.z } : null,
      r: 4, nhan: 'Nói chuyện với thằng Cò',
      dieuKien: () => Q.buocIdx === 4 && !Q.bien.daThuongLuong,
      khi: async () => {
        const chon = await G.dialogue.chay(TH.Q3_THANG_CO);
        Q.bien.daThuongLuong = true;
        if (chon === 'MOI') {
          await G.dialogue.chay(TH.Q3_MOI);
          Q.bien.trangNghiem = 100;
          Q.bien.phieuThem = 10;
          G.hieuUng.treThanhKhanGia(Q.bien.co);
          G.ui.nhacNgan('Nhóm trẻ thành khán giả cổ vũ. +10 Phiếu.');
        } else {
          const diem = await G.ui.mgNhipDieu(6, chon === 'DA_BONG' ? 2 : 1,
            chon === 'DA_BONG' ? 'Sút ba quả vào khung gạch' : 'Oẳn tù tì ba ván thắng hai');
          if (diem >= 0.5) { G.ui.nhacNgan('Thắng rồi! Nhóm trẻ tránh đường.'); G.hieuUng.treTranhDuong(Q.bien.co); }
          else { Q.bien.trangNghiem -= 12; G.ui.nhacNgan('Thua. Nhóm trẻ còn đứng đó trêu thêm một lúc.'); G.hieuUng.treTranhDuong(Q.bien.co); }
        }
        G.quest.suKien('THUONG_LUONG_XONG');
      },
    });
  },

  sauCatCanh(G, Q) {
    const m = G.theGioi.moc.XE_LOA;
    G.player.datViTri(m[0] + 3, m[1], -Math.PI / 2);
    G.cam.datNgay(-Math.PI / 2, 0.28);
    G.ui.nhacNgan('Lấy xe loa đi trước mở đường. Giữ khoảng cách 5–10 m với hàng đầu.');
  },

  capNhat(G, Q, dt) {
    const p = G.player;
    const doan = Q.bien.doan;
    let tn = Q.bien.trangNghiem;

    // đội kèn đi theo lộ trình, bám sau người chơi
    if (doan) {
      const dich = Q.bien.lo[Math.min(Q.bien.lo.length - 1, Math.max(0, Q.buocIdx - 1))];
      G.hieuUng.capNhatDoanKen(doan, dt, p, dich);
      // khoảng cách 5–10 m: ra ngoài là tụt
      const d = Math.hypot(doan.hangDau.x - p.x, doan.hangDau.z - p.z);
      if (d < 4 || d > 11) tn -= 2 * dt;
    }

    // loa tự phát nhạc thiếu nhi remix một lần
    if (!Q.bien.daLoaNham && Q.buocIdx >= 2 && p.state === 'LAI_XE') {
      Q.bien.daLoaNham = true; Q.bien.loaNham = true;
      if (G.audio) G.audio.loaNhacNham();
      G.dialogue.chay(TH.Q3_LOA_NHAM);
      G.ui.nhacNgan('Loa tự kết nối điện thoại Tí Sún! Lại gần xe bấm E để tắt.');
    }
    if (Q.bien.loaNham) tn -= 10 * dt * 0.35;

    // chó chạy vào hàng
    if (Q.bien.chos) {
      for (const c of Q.bien.chos) {
        if (c.daRa) continue;
        if (doan && Math.hypot(c.x - doan.hangDau.x, c.z - doan.hangDau.z) < 7) tn -= 15 * dt * 0.2;
      }
      const conLai = Q.bien.chos.filter((c) => !c.daRa).length;
      if (conLai !== Q.bien.choConLai) {
        Q.bien.choConLai = conLai;
        G.ui.nhacNgan('Còn ' + conLai + ' con chó trong hàng.');
        if (conLai === 0 && Q.buocIdx === 3) G.quest.suKien('CHO_DI_HET');
      }
    }

    // trẻ con chặn đường
    if (Q.bien.co && !Q.bien.daThuongLuong && doan
      && Math.hypot(Q.bien.co.x - doan.hangDau.x, Q.bien.co.z - doan.hangDau.z) < 9) tn -= 5 * dt * 0.5;

    tn = Math.max(0, Math.min(100, tn));
    if (tn < 80) G.quest.suKien('TRANG_NGHIEM_DUOI_80');
    Q.bien.trangNghiem = tn;
    G.ui.capNhatTrangNghiem(tn);
    if (tn <= 0) G.quest.suKien('TRANG_NGHIEM_VE_0');
  },

  suKien(G, Q, ten, dl) {
    if (ten === 'NEM_BANH_MI' && Q.bien.chos) {
      // con Vàng chỉ chịu bánh mì pate
      const coPate = dl === 'BANH_MI_PATE';
      for (const c of Q.bien.chos) {
        if (c.daRa) continue;
        if (c.laVang && !coPate) continue;
        c.daRa = true;
        G.hieuUng.choChayRa(c);
      }
      if (!coPate && Q.bien.chos.some((c) => c.laVang && !c.daRa)) G.dialogue.chay(TH.Q3_VANG_CHE);
    }
  },

  ketThuc(G, Q) {
    G.ui.batThanhTrangNghiem(false);
    G.tuongTac.xoaNhom(['SUA_LOA', 'MOI_THANG_CO']);
    G.hieuUng.donDoanKen(Q.bien.doan);
    G.hieuUng.donDanCho(Q.bien.chos);
    const xe = G.phuongTien.tim('XE_LOA');
    if (xe) xe.doNhiemVu = false;
    // con Vàng ngồi ngay ngắn ở hàng đầu, mang theo dùi trống
    const vang = G.npc.tim('CON_VANG');
    if (vang) { vang.doNgam = 'DUI_TRONG'; vang.rig.ngam(taoDuiTrong(G.kho)); }
  },

  khiThatBai(G, Q) {
    G.ui.batThanhTrangNghiem(false);
    G.tuongTac.xoaNhom(['SUA_LOA', 'MOI_THANG_CO']);
    G.hieuUng.donDoanKen(Q.bien.doan);
    G.hieuUng.donDanCho(Q.bien.chos);
  },
};

// ===========================================================================
//  NHIỆM VỤ 4 — BÍ MẬT ĐÊM LỬA TRẠI BÁC TRẠCH
// ===========================================================================
const Q4 = {
  id: 'Q4', cotTruyen: true,
  ten: 'Bí Mật Đêm Lửa Trại Bác Trạch',
  nguoiGiao: 'CHI_SO', tenNguoiGiao: 'Chị Sổ',
  dieuKienMo: ['Q3'],
  thoiGian: 0,
  catCanhMoDau: TH.Q4_MO_DAU,
  catCanhKet: TH.Q4_KET,
  buoc: [
    { moTa: 'Cầm đèn pin đi về phía tháp chuông', loai: 'DEN', mucTieu: 'Z09_THAP_CHUONG', banKinh: 7 },
    { moTa: 'Soi đèn đọc mảnh giấy rồi gạt 4 cầu dao đúng thứ tự', loai: 'SU_KIEN', suKien: 'CAU_DAO_XONG', mocChiDan: 'HOP_CAU_DAO' },
    { moTa: 'Chạy về sân khấu kịp tiết mục kết', loai: 'DEN', mucTieu: 'Z10_SAN_KHAU', banKinh: 8 },
  ],
  thua: ['HET_PIN', 'SAI_CAU_DAO'],
  thuThachPhu: { moTa: 'Không để thanh Tim đập đầy lần nào', hong: 'TIM_DAY', thuong: 10 },
  thuong: { phieu: 60, danhHieu: 'DUNG_SI_THAP_CHUONG', moKhoa: ['DEM_TU_DO'], moTaMoKhoa: 'Mở chơi tự do ban đêm.' },

  chuanBi(G, Q) {
    G.gameTime.datBanDem(true);
    G.hieuUng.datBanDem(true);
    G.campus.lua.visible = true;
    Q.bien.pin = 100;
    Q.bien.tim = 0;
    Q.bien.scare = [false, false, false];
    Q.bien.thuTuCauDao = [0, 1, 3, 2].slice();   // cầu dao thứ ba gạt sau cùng
    Q.bien.saiCauDao = 0;
    G.ui.batThanhDem(true);
    G.hieuUng.batDenPin(true);

    // pin dự phòng rải dọc đường
    Q.bien.pins = G.hieuUng.raiPinDuPhong([
      [10, 40], [-6, 26], [-20, 18], [20, 30], [-30, 34],
    ]);

    // ba pha giật mình
    Q.bien.diemScare = [
      { x: 24, z: 62, loai: 0 },       // bụi cây: con Vàng chôn dùi trống
      { x: 41, z: 50, loai: 1 },       // hành lang: bạn trùm ga giường
      { x: -13, z: 15, loai: 2 },      // chân tháp chuông: bác bảo vệ áo mưa
    ];

    G.tuongTac.them({
      ma: 'GAT_CAU_DAO', mocTen: 'HOP_CAU_DAO', r: 2.6, nhan: 'Mở hộp cầu dao',
      dieuKien: () => Q.buocIdx === 1,
      khi: async () => {
        const kq = await G.ui.mgCauDao(Q.bien.thuTuCauDao);
        if (!kq.ok) {
          Q.bien.saiCauDao++;
          G.ui.nhacNgan('Gạt sai rồi. Soi đèn đọc lại mảnh giấy. (' + Q.bien.saiCauDao + '/3)');
          if (G.audio) G.audio.giatMinh();
          if (Q.bien.saiCauDao >= 3) {
            // bác bảo vệ ra gạt hộ, chỉ nhận nửa thưởng
            G.ui.nhacNgan('Bác bảo vệ ra gạt hộ. Chỉ nhận nửa thưởng.');
            Q.bien.phieuThem = -30;
            G.hieuUng.batDen(true);
            G.quest.suKien('CAU_DAO_XONG');
          }
          return;
        }
        if (G.audio) { G.audio.cauDaoGat(); G.audio.denBatSang(); }
        G.hieuUng.batDen(true);
        G.ui.nhacNgan('Điện có rồi! Chạy về sân khấu đi!');
        G.quest.suKien('CAU_DAO_XONG');
      },
    });
  },

  sauCatCanh(G, Q) {
    const m = G.theGioi.moc.Z10_SAN_KHAU;
    G.player.datViTri(m[0] + 9, m[1], Math.PI / 2);
    G.cam.datNgay(Math.PI / 2, 0.22);
    G.ui.nhacNgan('Giữ phím H để ngân nga một bài sinh hoạt cho đỡ sợ. Nhưng hát to quá thì đánh thức con Vàng.');
  },

  capNhat(G, Q, dt) {
    const p = G.player;

    // pin đèn tụt dần
    Q.bien.pin -= dt * 1.5;
    if (Q.bien.pin <= 0) { Q.bien.pin = 0; G.quest.suKien('HET_PIN'); return; }
    G.hieuUng.datSangDenPin(Q.bien.pin / 100);

    // nhặt pin dự phòng
    if (Q.bien.pins) for (const pin of Q.bien.pins) {
      if (pin.daLay) continue;
      if (d2(p, pin.x, pin.z) < 1.8) {
        pin.daLay = true;
        G.hieuUng.anPin(pin);
        Q.bien.pin = Math.min(100, Q.bien.pin + 35);
        G.ui.nhacNgan('Nhặt được pin dự phòng. +35% pin.');
      }
    }

    // ngân nga cho đỡ sợ (giữ H)
    const nganNga = G.dk.phim.has('KeyH') || G.dk.bam.nganNga;
    if (nganNga) {
      Q.bien.tim = Math.max(0, Q.bien.tim - dt * 22);
      Q.bien.hatTo = (Q.bien.hatTo || 0) + dt;
      if (Q.bien.hatTo > 6 && !Q.bien.danhThucVang) {
        Q.bien.danhThucVang = true;
        G.ui.nhacNgan('Hát to quá — đánh thức con Vàng rồi!');
        const v = G.npc.tim('CON_VANG');
        if (v) { v.dich = [p.x, p.z]; v.dungTai = 0; }
      }
    } else {
      Q.bien.hatTo = Math.max(0, (Q.bien.hatTo || 0) - dt * 0.5);
    }

    // ba pha giật mình
    for (let i = 0; i < Q.bien.diemScare.length; i++) {
      const s = Q.bien.diemScare[i];
      if (Q.bien.scare[i]) continue;
      if (d2(p, s.x, s.z) > 6) continue;
      Q.bien.scare[i] = true;
      Q.bien.tim = Math.min(100, Q.bien.tim + 42);
      if (G.audio) G.audio.giatMinh();
      if (G.cam) G.cam.rung = 0.3;
      const thoai = [TH.Q4_BUI_CAY, TH.Q4_HANH_LANG, TH.Q4_THAP_CHUONG][s.loai];
      G.hieuUng.hienBongTrang(s.loai, s.x, s.z);
      G.dialogue.chay(thoai).then(() => G.hieuUng.anBongTrang(s.loai));
    }

    // tim đập: đầy thì tự hét lên và chạy ngược lại 10 m
    Q.bien.tim = Math.max(0, Q.bien.tim - dt * 4);
    if (Q.bien.tim >= 100) {
      Q.bien.tim = 0;
      G.quest.suKien('TIM_DAY');
      G.ui.nhacNgan('AAAA! Bạn hét lên và chạy ngược lại.');
      if (G.audio) G.audio.giatMinh();
      const bx = p.x - Math.sin(p.yaw) * 10, bz = p.z - Math.cos(p.yaw) * 10;
      const [nx, nz] = G.theGioi.giaiVaCham(bx, bz, p.y, p.r);
      p.datViTri(nx, nz, p.yaw + Math.PI);
    }

    G.ui.capNhatThanhDem(Q.bien.pin, Q.bien.tim);
  },

  ketThuc(G, Q) {
    G.ui.batThanhDem(false);
    G.hieuUng.batDenPin(false);
    G.tuongTac.xoaNhom(['GAT_CAU_DAO']);
    if (Q.bien.pins) G.hieuUng.donPin(Q.bien.pins);
    G.hieuUng.anBongTrang(-1);
    // chiếc khăn của Tí Sún phất phơ trên tháp chuông
    G.hieuUng.khanTrenThapChuong(true);
  },

  khiThatBai(G, Q) {
    G.ui.batThanhDem(false);
    G.hieuUng.batDenPin(false);
    G.tuongTac.xoaNhom(['GAT_CAU_DAO']);
    if (Q.bien.pins) G.hieuUng.donPin(Q.bien.pins);
    G.hieuUng.anBongTrang(-1);
    G.gameTime.datBanDem(true);
  },
};

// ===========================================================================
//  BẢY NHIỆM VỤ PHỤ (tài liệu mục 8.1)
// ===========================================================================
const PHU = [
  {
    id: 'P_DEP_TO_ONG', ten: 'Thám Tử Dép Tổ Ong',
    nguoiGiao: 'TI_SUN', tenNguoiGiao: 'Tí Sún', dieuKienMo: ['Q1'],
    moTa: 'Tan lễ, trước cửa có 30 đôi dép tổ ong giống hệt nhau. Tìm đúng đôi của Tí Sún.',
    buoc: [{ moTa: 'Tìm đúng đôi dép của Tí Sún', loai: 'SU_KIEN', suKien: 'TIM_DEP_XONG' }],
    thuong: { phieu: 15 },
    chuanBi(G, Q) {
      G.tuongTac.them({
        ma: 'TIM_DEP', mocTen: 'Z12_NHA_THO', r: 6, nhan: 'Soát đống dép tổ ong',
        dieuKien: () => true,
        khi: async () => {
          const ok = await G.ui.mgChonDep([
            'Quai khắc hai chữ "TS"',
            'Chiếc trái mòn gót',
            'Chiếc phải dính kẹo cao su',
          ]);
          if (!ok) { G.ui.nhacNgan('Không phải đôi này. Đọc lại ba manh mối đi.'); return; }
          G.quest.suKien('TIM_DEP_XONG');
        },
      });
    },
    ketThuc(G) { G.tuongTac.xoaNhom(['TIM_DEP']); },
    khiThatBai(G) { G.tuongTac.xoaNhom(['TIM_DEP']); },
  },
  {
    id: 'P_XE_CAM_TRAI', ten: 'Chuyến Xe Cắm Trại',
    nguoiGiao: 'ANH_COI', tenNguoiGiao: 'Anh Còi', dieuKienMo: ['Q2'],
    moTa: 'Chở lều, cọc, nồi niêu bằng xe lôi ba bánh từ nhà kho ra bãi trại, không làm rơi món nào.',
    thoiGian: 150,
    buoc: [
      { moTa: 'Lấy xe lôi ba bánh', loai: 'NHAT', mucTieu: 'XE_LOI', mocChiDan: 'XE_LOI' },
      { moTa: 'Chở đồ ra khu lửa trại, đi chậm qua gờ giảm tốc', loai: 'DEN', mucTieu: 'LUA_TRAI', banKinh: 5 },
    ],
    thua: ['HET_GIO', 'ROI_HET_DO'],
    thuong: { phieu: 20, moKhoa: ['XE_LOI'], moTaMoKhoa: 'Mở khoá Xe lôi ba bánh.' },
    chuanBi(G, Q) {
      Q.bien.roi = 0;
      const xe = G.phuongTien.tim('XE_LOI');
      if (xe) xe.doNhiemVu = true;
      G.ui.nhacNgan('Chở 6 món. Cua gấp hoặc đi nhanh qua gờ là rơi.');
    },
    capNhat(G, Q, dt) {
      const p = G.player;
      if (p.state !== 'LAI_XE' || !p.xe || p.xe.ma !== 'XE_LOI') return;
      if (Q.bien.yawTruoc !== undefined) {
        let dy = p.yaw - Q.bien.yawTruoc;
        dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        if (Math.abs(dy) / Math.max(dt, 0.001) > 2.2 && p.tocDoThat > 3 && (Q.bien.cho || 0) <= 0) {
          Q.bien.cho = 2.5; Q.bien.roi++;
          G.ui.nhacNgan('Rơi một món! (' + Q.bien.roi + '/6)');
          if (Q.bien.roi >= 6) G.quest.suKien('ROI_HET_DO');
        }
      }
      Q.bien.yawTruoc = p.yaw;
      Q.bien.cho = Math.max(0, (Q.bien.cho || 0) - dt);
      Q.bien.phieuThem = -(Q.bien.roi * 2);
    },
    ketThuc(G) { const xe = G.phuongTien.tim('XE_LOI'); if (xe) xe.doNhiemVu = false; },
  },
  {
    id: 'P_BONG_BAY', ten: 'Giải Cứu Bóng Bay',
    nguoiGiao: 'CHIEN_CON', tenNguoiGiao: 'em Chiên Con', dieuKienMo: [],
    moTa: 'Bóng bay mắc trên cây. Trèo lên hoặc mượn sào của bác bảo vệ.',
    buoc: [{ moTa: 'Lấy bóng bay mắc trên cây xuống', loai: 'SU_KIEN', suKien: 'LAY_BONG_XONG' }],
    thuong: { phieu: 10 },
    chuanBi(G, Q) {
      const m = [27, 72];
      Q.bien.bong = G.hieuUng.bongMacCay(m[0], m[1]);
      G.tuongTac.them({
        ma: 'LAY_BONG', viTri: m, r: 3, nhan: 'Lấy bóng bay xuống',
        dieuKien: () => true,
        khi: async () => {
          const ok = await G.ui.mgBamNhanh(4, 8, 'Bấm nhanh để rung cành cây');
          if (!ok) { G.ui.nhacNgan('Chưa tới. Thử lại hoặc mượn sào bác bảo vệ.'); return; }
          G.hieuUng.donBongMacCay(Q.bien.bong);
          G.wanted.lamViecTot('LAY_BONG_BAY');
          G.quest.suKien('LAY_BONG_XONG');
        },
      });
    },
    ketThuc(G, Q) { G.tuongTac.xoaNhom(['LAY_BONG']); G.hieuUng.donBongMacCay(Q.bien.bong); },
    khiThatBai(G, Q) { G.tuongTac.xoaNhom(['LAY_BONG']); G.hieuUng.donBongMacCay(Q.bien.bong); },
  },
  {
    id: 'P_VUA_DA_CAU', ten: 'Vua Đá Cầu',
    nguoiGiao: 'NGHIA_SI', tenNguoiGiao: 'nhóm Nghĩa Sĩ', dieuKienMo: [],
    moTa: 'Thắng lần lượt 3 anh Nghĩa Sĩ. Bấm đúng nhịp.',
    buoc: [{ moTa: 'Thắng 3 ván đá cầu', loai: 'SU_KIEN', suKien: 'DA_CAU_XONG' }],
    thuong: { phieu: 20, moKhoa: ['NGHIA_SI_DONG_MINH'], moTaMoKhoa: 'Nhóm Nghĩa Sĩ thành đồng minh — nhờ đánh lạc hướng không cần xúc xích.' },
    chuanBi(G, Q) {
      Q.bien.thang = 0;
      G.tuongTac.them({
        ma: 'DA_CAU', mocTen: 'Z04_SAN_CHINH', r: 10, nhan: 'Đá cầu với anh Nghĩa Sĩ',
        dieuKien: () => Q.bien.thang < 3,
        khi: async () => {
          const diem = await G.ui.mgNhipDieu(8, Q.bien.thang + 1, 'Ván ' + (Q.bien.thang + 1) + '/3 — bấm đúng nhịp');
          if (diem >= 0.6) {
            Q.bien.thang++;
            G.ui.nhacNgan('Thắng ván ' + Q.bien.thang + '/3!');
            if (Q.bien.thang >= 3) G.quest.suKien('DA_CAU_XONG');
          } else {
            G.ui.nhacNgan('Thua ván này. Thua thì phải bưng ghế hộ đấy.');
            G.wanted.lamViecTot('BUNG_GHE');
          }
        },
      });
    },
    ketThuc(G) { G.tuongTac.xoaNhom(['DA_CAU']); },
    khiThatBai(G) { G.tuongTac.xoaNhom(['DA_CAU']); },
  },
  {
    id: 'P_NO_XUC_XICH', ten: 'Món Nợ Xúc Xích', lapLai: true,
    nguoiGiao: 'CO_XUC_XICH', tenNguoiGiao: 'cô Xúc Xích', dieuKienMo: [],
    moTa: 'Phụ cô rửa cốc, xâu xiên theo nhịp trong 60 giây.',
    buoc: [{ moTa: 'Phụ cô xâu xiên trong 60 giây', loai: 'SU_KIEN', suKien: 'XAU_XIEN_XONG' }],
    thuong: { phieu: 0 },
    chuanBi(G, Q) {
      G.tuongTac.them({
        ma: 'XAU_XIEN', mocTen: 'Z03_QUAN_CONG', r: 4.5, nhan: 'Phụ cô xâu xiên',
        dieuKien: () => true,
        khi: async () => {
          const diem = await G.ui.mgNhipDieu(16, 2, 'Xâu xiên theo nhịp — càng đúng càng được nhiều');
          const tien = Math.round(5 + diem * 10);
          G.inv.themTien(tien);
          G.ui.nhacNgan('Cô trả ' + tien + ' nghìn. Tay nghề khá đấy!');
          G.quest.suKien('XAU_XIEN_XONG');
        },
      });
    },
    ketThuc(G) { G.tuongTac.xoaNhom(['XAU_XIEN']); },
    khiThatBai(G) { G.tuongTac.xoaNhom(['XAU_XIEN']); },
  },
  {
    id: 'P_DOI_TRONG', ten: 'Đội Trống Thiếu Một Tay',
    nguoiGiao: 'ANH_KEN', tenNguoiGiao: 'Anh Kèn', dieuKienMo: ['Q3'],
    moTa: 'Gõ trống thay một bạn bị ốm. Ba mức độ.',
    buoc: [{ moTa: 'Gõ trống qua cả ba mức độ', loai: 'SU_KIEN', suKien: 'TRONG_XONG' }],
    thuong: { phieu: 25 },
    chuanBi(G, Q) {
      Q.bien.muc = 0;
      G.tuongTac.them({
        ma: 'GO_TRONG', mocTen: 'Z10_SAN_KHAU', r: 9, nhan: 'Gõ trống cùng đội',
        dieuKien: () => Q.bien.muc < 3,
        khi: async () => {
          const diem = await G.ui.mgNhipDieu(10 + Q.bien.muc * 4, Q.bien.muc + 1, 'Mức ' + (Q.bien.muc + 1) + '/3');
          if (diem >= 0.65) {
            Q.bien.muc++;
            G.ui.nhacNgan('Qua mức ' + Q.bien.muc + '/3!');
            if (Q.bien.muc >= 3) G.quest.suKien('TRONG_XONG');
          } else G.ui.nhacNgan('Lệch nhịp rồi. Anh Kèn nhìn bạn bằng ánh mắt 2/4.');
        },
      });
    },
    ketThuc(G) { G.tuongTac.xoaNhom(['GO_TRONG']); },
    khiThatBai(G) { G.tuongTac.xoaNhom(['GO_TRONG']); },
  },
  {
    id: 'P_CHUM_CHIA_KHOA', ten: 'Bác Bảo Vệ Và Chùm Chìa Khoá',
    nguoiGiao: 'BAC_BAO_VE', tenNguoiGiao: 'bác bảo vệ', dieuKienMo: ['Q1'],
    moTa: 'Con Vàng tha mất chùm chìa khoá. Lần theo dấu chân, đổi lấy bằng bánh mì pate.',
    buoc: [
      { moTa: 'Lần theo dấu chân con Vàng', loai: 'DEN', mucTieu: 'TRON_LUM_CAY_TAY', banKinh: 5 },
      { moTa: 'Ném bánh mì pate đổi lấy chùm chìa khoá', loai: 'SU_KIEN', suKien: 'DOI_CHIA_KHOA' },
    ],
    thuong: { phieu: 15, moKhoa: ['BAN_DO_LOI_TAT'], moTaMoKhoa: 'Bác chỉ cho mọi lối tắt trên bản đồ.' },
    chuanBi(G, Q) {
      Q.bien.dauChan = G.hieuUng.veDauChanCho([[-20, 60], [-24, 80], [-26, 98], [-27, 110]]);
      const v = G.npc.tim('CON_VANG');
      if (v) { v.goc = { x: -27, z: 112 }; v.rig.ngam(taoDuiTrong(G.kho)); }
      G.ui.nhacNgan('Cần bánh mì pate — mua ở quán cô Xúc Xích (6 nghìn).');
    },
    capNhat(G, Q) {
      if (Q.buocIdx !== 1) return;
      const v = G.npc.tim('CON_VANG');
      if (v && v.theoMui === null && v.vuiVe) {
        G.wanted.lamViecTot('TRA_XE');
        G.quest.suKien('DOI_CHIA_KHOA');
      }
    },
    suKien(G, Q, ten, dl) {
      if (ten === 'NEM_BANH_MI' && dl === 'BANH_MI_PATE' && Q.buocIdx === 1) {
        G.ui.nhacNgan('Con Vàng nhả chùm chìa khoá ra rồi!');
        G.quest.suKien('DOI_CHIA_KHOA');
      }
    },
    ketThuc(G, Q) { G.hieuUng.donDauChan(Q.bien.dauChan); },
    khiThatBai(G, Q) { G.hieuUng.donDauChan(Q.bien.dauChan); },
  },
];

export function taoDanhSachNhiemVu() {
  return [Q1, Q2, Q3, Q4, ...PHU];
}

export const COT_TRUYEN = ['Q1', 'Q2', 'Q3', 'Q4'];
