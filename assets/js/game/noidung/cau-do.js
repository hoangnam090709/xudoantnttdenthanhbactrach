// ============================================================================
//  CHỦ NHẬT Ở BÁC TRẠCH — NGÂN HÀNG CÂU ĐỐ GIÁO LÝ
// ============================================================================
//  FILE DÀNH CHO HUYNH TRƯỞNG SOẠN. Mỗi buổi game rút 3 câu ngẫu nhiên ở bàn
//  chị Sổ, mỗi câu đúng được 5 Phiếu Bé Ngoan.
//
//  Cách thêm một câu:
//     { hoi: 'Câu hỏi?', chon: ['A', 'B', 'C'], dung: 1, nganh: 'THIEU_NHI' }
//
//     dung  : số thứ tự đáp án đúng, ĐẾM TỪ 0.
//             dung: 0 là đáp án đầu tiên, dung: 1 là đáp án thứ hai...
//     nganh : câu này dành cho ngành nào. Để 'CHUNG' là mọi ngành đều gặp.
//             Dùng được: CHUNG, CHIEN_CON, AU_NHI, THIEU_NHI, NGHIA_SI
//     giai  : (không bắt buộc) một câu giải thích hiện ra sau khi trả lời.
//
//  ⚠️ ĐỐI CHIẾU: tài liệu mục 13 đề nghị Huynh trưởng soạn ngân hàng câu hỏi
//  theo đúng chương trình Giáo lý từng ngành của xứ đoàn. Các câu dưới đây chỉ
//  là câu mẫu để game chạy được ngay — xin thay bằng câu của xứ đoàn.
// ============================================================================

export const CAU_DO = [
  // ---- Bí tích ----
  { hoi: 'Có mấy Bí tích?', chon: ['5', '7', '10'], dung: 1, nganh: 'CHUNG',
    giai: 'Có bảy Bí tích.' },
  { hoi: 'Bí tích nào ta lãnh nhận đầu tiên?', chon: ['Thêm Sức', 'Thánh Thể', 'Rửa Tội'], dung: 2, nganh: 'CHUNG',
    giai: 'Rửa Tội là Bí tích đầu tiên, mở đường cho các Bí tích khác.' },
  { hoi: 'Bí tích Thánh Thể là gì?', chon: ['Mình và Máu Chúa Giêsu', 'Một bữa ăn thường', 'Một lời cầu nguyện'], dung: 0, nganh: 'THIEU_NHI' },

  // ---- Kinh nguyện ----
  { hoi: 'Kinh nào chính Chúa Giêsu dạy các môn đệ?', chon: ['Kinh Kính Mừng', 'Kinh Lạy Cha', 'Kinh Tin Kính'], dung: 1, nganh: 'CHUNG' },
  { hoi: 'Làm Dấu Thánh Giá là nhân danh Ba Đấng nào?', chon: ['Cha, Con và Thánh Thần', 'Cha, Mẹ và Con', 'Chúa, Đức Mẹ và các Thánh'], dung: 0, nganh: 'CHIEN_CON' },
  { hoi: 'Chuỗi Mân Côi có mấy mùa (mầu nhiệm)?', chon: ['3', '4', '5'], dung: 1, nganh: 'NGHIA_SI',
    giai: 'Bốn mùa: Vui, Sáng, Thương, Mừng.' },

  // ---- Mười Điều Răn ----
  { hoi: 'Có mấy Điều Răn Đức Chúa Trời?', chon: ['7', '10', '12'], dung: 1, nganh: 'CHUNG' },
  { hoi: 'Điều Răn thứ bốn dạy ta điều gì?', chon: ['Thảo kính cha mẹ', 'Chớ lấy của người', 'Giữ ngày Chủ Nhật'], dung: 0, nganh: 'AU_NHI' },

  // ---- Chúa Giêsu ----
  { hoi: 'Chúa Giêsu sinh ra ở đâu?', chon: ['Nadarét', 'Bêlem', 'Giêrusalem'], dung: 1, nganh: 'CHIEN_CON' },
  { hoi: 'Chúa Giêsu sống lại vào ngày thứ mấy?', chon: ['Ngày thứ ba', 'Ngày thứ bảy', 'Ngày thứ nhất'], dung: 0, nganh: 'CHUNG' },
  { hoi: 'Mẹ của Chúa Giêsu tên là gì?', chon: ['Maria', 'Anna', 'Matta'], dung: 0, nganh: 'CHIEN_CON' },
  { hoi: 'Thánh Giuse làm nghề gì?', chon: ['Đánh cá', 'Thợ mộc', 'Chăn cừu'], dung: 1, nganh: 'AU_NHI' },

  // ---- Kinh Thánh ----
  { hoi: 'Có mấy sách Tin Mừng?', chon: ['3', '4', '7'], dung: 1, nganh: 'THIEU_NHI',
    giai: 'Bốn sách: Mátthêu, Máccô, Luca và Gioan.' },
  { hoi: 'Ai đã làm phép rửa cho Chúa Giêsu ở sông Giođan?', chon: ['Thánh Phêrô', 'Thánh Gioan Tẩy Giả', 'Thánh Phaolô'], dung: 1, nganh: 'NGHIA_SI' },
  { hoi: 'Chúa Giêsu chọn bao nhiêu Tông Đồ?', chon: ['7', '10', '12'], dung: 2, nganh: 'THIEU_NHI' },

  // ---- Năm Phụng Vụ ----
  { hoi: 'Mùa Vọng có mấy tuần?', chon: ['3 tuần', '4 tuần', '5 tuần'], dung: 1, nganh: 'THIEU_NHI' },
  { hoi: 'Mùa Chay kéo dài bao nhiêu ngày?', chon: ['30 ngày', '40 ngày', '50 ngày'], dung: 1, nganh: 'THIEU_NHI' },
  { hoi: 'Lễ Chúa Thánh Thần Hiện Xuống còn gọi là lễ gì?', chon: ['Lễ Lá', 'Lễ Ngũ Tuần', 'Lễ Tro'], dung: 1, nganh: 'NGHIA_SI' },

  // ---- Chúa Thánh Thần ----
  { hoi: 'Có mấy ơn Chúa Thánh Thần?', chon: ['5', '7', '9'], dung: 1, nganh: 'NGHIA_SI' },

  // ---- Phong trào Thiếu Nhi Thánh Thể ----
  // ⚠️ ĐỐI CHIẾU: xin kiểm tra lại cho khớp tài liệu huấn luyện xứ đoàn đang dùng.
  { hoi: 'Phong trào Thiếu Nhi Thánh Thể có mấy khẩu hiệu (tôn chỉ)?', chon: ['3', '4', '5'], dung: 1, nganh: 'THIEU_NHI',
    giai: 'Bốn tôn chỉ: Cầu nguyện – Rước lễ – Hy sinh – Làm tông đồ.' },
  { hoi: 'Tôn chỉ nào sau đây KHÔNG phải của Thiếu Nhi Thánh Thể?', chon: ['Cầu nguyện', 'Rước lễ', 'Thi đua'], dung: 2, nganh: 'THIEU_NHI' },
  { hoi: 'Bó Hoa Thiêng dùng để làm gì?', chon: ['Ghi lại việc tốt mỗi ngày', 'Trang trí bàn thờ', 'Đổi lấy quà'], dung: 0, nganh: 'AU_NHI' },

  // ---- Việc đạo đức thường ngày ----
  { hoi: 'Trước khi rước lễ, ta phải giữ chay bao lâu?', chon: ['15 phút', '1 giờ', '3 giờ'], dung: 1, nganh: 'NGHIA_SI' },
  { hoi: 'Vào nhà thờ, ta nên làm gì trước tiên?', chon: ['Bái quỳ chào Chúa', 'Tìm chỗ ngồi đẹp', 'Gọi bạn'], dung: 0, nganh: 'CHIEN_CON' },
  { hoi: 'Ngày nào trong tuần người Công Giáo buộc đi dự Thánh lễ?', chon: ['Thứ Bảy', 'Chủ Nhật', 'Thứ Sáu'], dung: 1, nganh: 'CHUNG' },
];

// ---------------------------------------------------------------------------
//  Số câu chị Sổ hỏi mỗi buổi, và số Phiếu mỗi câu đúng.
// ---------------------------------------------------------------------------
export const SO_CAU_MOI_BUOI = 3;
export const PHIEU_MOI_CAU_DUNG = 5;
