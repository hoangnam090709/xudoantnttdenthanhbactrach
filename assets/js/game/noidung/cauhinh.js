// ============================================================================
//  CHỦ NHẬT Ở BÁC TRẠCH — FILE CẤU HÌNH NỘI DUNG
// ============================================================================
//  ĐÂY LÀ FILE DÀNH CHO HUYNH TRƯỞNG SỬA. Không cần biết lập trình.
//  Chỉ sửa phần chữ nằm trong dấu nháy '...' và các con số.
//  Giữ nguyên dấu phẩy, dấu ngoặc và tên các khoá (chữ trước dấu hai chấm).
//
//  Những chỗ có ghi chú  // ⚠️ ĐỐI CHIẾU  là chỗ tài liệu thiết kế (mục 13)
//  đề nghị xứ đoàn kiểm tra lại cho đúng nội quy và đồng phục thật.
// ============================================================================

// ---------------------------------------------------------------------------
// 1. TÊN GAME
// ---------------------------------------------------------------------------
// ⚠️ ĐỐI CHIẾU: nếu xứ đoàn quen gọi "Chúa Nhật" thì sửa cả hai dòng dưới.
export const TEN_GAME = 'Chủ Nhật ở Bác Trạch';
export const TEN_XU_DOAN = 'Xứ đoàn TNTT Giuse Đặng Đình Viên';

// ---------------------------------------------------------------------------
// 2. CÁC NGÀNH VÀ MÀU KHĂN QUÀNG
// ---------------------------------------------------------------------------
// ⚠️ ĐỐI CHIẾU: màu khăn dưới đây theo đồng phục TNTT Việt Nam thường dùng.
// Xin đối chiếu với nội quy và đồng phục thật của xứ đoàn rồi sửa mã màu.
// Mã màu viết kiểu 0x + 6 chữ số hex (giống mã màu web #RRGGBB).
//
//   khau_hieu : ⚠️ ĐỐI CHIẾU — điền đúng khẩu hiệu xứ đoàn đang dùng.
//   choi_duoc : true = người chơi chọn được ngành này khi bắt đầu.
//   the_luc   : sức bền (tài liệu mục 1.1). Thiếu Nhi 100, Nghĩa Sĩ 130.
//   t_lo      : số giây NPC phải nhìn thấy liên tục mới phát hiện.
//   t_lan     : số giây lặn để giảm 1 Sao Kỷ Luật.
//   cham_vac  : vác đồ nặng thì tốc độ còn bao nhiêu phần (0.7 = chậm 30%).
//   chui_duoc : chui lọt hàng rào thưa và gầm sân khấu hay không.

export const NGANH = {
  CHIEN_CON: {
    ten: 'Chiên Con',
    mau_khan: 0xf2a0c0,          // hồng
    ten_mau: 'hồng',
    khau_hieu: 'Ngoan',           // ⚠️ ĐỐI CHIẾU
    choi_duoc: false,             // NPC em nhỏ, người chơi không chọn
    the_luc: 70, t_lo: 2.4, t_lan: 12, cham_vac: 0.55, chui_duoc: true,
    cao: 0.72,                    // tỉ lệ chiều cao so với người lớn
  },
  AU_NHI: {
    ten: 'Ấu Nhi',
    mau_khan: 0x4f9c3f,          // xanh lá
    ten_mau: 'xanh lá',
    khau_hieu: 'Ngoan',           // ⚠️ ĐỐI CHIẾU
    choi_duoc: false,
    the_luc: 85, t_lo: 2.2, t_lan: 13, cham_vac: 0.6, chui_duoc: true,
    cao: 0.82,
  },
  THIEU_NHI: {
    ten: 'Thiếu Nhi',
    mau_khan: 0x2f62b5,          // xanh biển
    ten_mau: 'xanh biển',
    khau_hieu: 'Hy sinh',         // ⚠️ ĐỐI CHIẾU
    choi_duoc: true,
    the_luc: 100, t_lo: 2.0, t_lan: 15, cham_vac: 0.7, chui_duoc: true,
    cao: 0.9,
    // Ưu thế: nhỏ người nên NPC cần 2 giây mới phát hiện; chui lọt gầm sân khấu.
    uu_the: 'Nhỏ người: khó bị phát hiện hơn, chui lọt hàng rào thưa và gầm sân khấu.',
    diem_yeu: 'Thể lực 100. Vác đồ nặng chậm 30%.',
  },
  NGHIA_SI: {
    ten: 'Nghĩa Sĩ',
    mau_khan: 0xe8c22a,          // vàng
    ten_mau: 'vàng',
    khau_hieu: 'Chinh phục',      // ⚠️ ĐỐI CHIẾU
    choi_duoc: true,
    the_luc: 130, t_lo: 1.5, t_lan: 18, cham_vac: 0.85, chui_duoc: false,
    cao: 1.0,
    uu_the: 'Thể lực 130. Vác đồ nặng chỉ chậm 15%.',
    diem_yeu: '"Lớn rồi mà còn nghịch": lặn lâu hơn mới giảm được sao.',
  },
  HUYNH_TRUONG: {
    ten: 'Huynh trưởng',
    mau_khan: 0xc8161d,          // đỏ
    ten_mau: 'đỏ',
    khau_hieu: 'Phụng sự',        // ⚠️ ĐỐI CHIẾU
    choi_duoc: false,
    the_luc: 140, t_lo: 1.5, t_lan: 15, cham_vac: 0.9, chui_duoc: false,
    cao: 1.04,
  },
};

// Thứ tự bốn ô xếp hàng trước cột cờ, từ trái sang (tài liệu mục 6.2).
export const THU_TU_HANG = ['CHIEN_CON', 'AU_NHI', 'THIEU_NHI', 'NGHIA_SI'];

// ---------------------------------------------------------------------------
// 3. TÊN THÁNH CHO NGƯỜI CHƠI CHỌN
// ---------------------------------------------------------------------------
export const TEN_THANH = [
  'Giuse', 'Phêrô', 'Phaolô', 'Gioan', 'Đa Minh', 'Antôn', 'Vinh Sơn', 'Tôma',
  'Maria', 'Têrêsa', 'Anna', 'Cêcilia', 'Lucia', 'Agata', 'Mônica', 'Matta',
];

// ---------------------------------------------------------------------------
// 4. GIỜ SINH HOẠT MỘT BUỔI CHỦ NHẬT
// ---------------------------------------------------------------------------
// ⚠️ ĐỐI CHIẾU: giờ dưới đây chỉ là giờ minh hoạ trong tài liệu (mục 1.3).
// Xin sửa theo lịch sinh hoạt thật của xứ đoàn.
//   gio, phut : mốc bắt đầu khung giờ đó
//   ten       : tên hiện trên đồng hồ trong game
//   luat      : mã luật chơi của khung giờ, dùng trong code (đừng đổi)

export const LICH_CHU_NHAT = [
  { gio: 7, phut: 0, ten: 'Đến nhà thờ', luat: 'DEN_NHA_THO' },
  { gio: 7, phut: 15, ten: 'Chào cờ, điểm danh', luat: 'CHAO_CO' },
  { gio: 7, phut: 30, ten: 'Thánh lễ Thiếu nhi', luat: 'THANH_LE' },
  { gio: 8, phut: 30, ten: 'Học Giáo lý', luat: 'HOC_GIAO_LY' },
  { gio: 9, phut: 15, ten: 'Giải lao', luat: 'GIAI_LAO' },
  { gio: 9, phut: 25, ten: 'Sinh hoạt vòng tròn', luat: 'VONG_TRON' },
  { gio: 10, phut: 15, ten: 'Tan — chơi tự do', luat: 'TU_DO' },
];

// 1 phút thật bằng bao nhiêu phút trong game (tài liệu mục 1.3).
export const PHUT_GAME_MOI_PHUT_THAT = 10;

// Có mặt đủ Thánh lễ được thưởng bao nhiêu Phiếu Bé Ngoan.
export const THUONG_DU_LE = 3;

// ---------------------------------------------------------------------------
// 5. SAO KỶ LUẬT — MỨC CỦA TỪNG VI PHẠM
// ---------------------------------------------------------------------------
// Tài liệu mục 3.1. Sửa con số nếu thấy nặng hoặc nhẹ quá.
export const VI_PHAM = {
  DI_MUON: 1, QUEN_KHAN: 1, QUEN_SO_VIN: 1, CHAY_TRONG_HANH_LANG: 1,
  MUON_XE: 1, BAN_NUOC_TRUNG_TRUONG: 1, BO_CHAY: 1, CHAY_GAN_CA_DOAN: 1,
  NOI_CHUYEN_RIENG: 2, AN_VAT: 2,
  TRON_TIET: 3, BONG_VAO_PHONG_HOI_DONG: 3, LUOT_QUA_BAN_HANH_GIAO: 3,
  BOC_DAU: 4, TREU_CHO: 4,
  BAM_CHUONG: 5, HAT_KARAOKE: 5,
};

// Tên hiển thị khi bị cộng sao, để người chơi hiểu vì sao mình bị.
export const TEN_VI_PHAM = {
  DI_MUON: 'Đi học muộn', QUEN_KHAN: 'Quên khăn quàng', QUEN_SO_VIN: 'Quên sơ vin',
  CHAY_TRONG_HANH_LANG: 'Chạy trong hành lang', MUON_XE: 'Mượn xe không xin phép',
  BAN_NUOC_TRUNG_TRUONG: 'Bắn nước trúng Huynh trưởng', BO_CHAY: 'Bỏ chạy khi đang bị nhắc',
  CHAY_GAN_CA_DOAN: 'Chạy ồn chỗ ca đoàn đang tập',
  NOI_CHUYEN_RIENG: 'Nói chuyện riêng', AN_VAT: 'Ăn quà vặt trong giờ học',
  TRON_TIET: 'Trốn tiết ra cổng', BONG_VAO_PHONG_HOI_DONG: 'Đá bóng vào phòng hội đồng',
  LUOT_QUA_BAN_HANH_GIAO: 'Phóng xe lướt qua mặt Ban Hành Giáo',
  BOC_DAU: 'Bốc đầu xe đạp điện', TREU_CHO: 'Trêu chó làm loạn hàng ngũ',
  BAM_CHUONG: 'Bấm chuông nhà thờ nhầm giờ', HAT_KARAOKE: 'Chiếm micro hát karaoke',
};

// Giây nghỉ sau mỗi lần tăng sao (tài liệu mục 3.2).
export const GIAY_MIEN_CONG = 5;
// Giây lặn ở điểm trốn để giảm 1 sao (tài liệu mục 3.4).
export const GIAY_LAN_DIEM_TRON = 8;
// Bị ghi đủ bao nhiêu dòng trong Sổ điểm danh thì tính như BỊ TÓM.
export const SO_DONG_GHI_SO = 3;
// Đủ bao nhiêu bông là thành một Bó Hoa Thiêng.
export const HOA_MOI_BO = 5;
// Nộp một Bó Hoa Thiêng được bao nhiêu Phiếu.
export const THUONG_BO_HOA = 10;

// ---------------------------------------------------------------------------
// 6. VIỆC TỐT — mỗi việc một bông hoa (tài liệu mục 3.5)
// ---------------------------------------------------------------------------
export const VIEC_TOT = {
  BUNG_GHE: 'Bưng ghế cho ca đoàn',
  XEP_GHE: 'Xếp ghế sau giờ sinh hoạt',
  NHAT_RAC: 'Nhặt rác trên sân',
  QUET_LA: 'Quét lá giúp bác bảo vệ',
  DAT_EM_VE_HANG: 'Dắt em Chiên Con đi lạc về hàng',
  BUOC_DAY_GIAY: 'Buộc dây giày cho em',
  TUOI_CAY: 'Tưới cây quanh đài Đức Mẹ',
  TRA_XE: 'Trả xe đã mượn về đúng chỗ',
  TRA_TIEN_ROI: 'Trả lại tiền rơi cho người đánh mất',
  LAY_BONG_BAY: 'Lấy bóng bay mắc trên cây xuống',
  BAO_QUAT_HONG: 'Báo bác bảo vệ quạt lớp bị hỏng',
};

// ---------------------------------------------------------------------------
// 7. CÂU CHÉP PHẠT (tài liệu mục 3.6)
// ---------------------------------------------------------------------------
export const CAU_CHEP_PHAT = [
  'Em xin hứa không bốc đầu xe đạp điện trong sân Đền Thánh nữa.',
  'Em xin hứa micro phòng âm thanh là để thông báo, không phải để hát karaoke.',
  'Em xin hứa chuông nhà thờ chỉ kêu đúng giờ.',
  'Em xin hứa không đá bóng về phía phòng hội đồng.',
  'Em xin hứa giờ Giáo lý là giờ học, không phải giờ ăn xúc xích.',
  'Em xin hứa súng bắn nước chỉ dùng để tưới cây.',
  'Em xin hứa không rủ con Vàng vào hàng ngũ.',
  'Em xin hứa lần sau không chạy nữa.',
];

// ---------------------------------------------------------------------------
// 8. VẬT PHẨM (tài liệu mục 4.2)
// ---------------------------------------------------------------------------
// gia_phieu : giá tính bằng Phiếu Bé Ngoan (mua ở bàn chị Sổ)
// gia_tien  : giá tính bằng nghìn đồng tiền tiêu vặt (mua ở quán cổng)
// mot_lan   : true = dùng một lần rồi hết
export const VAT_PHAM = {
  DEP_TO_ONG: { ten: 'Dép tổ ong huyền thoại', gia_phieu: 30, mot_lan: false,
    mo_ta: 'Tăng 25% tốc độ chạy khi đang có sao. Tiếng lẹp xẹp to hơn dép thường.' },
  KHAN_DU_PHONG: { ten: 'Khăn quàng dự phòng', gia_phieu: 15, mot_lan: true,
    mo_ta: 'Xóa ngay 1 sao. Cũng cứu được lỗi quên khăn đầu buổi.' },
  SUNG_NUOC: { ten: 'Súng bắn nước', gia_tien: 5, dan: 10, mot_lan: false,
    mo_ta: 'Làm ướt một khoảng sân, NPC chạy qua trượt chân. Bắn trúng Huynh trưởng thì +1 sao.' },
  BONG_BAY: { ten: 'Bóng bay', gia_tien: 2, mot_lan: true,
    mo_ta: 'Thả ra: NPC gần đó nhìn theo 4 giây. Tặng em Chiên Con đang khóc thì em nín ngay.' },
  XIEN_BAN: { ten: 'Xiên bẩn', gia_tien: 3, mot_lan: true, hoi: 0.5,
    mo_ta: 'Hồi 50% Thể lực.' },
  TRA_TAC: { ten: 'Trà chanh, trà tắc', gia_tien: 5, mot_lan: true, hoi: 1,
    mo_ta: 'Hồi đầy Thể lực, không tụt Thể lực trong 10 giây.' },
  XUC_XICH: { ten: 'Xúc xích rán', gia_tien: 4, mot_lan: true, hoi: 0.3,
    mo_ta: 'Hồi 30% Thể lực. Mời một nhóm bạn để nhờ đánh lạc hướng.' },
  KEM_DA: { ten: 'Kem đá', gia_tien: 2, mot_lan: true, hoi: 0.2,
    mo_ta: 'Hồi 20% Thể lực. Vừa chạy vừa ăn thì buốt óc, đứng hình 1 giây.' },
  BANH_MI: { ten: 'Bánh mì', gia_tien: 4, mot_lan: true,
    mo_ta: 'Dụ chó đi theo hoặc đi hướng khác.' },
  BANH_MI_PATE: { ten: 'Bánh mì pate', gia_tien: 6, mot_lan: true,
    mo_ta: 'Dụ được cả con Vàng.' },
  TIN_MAT: { ten: 'Tin mật của cô Xúc Xích', gia_tien: 3, mot_lan: true,
    mo_ta: 'Hiện vị trí mọi Huynh trưởng trên bản đồ trong 60 giây.' },
};

export const CAP_SACH_TOI_DA = 8;   // cặp sách chứa tối đa 8 món
export const TIEN_ME_CHO = 10;      // mẹ cho đầu buổi, nghìn đồng

// ---------------------------------------------------------------------------
// 9. PHƯƠNG TIỆN (tài liệu mục 4.3)
// ---------------------------------------------------------------------------
export const PHUONG_TIEN = {
  XE_DAP_MINI: { ten: 'Xe đạp mini cà tàng', toc_do: 7, mo_boi: 'Q2',
    mo_ta: 'Dễ lái. Đôi lúc tuột xích, bấm nhanh để lắp lại.' },
  XE_DAP_DIEN: { ten: 'Xe đạp điện độ còi ngân', toc_do: 10, gia_phieu: 80,
    mo_ta: 'Bốc đầu được. Còi ngân dài làm NPC quay lại nhìn. Tự đội mũ bảo hiểm.' },
  XE_LOA: { ten: 'Xe đẩy thùng loa kéo', toc_do: 3.5, mo_boi: 'Q3',
    mo_ta: 'Bật nhạc: đoàn sinh xung quanh nhảy theo, che tầm nhìn Huynh trưởng.' },
  XE_LOI: { ten: 'Xe lôi ba bánh cắm trại', toc_do: 5, mo_boi: 'P_XE_CAM_TRAI',
    mo_ta: 'Cua rộng. Chở được 3 bạn hoặc nhiều đồ.' },
};

// ---------------------------------------------------------------------------
// 10. THÔNG SỐ PHÁT HIỆN CỦA NPC (tài liệu mục 5.2)
// ---------------------------------------------------------------------------
export const PHAT_HIEN = {
  HUYNH_TRUONG: {
    tam_nhin: 10, tam_nhin_khi_co_sao: 12, goc_nhin: 90,
    he_so_lo: 1, nghe_dep: 2, ti_le_toc_do: 0.95, giay_mat_dau: 4,
  },
  BAN_HANH_GIAO: {
    tam_nhin: 6, tam_nhin_khi_co_sao: 6, goc_nhin: 120,
    he_so_lo: 0.67, nghe_dep: 2, ti_le_toc_do: 0.6, giay_mat_dau: 6,
    giay_khong_bo_cuoc: 20,
  },
};

// Khoảng cách bị áp sát là BỊ TÓM, mét.
export const CACH_BI_TOM = 1.5;

// ---------------------------------------------------------------------------
// 11. DANH HIỆU (tài liệu mục 9)
// ---------------------------------------------------------------------------
export const DANH_HIEU = {
  BAN_TAY_SACH: { ten: 'Bàn Tay Sạch', dk: 'Hoàn thành một nhiệm vụ cốt truyện mà không dính sao nào' },
  CHAN_DEP_TO_ONG: { ten: 'Chân Dép Tổ Ong', dk: 'Thoát khỏi 3 sao mà không dùng vật phẩm', can: 3 },
  BO_HOA_DAY: { ten: 'Bó Hoa Đầy', dk: 'Nộp 10 Bó Hoa Thiêng', can: 10 },
  CON_NGOAN_BAC_TRUM: { ten: 'Con Ngoan Của Bác Trùm', dk: 'Xuống xe dắt bộ qua mặt bác Trùm 10 lần', can: 10 },
  KHACH_QUEN: { ten: 'Khách Quen Của Cô Xúc Xích', dk: 'Mua 50 món ở quán cổng', can: 50 },
  CHEP_PHAT_PRO: { ten: 'Chép Phạt Chuyên Nghiệp', dk: 'Bị tóm 10 lần — chữ đẹp hẳn lên', can: 10 },
  THAT_THA: { ten: 'Thật Thà Là Cha Quỷ Quái', dk: 'Tự thú 5 lần', can: 5 },
  BAN_CON_VANG: { ten: 'Bạn Của Con Vàng', dk: 'Cho con Vàng ăn 10 cái bánh mì pate', can: 10 },
  GIOI_GIAO_LY: { ten: 'Giỏi Giáo Lý', dk: 'Trả lời đúng 30 câu đố', can: 30 },
  DUNG_SI_THAP_CHUONG: { ten: 'Dũng Sĩ Tháp Chuông', dk: 'Hoàn thành Nhiệm vụ 4' },
  NAM_SAO_VE_NHA: { ten: 'Năm Sao Vẫn Về Nhà', dk: 'Thoát khỏi báo động đỏ 5 sao' },
};

// ---------------------------------------------------------------------------
// 12. SỰ KIỆN "CHA XỨ ĐI NGANG SÂN"
// ---------------------------------------------------------------------------
// ⚠️ ĐỐI CHIẾU: tài liệu mục 13 đề nghị xin ý kiến cha xứ trước khi bật.
// Đặt false là tắt hẳn sự kiện này.
export const BAT_SU_KIEN_CHA_XU = true;

// ---------------------------------------------------------------------------
// 13. ĐỘ KHÓ
// ---------------------------------------------------------------------------
export const DO_KHO = {
  // Nhân với tầm nhìn của NPC. Nhỏ hơn 1 là dễ hơn.
  he_so_tam_nhin: 1,
  // Nhân với thời gian đếm ngược của nhiệm vụ. Lớn hơn 1 là rộng tay hơn.
  he_so_thoi_gian: 1,
};
