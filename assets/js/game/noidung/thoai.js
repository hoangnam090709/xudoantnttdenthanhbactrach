// ============================================================================
//  CHỦ NHẬT Ở BÁC TRẠCH — TOÀN BỘ LỜI THOẠI
// ============================================================================
//  FILE DÀNH CHO HUYNH TRƯỞNG SỬA. Sửa chữ là đổi được lời thoại trong game,
//  không cần sửa code.
//
//  Cách viết một dòng thoại:
//     { ai: 'TI_SUN', loi: 'Câu nói ở đây.' }
//  Thêm  hd: 'chữ in nghiêng'  để mô tả hành động kèm theo.
//     { ai: 'TI_SUN', loi: 'Gọi tao là gì nào?', hd: 'rút khăn ra vẫy vẫy' }
//  Dòng chỉ có mô tả cảnh, không ai nói:
//     { canh: 'Một cơn gió thổi qua.' }
//  Dòng chữ bài học hiện giữa màn hình:
//     { chu: 'Bài học hôm nay: soạn đồng phục từ tối thứ Bảy.' }
//  Dòng cho người chơi chọn:
//     { chon: [ { loi: 'Nói thật', ma: 'THAT' }, { loi: 'Chống chế', ma: 'CHONG_CHE' } ] }
//
//  Mã nhân vật dùng được: NGUOI_CHOI, TI_SUN, ANH_COI, CHI_SO, ANH_KEN,
//  BAC_TRUM, BAC_BAO_VE, CO_XUC_XICH, TO_TRUONG_NA, THANG_CO, CON_VANG,
//  CHIEN_CON, AU_NHI, NGHIA_SI, BAN_CUNG_LOP, CA_TO, BONG_TRANG.
//  Dùng {ten} để game tự thay bằng tên người chơi,
//       {tenthanh} thay bằng tên thánh, {nganh} thay bằng tên ngành.
// ============================================================================

// ---------------------------------------------------------------------------
//  TÊN HIỂN THỊ CỦA NHÂN VẬT
// ---------------------------------------------------------------------------
export const TEN_NHAN_VAT = {
  NGUOI_CHOI: '{ten}',
  TI_SUN: 'Tí Sún',
  ANH_COI: 'Anh Còi',
  CHI_SO: 'Chị Sổ',
  ANH_KEN: 'Anh Kèn',
  BAC_TRUM: 'Bác Trùm',
  BAC_BAO_VE: 'Bác bảo vệ',
  CO_XUC_XICH: 'Cô Xúc Xích',
  TO_TRUONG_NA: 'Tổ trưởng Na',
  THANG_CO: 'Thằng Cò',
  CON_VANG: 'Con Vàng',
  CHIEN_CON: 'Em Chiên Con',
  AU_NHI: 'Em Ấu Nhi',
  NGHIA_SI: 'Anh Nghĩa Sĩ',
  BAN_CUNG_LOP: 'Bạn cùng lớp',
  CA_TO: 'Cả tổ',
  HUYNH_TRUONG: 'Huynh trưởng',
};

// ---------------------------------------------------------------------------
//  NHIỆM VỤ 1 — CHIẾN DỊCH GIẢI CỨU KHĂN QUÀNG
// ---------------------------------------------------------------------------
export const Q1_MO_DAU = [
  { canh: 'Sáng Chủ Nhật, sân Đền Thánh đông nghịt. Bạn phi vào cổng phụ, thở hồng hộc, tay sờ lên cổ: trống trơn.' },
  { ai: 'NGUOI_CHOI', loi: 'Chết rồi... khăn quàng tao để trên nóc tủ lạnh!' },
  { ai: 'TI_SUN', loi: 'Bình tĩnh. Mẹ tao bắt tao mang hẳn hai cái. Gọi tao là gì nào?', hd: 'rút chiếc khăn dự phòng ra, vẫy vẫy' },
  { ai: 'NGUOI_CHOI', loi: 'Ân nhân!' },
  { canh: 'Một cơn gió thổi qua. Chiếc khăn tuột khỏi tay, bay vèo lên mái hiên nhà Giáo lý.' },
  { ai: 'TI_SUN', loi: '...Gọi lại đi.' },
  { ai: 'NGUOI_CHOI', loi: 'Mày cầm khăn kiểu gì đấy?!' },
  { ai: 'TI_SUN', loi: 'Kiểu của người có lòng tốt. Còn 3 phút nữa chào cờ. Mày leo giỏi, mày lên. Mà nhớ lấy bằng được, mẹ tao tối nào cũng đếm khăn đấy.' },
];

export const Q1_ANH_COI_HOI = [
  { ai: 'ANH_COI', loi: 'Em vác thang đi đâu đấy?' },
  { chon: [
    { loi: 'Dạ khăn của bạn em bay lên mái hiên, em lấy thang lên lấy ạ.', ma: 'THAT' },
    { loi: 'Dạ em... tập thể dục ạ!', ma: 'CHONG_CHE' },
  ] },
];
export const Q1_ANH_COI_THAT = [
  { ai: 'ANH_COI', loi: 'Thế à? Để anh giữ thang cho. Leo thì bám ba điểm, mắt nhìn tay, chân không được...', hd: 'dặn dò an toàn rất lâu' },
  { canh: 'Thang được giữ chắc nên leo nhanh gấp đôi. Nhưng mất 15 giây nghe dặn dò.' },
];
export const Q1_ANH_COI_CHONG_CHE = [
  { ai: 'ANH_COI', loi: 'Tập thể dục bằng thang à?' },
];
export const Q1_TREN_MAI = [
  { ai: 'NGUOI_CHOI', loi: 'Từ trên này mới thấy sân nhà thờ mình rộng thật. Và thằng Tí Sún đang ăn vụng bim bim.' },
];
export const Q1_NGA = [
  { ai: 'BAC_BAO_VE', loi: 'Bác quét cả buổi sáng đấy.', hd: 'nhìn đống lá vừa quét bị rơi trúng' },
];
export const Q1_KET = [
  { canh: 'Còi tập trung vang lên. Bạn trượt vào hàng, thắt vội khăn.' },
  { ai: 'ANH_COI', loi: 'Hôm nay đủ khăn quàng à? Giỏi. Mà sao tóc em dính mạng nhện thế kia?', hd: 'đi dọc hàng, dừng lại' },
  { ai: 'NGUOI_CHOI', loi: 'Dạ... mốt mới ạ.' },
  { canh: 'Anh Còi hô khẩu hiệu của ngành {nganh}, cả hàng đáp vang.' },
  { ai: 'TI_SUN', loi: 'Tan học nhớ trả khăn tao.', hd: 'thì thầm' },
  { ai: 'NGUOI_CHOI', loi: 'Ừ. Mà... nó hơi thủng một lỗ.' },
  { ai: 'TI_SUN', loi: 'MẸ TAO ĐẾM CẢ LỖ ĐẤY!' },
  { chu: 'Bài học hôm nay: soạn đồng phục từ tối thứ Bảy.' },
];

// ---------------------------------------------------------------------------
//  NHIỆM VỤ 2 — ĐIỆP VỤ XÚC XÍCH GIỜ GIẢI LAO
// ---------------------------------------------------------------------------
export const Q2_MO_DAU = [
  { canh: 'Trống giải lao. Cả tổ nằm bẹp ra bàn, bụng réo như dàn kèn đồng.' },
  { ai: 'TO_TRUONG_NA', loi: 'Các đồng chí, tình hình lương thực rất nguy cấp. Tổ ta cần một người dũng cảm.' },
  { canh: 'Cả tổ đồng loạt quay sang nhìn bạn.' },
  { ai: 'NGUOI_CHOI', loi: 'Sao lại là tao?' },
  { ai: 'TI_SUN', loi: 'Vì mày chạy nhanh nhất. Và vì tuần trước mày ăn hết gói bim bim của tổ.' },
  { ai: 'TO_TRUONG_NA', loi: '10 xiên cá viên, 5 cốc trà tắc. Quỹ tổ đây, 60 nghìn, thừa thì cho mày. Cổng chính đóng rồi, đi cổng phụ. Chị Sổ mà vào lớp trước mày là hết cứu.' },
];
export const Q2_QUAN = [
  { ai: 'CO_XUC_XICH', loi: 'Lại trốn ra hả con? Cô bán cho, nhưng mách nhỏ: anh Còi đang đứng ngay sau gốc cây kia, tí về đi vòng lối bên trái.' },
  { ai: 'NGUOI_CHOI', loi: 'Cô là nhất! Cho con 10 xiên, 5 trà tắc ạ.' },
  { ai: 'CO_XUC_XICH', loi: 'Có lấy tương ớt không?' },
  { ai: 'NGUOI_CHOI', loi: 'Dạ có... à không... à có...', hd: 'đồng hồ vẫn đang chạy' },
  { ai: 'CO_XUC_XICH', loi: 'Thế trà tắc ít đá hay nhiều đá?' },
  { ai: 'NGUOI_CHOI', loi: 'CÔ ƠI CON SẮP MUỘN!' },
];
export const Q2_CHIEN_CON = [
  { ai: 'CHIEN_CON', loi: 'Anh ơi buộc dây giày cho em!' },
  { chon: [
    { loi: 'Buộc cho em (mất 5 giây, được một bông hoa)', ma: 'BUOC' },
    { loi: 'Đi tiếp, đang muộn rồi', ma: 'DI_TIEP' },
  ] },
];
export const Q2_CHIEN_CON_BUOC = [
  { ai: 'CHIEN_CON', loi: 'Cảm ơn anh! Anh đi lối gầm cầu thang kia nhanh hơn đấy.' },
];
export const Q2_CHIEN_CON_DI_TIEP = [
  { canh: 'Em mếu. Một Huynh trưởng quay sang nhìn.' },
];
export const Q2_BAC_TRUM = [
  { ai: 'BAC_TRUM', loi: 'Ừ, đi chậm thế là phải. Mà cặp cháu sao lại có khói bốc lên thế kia?', hd: 'gật gù' },
  { ai: 'NGUOI_CHOI', loi: 'Dạ... sách mới ạ. Còn nóng.' },
];
export const Q2_KET = [
  { canh: 'Chị Sổ bước vào. Cả lớp ngồi thẳng tắp, im phăng phắc. Chị hít hít mũi.' },
  { ai: 'CHI_SO', loi: 'Sao lớp mình hôm nay... thơm mùi cá viên chiên thế nhỉ?' },
  { ai: 'CA_TO', loi: 'Dạ không ạ!', hd: 'đồng thanh' },
  { canh: 'Một cốc trà tắc lăn ra từ cặp Tí Sún, lăn chậm rãi đến tận chân chị Sổ.' },
  { ai: 'NGUOI_CHOI', loi: 'Dạ... tụi em mua cả phần của chị ạ.', hd: 'đứng dậy' },
  { ai: 'CHI_SO', loi: 'Khéo nhỉ. Giải lao lần sau xin phép đàng hoàng, chị dẫn cả lớp ra cổng chính. Giờ cất đi, học xong mới được ăn.', hd: 'nhặt cốc lên, quay đi nín cười' },
  { ai: 'TI_SUN', loi: 'Học xong thì cá viên nguội mất.', hd: 'thì thầm' },
  { ai: 'CHI_SO', loi: 'Chị nghe thấy đấy.' },
  { chu: 'Bài học hôm nay: xin phép thì được đi cổng chính.' },
];

// ---------------------------------------------------------------------------
//  NHIỆM VỤ 3 — SỰ CỐ ĐỘI KÈN ĐỒNG
// ---------------------------------------------------------------------------
export const Q3_MO_DAU = [
  { canh: 'Đội trống và đội kèn xếp hàng chuẩn bị tổng duyệt quanh khuôn viên Đền Thánh. Anh Kèn giơ gậy chỉ huy. Từ ngoài cổng, một đàn chó chạy rông lao vào, theo sau là đám trẻ hàng xóm ôm quả bóng nhựa.' },
  { ai: 'ANH_KEN', loi: 'Thôi xong. Em kia! Cái đứa hay nghịch ấy!' },
  { ai: 'NGUOI_CHOI', loi: 'Dạ em chưa làm gì mà anh!' },
  { ai: 'ANH_KEN', loi: 'Biết. Hôm nay anh cần đúng cái tài nghịch của em. Lấy xe loa đi trước mở đường, đừng để đội hình vỡ!' },
  { ai: 'NGUOI_CHOI', loi: 'Lần đầu tiên trong đời tao được nhờ đi gây chú ý.', hd: 'quay sang Tí Sún' },
  { canh: 'Anh Còi đã đứng sẵn trên ghế đá từ lúc nào.' },
  { ai: 'ANH_COI', loi: 'Anh không sợ chó. Anh đứng đây để quan sát cho rõ.' },
];
export const Q3_LOA_NHAM = [
  { ai: 'ANH_KEN', loi: 'Ai bật cái gì thế kia?!' },
  { ai: 'TI_SUN', loi: 'Chắc loa nó tự thích bài đấy anh ạ.', hd: 'giấu điện thoại ra sau lưng' },
];
export const Q3_VANG_CHE = [
  { ai: 'TI_SUN', loi: 'Nó chê kìa! Chó nhà ai mà sang thế!' },
];
export const Q3_THANG_CO = [
  { ai: 'THANG_CO', loi: 'Sân này tụi tao đá bóng từ chiều. Muốn đi qua thì thắng tao đã.' },
  { chon: [
    { loi: 'Chơi luôn. Ba ván thắng hai, thua thì tránh đường.', ma: 'OAN_TU_TI' },
    { loi: 'Ba quả vào khung gạch. Tao vào hai là mày dẹp.', ma: 'DA_BONG' },
    { loi: 'Hay tụi mày vào xem đi? Đứng hàng đầu luôn, tí còn được gõ thử trống.', ma: 'MOI' },
  ] },
];
export const Q3_MOI = [
  { canh: 'Nhóm trẻ reo lên, kéo nhau vào đứng hàng đầu. Thanh Trang nghiêm đầy lại ngay.' },
  { ai: 'THANG_CO', loi: 'Thật không đấy? Tao được gõ trống thật à?' },
];
export const Q3_KET = [
  { canh: 'Đoàn kèn về tới sân khấu, tiếng trống kết dứt khoát. Đám trẻ hàng xóm vỗ tay rầm rầm. Con Vàng ngồi ngay ngắn ở hàng đầu.' },
  { ai: 'ANH_KEN', loi: 'Khá lắm. Hóa ra nghịch đúng chỗ thì cũng được việc.' },
  { ai: 'THANG_CO', loi: 'Anh ơi... cho em học thổi kèn được không?', hd: 'gãi đầu' },
  { ai: 'ANH_KEN', loi: 'Chủ Nhật tuần sau, đúng 3 giờ, mặc áo có cổ.' },
  { ai: 'ANH_COI', loi: 'Anh quan sát xong rồi. Mọi thứ đều ổn.', hd: 'bước xuống khỏi ghế đá' },
  { chu: 'Bài học hôm nay: xứ đoàn vừa có thêm một tay kèn. Và một con chó.' },
];

// ---------------------------------------------------------------------------
//  NHIỆM VỤ 4 — BÍ MẬT ĐÊM LỬA TRẠI BÁC TRẠCH
// ---------------------------------------------------------------------------
export const Q4_MO_DAU = [
  { canh: 'Sân khấu rực rỡ, tiết mục múa của ngành Ấu Nhi vừa lên nhạc thì "phụp", cả sân tối om. Tiếng la ó. Rồi im lặng.' },
  { ai: 'TI_SUN', loi: 'Tao bảo rồi. Bóng trắng ở tháp chuông đấy. Anh tao kể, năm nào lửa trại nó cũng hiện ra.', hd: 'thì thào' },
  { ai: 'NGUOI_CHOI', loi: 'Anh mày năm nào cũng kể thế để mày khỏi xin đi theo.' },
  { ai: 'TI_SUN', loi: 'Mà hôm nay gió to phết. May mẹ tao thêu hẳn tên tao lên khăn rồi, bay đằng nào cũng tìm được.' },
  { ai: 'CHI_SO', loi: 'Cầu dao khu sân khấu sập rồi. Hộp điện ở chân tháp chuông. Ai xung phong nào?' },
  { canh: 'Im lặng tuyệt đối. Tí Sún lặng lẽ đẩy lưng bạn lên một bước.' },
  { ai: 'CHI_SO', loi: 'Tốt lắm! Cầm đèn pin này.' },
  { ai: 'NGUOI_CHOI', loi: '...Em cảm ơn bạn Tí Sún.' },
];
export const Q4_BUI_CAY = [
  { ai: 'NGUOI_CHOI', loi: 'Ai... ai đấy?', hd: 'soi đèn' },
  { ai: 'NGUOI_CHOI', loi: 'Vàng! Mày làm tao hết hồn! Mà cái dùi trống kia là của anh Kèn tìm cả tuần nay đấy.' },
  { canh: 'Con Vàng ngậm dùi trống, lặng lẽ lùi vào bụi.' },
];
export const Q4_HANH_LANG = [
  { ai: 'BONG_TRANG', loi: 'Ui da!' },
  { ai: 'NGUOI_CHOI', loi: 'Ma mà cũng biết đau à?' },
  { ai: 'BAN_CUNG_LOP', loi: 'Tao là thiên thần! Tí nữa tao diễn! Mất điện nên tao ra đây tập cho đỡ run.', hd: 'thò đầu ra khỏi ga giường' },
  { ai: 'NGUOI_CHOI', loi: 'Thiên thần gì mà đi dép tổ ong.' },
  { ai: 'BAN_CUNG_LOP', loi: 'Thiên thần thì cũng phải có cái mà đi chứ.' },
];
export const Q4_THAP_CHUONG = [
  { ai: 'NGUOI_CHOI', loi: 'Ô... ông là ai...?', hd: 'run run' },
  { ai: 'BAC_BAO_VE', loi: 'Bác đây chứ ai. Trời sắp mưa, bác mặc áo mưa đi khóa cửa. Mà cháu ra đây làm gì? Lại định trèo tháp chuông hả?', hd: 'quay lại, soi đèn' },
  { ai: 'NGUOI_CHOI', loi: 'Dạ không! Lần này cháu đi làm việc tốt thật ạ!' },
  { ai: 'BAC_BAO_VE', loi: 'Lần này thì bác tin. Hộp điện kia kìa. Cầu dao thứ ba hay nhảy lắm, gạt nó sau cùng.', hd: 'cười' },
];
export const Q4_KET = [
  { canh: 'Đèn bật sáng. Cả sân reo hò. Bạn về tới sân khấu, vừa thở vừa giơ đèn pin lên như cúp vô địch.' },
  { ai: 'CHI_SO', loi: 'Hoan hô dũng sĩ! Thế có gặp bóng trắng không em?' },
  { ai: 'NGUOI_CHOI', loi: 'Dạ có ạ. Ba cái. Một cái là chó, một cái là thiên thần, một cái là bác bảo vệ.' },
  { ai: 'TI_SUN', loi: 'Thế còn cái thứ tư?' },
  { ai: 'NGUOI_CHOI', loi: 'Làm gì có cái thứ tư.' },
  { canh: 'Cả hai quay lại nhìn tháp chuông. Trên cao có một vạt gì đó phất phơ trong gió. Bạn soi đèn pin lên: một chiếc khăn quàng, góc khăn thêu hai chữ "TÍ SÚN".' },
  { ai: 'TI_SUN', loi: 'MẸ TAO ĐẾM KHĂN ĐẤY!', hd: 'sờ lên cổ, trống trơn' },
  { chu: 'Hết phần 1. Chiếc khăn sẽ trở lại.' },
];

// ---------------------------------------------------------------------------
//  CÂU NÓI NGẪU NHIÊN CỦA NPC (tài liệu mục 5.3)
// ---------------------------------------------------------------------------
export const CAU_NGAU_NHIEN = {
  HT_TUAN_TRA: [
    'Sơ vin vào em ơi!',
    'Đi nhẹ, nói khẽ nào!',
    'Khăn quàng thắt cho ngay ngắn.',
  ],
  HT_RUOT: [
    'Đứng lại! Anh chỉ muốn nói chuyện thôi!',
    'Chạy nữa là chép phạt gấp đôi!',
    'Em chạy được hôm nay chứ không chạy được Chủ Nhật tuần sau đâu!',
  ],
  HT_MAT_DAU: [
    'Thôi... cho anh... nghỉ tí...',
    'Hồi bằng tuổi nó mình có chạy nhanh thế đâu nhỉ.',
  ],
  HT_GOI_DU_TEN: ['{tenthanh} {ten}! Đứng lại ngay!'],
  HT_NHAC_NHO: [
    'Sơ vin vào. Khăn quàng đâu? Lần sau nhớ nhé.',
    'Anh ghi một dòng thôi. Lần sau đừng để anh ghi nữa.',
  ],
  BAC_TRUM_DI_DAO: [
    'E hèm.',
    'Thời các bác đi lễ là đi bộ ba cây số đấy.',
  ],
  BAC_TRUM_BAT_GAP: ['Cháu con nhà ai thế nhỉ?'],
  CO_XUC_XICH: [
    'Ăn nhanh rồi vào học đi con.',
    'Nợ hả? Cô ghi sổ, cuối tháng cô gặp mẹ con.',
  ],
  CHIEN_CON: [
    'Anh ơi buộc dây giày cho em!',
    'Anh ơi anh chạy đi đâu đấy?',
  ],
  AU_NHI_THAY: [
    'Em thấy hết rồi nhé!',
    'Em mách chị Trưởng!',
  ],
  NGHIA_SI: ['Đá cầu không? Thua thì bưng ghế.'],
  TI_SUN_CANH: ['Tao trông cho, mày cứ đi.'],
  BAC_BAO_VE: ['Lại nghĩ ra trò gì đấy hả?'],
  HOI_DANH_LAC_HUONG: [
    'Anh ơi, sao viết là Chủ Nhật mà mình lại đọc là Chúa Nhật ạ?',
    'Anh ơi, thiên thần có cần đi dép không ạ?',
    'Anh ơi, con Vàng có được đi lễ không ạ?',
  ],
};

// ---------------------------------------------------------------------------
//  SỰ KIỆN NGẪU NHIÊN (tài liệu mục 5.4)
// ---------------------------------------------------------------------------
export const SU_KIEN = {
  CHA_XU: { ten: 'Cha xứ đi ngang sân', loi: 'Con chào cha ạ!' },
  MUA_RAO: { ten: 'Mưa rào', loi: 'Mưa rồi! Sân trơn, chạy cẩn thận.' },
  XE_KEM: { ten: 'Xe kem đi qua cổng', loi: 'Xe kem! Xe kem kìa!' },
  BONG_BAY_MAC_CAY: { ten: 'Bóng bay mắc trên cây', loi: 'Bóng của em... bóng của em mắc trên cây rồi...' },
  VANG_THA_DEP: { ten: 'Con Vàng tha mất dép', loi: 'Vàng! Trả dép đây!' },
  QUAT_HONG: { ten: 'Quạt lớp học hỏng', loi: 'Nóng quá! Quạt hỏng rồi cô ơi!' },
  CA_DOAN_TAP_HAT: { ten: 'Ca đoàn tập hát', loi: 'Khu này đi nhẹ nói khẽ nhé các em.' },
};

// ---------------------------------------------------------------------------
//  LỜI MỞ ĐẦU GAME (hiện ở màn hình chọn nhân vật)
// ---------------------------------------------------------------------------
export const GIOI_THIEU = 'Sáng Chủ Nhật ở Đền Thánh Bác Trạch. Bạn là đoàn sinh nghịch nhất xứ đoàn: quên khăn quàng, trốn ra cổng mua xúc xích, và lúc nào cũng có anh Trưởng cầm còi chạy ngay sau lưng. Lén lút, chạy đua với tiếng còi tập trung, gom Phiếu Bé Ngoan, và cố đừng để bị chép phạt 100 lần. Nghịch thì nghịch, nhưng xứ đoàn cần là có mặt!';
