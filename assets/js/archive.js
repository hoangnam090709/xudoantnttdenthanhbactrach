/* Bien nien Xu doan - bai cu viet lai tu Fanpage facebook.com/tnttbactrach.
   File nay duoc ghep tu dong tu assets/js/archive-parts/*.js (moi nam mot file).
   Muon sua bai cu: sua file cua nam do roi ghep lai. */
window.POSTS = window.POSTS || [];
window.GALLERY = window.GALLERY || [];

/* ===== 2019.js ===== */
(function () {
/* Biên niên 2019 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
var D = "assets/img/photos/";
var FB = "https://www.facebook.com/tnttbactrach";
var P = [
{
  id: "2019-08-21-chuan-bi-ky-niem-5-nam-xu-doan",
  title: "Những ngày chuẩn bị mừng 5 năm thành lập Xứ đoàn",
  category: "tin-xu-doan",
  date: "2019-08-21",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-08-21_13028044_1.jpg",
  caption: "Huynh dự trưởng và hiệp sĩ tập giải mật thư, chuẩn bị cho ngày 2/9",
  lead: "Bài đăng đầu tiên trên Fanpage: các huynh dự trưởng và hiệp sĩ học giải mật thư, chuẩn bị cho ngày 2/9 kỷ niệm 5 năm thành lập Xứ đoàn.",
  tags: ["Fanpage", "Kỷ niệm 5 năm", "Chuẩn bị"],
  photos: ["fb/2019/2019-08-21_13028044_1.jpg", "fb/2019/2019-08-21_13028044_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=116642013028044&set=pcb.116642133028032",
  fbDate: "21/08/2019",
  milestone: true, milestoneText: "Bài đầu tiên trên Fanpage Xứ đoàn",
  body: `
<p>Đây là bài đăng đầu tiên còn lưu trên Fanpage của Xứ đoàn. Tại Đền Thánh Bác Trạch, các huynh dự trưởng và hiệp sĩ đang học cách giải mật thư để chuẩn bị cho ngày <strong>2/9</strong>, kỷ niệm 5 năm ngày thành lập Xứ đoàn. Kế hoạch đã được Cha xứ duyệt.</p>
<p>Khách mời đầu tiên của Xứ đoàn là Giáo xứ Võng Phan; Xứ đoàn cũng dự định mời thêm các giáo xứ lân cận muốn cùng tham gia.</p>
`
},
{
  id: "2019-09-03-ky-niem-5-nam-thanh-lap-xu-doan-trai-he",
  title: "Khai giảng 1/9 và ngày hội kỷ niệm 5 năm thành lập Xứ đoàn 2/9",
  category: "tin-xu-doan",
  date: "2019-09-03",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-09-03_75639261_1.jpg",
  caption: "Ngày hội 2/9 mừng 5 năm thành lập Xứ đoàn",
  lead: "Sau những ngày gấp rút chuẩn bị cho thánh lễ khai giảng 1/9 và trại hè 2/9, Xứ đoàn đón các anh chị em từ giáo xứ bạn về vui chơi mừng sinh nhật lần thứ 5.",
  tags: ["Kỷ niệm 5 năm", "Khai giảng", "Trại hè 2019"],
  photos: ["fb/2019/2019-09-03_75639261_1.jpg", "fb/2019/2019-09-03_75639261_2.jpg", "fb/2019/2019-09-03_75639261_3.jpg", "fb/2019/2019-09-03_75639261_4.jpg", "fb/2019/2019-08-28_59275516_1.jpg", "fb/2019/2019-08-28_59275516_2.jpg", "fb/2019/2019-08-28_59275516_3.jpg", "fb/2019/2019-08-28_59275516_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=123863175639261&set=pcb.123864092305836",
  fbDate: "03/09/2019",
  milestone: true, milestoneText: "Kỷ niệm 5 năm thành lập Xứ đoàn (2/9/2019)",
  body: `
<p>Ngày 28/08/2019, các em và anh chị huynh trưởng đang \"gấp rút cố gắng hết công lực\" để chuẩn bị cho <strong>thánh lễ khai giảng ngày 1/9</strong> và <strong>trại hè ngày 2/9</strong>. Xứ đoàn xin cảm ơn Dì, ban trang trí, chú Dương và chú Thiểu đã giúp đỡ trong quá trình chuẩn bị.</p>
<p>Sáng và trưa ngày 2/9, ngày kỷ niệm 5 năm thành lập Xứ đoàn, các trò chơi diễn ra trong không khí vui vẻ. Các thành viên Xứ đoàn cảm ơn những anh chị em từ giáo xứ khác đã đến chung vui, đồng thời xin được thông cảm cho những sơ suất trong quá trình tổ chức và hẹn gặp lại trong dịp gần nhất.</p>
`
},
{
  id: "2019-09-17-tin-ngan-thang-9-2019",
  title: "Tin ngắn tháng 9/2019: chúc mừng Dì Maria Sim và bữa kem của Cha xứ",
  category: "tin-xu-doan",
  date: "2019-09-17",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-09-17_71699538_1.jpg",
  caption: "Em chiên non trong bữa kem Cha xứ thưởng cho Xứ đoàn",
  lead: "Lời chúc mừng bổn mạng Dì Maria Sim ngày 08/9 và chuyện bữa kem Cha xứ thưởng khi các em đọc kinh to.",
  tags: ["Tin ngắn", "Bổn mạng", "Cha xứ"],
  photos: ["fb/2019/2019-09-17_71699538_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=129927071699538&set=a.407640374852446",
  fbDate: "17/09/2019",
  body: `
<h2>Mừng bổn mạng Dì Maria Sim</h2>
<p>Ngày 08/9, lễ Sinh nhật Đức Mẹ cũng là bổn mạng của Dì Maria Sim. Xứ đoàn gửi đến Dì thân yêu những lời chúc tốt đẹp nhất.</p>
<h2>Bữa kem sau thánh lễ Chúa nhật</h2>
<p>Thấy các em thiếu nhi đọc kinh to trong thánh lễ Chúa nhật, Cha xứ thưởng cả Xứ đoàn một bữa kem. Để kem khỏi rơi vào áo, các anh chị nhanh tay lấy túi bóng làm yếm cho một em chiên non, em cười thật tươi. Xứ đoàn cảm ơn Cha xứ về những bữa kem ngon, và hẹn các em Chúa nhật tới lại đọc kinh thật to.</p>
<blockquote>Nếu các con không hóa nên trẻ nhỏ, các con không được vào Nước Trời.<cite>Lời Chúa Giêsu</cite></blockquote>
`
},
{
  id: "2019-10-01-mung-le-thanh-gieronimo-va-terexa",
  title: "Hoan ca mừng lễ hai thánh quan thầy Gieronimo và Têrêxa",
  category: "tin-xu-doan",
  date: "2019-10-01",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-09-27_31298302_1.jpg",
  caption: "Chuẩn bị văn nghệ mừng lễ hai thánh quan thầy",
  lead: "Tối Chủ nhật, Xứ đoàn có buổi hoan ca diễn nguyện mừng thánh Gieronimo và thánh Têrêxa, quan thầy của phái nam và phái nữ; tiết mục múa trống của huynh dự trưởng làm nên điểm nhấn.",
  tags: ["Bổn mạng", "Gieronimo", "Têrêxa", "Văn nghệ"],
  photos: ["fb/2019/2019-09-27_31298302_1.jpg", "fb/2019/2019-09-27_31298302_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=133939431298302&set=pcb.133939491298296",
  fbDate: "01/10/2019",
  milestone: true, milestoneText: "Lễ hai thánh quan thầy Gieronimo và Têrêxa",
  body: `
<p>Ngày 27/09/2019, Xứ đoàn thông báo: tối Chủ nhật sẽ có <strong>hoan ca diễn nguyện</strong> mừng kính thánh Gieronimo và thánh Têrêxa, quan thầy của phái nam và phái nữ trong Xứ đoàn. Các em đã chuẩn bị văn nghệ rất kỹ để đón mọi người.</p>
<p>Ngày 01/10, Fanpage đăng lại tiết mục <strong>múa trống</strong> do các huynh dự trưởng Đền Thánh Bác Trạch thể hiện. Các bạn đã bỏ nhiều công sức luyện tập; tuy chưa thể hoàn hảo nhưng phần nào nói lên tâm tình tạ ơn. Xứ đoàn cảm ơn hai Sơ Sim và Sơ Loan đã hướng dẫn.</p>
<p>Ngày 03/10, Fanpage cũng đăng thêm tiết mục cử điệu của các em thiếu nhi giáo khu 3, kèm lời mong quý phụ huynh luôn đồng hành và ủng hộ các em.</p>
`
},
{
  id: "2019-10-26-tin-ngan-thang-10-11-2019",
  title: "Tin ngắn tháng 10 và 11/2019: cột cờ, bát gạo thờ trưa, góc nhỏ của Xứ đoàn",
  category: "tin-xu-doan",
  date: "2019-10-26",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-10-26_96906742_1.jpg",
  caption: "Các huynh dự trưởng nam làm lại cột cờ cho Xứ đoàn",
  lead: "Vài mẩu chuyện sinh hoạt: những chiếc bánh nổ gạo từ bát gạo góp của các em đi thờ trưa, cột cờ làm lại và góc nhỏ của Xứ đoàn trong lễ chiều Chúa nhật.",
  tags: ["Tin ngắn", "Thờ trưa", "Huynh dự trưởng"],
  photos: ["fb/2019/2019-10-26_96906742_1.jpg", "fb/2019/2019-10-26_96906742_2.jpg", "fb/2019/2019-10-26_96906742_3.jpg", "fb/2019/2019-10-26_96906742_4.jpg", "fb/2019/2019-11-14_52918983_1.jpg", "fb/2019/2019-11-26_05866961_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=144521696906742&set=pcb.144521816906730",
  fbDate: "26/10/2019",
  body: `
<h2>Thờ trưa 12 giờ và những chiếc bánh nổ gạo</h2>
<p>Ngày 19/10, các em kể về chuyên mục \"đi thờ trưa\" lúc 12 giờ: từ nay mỗi bạn đi thờ đều góp một bát gạo để làm bánh nổ gạo chia nhau. Tuy vật chất không nhiều, các em vẫn giữ tấm lòng biết đóng góp và giúp đỡ nhau. Xứ đoàn cảm ơn quý phụ huynh đã cho con em đến với Chúa và góp gạo.</p>
<p>Ngày 14/11, nhờ các anh chị huynh trưởng hướng dẫn, xe đạp của các em được xếp ngay ngắn thẳng hàng trước nhà thờ: vừa đọc kinh với Chúa, vừa rèn tính cẩn thận.</p>
<h2>Cột cờ làm lại</h2>
<p>Hồi đầu năm, Xứ đoàn làm cột cờ nhưng quá to nên phải làm lại. Ngày 26/10, đội nam huynh dự trưởng, vốn làm được mọi việc, giới thiệu thành quả.</p>
<h2>Góc nhỏ lễ chiều Chúa nhật</h2>
<p>Ngày 26/11, Xứ đoàn đăng ảnh góc nhỏ của mình trong thánh lễ chiều Chúa nhật và cảm ơn các em đã tham dự đầy đủ.</p>
`
},
{
  id: "2019-11-11-di-xin-ve-chai-gay-quy",
  title: "Chủ nhật đi xin ve chai gây quỹ cho Xứ đoàn",
  category: "tin-xu-doan",
  date: "2019-11-11",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-11-11_63013882_1.jpg",
  caption: "Các em cùng anh chị huynh trưởng đi xin ve chai",
  lead: "Sáng Chủ nhật, Xứ đoàn đi xin ve chai trong giáo xứ; tuy chưa đi hết nhưng đã thu được rất nhiều.",
  tags: ["Gây quỹ", "Ve chai", "Huynh trưởng"],
  photos: ["fb/2019/2019-11-11_63013882_1.jpg", "fb/2019/2019-11-11_63013882_2.jpg", "fb/2019/2019-11-11_63013882_3.jpg", "fb/2019/2019-11-11_63013882_4.jpg", "fb/2019/2019-11-11_63013882_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=150116963013882&set=pcb.150120386346873",
  fbDate: "11/11/2019",
  body: `
<p>Sáng Chủ nhật vừa qua, Xứ đoàn tổ chức đi xin ve chai. Dù chưa đi hết các nơi, các em và anh chị huynh trưởng đã thu về rất nhiều ve chai.</p>
<p>Xứ đoàn xin cảm ơn quý Cha, quý Dì, quý Thầy và cộng đoàn đã luôn nâng đỡ cả vật chất lẫn tinh thần trong mọi hoạt động, cũng như cảm ơn các em thiếu nhi đã cùng đồng hành với anh chị huynh trưởng.</p>
`
},
{
  id: "2019-12-19-khong-khi-truoc-giang-sinh-2019",
  title: "Không khí trước thềm Giáng Sinh 2019 và lời chúc Cha Tuyên úy",
  category: "tin-xu-doan",
  date: "2019-12-19",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-12-13_15330190_1.jpg",
  caption: "Giáo xứ nhộn nhịp làm hang đá, cây thông",
  lead: "Giáo xứ nhộn nhịp làm hang đá, cây thông; các em đến chúc mừng Giáng Sinh Cha Tuyên úy Vinh Sơn.",
  tags: ["Giáng Sinh 2019", "Hang đá", "Cha Tuyên úy"],
  photos: ["fb/2019/2019-12-13_15330190_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=160287215330190&set=a.407640374852446",
  fbDate: "13/12/2019",
  body: `
<p>Ngày 13/12, Giáo xứ rất nhộn nhịp: mọi người cùng chung tay làm hang đá và cây thông để chuẩn bị đại lễ Giáng Sinh. Xứ đoàn hẹn mọi người đón xem hang đá của mình.</p>
<p>Tối 18/12 tại Đền Thánh Bác Trạch, ai cũng tất bật mỗi người một việc, mọi thứ sắp hoàn thành. Xứ đoàn mời mọi người đến dự đêm diễn nguyện.</p>
<p>Ngày 19/12, các em vào chúc mừng Giáng Sinh Cha Tuyên úy Vinh Sơn, kính chúc Cha một mùa Giáng Sinh an lành, hạnh phúc và tràn đầy ơn Chúa.</p>
`
},
{
  id: "2019-12-22-hang-da-nho-tham-cu-gia-yeu",
  title: "60 hang đá nhỏ tặng các cụ già yếu mùa Giáng Sinh",
  category: "tin-xu-doan",
  date: "2019-12-22",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-12-20_48455320_1.jpg",
  caption: "Hang đá nhỏ do chính tay các em làm để tặng các cụ",
  lead: "Các em làm 60 hang đá nhỏ rồi sáng Chủ nhật 22/12 cùng quý Sơ và Hội Bác ái đi thăm, tặng quà các cụ già yếu trong giáo xứ.",
  tags: ["Giáng Sinh 2019", "Bác ái", "Thăm cụ già"],
  photos: ["fb/2019/2019-12-20_48455320_1.jpg", "fb/2019/2019-12-20_48455320_2.jpg", "fb/2019/2019-12-20_48455320_3.jpg", "fb/2019/2019-12-22_58406049_1.jpg", "fb/2019/2019-12-22_58406049_2.jpg", "fb/2019/2019-12-22_58406049_3.jpg", "fb/2019/2019-12-22_58406049_4.jpg", "fb/2019/2019-12-22_58406049_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=162861958406049&set=pcb.162864585072453",
  fbDate: "22/12/2019",
  body: `
<p>Xứ đoàn phát động làm những chiếc hang đá nhỏ xinh để tặng các cụ già yếu, bệnh tật không thể đến nhà thờ mừng lễ Chúa Giáng Sinh. <strong>60 hang đá nhỏ</strong> do chính tay các em hoàn thành: một việc nhỏ nhưng rất ý nghĩa.</p>
<p>Sáng 22/12, được sự đồng ý của Cha Tuyên úy Vinh Sơn, các em cùng quý Sơ và quý ông bà Hội Bác ái đi thăm các cụ già yếu trong giáo xứ và tặng quà. Đến nhà nào, ai cũng vui và hạnh phúc.</p>
<p>Xứ đoàn mong hoạt động này giúp các em biết yêu thương mọi người nhiều hơn, xin cảm ơn Cha Tuyên úy, quý Sơ, Hội Bác ái và các em, và chúc mọi người một mùa Giáng Sinh vui vẻ.</p>
`
},
{
  id: "2019-12-28-dem-hoan-ca-giang-sinh-2019",
  title: "Đêm hoan ca Giáng Sinh 2019 và viếng hang đá các giáo khu",
  category: "tin-xu-doan",
  date: "2019-12-28",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-12-28_71562951_1.jpg",
  caption: "Các em hóa thân thành nhân vật trong hoàn cảnh Giáng Sinh",
  lead: "Các em hóa thân thành các nhân vật Kinh Thánh trong đêm hoan ca; ngày 26/12, Cha xứ cùng thiếu nhi đi viếng hang đá các giáo khu.",
  tags: ["Giáng Sinh 2019", "Hoan ca", "Hang đá"],
  photos: ["fb/2019/2019-12-28_71562951_1.jpg", "fb/2019/2019-12-28_71562951_2.jpg", "fb/2019/2019-12-28_71562951_3.jpg", "fb/2019/2019-12-28_71562951_4.jpg", "fb/2019/2019-12-28_71562951_5.jpg", "fb/2019/2019-12-26_04949271_1.jpg", "fb/2019/2019-12-26_04949271_2.jpg", "fb/2019/2019-12-26_04949271_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=164626271562951&set=pcb.164628488229396",
  fbDate: "28/12/2019",
  milestone: true, milestoneText: "Đêm hoan ca Giáng Sinh 2019",
  body: `
<p>Trong đêm hoan ca mừng Chúa Giáng Sinh, các em dựng lại <strong>hoàn cảnh Giáng Sinh</strong>, hóa thân thành các nhân vật trong Kinh Thánh: một kỷ niệm khó quên của Xứ đoàn.</p>
<p>Ngày 26/12, không khí Noel vẫn chưa hết: Cha xứ Vinh Sơn cùng động đoàn và các em đi viếng từng hang đá của các giáo khu để cầu nguyện, rồi liên hoan văn nghệ.</p>
`
},
{
  id: "2019-12-31-cau-nguyen-thi-hoc-ky-1",
  title: "Xin cầu nguyện cho các em thi học kỳ 1",
  category: "thong-bao",
  date: "2019-12-31",
  author: "Ban Truyền thông",
  image: D + "fb/2019/2019-12-31_04821641_1.jpg",
  caption: "",
  lead: "Cuối năm dương lịch là lúc các em bước vào kỳ thi học kỳ 1, Xứ đoàn xin cộng đoàn cầu nguyện.",
  tags: ["Thi học kỳ", "Cầu nguyện"],
  photos: ["fb/2019/2019-12-31_04821641_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=165372704821641&set=a.407640374852446",
  fbDate: "31/12/2019",
  body: `
<p>Khoảng thời gian cuối năm và đầu năm dương lịch là lúc các em bước vào kỳ thi học kỳ 1. Xứ đoàn xin quý cộng đoàn cầu nguyện cho thiếu nhi hoàn thành tốt bài thi.</p>
`
}
];
var ALB = {
  "2019-08-21-chuan-bi-ky-niem-5-nam-xu-doan": "Chuẩn bị kỷ niệm 5 năm 2019",
  "2019-09-03-ky-niem-5-nam-thanh-lap-xu-doan-trai-he": "Kỷ niệm 5 năm Xứ đoàn 2019",
  "2019-10-01-mung-le-thanh-gieronimo-va-terexa": "Lễ Thánh Gieronimo và Têrêxa 2019",
  "2019-10-26-tin-ngan-thang-10-11-2019": "Sinh hoạt thu 2019",
  "2019-11-11-di-xin-ve-chai-gay-quy": "Xin ve chai 2019",
  "2019-12-22-hang-da-nho-tham-cu-gia-yeu": "Hang đá nhỏ và thăm cụ già 2019",
  "2019-12-28-dem-hoan-ca-giang-sinh-2019": "Giáng Sinh 2019"
};
var G = [];
for (var i = 0; i < P.length; i++) {
  var p = P[i];
  if (!p.photos || !ALB[p.id]) continue;
  for (var j = 0; j < p.photos.length; j++) {
    G.push({ src: D + p.photos[j], caption: p.caption, album: ALB[p.id], date: p.date, post: p.id });
  }
}
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
(window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2020.js ===== */
(function () {
/* Biên niên 2020 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
var D = "assets/img/photos/";
var FB = "https://www.facebook.com/tnttbactrach";
var P = [
{
  id: "2020-01-05-chua-nhat-hien-linh-chao-co-tong-ket",
  title: "Chúa nhật Hiển Linh: chào cờ, tổng kết tháng và Ý lực sống tháng Một",
  category: "tin-xu-doan",
  date: "2020-01-05",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-01-05_14663790_1.jpg",
  caption: "Chào cờ và tổng kết đầu tháng, Chúa nhật Hiển Linh",
  lead: "Xứ đoàn chào cờ, sinh hoạt, tổng kết đầu tháng và phát thưởng thi đua; thiếu nhi 2 lại đoạt cờ luân lưu và nhất tháng.",
  tags: ["Chào cờ", "Thi đua", "Ý lực sống"],
  photos: ["fb/2020/2020-01-05_14663790_1.jpg", "fb/2020/2020-01-05_14663790_2.jpg", "fb/2020/2020-01-05_14663790_3.jpg", "fb/2020/2020-01-05_14663790_4.jpg", "fb/2020/2020-01-05_14663790_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=166951214663790&set=pcb.166952121330366",
  fbDate: "05/01/2020",
  body: `
<p>Chúa nhật lễ Chúa Hiển Linh, Xứ đoàn tổ chức chào cờ, sinh hoạt, tổng kết đầu tháng và phát thưởng thi đua. Xin chúc mừng <strong>thiếu nhi 2</strong> một lần nữa đoạt cờ luân lưu và nhất tháng; cảm ơn các anh chị huynh trưởng chủ nhiệm lớp đã hướng dẫn và dẫn dắt các em.</p>
<p>Ý lực sống của Xứ đoàn trong tháng này: <em>\"Mỗi ngày làm ít nhất một việc hy sinh dâng Chúa.\"</em></p>
<p>Xứ đoàn cảm ơn quý Cha, quý Sơ, ông bà Trợ tá và anh chị huynh trưởng đã đồng hành suốt thời gian qua, và xin mọi người tiếp tục cầu nguyện cho các em.</p>
`
},
{
  id: "2020-01-19-chuc-tet-cha-tin-vui-cha-pho-xu",
  title: "Chúc Tết Cha Đa Minh và Cha xứ Vinh Sơn, tin vui về một Cha phụ tá mới",
  category: "tin-xu-doan",
  date: "2020-01-19",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-01-19_60827702_1.jpg",
  caption: "Xứ đoàn chúc Tết quý Cha trước thềm Xuân Canh Tý",
  lead: "Chiều 19/01/2020, các em chúc Tết Cha Đa Minh và Cha xứ Vinh Sơn; Cha xứ cho biết sau Tết Xứ đoàn sẽ đón một Cha phụ tá mới.",
  tags: ["Chúc Tết", "Canh Tý", "Ý lực sống"],
  photos: ["fb/2020/2020-01-19_60827702_1.jpg", "fb/2020/2020-01-19_60827702_2.jpg", "fb/2020/2020-01-19_60827702_3.jpg", "fb/2020/2020-01-19_60827702_4.jpg", "fb/2020/2020-01-19_60827702_5.jpg", "fb/2020/2020-01-17_30975055_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=171978760827702&set=pcb.171979717494273",
  fbDate: "19/01/2020",
  body: `
<p>Tết đang đến gần. Ngày 19/01, Xứ đoàn gửi lời chúc Tết đến Cha Đa Minh và Cha xứ Vinh Sơn, và được nghe những tâm tình của Cha dành cho các em trong dịp Tết 2020. Cha xứ cũng báo tin vui: sau Tết, Xứ đoàn sẽ được đón <strong>một Cha phụ tá mới</strong> cùng đồng hành với thiếu nhi trong năm 2020.</p>
<p>Chiều hôm đó, Sơ Maria Sim tuyên dương và tặng lì xì Tết cho các bạn thực hiện tốt Ý lực sống của tháng: <em>\"Mỗi ngày làm một việc tốt dâng Chúa.\"</em></p>
<p>Trước đó (17/01), Xứ đoàn đăng ảnh các huynh dự trưởng khóa 2019-2020 chụp trong lễ quan thầy bổn mạng của huynh trưởng Đền Thánh Bác Trạch, và hứa sẽ có nhiều hoạt động Tết cho các em.</p>
`
},
{
  id: "2020-01-23-thong-bao-hoi-cho-xuan-canh-ty",
  title: "Thông báo Hội chợ Xuân mùng 3 Tết Canh Tý (27/01/2020)",
  category: "thong-bao",
  date: "2020-01-23",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-01-23_93888302_1.jpg",
  caption: "Thông báo chương trình Hội chợ Xuân",
  lead: "Hội chợ Xuân mùng 3 Tết (27/01) là sân chơi lành mạnh dịp Tết và gây quỹ cho Xứ đoàn; vé 5.000đ/2 vé hoặc đổi bằng phiếu hoa thiêng.",
  tags: ["Hội chợ Xuân", "Tết Canh Tý", "Thông báo"],
  photos: ["fb/2020/2020-01-23_93888302_1.jpg", "fb/2020/2020-01-24_93836962_1.jpg", "fb/2020/2020-01-24_93836962_2.jpg", "fb/2020/2020-01-24_93836962_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=174706093888302&set=a.173800933978818",
  fbDate: "23/01/2020",
  body: `
<p>Hằng năm vào dịp Tết, Xứ đoàn tổ chức <strong>Hội chợ</strong> vào mùng 3 Tết, năm nay là ngày 27/01. Hội chợ nhằm vui chơi lành mạnh trong ngày Tết và gây quỹ cho hoạt động của Xứ đoàn. Vé có giá ban đầu 5.000đ cho 2 vé; cũng có thể đổi 4 phiếu hoa thiêng (phiếu đi thờ trưa) lấy 1 vé, với nhiều phần thưởng hấp dẫn để đổi quà.</p>
<h2>Chương trình</h2>
<table>
<tr><th>Giờ</th><th>Nội dung</th></tr>
<tr><td>7h30</td><td>Khai mạc hội chợ</td></tr>
<tr><td>7h30 – 12h</td><td>Vui chơi hội chợ</td></tr>
<tr><td>12h – 13h</td><td>Nghỉ trưa</td></tr>
<tr><td>13h – 15h</td><td>Vui chơi hội chợ</td></tr>
</table>
<p>Xứ đoàn xin quý phụ huynh nhắc con em tham gia và mang phiếu hoa thiêng ra đổi vé chơi. Ngày 24/01, các anh chị đang gấp rút chuẩn bị gian hàng.</p>
`
},
{
  id: "2020-01-28-hoi-cho-xuan-mung-3-tet-2020",
  title: "Hội chợ Xuân mùng 3 Tết 2020 và thánh lễ huynh trưởng xa quê",
  category: "tin-xu-doan",
  date: "2020-01-28",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-01-28_03564691_1.jpg",
  caption: "Hội chợ Xuân mùng 3 Tết Canh Tý",
  lead: "Hội chợ Xuân diễn ra tốt đẹp; hôm sau là thánh lễ cầu nguyện cho các huynh trưởng xa quê và buổi vui xuân.",
  tags: ["Hội chợ Xuân", "Tết Canh Tý", "Huynh trưởng xa quê"],
  photos: ["fb/2020/2020-01-28_03564691_1.jpg", "fb/2020/2020-01-28_03564691_2.jpg", "fb/2020/2020-01-28_03564691_3.jpg", "fb/2020/2020-01-28_03564691_4.jpg", "fb/2020/2020-01-28_03564691_5.jpg", "fb/2020/2020-01-27_10300417_1.jpg", "fb/2020/2020-01-27_10300417_2.jpg", "fb/2020/2020-01-28_23550119_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=177942203564691&set=pcb.177952940230284",
  fbDate: "28/01/2020",
  milestone: true, milestoneText: "Hội chợ Xuân mùng 3 Tết Canh Tý",
  body: `
<p>Ngày 27/01, Hội chợ Xuân của các em diễn ra tốt đẹp, không khí \"nóng lên\" ngay từ buổi sáng với đủ trò chơi. Xứ đoàn cảm ơn quý Cha, quý Dì, ông bà Trợ tá và các anh chị huynh trưởng đã sắp xếp cho các em một ngày vui chơi bổ ích. Ảnh: Hải Thịnh.</p>
<h2>Thánh lễ cho huynh trưởng xa quê</h2>
<p>Mùng 4 Tết (28/01), sau một năm học tập và làm ăn nơi xa, các huynh trưởng xa quê dự thánh lễ cầu nguyện cho cả nhóm lúc 14h, nhờ tình thương của Cha xứ và cộng đoàn. Tối đó, anh chị em vui xuân tại nhà cô chú Thế Nhiệm.</p>
`
},
{
  id: "2020-02-02-tham-chuc-tuoi-cu-gia-bong-da-huynh-truong",
  title: "Mùng 9 Tết thăm các cụ già yếu và trận bóng huynh trưởng xa quê",
  category: "tin-xu-doan",
  date: "2020-02-02",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-02-02_13200270_1.jpg",
  caption: "Xứ đoàn cùng Hội Bác ái thăm, chúc tuổi các cụ",
  lead: "Lễ Dâng Chúa vào Đền Thánh, mùng 9 Tết: Xứ đoàn cùng Hội Bác ái đi thăm các cụ ốm yếu; trận bóng huynh trưởng xa quê thắng 6-5.",
  tags: ["Thăm cụ già", "Bác ái", "Bóng đá", "Tết Canh Tý"],
  photos: ["fb/2020/2020-02-02_13200270_1.jpg", "fb/2020/2020-02-02_13200270_2.jpg", "fb/2020/2020-02-02_13200270_3.jpg", "fb/2020/2020-02-02_13200270_4.jpg", "fb/2020/2020-02-02_13200270_5.jpg", "fb/2020/2020-02-02_96562155_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=181586413200270&set=pcb.181587169866861",
  fbDate: "02/02/2020",
  body: `
<p>Chúa nhật lễ Dâng Chúa vào Đền Thánh, đúng mùng 9 Tết, Xứ đoàn cùng Hội Bác ái đến những gia đình có cụ già ốm yếu để thăm hỏi và chúc tuổi. Đây là dịp ý nghĩa để các em trò chuyện với các cụ, điều rất ít khi làm trong năm. Xin Chúa ban sức khỏe để các cụ tiếp tục cầu nguyện cho các em.</p>
<h2>Trận bóng đầu xuân</h2>
<p>Cùng ngày diễn ra trận đấu giữa anh em huynh trưởng xa quê và huynh trưởng ở quê. Dù bị dẫn trước, đội xa quê đã lật ngược thế trận: <strong>6-5</strong>. Hẹn nhau trận đấu năm sau, Tết 2021.</p>
`
},
{
  id: "2020-02-09-chao-co-tong-ket-thang-1-fanpage-1000",
  title: "Tổng kết tháng Một và Fanpage Xứ đoàn đạt hơn 1.000 người thích",
  category: "tin-xu-doan",
  date: "2020-02-09",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-02-09_29324015_1.jpg",
  caption: "Chào cờ, tổng kết tháng 1/2020",
  lead: "Chúa nhật 5 Thường niên: chào cờ, tổng kết tháng Một; thiếu nhi 2 nhất 3 tháng liền. Fanpage Xứ đoàn đạt 1.014 lượt thích sau gần sáu tháng.",
  tags: ["Chào cờ", "Tổng kết tháng", "Fanpage"],
  photos: ["fb/2020/2020-02-09_29324015_1.jpg", "fb/2020/2020-02-09_29324015_2.jpg", "fb/2020/2020-02-09_29324015_3.jpg", "fb/2020/2020-02-09_29324015_4.jpg", "fb/2020/2020-02-09_29324015_5.jpg", "fb/2020/2020-02-09_16019733_1.jpg", "fb/2020/2020-03-04_23151512_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=187015629324015&set=pcb.187017202657191",
  fbDate: "09/02/2020",
  body: `
<p>Chúa nhật đầu tháng, Xứ đoàn chào cờ, kiểm tra và tổng kết hoạt động tháng Một, một tháng nhiều hoạt động bổ ích mà các em hưởng ứng tích cực. Xin tuyên dương <strong>thiếu nhi 2</strong> giành giải nhất tháng.</p>
<p>Cha và các anh chị huynh trưởng đã hứa: lớp nào nhất tháng 4 lần sẽ được thưởng một chuyến du lịch, và thiếu nhi 2 đã nhất 3 tháng. Xứ đoàn cũng nhắc nhẹ lớp hiệp sĩ dự trưởng chưa hăng hái tham gia, mong tháng sau cố gắng hơn.</p>
<p>Ý lực sống tháng Hai: <em>\"Cầu nguyện cho các bệnh nhân\"</em>, bằng một kinh Lạy Cha, một kinh Kính Mừng, một kinh Sáng Danh.</p>
<h2>Fanpage chạm mốc 1.000</h2>
<p>Cùng ngày, sau gần 6 tháng hoạt động, Fanpage thiếu nhi Đền Thánh Bác Trạch đạt 1.014 lượt thích và 1.041 người theo dõi. Ngày 04/03, Xứ đoàn nhắc lại đây là Fanpage chính thức, cập nhật tin trong và ngoài Xứ đoàn, và nhờ những ai đã theo dõi bỏ thích rồi thích lại do trang bị lỗi. Ảnh cuối là kỷ niệm của đội bóng Xứ đoàn.</p>
`
},
{
  id: "2020-05-07-mua-dich-covid-nghi-sinh-hoat-tro-lai",
  title: "Mùa dịch Covid-19: nghỉ giáo lý, cầu nguyện và ngày trở lại",
  category: "tin-xu-doan",
  date: "2020-05-07",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-03-29_24700625_1.jpg",
  caption: "Nỗi nhớ bạn bè, nhớ anh chị giáo lý viên trong mùa nghỉ dịch",
  lead: "Từ tháng 2 đến tháng 5/2020, Xứ đoàn nhắc nhau phòng dịch, cầu nguyện và đón tin các nhà thờ sinh hoạt lại bình thường từ 07/05.",
  tags: ["Covid-19", "Nghỉ dịch", "Cầu nguyện"],
  photos: ["fb/2020/2020-03-29_24700625_1.jpg", "fb/2020/2020-05-07_32016824_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=260087532016824&set=a.407640374852446",
  fbDate: "07/05/2020",
  body: `
<p>Ngày 10/02, Fanpage đăng một hình hài hước (nguồn: trang Giáo lý Sketching) nhắc cách phòng dịch: đeo khẩu trang, rửa tay bằng xà phòng, giữ khoảng cách khoảng 2 mét. Lời nhắn kèm theo: khi xin Chúa cứu chúng ta khỏi sự dữ, trước hết mình cũng phải tránh xa sự dữ.</p>
<p>Ngày 29/03, vì dịch bệnh, không chỉ Xứ đoàn mà nhiều xứ đoàn khác tạm nghỉ giáo lý và lễ thiếu nhi. Một em ấu nhi tâm sự rằng em nhớ các bạn và các anh chị giáo lý viên; đó cũng là nỗi lòng của nhiều em và của các huynh trưởng. Xứ đoàn mời mọi người cầu nguyện cho dịch bệnh sớm chấm dứt để cuối tuần lại được gặp nhau.</p>
<h2>Trở lại sinh hoạt</h2>
<p>Sáng 07/05/2020, trong buổi tĩnh tâm Linh mục đoàn Giáo phận Thái Bình, Đức Giám mục thông báo các nhà thờ <strong>sinh hoạt lại bình thường</strong> (nguồn tin: Cha Tân Mĩ). Xứ đoàn vui mừng vì sắp được học giáo lý và nghe Cha Tuyên úy giảng lễ trở lại.</p>
`
},
{
  id: "2020-05-10-cau-nguyen-cho-mot-em-thieu-nhi",
  title: "Xin hiệp thông cầu nguyện cho một em thiếu nhi giáo khu 4 qua đời vì tai nạn",
  category: "thong-bao",
  date: "2020-05-10",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Xứ đoàn xin cộng đoàn cầu nguyện cho linh hồn một em thuộc giáo khu 4 bị tai nạn đuối nước tại Bình Dương, và chia buồn cùng gia đình.",
  tags: ["Cầu nguyện", "Chia buồn"],
  fb: FB,
  fbDate: "10/05/2020",
  body: `
<p>Ngày 10/05/2020, Xứ đoàn xin quý cộng đoàn hiệp thông cầu nguyện cho linh hồn một em thiếu nhi thuộc <strong>giáo khu 4</strong> Đền Thánh Bác Trạch, bị tai nạn đuối nước tại Lái Thiêu, Bình Dương. Xứ đoàn xin chia buồn cùng gia đình.</p>
<p>Lạy Chúa, xin cho em được nghỉ yên trong vòng tay Chúa.</p>
`
},
{
  id: "2020-05-30-thong-bao-da-ngoai-he-1-6",
  title: "Dã ngoại hè 1/6/2020 cho các em nhân Quốc tế Thiếu nhi",
  category: "thong-bao",
  date: "2020-05-30",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-05-30_97164574_1.jpg",
  caption: "Lịch trình buổi dã ngoại hè 2020",
  lead: "Ngày 1/6, Xứ đoàn tổ chức cuộc vui chơi dã ngoại cho thiếu nhi nhân ngày Quốc tế Thiếu nhi; lịch trình đăng kèm hình.",
  tags: ["Dã ngoại", "Hè 2020", "Thông báo"],
  photos: ["fb/2020/2020-05-30_97164574_1.jpg", "fb/2020/2020-05-30_97164574_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=275276697164574&set=pcb.275276777164566",
  fbDate: "30/05/2020",
  body: `
<p>Ngày 1/6 tới, Xứ đoàn tổ chức cuộc vui chơi <strong>dã ngoại hè 2020</strong> cho các em, để các em có một ngày Quốc tế Thiếu nhi thật ý nghĩa. Lịch trình chi tiết của buổi vui chơi được đăng thành hình kèm theo bài.</p>
`
},
{
  id: "2020-06-07-chao-co-dau-tien-sau-nghi-dich",
  title: "Lễ chào cờ đầu tiên sau kỳ nghỉ dịch dài",
  category: "tin-xu-doan",
  date: "2020-06-07",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-06-07_13245029_1.jpg",
  caption: "Hai huynh trưởng kéo cờ trong lễ chào cờ đầu tháng",
  lead: "Chúa nhật Chúa Ba Ngôi, lần đầu tiên sau kỳ nghỉ dịch, Xứ đoàn tổ chức chào cờ và tổng kết đầu tháng.",
  tags: ["Chào cờ", "Sau dịch"],
  photos: ["fb/2020/2020-06-07_13245029_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=281138813245029&set=a.186955705996674",
  fbDate: "07/06/2020",
  milestone: true, milestoneText: "Chào cờ đầu tiên sau kỳ nghỉ dịch",
  body: `
<p>Chúa nhật 07/06, lễ Chúa Ba Ngôi, Xứ đoàn lần đầu tiên tổ chức lễ chào cờ và tổng kết đầu tháng sau kỳ nghỉ dịch dài. Hai huynh trưởng lên kéo cờ như mọi tháng.</p>
<p>Xứ đoàn cảm ơn quý cộng đoàn đã luôn cầu nguyện và âm thầm giúp đỡ, nhất là cho chuyến đi chơi ngày 1/6.</p>
`
},
{
  id: "2020-06-14-le-minh-mau-thanh-chua-chau-thanh-the",
  title: "Lễ Mình Máu Thánh Chúa: Chầu Thánh Thể và bữa sữa chua dừa",
  category: "tin-xu-doan",
  date: "2020-06-14",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-06-14_96062264_1.jpg",
  caption: "Thiếu nhi chầu Thánh Thể trong lễ Mình Máu Thánh Chúa",
  lead: "Lễ quan trọng của thiếu nhi Thánh Thể: các em chầu Thánh Thể thay cho sinh hoạt thường lệ và có bữa sữa chua dừa sau thánh lễ.",
  tags: ["Mình Máu Thánh Chúa", "Chầu Thánh Thể"],
  photos: ["fb/2020/2020-06-14_96062264_1.jpg", "fb/2020/2020-06-14_96062264_2.jpg", "fb/2020/2020-06-14_96062264_3.jpg", "fb/2020/2020-06-14_96062264_4.jpg", "fb/2020/2020-06-14_96062264_5.jpg", "fb/2020/2020-06-15_12681259_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=286299796062264&set=pcb.286300679395509",
  fbDate: "14/06/2020",
  body: `
<p>Với thiếu nhi Thánh Thể, lễ Mình Máu Thánh Chúa là lễ rất quan trọng. Chúa nhật 14/06, Xứ đoàn vẫn học giáo lý như thường lệ nhưng thay vì sinh hoạt, các em <strong>chầu Thánh Thể</strong>.</p>
<p>Nhờ tình thương của quý Cha, quý Sơ và cộng đoàn, sau thánh lễ cả Xứ đoàn có bữa sữa chua dừa. Xứ đoàn hết lòng cảm ơn.</p>
<p>Hôm sau, Fanpage đăng ảnh vui về công việc thường ngày \"Nghỉ... Nghiêm...\" của các bạn tổ trưởng.</p>
`
},
{
  id: "2020-08-16-hop-phu-huynh-giay-khen-nam-hoc-moi",
  title: "Họp phụ huynh báo cáo năm qua, kế hoạch năm mới và mẫu giấy khen",
  category: "thong-bao",
  date: "2020-08-16",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-08-16_51678768_1.jpg",
  caption: "Buổi họp phụ huynh của Xứ đoàn",
  lead: "8h sáng 16/08/2020, Xứ đoàn họp phụ huynh báo cáo hoạt động năm qua và kế hoạch năm tới; mẫu giấy khen mới cũng được giới thiệu.",
  tags: ["Họp phụ huynh", "Năm học mới", "Giấy khen"],
  photos: ["fb/2020/2020-08-16_51678768_1.jpg", "fb/2020/2020-08-16_51678768_2.jpg", "fb/2020/2020-08-16_51678768_3.jpg", "fb/2020/2020-08-16_51678768_4.jpg", "fb/2020/2020-08-16_51678768_5.jpg", "fb/2020/2020-08-15_25053574_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=330134751678768&set=pcb.330135541678689",
  fbDate: "16/08/2020",
  body: `
<p>Lúc 8h sáng 16/08, Xứ đoàn tổ chức buổi họp phụ huynh để báo cáo hoạt động của năm qua và đưa ra kế hoạch cho năm tới. Xứ đoàn cảm ơn quý phụ huynh đã bỏ thời gian quý báu, và các ân nhân âm thầm giúp đỡ cả bằng lời cầu nguyện lẫn vật chất. Hình ảnh: Ban Truyền thông Xứ đoàn.</p>
<p>Trước đó (15/08), Xứ đoàn giới thiệu bản mẫu <strong>giấy khen</strong> năm nay dành cho các em hoàn thành chương trình học theo ngành, do Gieronimo Ngô Trường thiết kế.</p>
`
},
{
  id: "2020-08-20-tong-ket-nam-hoat-dong-an-mung",
  title: "Ôn lại kỷ niệm một năm hoạt động, chuẩn bị năm học mới",
  category: "tin-xu-doan",
  date: "2020-08-20",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-08-20_67975223_1.jpg",
  caption: "Xứ đoàn ngồi lại bên nhau mừng một năm hoạt động",
  lead: "Sau một năm vất vả, Xứ đoàn ngồi lại ôn kỷ niệm, ăn mừng và gửi lời cảm ơn quý Cha, Thầy, Sơ.",
  tags: ["Tổng kết", "Kỷ niệm"],
  photos: ["fb/2020/2020-08-20_67975223_1.jpg", "fb/2020/2020-08-20_67975223_2.jpg", "fb/2020/2020-08-20_67975223_3.jpg", "fb/2020/2020-08-20_67975223_4.jpg", "fb/2020/2020-08-20_67975223_5.jpg", "fb/2020/2020-08-22_47833405_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=333836867975223&set=pcb.333837301308513",
  fbDate: "20/08/2020",
  body: `
<p>Sau một năm hoạt động vất vả, Xứ đoàn ngồi lại bên nhau ôn lại kỷ niệm và ăn mừng, chuẩn bị cho năm học mới. Xứ đoàn gửi lời cảm ơn quý Cha, quý Thầy, quý Sơ và mọi người đã luôn ủng hộ, đồng hành.</p>
<p>Ngày 22/08, Fanpage đăng thêm bức ảnh hoàng hôn tại nhà thờ Bác Trạch (ảnh: JerThinh).</p>
`
},
{
  id: "2020-09-20-ca-doan-huynh-truong-tien-so-loan",
  title: "Tiếng hát huynh trưởng: tiễn Sơ Loan và \"Tất cả là hồng ân\"",
  category: "tin-xu-doan",
  date: "2020-09-20",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Ca khúc \"Nỗi lòng chúng con\" tặng Sơ Loan trước khi Sơ chuyển xứ, và ca đoàn huynh trưởng thể hiện \"Tất cả là hồng ân\".",
  tags: ["Chia tay", "Sơ Loan", "Ca đoàn huynh trưởng"],
  fb: FB,
  fbDate: "20/09/2020",
  body: `
<p>Trong buổi tối cầu nguyện chia tay <strong>Sơ Loan</strong> (Sơ chuyển công tác sang xứ khác), các huynh trưởng hát ca khúc <em>Nỗi lòng chúng con</em> do Luca Nguyễn Việt Thắng, một huynh trưởng, sáng tác để gửi lời cảm ơn chân thành. Ngày 30/08, Fanpage đăng đoạn điệp khúc làm bản giới thiệu. Xứ đoàn chúc Sơ luôn mạnh khỏe và làm tốt nhiệm vụ Chúa trao.</p>
<p>Ngày 20/09, Fanpage đăng một phần bài hát <em>Tất cả là hồng ân</em> do Ca đoàn Huynh trưởng Đền Thánh Bác Trạch thể hiện, trích từ bốn ca khúc dự kiến của ban ca Xứ đoàn.</p>
`
},
{
  id: "2020-09-30-van-nghe-trung-thu-hai-thanh-quan-thay",
  title: "Văn nghệ mừng hai thánh quan thầy và vui Trung Thu 2020",
  category: "thong-bao",
  date: "2020-09-30",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-09-30_74777972_1.jpg",
  caption: "Thông báo chương trình lễ hai thánh quan thầy và Trung Thu",
  lead: "Xứ đoàn mời cộng đoàn văn nghệ mừng lễ hai thánh quan thầy và vui Trung Thu cùng thiếu nhi, từ chầu Thánh Thể đến phá cỗ.",
  tags: ["Trung Thu", "Quan thầy", "Văn nghệ"],
  photos: ["fb/2020/2020-09-30_74777972_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=365809374777972&set=a.407640374852446",
  fbDate: "30/09/2020",
  body: `
<p>Ngày 15/09, Xứ đoàn hỏi các em mong chờ gì trong mùa Trung Thu để cân nhắc tổ chức. Ngày 01/10/2020, trong tâm tình tạ ơn, Xứ đoàn tổ chức <strong>văn nghệ nhân lễ kính hai thánh quan thầy</strong> của giáo xứ và <strong>vui Trung Thu</strong> cùng thiếu nhi Thánh Thể.</p>
<table>
<tr><th>Giờ</th><th>Nội dung</th></tr>
<tr><td>18h00</td><td>Chầu Thánh Thể</td></tr>
<tr><td>18h30</td><td>Thánh lễ</td></tr>
<tr><td>7h30 (tối, theo thông báo)</td><td>Rước đèn</td></tr>
<tr><td>7h45</td><td>Văn nghệ</td></tr>
<tr><td>8h30</td><td>Phá cỗ</td></tr>
</table>
`
},
{
  id: "2020-10-04-le-thanh-phanxico-assisi-y-luc-song-man-coi",
  title: "Chúa nhật lễ Thánh Phanxicô Assisi: chào cờ và Ý lực sống tháng Mân Côi",
  category: "tin-xu-doan",
  date: "2020-10-04",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-10-04_54453344_1.jpg",
  caption: "Chào cờ và tổng kết đầu tháng 10/2020",
  lead: "Chúa nhật 27 Thường niên, Xứ đoàn chào cờ, tổng kết tháng; Ý lực sống tháng 10 là \"Cầu nguyện với Đức Mẹ Mân Côi\".",
  tags: ["Chào cờ", "Mân Côi", "Ý lực sống"],
  photos: ["fb/2020/2020-10-04_54453344_1.jpg", "fb/2020/2020-10-04_54453344_2.jpg", "fb/2020/2020-10-04_54453344_3.jpg", "fb/2020/2020-10-04_54453344_4.jpg", "fb/2020/2020-10-04_54453344_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=369055654453344&set=pcb.369056427786600",
  fbDate: "04/10/2020",
  body: `
<p>Chúa nhật 27 Thường niên, cũng là lễ kính Thánh Phanxicô Assisi, Xứ đoàn chào cờ và tổng kết sau một tháng hoạt động.</p>
<p>Ý lực sống tháng này: <em>\"Cầu nguyện với Đức Mẹ Mân Côi.\"</em> Mỗi em nhận một bông hoa bảy cánh; mỗi ngày đọc kinh thì ghi lên một cánh, cuối tháng tổng kết xem ngành nào nhiều hoa nhất. Mỗi tuần, các ngành bốc thăm để cầu nguyện cho nhau.</p>
<p>Xin chúc mừng thiếu nhi 1, do chị Teresa Nguyễn Kim Loan dẫn dắt, giành phần thưởng nhất tháng.</p>
`
},
{
  id: "2020-10-28-thong-bao-rung-chuong-vang-cac-thanh",
  title: "Thông báo cuộc thi Rung chuông vàng tìm hiểu về các Thánh 2020",
  category: "thong-bao",
  date: "2020-10-28",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-10-28_69184049_1.jpg",
  caption: "Áp phích Rung chuông vàng tìm hiểu về các Thánh",
  lead: "Chiều Chúa nhật 01/11/2020 tại nhà thờ Bác Trạch, toàn Xứ đoàn thi Rung chuông vàng mừng lễ Các Thánh.",
  tags: ["Rung chuông vàng", "Các Thánh", "Thông báo"],
  photos: ["fb/2020/2020-10-28_69184049_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=388415269184049&set=a.407640374852446",
  fbDate: "28/10/2020",
  milestone: true, milestoneText: "Rung chuông vàng tìm hiểu về các Thánh",
  body: `
<p>Hòa chung niềm vui của Giáo hội mừng lễ các Thánh, Xứ đoàn tổ chức cuộc thi <strong>Rung chuông vàng tìm hiểu về các Thánh 2020</strong>, nhằm giúp các em hiểu sâu hơn về các Thánh.</p>
<p><strong>Ban tổ chức:</strong> Cha Tuyên úy Giuse Nguyễn Quốc Vương; Trợ úy Maria Phạm Thị Sim; Trưởng Xứ đoàn Gr Nguyễn Tố Bình.</p>
<ul>
<li>Thời gian: 14h Chúa nhật 01/11/2020. Địa điểm: nhà thờ Bác Trạch.</li>
<li>Thành phần: toàn bộ các em trong Xứ đoàn, kể cả huynh dự trưởng.</li>
<li>Chuẩn bị: mỗi người một bảng, phấn và giẻ lau bảng.</li>
<li>Nội quy: ai chép đáp án, quay ngang quay dọc hay nô đùa sẽ bị mời ra khỏi cuộc thi.</li>
</ul>
<h2>Thể lệ và giải thưởng</h2>
<p>Cuộc thi có 3 vòng: vòng 1 cho Ấu nhi và Thiếu nhi; vòng 2 cho Nghĩa sĩ, Hiệp sĩ và Huynh dự trưởng; vòng 3 là vòng về đích cho các bạn còn lại.</p>
<p>Giải nhất ngành Ấu nhi, Thiếu nhi, Nghĩa sĩ, Hiệp sĩ - Huynh dự trưởng và giải nhất toàn Xứ đoàn. Mọi bạn đạt giải được nhận cờ lưu niệm và phần quà của Xứ đoàn; giải nhất có thêm cúp và phong bì.</p>
`
},
{
  id: "2020-12-23-lam-hang-da-chuan-bi-giang-sinh-2020",
  title: "Huynh trưởng tự tay làm hang đá chuẩn bị Giáng Sinh 2020",
  category: "tin-xu-doan",
  date: "2020-12-23",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-12-23_51734617_1.jpg",
  caption: "Hang đá do anh chị em huynh trưởng làm",
  lead: "Các anh chị em huynh dự trưởng chuẩn bị lễ Giáng Sinh và tự tay làm hang đá của Xứ đoàn.",
  tags: ["Giáng Sinh 2020", "Hang đá", "Huynh trưởng"],
  photos: ["fb/2020/2020-12-23_51734617_1.jpg", "fb/2020/2020-12-23_51734617_2.jpg", "fb/2020/2020-12-23_51734617_3.jpg", "fb/2020/2020-12-23_51734617_4.jpg", "fb/2020/2020-12-23_51734617_5.jpg", "fb/2020/2020-12-20_35270562_1.jpg", "fb/2020/2020-12-20_35270562_2.jpg", "fb/2020/2020-12-20_35270562_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=429576251734617&set=pcb.429576691734573",
  fbDate: "23/12/2020",
  body: `
<p>Ngày 20/12, Fanpage đăng những công việc chuẩn bị cho lễ Mừng Chúa Giáng Sinh của các huynh dự trưởng. Ngày 23/12, Xứ đoàn khoe hang đá do chính tay anh chị em huynh trưởng cùng làm, và mời mọi người đến xem vào hôm sau.</p>
`
},
{
  id: "2020-12-26-dem-hoan-ca-giang-sinh-2020",
  title: "Đêm hoan ca mừng Chúa Giáng Sinh 2020 và tiết mục bốc quà",
  category: "tin-xu-doan",
  date: "2020-12-26",
  author: "Ban Truyền thông",
  image: D + "fb/2020/2020-12-26_98240449_1.jpg",
  caption: "Đêm hoan ca diễn nguyện mừng Chúa Giáng Sinh 2020",
  lead: "Đêm 24/12/2020, Xứ đoàn diễn nguyện mừng Chúa Giáng Sinh, cùng nhau bốc quà và dùng bát cháo gà.",
  tags: ["Giáng Sinh 2020", "Hoan ca", "Bốc quà"],
  photos: ["fb/2020/2020-12-26_98240449_1.jpg", "fb/2020/2020-12-26_98240449_2.jpg", "fb/2020/2020-12-26_98240449_3.jpg", "fb/2020/2020-12-26_98240449_4.jpg", "fb/2020/2020-12-26_98240449_5.jpg", "fb/2020/2020-12-26_91573393_1.jpg", "fb/2020/2020-12-26_91573393_2.jpg", "fb/2020/2020-12-26_91573393_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=431184598240449&set=pcb.431187634906812",
  fbDate: "26/12/2020",
  milestone: true, milestoneText: "Đêm hoan ca Giáng Sinh 2020",
  body: `
<p>Xứ đoàn xin gửi lời chúc Giáng Sinh an lành đến mọi người cùng loạt ảnh <strong>đêm hoan ca diễn nguyện mừng Chúa Giáng Sinh 2020</strong> (24/12). Xin tạ ơn Chúa vì mọi sự diễn ra tốt đẹp như mong đợi.</p>
<p>Sau đó là tiết mục <strong>bốc quà</strong>: nhận quà từ mọi người, cùng nhau bát cháo gà và tâm sự những câu chuyện.</p>
`
}
];
var ALB = {
  "2020-01-05-chua-nhat-hien-linh-chao-co-tong-ket": "Chào cờ Hiển Linh 2020",
  "2020-01-19-chuc-tet-cha-tin-vui-cha-pho-xu": "Chúc Tết Canh Tý 2020",
  "2020-01-28-hoi-cho-xuan-mung-3-tet-2020": "Hội chợ Xuân 2020",
  "2020-02-02-tham-chuc-tuoi-cu-gia-bong-da-huynh-truong": "Thăm cụ già mùng 9 Tết 2020",
  "2020-02-09-chao-co-tong-ket-thang-1-fanpage-1000": "Tổng kết tháng 1/2020",
  "2020-06-14-le-minh-mau-thanh-chua-chau-thanh-the": "Mình Máu Thánh Chúa 2020",
  "2020-08-16-hop-phu-huynh-giay-khen-nam-hoc-moi": "Họp phụ huynh 2020",
  "2020-08-20-tong-ket-nam-hoat-dong-an-mung": "Mừng một năm hoạt động 2020",
  "2020-10-04-le-thanh-phanxico-assisi-y-luc-song-man-coi": "Chào cờ tháng Mân Côi 2020",
  "2020-12-23-lam-hang-da-chuan-bi-giang-sinh-2020": "Hang đá Giáng Sinh 2020",
  "2020-12-26-dem-hoan-ca-giang-sinh-2020": "Giáng Sinh 2020"
};
var G = [];
for (var i = 0; i < P.length; i++) {
  var p = P[i];
  if (!p.photos || !ALB[p.id]) continue;
  for (var j = 0; j < p.photos.length; j++) {
    G.push({ src: D + p.photos[j], caption: p.caption, album: ALB[p.id], date: p.date, post: p.id });
  }
}
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
(window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2021.js ===== */
(function () {
/* Biên niên 2021 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
var D = "assets/img/photos/";
var FB = "https://www.facebook.com/tnttbactrach";
var P = [
{
  id: "2021-01-04-chia-tay-cha-tuyen-uy",
  title: "Lời tri ân gửi Cha Tuyên úy khi Cha nhận sứ vụ mới",
  category: "tin-xu-doan",
  date: "2021-01-04",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Sau hai năm đồng hành, Xứ đoàn gửi Cha Tuyên úy lời cảm ơn và lời chúc qua một đoạn video do Huynh trưởng biên tập.",
  tags: ["Tri ân", "Cha Tuyên úy", "Chia tay"],
  fb: FB,
  fbDate: "04/01/2021",
  body: `
<p>Đầu năm 2021, Xứ đoàn đăng lên Fanpage một đoạn video gửi Cha Tuyên úy, vị linh mục đã ở bên các em suốt hai năm qua. Thời gian ấy không quá dài, cũng chẳng quá ngắn, nhưng đủ để Cha và thiếu nhi cùng vun đắp nhiều kỷ niệm.</p>
<p>Các em cảm ơn Cha vì đã luôn nâng đỡ và cầu nguyện cho Xứ đoàn. Dù không còn đồng hành sát bên trên chặng đường phía trước, các em hứa vẫn dõi theo, nhớ về Cha và nhớ đến Cha trong lời cầu nguyện. Xứ đoàn kính chúc Cha luôn nhiệt huyết và tràn đầy bình an trong Chúa với sứ vụ mới.</p>
<p class="note">Video do Huynh trưởng Thịnh biên tập; Ban Truyền thông xin quý cộng đoàn niệm tình cho những thiếu sót nếu có.</p>
`
},
{
  id: "2021-04-15-giai-bong-da-tu-hung-2021",
  title: "Giải bóng đá Tứ hùng Cup TNTT Đền Thánh Bác Trạch 2021: FC Khu 2 lên ngôi",
  category: "tin-xu-doan",
  date: "2021-04-15",
  author: "Ban Truyền thông",
  image: D + "fb/2021/2021-04-15_44876327_1.jpg",
  caption: "Trận chung kết giải bóng đá Tứ hùng tại sân bóng Bác Trạch",
  lead: "Tối 14/04/2021, trận chung kết giữa FC Khu 2 và FC Khu 4 khép lại giải bóng đá đầu tiên do Xứ đoàn tổ chức; FC Khu 2 thắng 4-1.",
  tags: ["Bóng đá", "Giải Tứ hùng", "Thể thao"],
  photos: ["fb/2021/2021-04-14_04888681_1.jpg", "fb/2021/2021-04-15_44876327_1.jpg", "fb/2021/2021-04-15_44876327_2.jpg", "fb/2021/2021-04-15_44876327_3.jpg", "fb/2021/2021-04-15_44876327_4.jpg", "fb/2021/2021-04-15_44876327_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=498159144876327&set=pcb.498170531541855",
  fbDate: "15/04/2021",
  milestone: true, milestoneText: "Giải bóng đá Tứ hùng lần đầu tiên",
  body: `
<p>Lúc 19 giờ 30 ngày 14/04/2021, tại sân bóng Bác Trạch, trận chung kết Giải bóng đá Tứ hùng Cup TNTT Đền Thánh Bác Trạch 2021 diễn ra giữa hai đội U16: FC Khu 2 và FC Khu 4, với sự hiện diện của Cha Phụ tá và Thầy Phó tế.</p>
<p>Hiệp một hai đội đều chơi quyết liệt nhưng chưa ai ghi bàn, tỉ số 0-0. Sang hiệp hai, FC Khu 2 dâng cao đội hình và mở tỉ số ở phút thứ 5. FC Khu 4 sớm gỡ hòa 1-1, song Khu 2 tiếp tục đẩy cao pressing, ghi thêm hai bàn rồi ấn định tỉ số 4-1 ở những phút cuối.</p>
<h2>Kết quả chung cuộc</h2>
<ul>
<li>Hạng nhất: FC Khu 2</li>
<li>Hạng nhì: FC Khu 4</li>
<li>Hạng ba: FC Khu 3</li>
<li>Khuyến khích: FC Khu 1</li>
</ul>
<p>Vì đây là lần đầu Xứ đoàn tổ chức giải nên còn nhiều điều chưa được chuyên nghiệp; Ban tổ chức xin quý vị thông cảm và chân thành cảm ơn mọi người đã ủng hộ.</p>
`
},
{
  id: "2021-04-30-ve-chai-gay-quy",
  title: "Thiếu nhi đi thu gom ve chai gây quỹ Xứ đoàn",
  category: "tin-xu-doan",
  date: "2021-04-30",
  author: "Ban Truyền thông",
  image: D + "fb/2021/2021-04-30_77269767_1.jpg",
  caption: "Các em thiếu nhi thu gom ve chai gây quỹ",
  lead: "Ngày 30/04/2021, các em thiếu nhi thánh thể cùng đi thu gom ve chai để gây quỹ, với sự giúp đỡ của quý phụ huynh và ông bà.",
  tags: ["Gây quỹ", "Ve chai", "Thiếu nhi"],
  photos: ["fb/2021/2021-04-30_77269767_1.jpg", "fb/2021/2021-04-30_77269767_2.jpg", "fb/2021/2021-04-30_77269767_3.jpg", "fb/2021/2021-04-30_77269767_4.jpg", "fb/2021/2021-04-30_77269767_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=507558077269767&set=pcb.507560853936156",
  fbDate: "30/04/2021",
  body: `
<p>Ngày 30/04/2021, các em thiếu nhi thánh thể cùng nhau đi thu gom ve chai để gây quỹ cho Xứ đoàn. Đây là một việc làm giản dị, nhưng giúp các em biết góp sức nhỏ bé của mình cho sinh hoạt chung.</p>
<p>Xứ đoàn xin chân thành cảm ơn quý phụ huynh và các ông bà đã giúp đỡ các em rất nhiều trong buổi hôm ấy.</p>
`
},
{
  id: "2021-08-07-mung-sinh-nhat-cha-pho-ta-va-truong-hong-hanh",
  title: "Mừng sinh nhật Cha Phụ tá và Trưởng Têrêsa Trần Hồng Hạnh",
  category: "tin-xu-doan",
  date: "2021-08-07",
  author: "Ban Truyền thông",
  image: D + "fb/2021/2021-08-09_41011520_1.jpg",
  caption: "Xứ đoàn chúc mừng sinh nhật Cha Phụ tá",
  lead: "Giữa mùa dịch căng thẳng, ngày 07/08/2021 Xứ đoàn vẫn có một ngày nhiều niềm vui: mừng sinh nhật Cha Phụ tá và Trưởng Têrêsa Trần Hồng Hạnh.",
  tags: ["Sinh nhật", "Cha Phụ tá", "Huynh trưởng"],
  photos: ["fb/2021/2021-08-09_41011520_1.jpg", "fb/2021/2021-08-09_41011520_2.jpg", "fb/2021/2021-08-09_41011520_3.jpg", "fb/2021/2021-08-09_41011520_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=570140541011520&set=pcb.570142001011374",
  fbDate: "09/08/2021",
  body: `
<p>Ngày 07/08/2021, giữa những ngày dịch bệnh căng thẳng, thiếu nhi Thánh Thể Đền Thánh Bác Trạch có một ngày nhiều niềm vui: chúc mừng sinh nhật Cha Phụ tá.</p>
<p>Các em xin cầu chúc Cha luôn bình an trong ơn Chúa, khỏe mạnh, vui tươi, làm tròn sứ mệnh người linh mục và là người Cha dẫn dắt, đồng hành cùng thiếu nhi, để tình thân giữa Cha và Xứ đoàn ngày càng gắn bó.</p>
<p>Cũng trong ngày này là sinh nhật của Trưởng Têrêsa Trần Hồng Hạnh. Xứ đoàn chúc Trưởng tuổi mới luôn vui vẻ, lạc quan và nhiệt huyết hơn nữa trong công việc đưa Lời Chúa đến gần các em.</p>
`
},
{
  id: "2021-09-20-thong-bao-trung-thu-2021",
  title: "Trung thu 2021: thánh lễ 18 giờ 30, rước đèn và liên hoan nhỏ",
  category: "thong-bao",
  date: "2021-09-20",
  author: "Ban Truyền thông",
  image: D + "fb/2021/2021-09-20_21731005_1.jpg",
  caption: "Thông báo chương trình Trung thu của Xứ đoàn",
  lead: "Xứ đoàn thông báo thánh lễ lúc 18 giờ 30, sau đó rước đèn và một buổi liên hoan Trung thu nhỏ cho các em.",
  tags: ["Trung thu", "Rước đèn", "Thông báo"],
  photos: ["fb/2021/2021-09-20_21731005_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=596279021731005&set=a.407640381519112",
  fbDate: "20/09/2021",
  body: `
<p>Đêm Trung thu năm nay, Xứ đoàn sẽ có thánh lễ lúc 18 giờ 30. Sau lễ là phần rước đèn và một buổi liên hoan Trung thu nhỏ dành cho các em thiếu nhi trong Xứ đoàn.</p>
<p>Xứ đoàn chúc mọi người một mùa Trung thu vui vẻ, ấm áp bên gia đình, người thân và bạn bè.</p>
`
},
{
  id: "2021-10-20-chuc-mung-ngay-phu-nu-viet-nam",
  title: "Chúc mừng Ngày Phụ nữ Việt Nam 20/10",
  category: "tin-xu-doan",
  date: "2021-10-20",
  author: "Ban Truyền thông",
  image: D + "fb/2021/2021-10-20_19783355_1.jpg",
  caption: "Thiệp chúc mừng Ngày Phụ nữ Việt Nam 20/10/2021",
  lead: "Xứ đoàn gửi lời chúc đến quý Sơ, quý phụ huynh và các bạn nữ trong Xứ đoàn nhân ngày 20/10.",
  tags: ["20/10", "Lời chúc"],
  photos: ["fb/2021/2021-10-20_19783355_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=615755519783355&set=a.407640374852446",
  fbDate: "20/10/2021",
  body: `
<p>Nhân Ngày Phụ nữ Việt Nam 20/10, Xứ đoàn xin kính chúc quý Sơ, quý phụ huynh cùng toàn thể các bạn nữ trong Xứ đoàn một ngày vui vẻ, tràn đầy hồng ân Thiên Chúa, luôn xinh đẹp và mạnh khỏe.</p>
`
},
{
  id: "2021-11-21-ruoc-le-lan-dau-20-em",
  title: "Thánh lễ Rước Lễ Lần Đầu cho 20 em ngày Chúa Kitô Vua 2021",
  category: "tin-xu-doan",
  date: "2021-11-21",
  author: "Ban Truyền thông",
  image: D + "fb/2021/2021-11-23_47656592_1.jpg",
  caption: "Các em lãnh nhận bí tích Thánh Thể lần đầu",
  lead: "Chiều Chúa nhật 21/11/2021, lễ Chúa Kitô Vua Vũ Trụ, 20 em thiếu nhi của giáo xứ lần đầu xưng tội rước lễ.",
  tags: ["Rước lễ lần đầu", "Chúa Kitô Vua", "Giáo lý"],
  photos: ["fb/2021/2021-11-23_47656592_1.jpg", "fb/2021/2021-11-23_47656592_2.jpg", "fb/2021/2021-11-23_47656592_3.jpg", "fb/2021/2021-11-23_47656592_4.jpg", "fb/2021/2021-11-23_47656592_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=637023147656592&set=pcb.637031724322401",
  fbDate: "23/11/2021",
  milestone: true, milestoneText: "Rước Lễ Lần Đầu cho 20 em",
  body: `
<p>Lúc 16 giờ chiều Chúa nhật 21/11/2021, cùng Hội Thánh mừng kính trọng thể Chúa Kitô Vua Vũ Trụ, Đoàn Thiếu nhi giáo xứ hân hoan tổ chức Thánh lễ Rước Lễ Lần Đầu cho 20 em.</p>
<p>Nhờ sự quan tâm của Cha xứ, quý Sơ và các anh chị giáo lý viên, cùng công sức học hỏi của các em và sự giúp đỡ của quý phụ huynh, 20 em đã hoàn tất chương trình giáo lý và đủ điều kiện lãnh nhận bí tích Hòa giải và Thánh Thể. Cha xứ và quý Sơ đã giúp các em chuẩn bị kỹ cả tâm hồn lẫn thể xác.</p>
<p>Trong khung cảnh trang nghiêm, niềm háo hức, hồi hộp và vui mừng hiện rõ trên gương mặt các em và cha mẹ các em, khi lần đầu được đón Chúa vào lòng. Xin Chúa luôn đồng hành với các em trên quãng đường phía trước.</p>
`
},
{
  id: "2021-12-26-hang-da-va-doi-qua-giang-sinh-2021",
  title: "Giáng Sinh 2021: Huynh dự trưởng dựng hang đá, Huynh trưởng trao quà cho nhau",
  category: "tin-xu-doan",
  date: "2021-12-26",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Các bạn Huynh dự trưởng chung tay dựng hang đá chuẩn bị Giáng Sinh, và sau lễ Huynh trưởng giữ truyền thống đổi quà cho nhau.",
  tags: ["Giáng Sinh", "Hang đá", "Huynh trưởng"],
  fb: FB,
  fbDate: "26/12/2021",
  body: `
<p>Ngày 11/12/2021, không khí Giáng Sinh đã đến gần. Các bạn Huynh dự trưởng mỗi người một việc, chung tay làm nên chiếc hang đá lộng lẫy để đón Chúa Giáng Sinh.</p>
<p>Sau đại lễ, Xứ đoàn nhắc lại một truyền thống đẹp của các Huynh trưởng: mỗi người chuẩn bị một phần quà để đổi cho nhau. Sau thánh lễ, mọi người quây quần bên hang đá do chính mình dựng nên, trò chuyện và trao nhau những lời chúc tốt đẹp. Xứ đoàn chúc mọi người một mùa Giáng Sinh an lành.</p>
`
}
];
var ALB = {
  "2021-04-15-giai-bong-da-tu-hung-2021": "Giải bóng đá Tứ hùng 2021",
  "2021-04-30-ve-chai-gay-quy": "Ve chai gây quỹ 2021",
  "2021-08-07-mung-sinh-nhat-cha-pho-ta-va-truong-hong-hanh": "Sinh nhật Cha Phụ tá 2021",
  "2021-11-21-ruoc-le-lan-dau-20-em": "Rước Lễ Lần Đầu 2021"
};
var G = [];
for (var i = 0; i < P.length; i++) {
  var p = P[i];
  if (!p.photos || !ALB[p.id]) continue;
  for (var j = 0; j < p.photos.length; j++) {
    G.push({ src: D + p.photos[j], caption: p.caption, album: ALB[p.id], date: p.date, post: p.id });
  }
}
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
(window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2022.js ===== */
(function () {
/* Biên niên 2022 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
var D = "assets/img/photos/";
var FB = "https://www.facebook.com/tnttbactrach";
var P = [
{
  id: "2022-01-13-tri-an-cha-giuse",
  title: "Tri ân Cha Giuse sau hai năm đồng hành với Xứ đoàn",
  category: "tin-xu-doan",
  date: "2022-01-13",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-01-13_37957476_1.jpg",
  caption: "Xứ đoàn gửi lời tri ân Cha Giuse",
  lead: "Hai năm ở Đền Thánh Bác Trạch, Cha Giuse luôn hiền lành, điềm đạm và đồng hành với thiếu nhi; Xứ đoàn gửi lời cảm ơn và cầu chúc Cha.",
  tags: ["Tri ân", "Cha Giuse", "Chia tay"],
  photos: ["fb/2022/2022-01-13_37957476_1.jpg", "fb/2022/2022-01-13_37957476_2.jpg", "fb/2022/2022-01-13_37957476_3.jpg", "fb/2022/2022-01-13_37957476_4.jpg", "fb/2022/2022-01-13_37957476_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=667347637957476&set=pcb.667348257957414",
  fbDate: "13/01/2022",
  body: `
<p>“Một ngày nên nghĩa, chuyến đò nên quen.” Với Xứ đoàn, hai năm Cha Giuse ở Đền Thánh Bác Trạch là quãng thời gian không quá ngắn cũng không quá dài, nhưng vô cùng quý giá.</p>
<p>Các em được gặp một vị mục tử hiền lành, điềm đạm. Sự đức độ, nhã nhặn của Cha giúp các em cảm nhận tình yêu nhân hậu của Đức Kitô trong từng lời Cha nói và việc Cha làm. Với Xứ đoàn thiếu nhi thánh thể, Cha luôn ở bên nâng đỡ, dạy dỗ bằng những lời giảng quý báu và lời cầu nguyện của Cha.</p>
<p>Xứ đoàn kính chúc Cha luôn mạnh khỏe, tràn đầy hồng ân Thiên Chúa để chu toàn công việc và ý định của Ngài.</p>
`
},
{
  id: "2022-02-02-hoi-cho-tet-nham-dan-2022",
  title: "Hội chợ Tết Nhâm Dần 2022 mở cửa từ 7 giờ sáng mùng 3 Tết",
  category: "thong-bao",
  date: "2022-02-02",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-02-02_66770953_1.jpg",
  caption: "Giới thiệu Hội chợ Tết 2022",
  lead: "Xứ đoàn mời mọi người đến hội chợ Tết lúc 7 giờ sáng mùng 3 Tết để vui chơi và góp vào quỹ Xứ đoàn.",
  tags: ["Hội chợ Tết", "Nhâm Dần", "Gây quỹ"],
  photos: ["fb/2022/2022-02-02_66770953_1.jpg", "fb/2022/2022-02-02_66770953_2.jpg", "fb/2022/2022-02-02_66770953_3.jpg", "fb/2022/2022-02-02_66770953_4.jpg", "fb/2022/2022-02-02_66770953_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=679212866770953&set=pcb.679241226768117",
  fbDate: "02/02/2022",
  milestone: true, milestoneText: "Hội chợ Tết Nhâm Dần 2022",
  body: `
<p>Bạn chưa biết vui chơi ở đâu dịp Tết? Hãy đến hội chợ Tết của Xứ đoàn Thiếu nhi Thánh Thể Lòng Chúa Thương Xót, nơi có rất nhiều trò chơi và phần quà hấp dẫn, và cũng là dịp góp phần vào quỹ Xứ đoàn.</p>
<ul>
<li><strong>Thời gian:</strong> 7 giờ sáng ngày mùng 3 Tết</li>
<li><strong>Giá vé:</strong> 2.500 đồng một vé, hoặc 10.000 đồng cho 4 vé</li>
</ul>
<p>Xứ đoàn chúc mọi người một ngày đầu xuân vui vẻ và đầy ý nghĩa.</p>
`
},
{
  id: "2022-03-20-mua-chay-bac-ai-tham-nguoi-kho",
  title: "Mùa Chay bác ái: thiếu nhi thăm người già yếu, bệnh tật trong giáo xứ",
  category: "tin-xu-doan",
  date: "2022-03-20",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-03-20_87196104_1.jpg",
  caption: "Các em thiếu nhi đến thăm và trao quà bác ái",
  lead: "Dành dụm suốt Mùa Chay, các em thiếu nhi cùng giáo lý viên đi thăm những người khó khăn, bệnh tật, cao tuổi trong giáo xứ.",
  tags: ["Mùa Chay", "Bác ái", "Thăm người nghèo"],
  photos: ["fb/2022/2022-03-20_87196104_1.jpg", "fb/2022/2022-03-20_87196104_2.jpg", "fb/2022/2022-03-20_87196104_3.jpg", "fb/2022/2022-03-20_87196104_4.jpg", "fb/2022/2022-03-20_87196104_5.jpg", "fb/2022/2022-03-26_02494293_1.jpg", "fb/2022/2022-03-26_02494293_2.jpg", "fb/2022/2022-03-26_02494293_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=708294687196104&set=pcb.708296683862571",
  fbDate: "20/03/2022",
  body: `
<blockquote>“Ai cho một trong những kẻ bé nhỏ này uống, dù chỉ là một chén nước lã mà thôi, vì kẻ ấy là môn đệ của Thầy, thì Thầy bảo thật anh em, người đó sẽ không mất phần thưởng đâu.”<cite>Mt 10,42</cite></blockquote>
<p>Mùa Chay là mùa sống bác ái, yêu thương, đó là lời mời gọi của Hội Thánh. Đáp lại, các em thiếu nhi giáo xứ Đền Thánh Bác Trạch cùng các anh chị giáo lý viên đã đóng góp khoản tiền nhỏ dành dụm suốt Mùa Chay để đi thăm những người có hoàn cảnh khó khăn, người bệnh, người già và người đau yếu trong giáo xứ.</p>
<p>Qua trải nghiệm thực tế, các em nhận ra mình may mắn và quanh mình còn nhiều hoàn cảnh cần được giúp đỡ, quan tâm. Mong những hành động nhỏ mà ý nghĩa lớn ấy sẽ tiếp thêm động lực cho các em trên hành trình tìm tri thức và ý nghĩa cuộc sống.</p>
<p>Bộ ảnh bổ sung trên Fanpage ngày 26/03 đi kèm câu Lời Chúa về việc cho đi (Lc 6,38).</p>
`
},
{
  id: "2022-03-25-bong-da-thieu-nhi-toi-2-4-6",
  title: "Bóng đá thiếu nhi tối thứ Hai, Tư, Sáu để chuẩn bị giải Tứ hùng",
  category: "thong-bao",
  date: "2022-03-25",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-03-25_63562143_1.jpg",
  caption: "Các em tập đá bóng buổi tối",
  lead: "Mỗi tối thứ Hai, Tư, Sáu lúc 19 giờ 30, Xứ đoàn mở sân bóng cho các em vui chơi và tập luyện trước giải Tứ hùng truyền thống giữa bốn khu.",
  tags: ["Bóng đá", "Thể thao", "Thánh Don Bosco"],
  photos: ["fb/2022/2022-03-25_63562143_1.jpg", "fb/2022/2022-03-25_63562143_2.jpg", "fb/2022/2022-03-25_63562143_3.jpg", "fb/2022/2022-03-25_63562143_4.jpg", "fb/2022/2022-03-25_63562143_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=711300963562143&set=pcb.711309043561335",
  fbDate: "25/03/2022",
  body: `
<blockquote>“Các con cứ vui chơi, miễn là đừng phạm tội.”<cite>Thánh Don Bosco</cite></blockquote>
<p>Trẻ em cần được chăm sóc và giáo dục tốt cả tinh thần lẫn thể chất. Bóng đá giúp các em cải thiện thể lực, sự khéo léo và tư duy đồng đội.</p>
<p>Vì thế, Xứ đoàn tổ chức cho các em đá bóng vào <strong>tối thứ Hai, thứ Tư, thứ Sáu, lúc 19 giờ 30</strong>, để các em có sân chơi bổ ích và thời gian bên bạn bè thay vì mải mê với điện thoại. Các em còn được thử sức trước Cha Tuyên úy, một trung vệ nhỏ người nhưng nhiều kinh nghiệm. Đây cũng là dịp luyện tập cho giải Tứ hùng truyền thống giữa bốn khu sắp tới do Xứ đoàn tổ chức.</p>
`
},
{
  id: "2022-07-17-thong-bao-trai-he-2022",
  title: "Thông báo Trại hè truyền thống 2022 với chủ đề “Nối kết trong Giêsu”",
  category: "thong-bao",
  date: "2022-07-17",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-07-17_49443227_1.jpg",
  caption: "Áp phích Trại hè 2022",
  lead: "Xứ đoàn Lòng Chúa Thương Xót mời các em thiếu nhi trong giáo xứ tham dự trại hè với chủ đề “Nối kết trong Giêsu”.",
  tags: ["Trại hè", "Thông báo", "Nối kết trong Giêsu"],
  photos: ["fb/2022/2022-07-17_49443227_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=785823449443227&set=a.407640381519112",
  fbDate: "17/07/2022",
  body: `
<p>Xứ đoàn Lòng Chúa Thương Xót thông báo tổ chức trại hè truyền thống 2022 dành cho các em thiếu nhi trong giáo xứ.</p>
<ul>
<li><strong>Chủ đề:</strong> Nối kết trong Giêsu</li>
<li><strong>Ý nghĩa:</strong> liên kết các em thiếu nhi trong Xứ đoàn trong tình yêu mến Chúa.</li>
<li><strong>Mục đích:</strong> tạo sân chơi lành mạnh trong những ngày hè, phát huy sự sáng tạo, tinh thần đồng đội và sự gắn kết giữa các em.</li>
</ul>
<p>Xin quý phụ huynh thông báo để con em tham gia. Mọi thắc mắc, góp ý xin nhắn trực tiếp cho Fanpage của Xứ đoàn.</p>
`
},
{
  id: "2022-07-22-trai-he-2022-noi-ket-trong-giesu",
  title: "Trại hè 2022 “Nối kết trong Giêsu”: khai mạc, nhập trại và trò chơi đồng đội",
  category: "tin-xu-doan",
  date: "2022-07-22",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-07-22_82453367_1.jpg",
  caption: "Khai mạc Trại hè 2022",
  lead: "Ngày 21–22/07/2022, trại hè khai mạc với đôi lời của Cha xứ, nghi thức nhập trại đầy nước và bột, rồi các trò chơi đồng đội như thi vẽ.",
  tags: ["Trại hè", "Nối kết trong Giêsu", "Trò chơi"],
  photos: ["fb/2022/2022-07-22_82453367_1.jpg", "fb/2022/2022-07-22_82453367_2.jpg", "fb/2022/2022-07-22_82453367_3.jpg", "fb/2022/2022-07-22_92452506_1.jpg", "fb/2022/2022-07-22_92452506_2.jpg", "fb/2022/2022-07-22_92452506_3.jpg", "fb/2022/2022-07-25_25595796_1.jpg", "fb/2022/2022-07-25_25595796_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=789055382453367&set=pcb.789019682456937",
  fbDate: "22/07/2022",
  milestone: true, milestoneText: "Trại hè 2022 “Nối kết trong Giêsu”",
  body: `
<h2>Khai mạc</h2>
<p>Cha xứ có đôi lời với các em thiếu nhi, cùng Hội đồng Mục vụ phát biểu và khai mạc trại hè 2022 với chủ đề “Nối kết trong Giêsu”.</p>
<h2>Nghi thức nhập trại</h2>
<p>Trong không khí háo hức, các em gặp thử thách đầu tiên của ngày trại là nghi thức nhập trại. Cha Tuyên úy, quý Thầy và quý Sơ là những người nhập trại đầu tiên; đội 1 chào đón bằng bàn tưới nước và những nắm bột đậm đà.</p>
<h2>Phần chơi đồng đội</h2>
<p>Trò chơi đầu tiên là thi vẽ: các thành viên của từng đội nghe hiệu lệnh còi của quản trò rồi lần lượt lên vẽ theo chủ đề được giao. Các em đều rất náo nức. Ban Truyền thông cập nhật ảnh theo từng phần và từng trò chơi trên Fanpage.</p>
`
},
{
  id: "2022-09-15-trung-thu-2022-anh-trang-giesu",
  title: "Trung thu 2022 “Ánh trăng Giêsu”: rước đèn, văn nghệ và biểu diễn thời trang",
  category: "tin-xu-doan",
  date: "2022-09-15",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-09-15_25487809_1.jpg",
  caption: "Thiếu nhi Xứ đoàn đón Trung thu 2022",
  lead: "Chương trình Trung thu với chủ đề “Ánh trăng Giêsu” có rước đèn, giao lưu, phá cỗ trông trăng, văn nghệ và tiết mục thời trang của các em.",
  tags: ["Trung thu", "Ánh trăng Giêsu", "Văn nghệ"],
  photos: ["fb/2022/2022-09-15_25487809_1.jpg", "fb/2022/2022-09-15_25487809_2.jpg", "fb/2022/2022-09-15_25487809_3.jpg", "fb/2022/2022-09-15_25487809_4.jpg", "fb/2022/2022-09-15_25487809_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=825377625487809&set=pcb.825382168820688",
  fbDate: "15/09/2022",
  milestone: true, milestoneText: "Trung thu “Ánh trăng Giêsu” 2022",
  body: `
<p>Một cái Tết Trung thu vui vẻ và ý nghĩa nữa đã qua. Hòa trong không khí tưng bừng của thiếu nhi cả nước, TNTT Đền Thánh Bác Trạch tổ chức Trung thu với chủ đề “Ánh trăng Giêsu”.</p>
<p>Chương trình là dịp để các em rước đèn, giao lưu, học hỏi, vui chơi, phá cỗ trông trăng, cùng các tiết mục văn nghệ như múa, hát, kịch và đặc biệt là phần biểu diễn thời trang do chính các em thực hiện.</p>
<p>Xứ đoàn xin cảm ơn quý Cha, quý Thầy, quý Dì và các ân nhân đã giúp đỡ về vật chất lẫn tinh thần; cảm ơn quý phụ huynh đã ủng hộ. Lời cảm ơn đặc biệt gửi Cha Tuyên úy, người tự thiết kế sân khấu và dậy từ 7 giờ sáng cùng các em đi chặt chuối, chặt tre để dựng nên sân khấu giản dị mà đẹp.</p>
`
},
{
  id: "2022-10-04-mung-thanh-phanxico-assisi-huynh-du-truong",
  title: "Mừng lễ Thánh Phanxicô Assisi, bổn mạng của các Huynh dự trưởng",
  category: "phung-vu",
  date: "2022-10-04",
  author: "Các Huynh dự trưởng",
  image: D + "fb/2022/2022-10-04_30565677_1.jpg",
  caption: "Huynh dự trưởng mừng bổn mạng Thánh Phanxicô Assisi",
  lead: "Ngày 04/10, Hội Thánh mừng Thánh Phanxicô Assisi, bổn mạng các Huynh dự trưởng; các bạn gửi lời cảm ơn và xin cầu nguyện.",
  tags: ["Bổn mạng", "Thánh Phanxicô Assisi", "Huynh dự trưởng"],
  photos: ["fb/2022/2022-10-04_30565677_1.jpg", "fb/2022/2022-10-04_30565677_2.jpg", "fb/2022/2022-10-04_30565677_3.jpg", "fb/2022/2022-10-04_30565677_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=417174730565677&set=pcb.417175020565648",
  fbDate: "04/10/2022",
  body: `
<p>Ngày 04/10, toàn Hội Thánh mừng kính Thánh Phanxicô Assisi, cũng là bổn mạng của các Huynh dự trưởng.</p>
<p>Các bạn xin cảm ơn quý Cha, quý Dì và mọi người đã giúp đỡ, hướng dẫn trong những năm qua để các bạn chu toàn bổn phận dẫn dắt các em trên đường đức tin. Các bạn xin cầu nguyện cho mình nên giống Thánh Phanxicô: từ bỏ vật chất, sống khó nghèo và làm chứng nhân Tin Mừng để mở mang Nước Chúa. Các bạn cũng xin lỗi về những điều chưa đúng và mong được tiếp tục đồng hành, nâng đỡ để hoàn thiện bản thân trong sứ vụ Huynh trưởng.</p>
`
},
{
  id: "2022-10-30-thang-man-coi-2022-va-y-luc-song-thang-11",
  title: "Tháng Mân Côi 2022: sinh hoạt Chúa nhật, Hoa thiêng dâng Mẹ và Ý lực sống tháng 11",
  category: "phung-vu",
  date: "2022-10-30",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-10-16_19617928_1.jpg",
  caption: "Sinh hoạt chiều Chúa nhật trong tháng Mân Côi",
  lead: "Xứ đoàn tổng kết tháng Mân Côi với hoạt động Hoa thiêng dâng Mẹ và nhận hai Ý lực sống cho tháng cầu cho các linh hồn.",
  tags: ["Mân Côi", "Hoa thiêng", "Ý lực sống"],
  photos: ["fb/2022/2022-10-16_19617928_1.jpg", "fb/2022/2022-10-16_19617928_2.jpg", "fb/2022/2022-10-16_19617928_3.jpg", "fb/2022/2022-10-16_19617928_4.jpg", "fb/2022/2022-10-30_08623489_1.jpg", "fb/2022/2022-10-30_08623489_2.jpg", "fb/2022/2022-10-30_08623489_3.jpg", "fb/2022/2022-10-30_08623489_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=436596608623489&set=pcb.436591951957288",
  fbDate: "30/10/2022",
  body: `
<blockquote>“Hãy để trẻ em đến với Thầy, đừng ngăn cấm chúng, vì Nước Trời là của những ai giống như chúng.”<cite>Mt 19,14</cite></blockquote>
<p>Chiều Chúa nhật 16/10/2022, các em có buổi sinh hoạt với trò chơi và bài cử điệu, đầy tiếng cười. Cha Tuyên úy và Dì cũng đưa ra các ý lực sống để các em sống tốt và dâng lời cầu nguyện kính Đức Mẹ trong tháng Mân Côi.</p>
<p>Ngày 30/10, Xứ đoàn tổng kết tháng Mân Côi: ngành Thiếu nhi dẫn đầu thi đua trong tháng, và hoạt động “Hoa thiêng dâng Mẹ” với lời kinh, lời cầu nguyện và việc tốt mỗi tối đã tạo nên một Cây Mân Côi nhỏ tặng Mẹ Maria.</p>
<h2>Ý lực sống tháng 11</h2>
<ul>
<li>Mỗi tối đọc kinh cầu cho các linh hồn.</li>
<li>Mỗi ngày bớt ít tiền ăn sáng, cuối tháng xin lễ cầu cho các linh hồn.</li>
</ul>
`
},
{
  id: "2022-10-31-ban-hoa-va-huong-thang-cau-linh-hon",
  title: "Bán hoa và hương gây quỹ nhân tháng cầu cho các linh hồn",
  category: "thong-bao",
  date: "2022-10-31",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-10-31_51902748_1.jpg",
  caption: "Hoa và hương Xứ đoàn bán dịp lễ Các Linh hồn",
  lead: "Chiều thứ Ba 01/11/2022, Xứ đoàn bán hoa và hương tại Đền Thánh để gây quỹ cho thiếu nhi.",
  tags: ["Tháng 11", "Các linh hồn", "Gây quỹ"],
  photos: ["fb/2022/2022-10-31_51902748_1.jpg", "fb/2022/2022-10-31_51902748_2.jpg", "fb/2022/2022-10-31_51902748_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=437137351902748&set=pcb.437142351902248",
  fbDate: "31/10/2022",
  body: `
<p>Tháng 11 là tháng đặc biệt của người Công giáo: tháng cầu nguyện, hy sinh cho các linh hồn đã qua đời, nhất là tổ tiên, ông bà, cha mẹ. Cầu nguyện cho người đã khuất là việc đạo đức và thánh thiện.</p>
<p>Nhân dịp này, TNTT Đền Thánh Bác Trạch bán hoa và hương để gây quỹ cho thiếu nhi.</p>
<ul>
<li><strong>Ngày bán:</strong> chiều thứ Ba (01/11)</li>
<li><strong>Giá:</strong> 150.000 đồng cho 2 chậu hoa; 10.000 đồng một bó hương (20 cây)</li>
<li><strong>Địa điểm:</strong> Đền Thánh Lòng Chúa Thương Xót Bác Trạch</li>
</ul>
<p>Xứ đoàn nhận giao hoa và giữ hoa giúp. Ngày 01/11, Cha Tuyên úy cũng lên Fanpage kêu gọi mọi người ủng hộ.</p>
`
},
{
  id: "2022-11-01-chuc-mung-duc-ong",
  title: "Kính chúc mừng tuổi mới Đức Ông",
  category: "tin-xu-doan",
  date: "2022-11-01",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-11-01_27360009_1.jpg",
  caption: "Xứ đoàn chúc mừng Đức Ông",
  lead: "Xứ đoàn kính chúc Đức Ông tuổi mới mạnh khỏe và tràn đầy hồng ân Thiên Chúa.",
  tags: ["Chúc mừng", "Đức Ông"],
  photos: ["fb/2022/2022-11-01_27360009_1.jpg", "fb/2022/2022-11-01_27360009_2.jpg", "fb/2022/2022-11-01_27360009_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1961636427360009&set=pcb.1961637000693285",
  fbDate: "01/11/2022",
  body: `
<p>Nhân dịp sinh nhật, Xứ đoàn kính chúc Đức Ông tuổi mới mạnh khỏe và tràn đầy hồng ân của Thiên Chúa.</p>
`
},
{
  id: "2022-11-10-cuoc-thi-rung-chuong-vang-cac-thanh-2022",
  title: "Cuộc thi Rung chuông vàng “Tìm hiểu về các Thánh” 2022",
  category: "tin-xu-doan",
  date: "2022-11-10",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-11-10_97882790_1.jpg",
  caption: "Các em tham dự cuộc thi Rung chuông vàng",
  lead: "Ngày 06/11/2022, Cha Tuyên úy Irênê Maria Nguyễn Văn Hải cùng quý Dì tổ chức cuộc thi để các em hiểu và noi gương các Thánh.",
  tags: ["Rung chuông vàng", "Các Thánh", "Thi đua"],
  photos: ["fb/2022/2022-11-05_98187950_1.jpg", "fb/2022/2022-11-10_97882790_1.jpg", "fb/2022/2022-11-10_97882790_2.jpg", "fb/2022/2022-11-10_97882790_3.jpg", "fb/2022/2022-11-10_97882790_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=444003597882790&set=pcb.444005424549274",
  fbDate: "10/11/2022",
  body: `
<p>Để mừng lễ các Thánh, lúc 14 giờ ngày 06/11/2022 Xứ đoàn tổ chức cuộc thi Rung chuông vàng tìm hiểu về các Thánh, dành cho toàn thể thiếu nhi Xứ đoàn TNTT Bác Trạch.</p>
<p>Ban tổ chức gồm Cha Tuyên úy Irênê Maria Nguyễn Văn Hải, Dì trợ úy Maria Phạm Thị Sim và Trưởng Têrêsa Nguyễn Thị Mỹ Linh.</p>
<p>Với tinh thần hăng say, ham học hỏi, các em đã trải qua hai giờ thi kịch tính qua từng câu hỏi để tìm ra nhà vô địch. Ở ngành Ấu nhi và ở khối Xứ đoàn, mỗi phần đều có giải nhất, nhì, ba. Xin chúc mừng các em đã nỗ lực và xuất sắc mang giải thưởng về nhà.</p>
`
},
{
  id: "2022-11-20-ngay-nha-giao-viet-nam-2022",
  title: "Thiếu nhi tri ân quý Cha, Thầy, Dì và giáo lý viên ngày 20/11",
  category: "tin-xu-doan",
  date: "2022-11-20",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-11-20_57149784_1.jpg",
  caption: "Thiệp và hoa các em tự làm tặng quý đấng bậc",
  lead: "Nhân Ngày Nhà giáo Việt Nam, các em tặng thiệp và hoa tự làm cho quý Cha, Thầy, Dì, ông bà và giáo lý viên.",
  tags: ["20/11", "Tri ân", "Giáo lý viên"],
  photos: ["fb/2022/2022-11-20_57149784_1.jpg", "fb/2022/2022-11-20_57149784_2.jpg", "fb/2022/2022-11-20_57149784_3.jpg", "fb/2022/2022-11-20_57149784_4.jpg", "fb/2022/2022-11-20_57149784_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=451333657149784&set=pcb.451321513817665",
  fbDate: "20/11/2022",
  body: `
<p>Ngày Nhà giáo Việt Nam 20/11 là ngày đặc biệt với thiếu nhi: các em bày tỏ lòng yêu thương với quý Cha, quý Thầy, quý Dì, quý ông bà và các anh chị giáo lý viên, những người dạy các em hiểu biết về đời sống đức tin Kitô giáo cũng như lối sống nhân bản. Các em kính chúc quý đấng bậc luôn mạnh khỏe để đồng hành với Xứ đoàn.</p>
<p>Các em cũng gửi lời tri ân đến cha mẹ, những người thầy cô đầu tiên của mình. Những tấm thiệp và bông hoa tặng hôm ấy đều do các em tự tay làm.</p>
`
},
{
  id: "2022-12-03-50-hang-da-nho-tang-cu-gia-yeu",
  title: "50 hang đá nhỏ do thiếu nhi làm tặng các cụ già yếu mùa Giáng Sinh 2022",
  category: "tin-xu-doan",
  date: "2022-12-03",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-12-03_62919780_1.jpg",
  caption: "Những chiếc hang đá nhỏ do các em làm",
  lead: "Xứ đoàn phát động làm hang đá nhỏ; 50 chiếc đã hoàn thành để tặng các cụ không thể đến nhà thờ đón Giáng Sinh.",
  tags: ["Giáng Sinh", "Hang đá", "Bác ái"],
  photos: ["fb/2022/2022-12-03_62919780_1.jpg", "fb/2022/2022-12-03_62919780_2.jpg", "fb/2022/2022-12-03_62919780_3.jpg", "fb/2022/2022-12-03_62919780_4.jpg", "fb/2022/2022-12-03_62919780_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=460300362919780&set=pcb.460301126253037",
  fbDate: "03/12/2022",
  milestone: true, milestoneText: "50 hang đá nhỏ tặng các cụ già yếu",
  body: `
<p>Mùa Giáng Sinh đang đến gần. Xứ đoàn đã phát động làm những chiếc hang đá nhỏ, và 50 chiếc đã được hoàn thành bởi đôi tay khéo léo của các em thiếu nhi thánh thể.</p>
<p>Những hang đá này được tặng cho các cụ già yếu không thể đến nhà thờ đón mừng lễ Chúa Giáng Sinh cùng mọi người. Món quà nhỏ, giản dị nhưng chứa đựng tấm lòng của Xứ đoàn.</p>
`
},
{
  id: "2022-12-06-mung-bon-mang-lien-doan-thanh-giuse-nguyen-duy-khang",
  title: "Mừng lễ Thánh Giuse Nguyễn Duy Khang, bổn mạng Liên đoàn TNTT giáo phận",
  category: "guong-thanh",
  date: "2022-12-06",
  author: "Ban Truyền thông Liên đoàn",
  image: D + "fb/2022/2022-12-06_54871814_1.jpg",
  caption: "Mừng bổn mạng Liên đoàn TNTT giáo phận Thái Bình",
  lead: "Ngày 06/12 là lễ Thánh Giuse Nguyễn Duy Khang, thầy giảng tử đạo năm 29 tuổi, bổn mạng của Liên đoàn TNTT giáo phận.",
  tags: ["Bổn mạng", "Thánh Giuse Nguyễn Duy Khang", "Liên đoàn"],
  photos: ["fb/2022/2022-12-06_54871814_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=145872354871814&set=a.128946776564372",
  fbDate: "06/12/2022",
  body: `
<p>Ngày 06/12/2022, Hội Thánh mừng lễ Thánh Giuse Nguyễn Duy Khang, bổn mạng Liên đoàn TNTT giáo phận.</p>
<p>Thánh nhân sinh năm 1832 tại làng Cao Mại, huyện Vũ Tiên, phủ Kiến Xương, tỉnh Thái Bình (nay thuộc giáo xứ Trà Vy). Từ nhỏ, Ngài thừa hưởng đức tin của cha mẹ nên quyết dâng đời mình cho Chúa qua ơn gọi tu trì. Thầy giảng Giuse Khang chịu tử đạo khi mới 29 tuổi và được Đức Giáo hoàng Gioan Phaolô II suy tôn lên bậc Hiển Thánh ngày 19/06/1988.</p>
<p>Ngài nói: “Tôi kính vua và hết lòng yêu mến quốc gia, nhưng trước hết phải tôn kính và yêu mến Thiên Chúa.” Xin Thánh nhân chuyển cầu để các em và Huynh trưởng hết mình phục vụ trong phong trào TNTT.</p>
<p class="note">Nguồn: bài của Ban Truyền thông Liên đoàn TNTT giáo phận, chia sẻ trên Fanpage Xứ đoàn.</p>
`
},
{
  id: "2022-12-23-hang-da-huynh-truong-giang-sinh-2022",
  title: "Giáng Sinh 2022: hang đá của Huynh trưởng và truyền thống trao quà",
  category: "tin-xu-doan",
  date: "2022-12-25",
  author: "Ban Truyền thông",
  image: D + "fb/2022/2022-12-25_14550128_1.jpg",
  caption: "Mừng Chúa Giáng Sinh 2022",
  lead: "Từ đầu tháng 12, Huynh dự trưởng cùng quý Cha, Thầy, Dì dựng hang đá; sau đại lễ, Huynh trưởng giữ truyền thống trao quà và lời chúc.",
  tags: ["Giáng Sinh", "Hang đá", "Huynh trưởng"],
  photos: ["fb/2022/2022-12-01_69778046_1.jpg", "fb/2022/2022-12-01_69778046_2.jpg", "fb/2022/2022-12-01_69778046_3.jpg", "fb/2022/2022-12-01_69778046_4.jpg", "fb/2022/2022-12-25_14550128_1.jpg", "fb/2022/2022-12-25_14550128_2.jpg", "fb/2022/2022-12-25_14550128_3.jpg", "fb/2022/2022-12-25_14550128_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=477330214550128&set=pcb.477331001216716",
  fbDate: "25/12/2022",
  body: `
<p>Ngày 01/12/2022, Xứ đoàn thông báo tháng 12 đã đến. Để chuẩn bị đại lễ, các Huynh dự trưởng cùng Cha, Thầy và Dì mỗi người một việc, chung tay làm chiếc hang đá lộng lẫy. Ngày 13/12, Fanpage đăng video về công tác chuẩn bị đón Chúa Giáng Sinh của Huynh trưởng.</p>
<p>Ngày 23/12, hang đá của các Huynh trưởng sau nhiều ngày làm việc đã hoàn thành.</p>
<p>Đối với Xứ đoàn, Giáng Sinh là dịp quây quần cầu nguyện với Chúa Hài Đồng. Huynh trưởng cũng giữ một truyền thống đẹp từ xưa đến nay: tự tay chuẩn bị quà, trao nhau lời chúc và háo hức nhận quà. Xứ đoàn chúc mọi người mùa Giáng Sinh an lành, hạnh phúc và bình an trong Chúa Hài Đồng.</p>
`
}
];
var ALB = {
  "2022-01-13-tri-an-cha-giuse": "Tri ân Cha Giuse 2022",
  "2022-02-02-hoi-cho-tet-nham-dan-2022": "Hội chợ Tết 2022",
  "2022-03-20-mua-chay-bac-ai-tham-nguoi-kho": "Mùa Chay bác ái 2022",
  "2022-03-25-bong-da-thieu-nhi-toi-2-4-6": "Bóng đá thiếu nhi 2022",
  "2022-07-22-trai-he-2022-noi-ket-trong-giesu": "Trại hè 2022",
  "2022-09-15-trung-thu-2022-anh-trang-giesu": "Trung thu 2022",
  "2022-10-04-mung-thanh-phanxico-assisi-huynh-du-truong": "Bổn mạng Huynh dự trưởng 2022",
  "2022-10-30-thang-man-coi-2022-va-y-luc-song-thang-11": "Tháng Mân Côi 2022",
  "2022-10-31-ban-hoa-va-huong-thang-cau-linh-hon": "Bán hoa và hương 2022",
  "2022-11-10-cuoc-thi-rung-chuong-vang-cac-thanh-2022": "Rung chuông vàng 2022",
  "2022-11-20-ngay-nha-giao-viet-nam-2022": "Ngày Nhà giáo 2022",
  "2022-12-03-50-hang-da-nho-tang-cu-gia-yeu": "Hang đá nhỏ 2022",
  "2022-12-23-hang-da-huynh-truong-giang-sinh-2022": "Giáng Sinh 2022"
};
var G = [];
for (var i = 0; i < P.length; i++) {
  var p = P[i];
  if (!p.photos || !ALB[p.id]) continue;
  for (var j = 0; j < p.photos.length; j++) {
    G.push({ src: D + p.photos[j], caption: p.caption, album: ALB[p.id], date: p.date, post: p.id });
  }
}
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
(window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2023.js ===== */
(function () {
/* Biên niên 2023 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
var D = "assets/img/photos/";
// F("2023-11-27_79117713", 1, 4) -> ["fb/2023/2023-11-27_79117713_1.jpg", ...]
function F(base, a, b) { var r = []; for (var i = a; i <= (b || a); i++) r.push("fb/2023/" + base + "_" + i + ".jpg"); return r; }
var P = [
{
  id: "2023-01-10-xo-so-vui-xuan-quy-mao-2023",
  title: "Xổ số vui xuân Quý Mão 2023: vé 10.000 đồng, mở thưởng sau Thánh lễ mùng 3 Tết",
  category: "thong-bao",
  date: "2023-01-10",
  author: "Ban Truyền thông",
  caption: "Áp phích chương trình xổ số vui xuân của Xứ đoàn",
  lead: "Đầu xuân Quý Mão, Xứ đoàn phát hành vé xổ số gây quỹ, mở thưởng sau Thánh lễ mùng 3 (24/01/2023) tại khuôn viên Đền Thánh; vé bán cả ở xa qua Fanpage.",
  tags: ["Xổ số vui xuân", "Tết Quý Mão", "Gây quỹ"],
  photos: F("2023-01-10_90128137", 1).concat(F("2023-01-23_29265713", 1, 4)),
  fb: "https://www.facebook.com/photo/?fbid=488216790128137&set=a.407640374852446",
  fbDate: "10/01/2023",
  body: `
<p>Với lời chúc sức khỏe và hồng ân Chúa Xuân gửi đến quý đấng bậc và cộng đoàn gần xa, Thiếu nhi Thánh Thể Xứ đoàn Lòng Chúa Thương Xót Bác Trạch mời mọi người đón Tết bằng một chương trình vui xuân quen thuộc mà đầy hài hước: xổ số gây quỹ cho Xứ đoàn.</p>
<h2>Thông tin chương trình</h2>
<ul>
<li><strong>Giá vé:</strong> 10.000 đồng một vé.</li>
<li><strong>Mở thưởng:</strong> sau Thánh lễ mùng 3 Tết, ngày 24/01/2023, tại khuôn viên Đền Thánh Bác Trạch.</li>
<li><strong>Cơ cấu giải:</strong> 1 giải đặc biệt (xe đạp điện), 1 giải nhất (xe đạp), 1 giải nhì (nồi chiên không dầu), 2 giải ba (nồi cơm điện) và 100 giải khuyến khích.</li>
<li><strong>Đặt vé từ xa:</strong> qua Fanpage Xứ đoàn hoặc liên hệ Trưởng Xứ đoàn Têrêsa Linh.</li>
</ul>
<p class="note">Chương trình không phân biệt tuổi tác, giới tính hay tôn giáo, ai cũng có thể tham gia.</p>
<h2>Những ngày bán vé</h2>
<p>Đến tối 23/01 (mùng 2 Tết), các em vẫn đang tích cực bán nốt số vé còn lại, sẽ bán thêm vào sáng và chiều mùng 3 trước giờ quay số. Xứ đoàn xin chân thành cảm ơn quý đấng bậc và cộng đoàn đã ủng hộ.</p>
`
},
{
  id: "2023-01-24-hoi-cho-xuan-quy-mao-2023",
  title: "Hội chợ Xuân Quý Mão 2023 và đêm ca nhạc vui xuân mùng 3 Tết",
  category: "tin-xu-doan",
  date: "2023-01-24",
  author: "Ban Truyền thông",
  caption: "Các gian hàng Hội chợ Xuân Quý Mão 2023",
  lead: "Mùng 3 Tết (24/01/2023), Xứ đoàn tổ chức hội chợ xuân với nhiều trò chơi, giải thưởng và quà tặng, buổi tối có chương trình ca nhạc của giới trẻ cùng quay số xổ số vui xuân.",
  tags: ["Hội chợ Xuân", "Tết Quý Mão", "Ca nhạc vui xuân"],
  photos: F("2023-01-24_19243564", 1).concat(F("2023-01-24_19240534", 1, 3), F("2023-01-24_39217372", 1, 4)),
  fb: "https://www.facebook.com/photo/?fbid=497062519243564&set=a.407640374852446",
  fbDate: "24/01/2023",
  milestone: true, milestoneText: "Hội chợ Xuân Quý Mão 2023",
  body: `
<p>Hằng năm, hội chợ xuân được tổ chức để mọi người vui chơi, giải trí trong những ngày Tết. Năm Quý Mão, Xứ đoàn tiếp tục mở hội chợ vào mùng 3 Tết (24/01/2023) với muôn vàn trò chơi hấp dẫn cùng những giải thưởng và món quà thú vị.</p>
<p>Từ sáng sớm, Fanpage đã kêu gọi bà con tìm về giáo xứ chung vui. Các gian hàng nhanh chóng đông vui, tiếng cười rộn ràng khắp khuôn viên.</p>
<h2>Đêm vui xuân</h2>
<p>Đúng 19 giờ 30 tối cùng ngày, giới trẻ Xứ đoàn trình diễn chương trình ca nhạc vui xuân, tiếp đó là phần quay số xổ số với nhiều phần quà hấp dẫn, khép lại một ngày hội đầu năm đầy niềm vui.</p>
`
},
{
  id: "2023-01-09-tham-cac-cu-gia-dau-yeu-giang-sinh",
  title: "Thăm các cụ già đau yếu trong giáo xứ cùng Cha Tuyên úy dịp Giáng sinh",
  category: "tin-xu-doan",
  date: "2023-01-09",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Xứ đoàn đăng lại đoạn video về chuyến thăm các cụ già đau yếu trong giáo xứ mà các em thực hiện cùng Cha Tuyên úy trong mùa Giáng sinh.",
  tags: ["Giáng sinh", "Bác ái", "Cha Tuyên úy"],
  fb: "https://www.facebook.com/tnttbactrach/videos/3399256103665097/",
  fbDate: "09/01/2023",
  body: `
<p>Giáng sinh đã qua, nhưng đến nay Xứ đoàn mới có dịp đăng lại những thước phim về các hoạt động trong mùa lễ vừa rồi, trong đó có chuyến thăm các cụ già đau yếu trong giáo xứ cùng Cha Tuyên úy.</p>
<p>Đây là hoạt động rất ý nghĩa với thiếu nhi: các em biết mến Chúa yêu người hơn, nhận ra hoàn cảnh của những người xung quanh và học thêm cách yêu thương mọi người.</p>
`
},
{
  id: "2023-02-09-chia-tay-cha-tuyen-uy-irene-maria",
  title: "Mãi như ngày hôm qua: Xứ đoàn chia tay Cha Tuyên úy Irene Maria",
  category: "tin-xu-doan",
  date: "2023-02-09",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Sau hơn một năm đồng hành, Cha Tuyên úy Irene Maria lên đường nhận sứ vụ mới; các em gửi lời tri ân và hẹn ngày gặp lại.",
  tags: ["Chia tay", "Cha Tuyên úy", "Tri ân"],
  fb: "https://www.facebook.com/tnttbactrach/videos/1179673999404510/",
  fbDate: "09/02/2023",
  body: `
<p>Vậy là đã hơn một năm Cha Tuyên úy Irene Maria đồng hành cùng Xứ đoàn. Mọi thành viên, từ các em Chiên con đến quý Huynh Dự trưởng, vẫn chưa quen với việc Cha sắp rời đi.</p>
<p>Suốt thời gian ấy, Cha cùng các em tham gia nhiều hoạt động, nhiều sân chơi bổ ích tràn tiếng cười, và dạy các em nhiều điều về giáo lý lẫn đời sống. Cha luôn vui vẻ, nhiệt huyết, năng động, là người mang tiếng cười đến cho mọi người.</p>
<p>Dù không còn cùng đi trên con đường phía trước, Xứ đoàn vẫn cầu nguyện và nhớ về Cha. Thiếu nhi xin cảm ơn Cha vì những kỷ niệm đẹp, chúc Cha lên đường bình an, hoàn thành sứ vụ Chúa trao và mong sớm có ngày gặp lại.</p>
<p class="note">Lời tri ân được đăng kèm một đoạn video trên Fanpage.</p>
`
},
{
  id: "2023-02-19-sinh-hoat-vui-choi-sau-gio-giao-ly",
  title: "Vui chơi sau giờ giáo lý: khoảng sinh hoạt chung mỗi Chúa nhật",
  category: "tin-xu-doan",
  date: "2023-02-19",
  author: "Ban Truyền thông",
  caption: "Các em vui chơi, sinh hoạt sau giờ học giáo lý",
  lead: "Mỗi Chúa nhật, sau giờ giáo lý, các em được vui chơi cùng quý Dì, quý Thầy và các anh chị Huynh trưởng, theo tinh thần của thánh Don Bosco.",
  tags: ["Sinh hoạt", "Vui chơi", "Don Bosco"],
  photos: F("2023-02-19_17518524", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=514312917518524&set=pcb.514313157518500",
  fbDate: "19/02/2023",
  body: `
<blockquote>Các con cứ chơi, cứ chạy nhảy, cứ vui đùa thỏa thích, miễn là đừng phạm tội.<cite>Thánh Don Bosco</cite></blockquote>
<p>Chúa nhật nào cũng vậy, học giáo lý xong là đến giờ vui chơi. Các em Thiếu nhi Thánh Thể cùng quý Dì, quý Thầy và các anh chị Huynh trưởng khi thì tập những bài nhảy cử điệu, khi thì chơi các trò chơi bổ ích.</p>
<p>Khoảng thời gian này nối kết tinh thần các em với nhau, mang lại tiếng cười, niềm vui và giúp các em đến gần Chúa hơn. Mong các em luôn vui tươi, sống nên thánh, giữ vững tinh thần đoàn kết và nhiệt huyết của Thiếu nhi Thánh Thể.</p>
`
},
{
  id: "2023-02-21-le-tro-bat-dau-mua-chay-2023",
  title: "Thứ Tư Lễ Tro 2023: bắt đầu Mùa Chay, nhắc các em về việc ăn chay, kiêng thịt",
  category: "phung-vu",
  date: "2023-02-21",
  author: "Ban Truyền thông",
  caption: "Thông điệp Thứ Tư Lễ Tro dành cho thiếu nhi",
  lead: "Mùa Chay mở ra với nghi thức xức tro; Xứ đoàn nhắc các em sắp xếp tham dự Thánh lễ và nhớ luật ăn chay, kiêng thịt.",
  tags: ["Mùa Chay", "Lễ Tro", "Ăn chay"],
  photos: F("2023-02-21_34065619", 1, 3),
  fb: "https://www.facebook.com/photo/?fbid=515508634065619&set=pcb.515508687398947",
  fbDate: "21/02/2023",
  body: `
<p>Mùa Chay mở đầu cho chặng đường 40 ngày Chúa Giêsu sống trong sa mạc ngày xưa, là thời gian rèn luyện bản thân dựa trên ba điều: cầu nguyện, sám hối và chia sẻ.</p>
<p>Thứ Tư Lễ Tro, ngày khởi đầu Mùa Chay, được đánh dấu bằng nghi thức xức tro, nói lên tinh thần sám hối, khiêm nhường và nhắc mỗi người nhớ thân phận cát bụi của mình.</p>
<h2>Các em hãy nhớ</h2>
<ul>
<li>Sắp xếp thời gian tham dự Thánh lễ.</li>
<li>Từ 14 tuổi trở lên kiêng thịt; từ 18 tuổi trở lên giữ chay theo luật định.</li>
</ul>
`
},
{
  id: "2023-02-27-mung-sinh-nhat-thay",
  title: "Mừng sinh nhật Thầy, 27/02/2023",
  category: "tin-xu-doan",
  date: "2023-02-27",
  author: "Ban Truyền thông",
  caption: "Các em chúc mừng sinh nhật Thầy",
  lead: "Ngày 27/02/2023, các em gửi lời chúc và tặng niềm vui nhân sinh nhật Thầy đồng hành cùng Xứ đoàn.",
  tags: ["Sinh nhật", "Tri ân"],
  photos: F("2023-02-27_50368224", 1, 3),
  fb: "https://www.facebook.com/photo/?fbid=519149250368224&set=pcb.519149277034888",
  fbDate: "27/02/2023",
  body: `
<p>Hôm nay là sinh nhật Thầy. Các em xin chúc Thầy thêm một tuổi mới luôn mạnh khỏe, tràn đầy hồng ân Thiên Chúa để làm tốt sứ vụ và trách nhiệm của mình, và luôn tươi cười vui vẻ như ngày hôm nay.</p>
<p>Cảm ơn Thầy vì tất cả. Chúc Thầy một sinh nhật thật vui.</p>
`
},
{
  id: "2023-03-12-di-vieng-chua-gio-trua",
  title: "Thiếu nhi Bác Trạch đi viếng Chúa giờ trưa",
  category: "tin-xu-doan",
  date: "2023-03-12",
  author: "Ban Truyền thông",
  caption: "Các em viếng Chúa tại nhà thờ lúc 12 giờ trưa",
  lead: "Giữa trưa, thay vì vội về nhà nghỉ ngơi, nhiều em chọn ghé nhà thờ cầu nguyện, tạ ơn Chúa; Xứ đoàn nhắn phụ huynh nhắc các em đi thờ trưa.",
  tags: ["Viếng Chúa", "Cầu nguyện"],
  photos: F("2023-03-12_16340084", 1, 4),
  fb: "https://www.facebook.com/photo/?fbid=526097316340084&set=pcb.526097369673412",
  fbDate: "12/03/2023",
  body: `
<p>Khoảng 12 giờ trưa là lúc các em chỉ muốn về nhà thật nhanh để ăn cơm, nghỉ ngơi sau một buổi sáng học tập. Vậy mà Thiếu nhi Bác Trạch lại chọn đến nhà thờ để cầu nguyện và cảm tạ Chúa vì muôn ngàn ơn phúc Ngài ban.</p>
<p>Xứ đoàn mong quý phụ huynh nhắc nhở các em đi thờ trưa, để cùng nhau cầu nguyện với Chúa.</p>
`
},
{
  id: "2023-03-19-thu-gom-ve-chai-dau-nam-2023",
  title: "Buổi thu gom ve chai đầu tiên của năm 2023",
  category: "tin-xu-doan",
  date: "2023-03-19",
  author: "Ban Truyền thông",
  caption: "Các em đi thu gom ve chai trong giáo xứ",
  lead: "Sáng Chúa nhật 19/03/2023, Xứ đoàn thu gom ve chai để gây quỹ, đồng thời giúp các em biết giá trị của đồng tiền làm ra bằng chính sức lao động.",
  tags: ["Thu gom ve chai", "Gây quỹ", "Lao động"],
  photos: F("2023-03-19_49289294", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=529938549289294&set=pcb.529938572622625",
  fbDate: "19/03/2023",
  body: `
<p>Sáng Chúa nhật 19/03/2023, Xứ đoàn tổ chức buổi đi thu gom ve chai đầu tiên trong năm mới. Các em rất vui vì bà con luôn nhớ đến Xứ đoàn từ những điều nhỏ nhặt như dành dụm từng chiếc lon, tấm bìa giấy, và nhiều ông bà, cô chú còn gửi cho các em cả kẹo bánh.</p>
<p>Hoạt động tưởng như đơn giản này mang lại cho thiếu nhi rất nhiều điều bổ ích: biết thế nào là kiếm tiền bằng sức lao động của chính mình, thế nào là vất vả, nhọc nhằn.</p>
`
},
{
  id: "2023-04-02-dai-hoi-gioi-tre-giao-hat-bac-tien-hai",
  title: "Đại hội Giới trẻ Giáo hạt Bắc Tiền Hải ngày Chúa nhật Lễ Lá tại Đền Thánh",
  category: "thong-bao",
  date: "2023-04-02",
  author: "Ban Truyền thông",
  caption: "Áp phích Đại hội Giới trẻ Giáo hạt Bắc Tiền Hải 2023",
  lead: "Chủ đề “Giới trẻ – củng cố sự hiệp thông”: 7 giờ đến 12 giờ Chúa nhật 02/04/2023 tại Đền Thánh Lòng Chúa Thương Xót Bác Trạch, do Ban Mục vụ Giới trẻ Hạt Bắc Tiền Hải tổ chức.",
  tags: ["Đại hội giới trẻ", "Giáo hạt Bắc Tiền Hải", "Lễ Lá"],
  photos: F("2023-03-23_08241938", 1),
  fb: "https://www.facebook.com/photo/?fbid=178927208241938&set=a.127621936705799",
  fbDate: "23/03/2023",
  body: `
<p>Ban Mục vụ Giới trẻ Hạt Bắc Tiền Hải thông báo chương trình đại hội giới trẻ giáo hạt nhân Chúa nhật Lễ Lá năm 2023, với chủ đề <strong>“Giới trẻ – củng cố sự hiệp thông”</strong>.</p>
<ul>
<li><strong>Thời gian:</strong> 7 giờ đến 12 giờ, Chúa nhật 02/04/2023.</li>
<li><strong>Địa điểm:</strong> Đền Thánh Lòng Chúa Thương Xót Bác Trạch.</li>
<li><strong>Thành phần:</strong> giới trẻ, giáo lý viên, Huynh – Dự trưởng, ngành Nghĩa – Thiếu của các giáo xứ trong hạt.</li>
</ul>
<h2>Mục đích</h2>
<p>Kết nối người trẻ trong giáo hạt; giúp các bạn hiểu đúng giá trị và con đường nên thánh trong ơn gọi của mình; nhìn lại đời sống và các mối tương quan để củng cố hiệp thông; có dịp hòa giải với Chúa và với anh chị em để đón mừng Chúa Phục Sinh.</p>
<h2>Chương trình</h2>
<table>
<tr><th>Giờ</th><th>Nội dung</th></tr>
<tr><td>7h00 – 7h30</td><td>Đón tiếp</td></tr>
<tr><td>7h30 – 7h50</td><td>Ổn định, tập hát</td></tr>
<tr><td>7h50 – 8h00</td><td>Chào đón Cha Hạt trưởng, quý Cha và quý tu sĩ</td></tr>
<tr><td>8h00 – 8h30</td><td>Chia sẻ đề tài “Người trẻ – củng cố sự hiệp thông”</td></tr>
<tr><td>8h40 – 9h40</td><td>Đi đàng Thánh Giá</td></tr>
<tr><td>9h50</td><td>Làm phép lá và rước lá</td></tr>
<tr><td>10h15</td><td>Thánh lễ (Cha Quản hạt chủ sự)</td></tr>
<tr><td>11h30</td><td>Cảm ơn, kết thúc</td></tr>
</table>
<p class="note">Lưu ý: tham dự viên mặc áo Thiếu Nhi Thánh Thể và đeo khăn theo ngành; đóng góp 20.000 đồng mỗi người; các giáo xứ gửi quân số về Ban tổ chức chậm nhất thứ Hai 27/03/2023.</p>
`
},
{
  id: "2023-04-16-dai-le-kinh-long-chua-thuong-xot-2023",
  title: "Tuần Chầu lượt và Đại lễ Kính Lòng Chúa Thương Xót tại Đền Thánh Bác Trạch 2023",
  category: "thong-bao",
  date: "2023-04-10",
  author: "Ban Truyền thông",
  caption: "Thông báo chương trình Tuần Chầu lượt và Đại lễ 2023",
  lead: "Từ 10 đến 17/04/2023, Đền Thánh Bác Trạch có Tuần Chầu lượt Bát Nhật Phục Sinh và Đại lễ Kính Lòng Chúa Thương Xót, do Đức Cha Đaminh, Giám mục Giáo phận Thái Bình, chủ sự Thánh lễ chính tiệc.",
  tags: ["Lòng Chúa Thương Xót", "Bát Nhật Phục Sinh", "Đền Thánh"],
  photos: F("2023-04-10_85585762", 1),
  fb: "https://www.facebook.com/photo/?fbid=533764585585762&set=a.490298246599063",
  fbDate: "10/04/2023",
  milestone: true, milestoneText: "Đại lễ Kính Lòng Chúa Thương Xót 2023",
  body: `
<p>Giáo xứ Đền Thánh Bác Trạch thông báo chương trình Tuần Chầu lượt và Đại lễ Kính Lòng Chúa Thương Xót năm 2023.</p>
<h2>Tuần Bát Nhật Phục Sinh (10 – 14/04)</h2>
<p>Từ thứ Hai 10/04 đến thứ Sáu 14/04, quý Cha các giáo xứ Hạt Bắc Tiền Hải hiệp ý chầu Chúa Giêsu Thánh Thể và dâng Thánh lễ tuần Đại Phúc vào buổi chiều. Các giáo xứ trong hạt luân phiên nhau chầu Thánh Thể.</p>
<h2>Ngày Đại lễ</h2>
<table>
<tr><th>Ngày</th><th>Chương trình</th></tr>
<tr><td>Thứ Bảy 15/04</td><td>16h30 rước kiệu Lòng Chúa Thương Xót và Đoàn đồng tế, Thánh lễ khai mạc Đại lễ do Đức Cha Phêrô Nguyễn Văn Đệ chủ tế; sau Thánh lễ có cung nghinh Thánh Thể.</td></tr>
<tr><td>Chúa nhật 16/04</td><td>4h45 Thánh lễ sáng; 8h30 rước kiệu từ lễ đài chính quanh Thánh đường; 9h00 Thánh lễ chính tiệc do Đức Cha Đaminh, Giám mục Giáo phận Thái Bình, chủ sự; 14h00 – 18h00 chầu Thánh Thể; 18h00 Thánh lễ tối Chúa nhật.</td></tr>
<tr><td>Thứ Hai 17/04</td><td>5h30 Thánh lễ bế mạc, tạ ơn Chúa và Đức Mẹ, mừng Chúa Phục Sinh và cầu bình an cho cộng đoàn.</td></tr>
</table>
<p>Sự hiện diện của mọi người là niềm vinh dự và khích lệ cho cộng đoàn Đền Thánh. Kính chúc mọi người tràn đầy ơn Chúa Phục Sinh.</p>
`
},
{
  id: "2023-04-23-chuyen-du-lich-thuong-cho-cac-em-chuyen-can",
  title: "Chuyến du lịch dành tặng các em chăm chỉ hoạt động Xứ đoàn",
  category: "tin-xu-doan",
  date: "2023-04-23",
  author: "Ban Truyền thông",
  caption: "Các em lên đường trong chuyến đi thưởng",
  lead: "Để ghi nhận sự chuyên cần, Xứ đoàn tổ chức cho các em một chuyến du lịch làm phần thưởng.",
  tags: ["Khen thưởng", "Du lịch", "Thiếu nhi"],
  photos: F("2023-04-23_80887324", 1, 2),
  fb: "https://www.facebook.com/photo/?fbid=547291580887324&set=pcb.547291610887321",
  fbDate: "23/04/2023",
  body: `
<p>Các em Thiếu nhi Bác Trạch rất chăm chỉ tham gia các hoạt động của Xứ đoàn. Phần thưởng dành cho các em lần này là một chuyến du lịch.</p>
<p>Xứ đoàn mong các em có một chuyến đi vui vẻ và hữu ích.</p>
`
},
{
  id: "2023-04-29-cung-tntt-hoang-xa",
  title: "Khoảnh khắc đọng lại cùng Thiếu nhi giáo xứ Hoàng Xá",
  category: "tin-xu-doan",
  date: "2023-04-29",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Xứ đoàn đăng video những khoảnh khắc giao lưu cùng Xứ đoàn TNTT Hoàng Xá và gửi lời cảm ơn giáo xứ bạn.",
  tags: ["Giao lưu", "TNTT Hoàng Xá"],
  fb: "https://www.facebook.com/tnttbactrach/videos/1012503756404840/",
  fbDate: "29/04/2023",
  body: `
<p>Xứ đoàn TNTT Bác Trạch chia sẻ đoạn video lưu lại những khoảnh khắc đáng nhớ khi cùng Xứ đoàn TNTT Hoàng Xá, kèm lời cảm ơn chân thành gửi đến các bạn giáo xứ Hoàng Xá.</p>
`
},
{
  id: "2023-05-01-thang-hoa-dang-kinh-duc-me-2023",
  title: "Tháng Năm, tháng hoa dâng kính Đức Mẹ",
  category: "phung-vu",
  date: "2023-05-01",
  author: "Ban Truyền thông",
  caption: "Thông điệp tháng hoa dâng kính Đức Mẹ",
  lead: "Ngày 01/05/2023, Fanpage Xứ đoàn mở đầu tháng hoa dâng kính Đức Mẹ.",
  tags: ["Tháng Hoa", "Đức Mẹ"],
  photos: F("2023-05-01_87104360", 1),
  fb: "https://www.facebook.com/photo/?fbid=551787887104360&set=a.407640374852446",
  fbDate: "01/05/2023",
  body: `
<p>Tháng Năm là tháng hoa, tháng Giáo hội dành riêng để dâng kính Đức Mẹ. Xứ đoàn mời các em cùng bước vào tháng hoa với lòng yêu mến Mẹ, dâng lên Mẹ những lời kinh, hoa lòng và việc lành.</p>
`
},
{
  id: "2023-05-02-mung-sinh-nhat-di-maria-sim",
  title: "Mừng sinh nhật Dì Maria Sim, 02/05/2023",
  category: "tin-xu-doan",
  date: "2023-05-02",
  author: "Ban Truyền thông",
  caption: "Các em chúc mừng sinh nhật Dì Maria Sim",
  lead: "Nhân sinh nhật Dì Maria Sim, các em gửi lời chúc Dì luôn vui vẻ và đồng hành cùng Xứ đoàn trên chặng đường phía trước.",
  tags: ["Sinh nhật", "Dì Maria Sim"],
  photos: F("2023-05-05_63539029", 1, 4),
  fb: "https://www.facebook.com/photo/?fbid=554107863539029&set=pcb.554105176872631",
  fbDate: "05/05/2023",
  body: `
<p>Ngày 02/05/2023 là sinh nhật Dì Maria Sim kính yêu. Dù đến ngày 05/05 Fanpage mới đăng lại hình ảnh, các em vẫn xin chúc Dì thêm một tuổi mới tràn đầy hồng ân Thiên Chúa, luôn vui vẻ trên con đường Chúa đã trao phó và luôn đồng hành cùng Xứ đoàn trên chặng đường phía trước.</p>
`
},
{
  id: "2023-05-28-kiem-tra-giao-ly-cuoi-nam-hoc-2022-2023",
  title: "Bài kiểm tra giáo lý cuối năm học 2022–2023, Chúa nhật 28/05",
  category: "thong-bao",
  date: "2023-05-28",
  author: "Ban Truyền thông",
  caption: "Thông báo giờ thi giáo lý cuối năm",
  lead: "Chúa nhật 28/05/2023, các em làm bài kiểm tra giáo lý khép lại năm học, thi lúc 14 giờ, sau đó dự Thánh lễ lúc 15 giờ 30.",
  tags: ["Giáo lý", "Kiểm tra cuối năm"],
  photos: F("2023-05-26_75748261", 1),
  fb: "https://www.facebook.com/photo/?fbid=565348875748261&set=a.407640374852446",
  fbDate: "26/05/2023",
  body: `
<p>Các em đã học và ôn bài chưa? Chúa nhật 28/05/2023, Xứ đoàn khép lại năm học bằng một bài kiểm tra giáo lý.</p>
<ul>
<li><strong>Giờ thi:</strong> 14 giờ (2 giờ chiều).</li>
<li><strong>Thánh lễ:</strong> 15 giờ 30, ngay sau giờ thi.</li>
</ul>
<p>Xin quý phụ huynh nhắc con em ôn bài kỹ và có mặt đúng giờ.</p>
`
},
{
  id: "2023-06-11-dai-hoi-tntt-va-on-goi-giao-phan-thai-binh",
  title: "Đại hội TNTT và Ơn gọi Giáo phận Thái Bình “Về Đất Hứa VII”, 11/06/2023",
  category: "tin-xu-doan",
  date: "2023-06-11",
  author: "Ban Truyền thông",
  caption: "Chương trình Đại hội TNTT và Ơn gọi Giáo phận Thái Bình",
  lead: "Chúa nhật 11/06/2023, các em Thiếu nhi Bác Trạch tham dự đại hội cấp giáo phận tại Tòa Giám mục: nghe Đức Cha Đa Minh chia sẻ, thi đố vui giáo lý, hội chợ và rước tượng Thánh Giuse Nguyễn Duy Khang.",
  tags: ["Đại hội", "Ơn gọi", "Giáo phận Thái Bình"],
  photos: F("2023-06-04_78600584", 1).concat(F("2023-06-09_41632161", 1, 2), F("2023-06-11_74857841", 1)),
  fb: "https://www.facebook.com/photo/?fbid=570158978600584&set=a.407640374852446",
  fbDate: "11/06/2023",
  milestone: true, milestoneText: "Đại hội TNTT & Ơn gọi Giáo phận “Về Đất Hứa VII”",
  body: `
<p>Đại hội TNTT và Ơn gọi Giáo phận Thái Bình lần này mang tên <strong>“Về Đất Hứa VII”</strong>, diễn ra Chúa nhật 11/06/2023 tại Tòa Giám mục. Xứ đoàn đăng ký các em ngành Thiếu nhi, mỗi em đóng 50.000 đồng; đầu mối đăng ký là chị Trưởng Teresa Nguyễn Thị Mỹ Linh.</p>
<h2>Chương trình đại hội</h2>
<table>
<tr><th>Giờ</th><th>Nội dung</th></tr>
<tr><td>6h30 – 7h00</td><td>Có mặt, ghi danh</td></tr>
<tr><td>7h00 – 7h15</td><td>Ôn các bài hát của Phong trào, băng reo</td></tr>
<tr><td>7h15 – 8h00</td><td>Chào đón Đức Cha và quý Cha; diễu hành, chào cờ, khai mạc</td></tr>
<tr><td>8h00 – 8h45</td><td>Đức Cha Đa Minh chia sẻ đề tài “Hãy đến mà xem”</td></tr>
<tr><td>8h45 – 11h15</td><td>Hội chợ, trò chơi dân gian</td></tr>
<tr><td>11h30 – 13h30</td><td>Cơm trưa, nghỉ trưa</td></tr>
<tr><td>13h30 – 15h00</td><td>Đố vui giáo lý</td></tr>
<tr><td>15h00 – 16h00</td><td>Giới thiệu các Hội dòng, Tu đoàn Tông đồ; giải đáp về ơn gọi thánh hiến</td></tr>
<tr><td>16h15 – 16h30</td><td>Rước tượng Thánh Giuse Nguyễn Duy Khang</td></tr>
<tr><td>16h30 – 17h30</td><td>Thánh lễ Kính Mình Máu Thánh Chúa tại sân giếng trời</td></tr>
<tr><td>17h45 – 18h00</td><td>Bế mạc, nhận phần ăn nhẹ</td></tr>
</table>
<h2>Dặn dò</h2>
<p>Đoàn sinh có mặt lúc 5 giờ 45 sáng, mặc đồng phục TNTT, đeo khăn quàng, đi giày trắng hoặc dép quai hậu, mặc quần vải đen (không mặc quần bó, quần sáng màu hay quần jeans); mang mũ, ô, quạt, bình nước để tránh nắng mưa. Mỗi Xứ đoàn mang theo cờ để diễu hành và chào cờ.</p>
<p>Giữa chương trình, Fanpage gửi lời cổ vũ các em đang làm bài thi giáo lý trong không khí rất căng thẳng.</p>
`
},
{
  id: "2023-06-16-thu-ngo-xay-dung-den-thanh-bac-trach",
  title: "Thư ngỏ của Cha xứ, Hội đồng Mục vụ và Ban Giới trẻ gửi đồng hương Bác Trạch",
  category: "thong-bao",
  date: "2023-06-16",
  author: "Cha xứ, HĐMV và Ban Giới trẻ Đền Thánh Bác Trạch",
  caption: "Thư ngỏ gửi cộng đoàn đồng hương Bác Trạch",
  lead: "Cha xứ, Hội đồng Mục vụ và Ban Giới trẻ gửi thư ngỏ đến cộng đoàn đồng hương Bác Trạch ba miền Bắc – Trung – Nam và hải ngoại, xin quý vị rộng lòng ủng hộ.",
  tags: ["Thư ngỏ", "Giáo xứ", "Đồng hương"],
  photos: F("2023-06-16_12803322", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=265396512803322&set=pcb.265397422803231",
  fbDate: "16/06/2023",
  body: `
<p>Ngày 16/06/2023, Fanpage Xứ đoàn đăng lại thư ngỏ của Cha xứ, Hội đồng Mục vụ và Ban Giới trẻ Đền Thánh Bác Trạch gửi tới cộng đoàn đồng hương Bác Trạch ba miền Bắc, Trung, Nam cũng như hải ngoại.</p>
<p>Thư xin quý vị rộng lượng quan tâm và ủng hộ. Nội dung chi tiết có trong các trang thư đính kèm.</p>
`
},
{
  id: "2023-06-18-chuan-bi-khoa-sa-mac-huan-luyen-2023",
  title: "Những công tác cuối cùng trước Khóa Sa mạc huấn luyện 2023 tại An Lạc",
  category: "thong-bao",
  date: "2023-06-18",
  author: "Ban Truyền thông Liên đoàn",
  caption: "Chuẩn bị cho các Khóa Sa mạc huấn luyện năm 2023",
  lead: "Công tác chuẩn bị cho các Khóa Sa mạc huấn luyện, trong đó có Khóa Huynh trưởng Horeb 19, đã hoàn tất để đón đoàn sinh toàn Giáo phận về Trung tâm Lòng Chúa Thương Xót An Lạc.",
  tags: ["Sa mạc huấn luyện", "Liên đoàn", "Horeb 19"],
  photos: F("2023-06-18_76274391", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=231846576274391&set=pcb.231847112941004",
  fbDate: "18/06/2023",
  body: `
<p>Chưa đầy 24 giờ nữa, Khóa Sa mạc huấn luyện sẽ chính thức khai mạc, trong đó có Khóa Sa mạc huấn luyện Huynh trưởng Horeb 19. Mọi công tác chuẩn bị đã hoàn thành để chào đón các bạn Dự trưởng, Hiệp sĩ, Tông đồ đội trưởng Nghĩa sĩ và Thiếu nhi từ khắp Giáo phận trở về Trung tâm Lòng Chúa Thương Xót An Lạc, học hỏi và trau dồi kiến thức phong trào TNTT cùng giáo lý trong mùa hè này.</p>
<p>Ban Truyền thông Liên đoàn chúc các Sa mạc sinh hoàn thành tốt khóa học và đón nhận nhiều hồng phúc của Thiên Chúa.</p>
`
},
{
  id: "2023-06-27-chuc-si-tu-thi-tot-nghiep-thpt-2023",
  title: "Cầu nguyện và chúc các sĩ tử trước kỳ thi tốt nghiệp THPT 2023",
  category: "tin-xu-doan",
  date: "2023-06-27",
  author: "Ban Truyền thông",
  caption: "Lời chúc gửi các sĩ tử 2005",
  lead: "Trước kỳ thi THPT, Xứ đoàn gửi lời chúc các sĩ tử sinh năm 2005 và cùng cầu nguyện xin Chúa Thánh Thần soi sáng, nâng đỡ.",
  tags: ["Chúc sĩ tử", "Kỳ thi THPT", "Cầu nguyện"],
  photos: F("2023-06-27_30678582", 1, 2),
  fb: "https://www.facebook.com/photo/?fbid=582712330678582&set=pcb.582712364011912",
  fbDate: "27/06/2023",
  body: `
<p>Chỉ còn vài tiếng nữa là kỳ thi THPT diễn ra. Xứ đoàn chúc các sĩ tử 2005 bình tĩnh, tự tin, cố gắng đạt kết quả tốt; mọi người sẽ đồng hành, cổ vũ các anh chị bằng lời cầu nguyện. Hãy cầu nguyện trước khi đi thi, giữ tâm thế thoải mái và vào phòng thi thật vững vàng.</p>
<p>Nguyện xin Thiên Chúa là Cha nhân lành ban cho các bạn đầy ơn Chúa Thánh Thần để làm bài thật tốt.</p>
<h2>Lời cầu nguyện trước kỳ thi</h2>
<p>Từ Chúa nhật 04/06/2023, Fanpage đã đăng lời nguyện của các bạn trẻ sắp bước vào kỳ thi tuyển sinh lớp 10 và thi tốt nghiệp THPT:</p>
<blockquote>Lạy Chúa Giêsu, không có Chúa giúp, con chẳng làm được gì! Nhưng có tay Chúa nâng đỡ, con có thể làm được tất cả.<cite>Lời nguyện trước kỳ thi</cite></blockquote>
`
},
{
  id: "2023-07-05-don-dep-nha-tho-chuan-bi-le-them-suc",
  title: "Thiếu nhi lau dọn nhà thờ chuẩn bị lễ Thêm sức",
  category: "tin-xu-doan",
  date: "2023-07-05",
  author: "Ban Truyền thông",
  caption: "Các em lau dọn khuôn viên nhà thờ",
  lead: "Ngày 05/07/2023, các em TNTT Bác Trạch có mặt tại nhà thờ lau dọn, chuẩn bị đón lễ Thêm sức sắp tới dù trời nắng nóng.",
  tags: ["Lao động", "Lễ Thêm sức", "Phục vụ"],
  photos: F("2023-07-05_06913811", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=587026706913811&set=pcb.587026823580466",
  fbDate: "05/07/2023",
  body: `
<p>Theo tiêu chí “Lao động là vinh quang”, sáng 05/07/2023 các em TNTT Bác Trạch có mặt tại nhà thờ để lau dọn, làm cho khuôn viên sạch sẽ, trong lành để đón lễ Thêm sức sắp tới.</p>
<p>Mặc cho trời nắng nóng, tinh thần lao động của các em vẫn nhanh nhẹn và năng nổ hơn bao giờ hết.</p>
`
},
{
  id: "2023-07-07-chuc-mung-ban-trong-giao-xu",
  title: "Chúc mừng Ban trống Giáo xứ",
  category: "tin-xu-doan",
  date: "2023-07-07",
  author: "Ban Truyền thông",
  caption: "Ban trống Giáo xứ",
  lead: "Xứ đoàn gửi lời chúc mừng đến Ban trống Giáo xứ qua một loạt hình ảnh ngày 07/07/2023.",
  tags: ["Ban trống", "Chúc mừng"],
  photos: F("2023-07-07_77436779", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=581921077436779&set=pcb.581928217436065",
  fbDate: "07/07/2023",
  body: `
<p>Ngày 07/07/2023, Fanpage Xứ đoàn đăng loạt hình ảnh và lời chúc mừng dành cho Ban trống Giáo xứ.</p>
`
},
{
  id: "2023-07-12-thu-gom-ve-chai-gay-quy-he-2023",
  title: "Thu gom ve chai, hoạt động gây quỹ được duy trì qua nhiều năm",
  category: "tin-xu-doan",
  date: "2023-07-12",
  author: "Ban Truyền thông",
  caption: "Thiếu nhi thu gom ve chai trong các khu dân cư",
  lead: "Xứ đoàn đăng loạt ảnh buổi thu gom ve chai, hoạt động giúp các em có thêm khoảnh khắc bên nhau và gây quỹ cho các sinh hoạt sắp tới.",
  tags: ["Thu gom ve chai", "Gây quỹ"],
  photos: F("2023-07-12_46507847", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=591086346507847&set=pcb.591086693174479",
  fbDate: "12/07/2023",
  body: `
<p>Đi thu gom ve chai là hoạt động Xứ đoàn vẫn duy trì suốt những năm qua. Hoạt động giúp thiếu nhi có những khoảnh khắc đẹp bên nhau, đồng thời gây quỹ phục vụ các sinh hoạt sắp tới. Bài đăng ngày 12/07/2023 ghi mốc thời gian 11/06.</p>
<p>Xứ đoàn xin cảm ơn các gia đình trong giáo xứ luôn ủng hộ và giúp đỡ các em cả về vật chất lẫn tinh thần.</p>
`
},
{
  id: "2023-09-10-khai-giang-giao-ly-2023-2024",
  title: "Khai giảng năm học Giáo lý 2023–2024 và nghi thức thăng cấp, lên khăn",
  category: "tin-xu-doan",
  date: "2023-09-10",
  author: "Ban Truyền thông",
  caption: "Thánh lễ khai giảng và nghi thức thăng cấp",
  lead: "Chúa nhật 10/09/2023, Thánh lễ khai giảng năm học Giáo lý 2023–2024 diễn ra cùng nghi thức thăng cấp, lên khăn cho các đoàn sinh Xứ đoàn.",
  tags: ["Khai giảng", "Thăng cấp", "Lên khăn", "Năm học 2023–2024"],
  photos: F("2023-09-10_46520990", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=624288246520990&set=pcb.624288673187614",
  fbDate: "10/09/2023",
  milestone: true, milestoneText: "Khai giảng Giáo lý 2023–2024, thăng cấp, lên khăn",
  body: `
<p>Chúa nhật 10/09/2023, Giáo xứ cử hành Thánh lễ khai giảng năm học Giáo lý 2023–2024. Trong dịp này, các đoàn sinh Xứ đoàn được thăng cấp và lên khăn.</p>
<p>Xứ đoàn xin chúc mừng tất cả các em. Với tư cách mới, mong các em cố gắng phấn đấu để trung thành giữ những lời đã tuyên hứa hôm nay.</p>
`
},
{
  id: "2023-09-12-mung-sinh-nhat-cha-xu-vinh-son",
  title: "Thiếu nhi mừng sinh nhật Cha xứ, 12/09/2023",
  category: "tin-xu-doan",
  date: "2023-09-12",
  author: "Ban Truyền thông",
  caption: "Các em mừng sinh nhật Cha xứ",
  lead: "Nhân sinh nhật Cha xứ ngày 12/09/2023, các em tạ ơn Chúa vì Cha và hứa cầu nguyện, xin thánh bổn mạng Vinh Sơn gìn giữ Cha.",
  tags: ["Sinh nhật Cha xứ", "Tri ân"],
  photos: F("2023-09-12_63073285", 1, 4),
  fb: "https://www.facebook.com/photo/?fbid=625431963073285&set=pcb.625369199746228",
  fbDate: "12/09/2023",
  body: `
<p>Thiếu nhi luôn cảm tạ Thiên Chúa vì đã cho Cha đến với giáo xứ. Trong năm qua, các em cảm nhận được sự ân cần, quan tâm và chăm lo của Cha cùng Cha Tuyên úy dành cho đời sống nhân bản và đời sống đức tin của các em.</p>
<p>Nhân ngày sinh nhật, các em xin Thiên Chúa ban cho Cha dồi dào sức khỏe để tiếp tục sứ mạng mục tử, và xin Thánh bổn mạng Vinh Sơn gìn giữ, tiếp sức cho Cha. Qua những lời giáo huấn của Cha, các em nguyện mỗi ngày thêm ngoan ngoãn, yêu mến Chúa và hiếu thảo hơn.</p>
<p>Chúc mừng sinh nhật Cha xứ kính yêu!</p>
`
},
{
  id: "2023-09-28-chuong-trinh-trung-thu-2023-moi-chua-vui-trung-thu",
  title: "Trung thu 2023 “Mời Chúa vui Trung thu”: chương trình tối 28/09",
  category: "thong-bao",
  date: "2023-09-28",
  author: "Ban Truyền thông",
  caption: "Áp phích chương trình Trung thu 2023",
  lead: "Tối 28/09/2023 (14/08 âm lịch), Xứ đoàn đón Trung thu với chầu Thánh Thể, Thánh lễ Thiếu nhi, văn nghệ, rước đèn và trao quà.",
  tags: ["Trung thu", "Rước đèn", "Chương trình"],
  photos: F("2023-09-27_42291937", 1),
  fb: "https://www.facebook.com/photo/?fbid=633245442291937&set=a.407640374852446",
  fbDate: "27/09/2023",
  body: `
<p>Chủ đề năm nay: <strong>“Mời Chúa vui Trung thu”</strong>. Chương trình diễn ra ngày 28/09/2023 (14 tháng 8 âm lịch).</p>
<table>
<tr><th>Giờ</th><th>Nội dung</th></tr>
<tr><td>17h45</td><td>Chầu Thánh Thể</td></tr>
<tr><td>18h15 – 19h15</td><td>Thánh lễ Thiếu nhi</td></tr>
<tr><td>19h20 – 20h00</td><td>Tập trung tại Đài La Vang</td></tr>
<tr><td>20h00 – 21h00</td><td>Văn nghệ</td></tr>
<tr><td>21h15</td><td>Rước đèn và trao quà</td></tr>
<tr><td>21h45</td><td>Kết thúc</td></tr>
</table>
<h2>Lưu ý</h2>
<ul>
<li>Mặc trang phục TNTT đúng quy định.</li>
<li>Mỗi đoàn sinh tự chuẩn bị một chiếc đèn lồng để rước đèn.</li>
<li>Nghiêm túc thực hiện các quy định chung của Thiếu nhi.</li>
</ul>
`
},
{
  id: "2023-10-04-mung-le-thanh-phanxico-assisi-bon-mang-huynh-truong",
  title: "Mừng lễ thánh Phanxicô Assisi, bổn mạng Huynh trưởng Đền Thánh Bác Trạch",
  category: "guong-thanh",
  date: "2023-10-04",
  author: "Ban Truyền thông",
  caption: "Mừng lễ thánh Phanxicô Assisi 04/10/2023",
  lead: "Ngày 04/10/2023, Xứ đoàn mừng lễ thánh Phanxicô Assisi, bổn mạng các Huynh trưởng, và xin thánh nhân cầu bầu cho các anh chị.",
  tags: ["Thánh Phanxicô Assisi", "Bổn mạng", "Huynh trưởng"],
  photos: F("2023-10-04_31932568", 1),
  fb: "https://www.facebook.com/photo/?fbid=636839131932568&set=a.407640374852446",
  fbDate: "04/10/2023",
  body: `
<p>Chúc mừng lễ kính thánh Phanxicô Assisi, bổn mạng Huynh trưởng Đền Thánh Bác Trạch. Xin thánh nhân nâng đỡ, cầu bầu và đồng hành cùng các Huynh trưởng, để các anh chị mang Chúa đến cho những người xung quanh cách thiêng liêng và sốt sắng hơn.</p>
<blockquote>Lạy Chúa, xin hãy dùng con như khí cụ bình an của Chúa.<cite>Kinh Hòa Bình, thánh Phanxicô Assisi</cite></blockquote>
`
},
{
  id: "2023-10-15-thu-gom-ve-chai-cac-giao-khu",
  title: "Thu gom ve chai trong các giáo khu, Chúa nhật 15/10/2023",
  category: "tin-xu-doan",
  date: "2023-10-15",
  author: "Ban Truyền thông",
  caption: "Thiếu nhi đi thu gom ve chai các giáo khu",
  lead: "Xứ đoàn đi thu gom ve chai trong các giáo khu để gây quỹ và giúp các em tích cực tham gia, tránh xa trò chơi điện tử.",
  tags: ["Thu gom ve chai", "Gây quỹ", "Giáo khu"],
  photos: F("2023-10-17_44549080", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=644007344549080&set=pcb.644007834549031",
  fbDate: "17/10/2023",
  body: `
<p>Chúa nhật 15/10/2023, Xứ đoàn TNTT Bác Trạch tổ chức đi thu gom ve chai trong các giáo khu. Mục đích là giúp các em ngày càng tích cực tham gia sinh hoạt, tránh xa những trò chơi điện tử, đồng thời gây quỹ cho các hoạt động sắp tới.</p>
<p>Xứ đoàn xin cảm ơn các hộ gia đình luôn ủng hộ, giúp đỡ về vật chất lẫn tinh thần.</p>
`
},
{
  id: "2023-10-27-ngay-an-chay-cau-nguyen-cho-hoa-binh-the-gioi",
  title: "Ngày ăn chay hãm mình cầu nguyện cho hòa bình thế giới, thứ Sáu 27/10/2023",
  category: "thong-bao",
  date: "2023-10-27",
  author: "Giáo phận Thái Bình",
  caption: "Thông báo ngày ăn chay cầu nguyện cho hòa bình",
  lead: "Theo lời kêu gọi của Đức Thánh Cha Phanxicô, Đức Cha Đaminh mời cả Giáo phận ăn chay, hãm mình, cầu nguyện cho hòa bình thế giới, đặc biệt tại Gaza.",
  tags: ["Hòa bình", "Ăn chay", "Đức Thánh Cha Phanxicô"],
  photos: F("2023-10-26_38383649", 1),
  fb: "https://www.facebook.com/photo/?fbid=639119038383649&set=a.490298246599063",
  fbDate: "26/10/2023",
  body: `
<p>Sáng thứ Tư 18/10/2023, tại quảng trường Thánh Phêrô, trong buổi tiếp kiến chung, Đức Thánh Cha Phanxicô công bố thứ Sáu 27/10/2023 là ngày ăn chay, sám hối và cầu nguyện cho hòa bình thế giới, đặc biệt tại Gaza. Ngài mời mọi người tích cực hưởng ứng và yêu cầu các Giáo hội địa phương tổ chức tham gia.</p>
<p>Thực hiện lời kêu gọi này, Đức Cha Đaminh, chủ chăn Giáo phận Thái Bình, xin quý Cha và mọi thành phần Dân Chúa trong Giáo phận dành riêng ngày 27/10/2023 để ăn chay, hãm mình và cầu nguyện theo ý Đức Thánh Cha.</p>
`
},
{
  id: "2023-10-29-ky-niem-mot-nam-duc-cha-da-minh-tan-phong",
  title: "Kỷ niệm một năm Đức Cha Đa Minh được tấn phong Giám mục Giáo phận Thái Bình",
  category: "phung-vu",
  date: "2023-10-29",
  author: "Ban Truyền thông",
  caption: "Kỷ niệm một năm tấn phong Giám mục Đức Cha Đa Minh",
  lead: "Xứ đoàn xin mọi người hiệp ý cầu nguyện cho Đức Cha Đa Minh nhân kỷ niệm một năm ngài được tấn phong Giám mục Giáo phận Thái Bình.",
  tags: ["Đức Cha Đa Minh", "Giáo phận Thái Bình", "Cầu nguyện"],
  photos: F("2023-10-29_22734560", 1),
  fb: "https://www.facebook.com/photo/?fbid=727526422734560&set=a.455540093266529",
  fbDate: "29/10/2023",
  body: `
<p>Nhân kỷ niệm một năm Đức Cha Đa Minh được tấn phong Giám mục Giáo phận Thái Bình, Xứ đoàn xin mọi người cùng hiệp ý cầu nguyện cho vị chủ chăn kính yêu của Giáo phận.</p>
`
},
{
  id: "2023-11-19-ngay-nha-giao-viet-nam-va-thi-bao-tuong",
  title: "Mừng Ngày Nhà giáo Việt Nam và cuộc thi báo tường tri ân các giáo lý viên",
  category: "tin-xu-doan",
  date: "2023-11-19",
  author: "Ban Truyền thông",
  caption: "Báo tường và lời chúc của thiếu nhi gửi các giáo lý viên",
  lead: "Chúa nhật 19/11/2023, Xứ đoàn tổ chức thi báo tường và chúc mừng Ngày Nhà giáo Việt Nam (20/11) đến quý Cha, quý Dì, quý Ông Bà trợ tá và các Huynh trưởng Hiệp sĩ làm giáo lý viên.",
  tags: ["Ngày Nhà giáo", "Báo tường", "Giáo lý viên", "Tri ân"],
  photos: F("2023-11-20_99468911", 1, 5),
  fb: "https://www.facebook.com/photo/?fbid=661475699468911&set=pcb.661476256135522",
  fbDate: "20/11/2023",
  body: `
<p>Chúa nhật 19/11/2023, thiếu nhi Xứ đoàn có một ngày thật ý nghĩa: vừa thi báo tường, vừa chúc mừng Ngày Nhà giáo Việt Nam đến các giáo lý viên. Các em bày tỏ lòng biết ơn quý Cha, quý Dì, quý Ông Bà trợ tá cùng các anh chị Huynh trưởng Hiệp sĩ đã dạy dỗ, hướng dẫn các em hiểu biết đời sống đức tin Kitô giáo cũng như lối sống nhân bản.</p>
<p>Các em cũng cảm ơn cha mẹ, những người thầy, người cô đầu tiên dạy con từ những điều nhỏ nhặt nhất.</p>
<p>Qua lời chúc, tấm thiệp, món quà và những tờ báo tường, các em gửi tâm tình đoàn kết và chân thành đến những người đã dẫn dắt mình. Thiếu nhi chúc các giáo lý viên luôn vui vẻ, khỏe mạnh, tràn đầy hồng ân Thiên Chúa để tiếp tục sứ vụ.</p>
`
},
{
  id: "2023-11-26-cuoc-thi-tim-hieu-ve-cac-thanh-2023",
  title: "Cuộc thi Tìm hiểu về các Thánh 2023: rung chuông vàng và tiểu phẩm các ngành",
  category: "tin-xu-doan",
  date: "2023-11-26",
  author: "Ban Truyền thông",
  caption: "Cuộc thi rung chuông vàng và tiểu phẩm về các Thánh",
  lead: "Sáng Chúa nhật 34 Thường niên năm A (26/11/2023), các ngành thi rung chuông vàng và diễn tiểu phẩm về các Thánh; ngành Ấu nhi đạt giải nhất phần tiểu phẩm.",
  tags: ["Các Thánh", "Rung chuông vàng", "Tiểu phẩm"],
  photos: F("2023-11-27_89117972", 1, 4).concat(F("2023-11-27_79117713", 1, 4)),
  fb: "https://www.facebook.com/photo/?fbid=664985089117972&set=pcb.664985185784629",
  fbDate: "27/11/2023",
  milestone: true, milestoneText: "Cuộc thi Tìm hiểu về các Thánh 2023",
  body: `
<p>Theo sự sắp xếp của quý Cha, quý Dì, sáng Chúa nhật 34 Thường niên năm A, Xứ đoàn tổ chức buổi thi rung chuông vàng và tìm hiểu về các Thánh qua tiểu phẩm của các ngành.</p>
<p>Với tinh thần hăng say học hỏi, cuộc thi rung chuông vàng diễn ra kịch tính, hấp dẫn. Các ngành cũng đoàn kết, sáng tạo hết mình để dàn dựng tiểu phẩm về vị thánh mình chọn. Sau hai tiếng nỗ lực, Xứ đoàn đã tìm ra những nhà vô địch.</p>
<h2>Kết quả</h2>
<ul>
<li><strong>Rung chuông vàng:</strong> ba em đạt giải nhất, nhì, ba, thuộc ngành Nghĩa sĩ và ngành Hiệp sĩ.</li>
<li><strong>Tiểu phẩm về các Thánh:</strong> giải nhất ngành Ấu nhi; giải nhì ngành Nghĩa sĩ; giải ba ngành Thiếu nhi.</li>
</ul>
<p>Xin chúc mừng các em và các ngành đã nỗ lực xuất sắc trong cuộc thi.</p>
`
}
];
var ALB = {
  "2023-01-10-xo-so-vui-xuan-quy-mao-2023": "Xổ số vui xuân 2023",
  "2023-01-24-hoi-cho-xuan-quy-mao-2023": "Hội chợ Xuân 2023",
  "2023-02-19-sinh-hoat-vui-choi-sau-gio-giao-ly": "Sinh hoạt sau giờ giáo lý 2023",
  "2023-02-21-le-tro-bat-dau-mua-chay-2023": "Lễ Tro 2023",
  "2023-02-27-mung-sinh-nhat-thay": "Sinh nhật Thầy 2023",
  "2023-03-12-di-vieng-chua-gio-trua": "Viếng Chúa giờ trưa 2023",
  "2023-03-19-thu-gom-ve-chai-dau-nam-2023": "Thu gom ve chai 2023",
  "2023-04-23-chuyen-du-lich-thuong-cho-cac-em-chuyen-can": "Chuyến du lịch 2023",
  "2023-05-02-mung-sinh-nhat-di-maria-sim": "Sinh nhật Dì Maria Sim 2023",
  "2023-06-11-dai-hoi-tntt-va-on-goi-giao-phan-thai-binh": "Đại hội TNTT & Ơn gọi 2023",
  "2023-06-16-thu-ngo-xay-dung-den-thanh-bac-trach": "Thư ngỏ 2023",
  "2023-06-18-chuan-bi-khoa-sa-mac-huan-luyen-2023": "Sa mạc huấn luyện 2023",
  "2023-06-27-chuc-si-tu-thi-tot-nghiep-thpt-2023": "Chúc sĩ tử 2023",
  "2023-07-05-don-dep-nha-tho-chuan-bi-le-them-suc": "Dọn nhà thờ 2023",
  "2023-07-07-chuc-mung-ban-trong-giao-xu": "Ban trống Giáo xứ 2023",
  "2023-07-12-thu-gom-ve-chai-gay-quy-he-2023": "Thu gom ve chai hè 2023",
  "2023-09-10-khai-giang-giao-ly-2023-2024": "Khai giảng 2023–2024",
  "2023-09-12-mung-sinh-nhat-cha-xu-vinh-son": "Sinh nhật Cha xứ 2023",
  "2023-10-15-thu-gom-ve-chai-cac-giao-khu": "Thu gom ve chai tháng 10 2023",
  "2023-11-19-ngay-nha-giao-viet-nam-va-thi-bao-tuong": "Ngày Nhà giáo 2023",
  "2023-11-26-cuoc-thi-tim-hieu-ve-cac-thanh-2023": "Thi Tìm hiểu về các Thánh 2023"
};
var G = [];
for (var i = 0; i < P.length; i++) {
  var p = P[i];
  if (p.photos && p.photos.length && !p.image) p.image = D + p.photos[0];
  if (!p.photos || !ALB[p.id]) continue;
  for (var j = 0; j < p.photos.length; j++) {
    G.push({ src: D + p.photos[j], caption: p.caption, album: ALB[p.id], date: p.date, post: p.id });
  }
}
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
(window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2024.js ===== */
(function () {
/* Biên niên 2024 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
var D = "assets/img/photos/";
var P = [
{
  id: "2024-01-19-chia-tay-cha-giuse-bui-van-sinh",
  title: "Xứ đoàn chia tay Cha Giuse Bùi Văn Sinh sau hơn tám tháng đồng hành",
  category: "tin-xu-doan",
  date: "2024-01-19",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Sau 8 tháng 5 ngày cộng tác với Xứ đoàn, Cha Giuse Bùi Văn Sinh nhận sứ vụ mới; các em gửi lời chúc qua một đoạn video.",
  tags: ["Chia tay", "Cha Giuse Bùi Văn Sinh", "Tri ân"],
  fb: "https://www.facebook.com/tnttbactrach/videos/1497127327529570/",
  fbDate: "19/01/2024",
  body: `
<p>Đã 8 tháng 5 ngày trôi qua kể từ ngày Cha Giuse Bùi Văn Sinh đồng hành với Xứ đoàn Bác Trạch. Thời gian không quá dài, cũng không quá ngắn, nhưng Cha và các em đã có với nhau nhiều kỷ niệm đẹp.</p>
<p>Nghe tin Cha sắp nhận sứ vụ mới, các em không thể giữ Cha ở lại, và cũng chưa muốn nói lời tạm biệt. Xứ đoàn gửi Cha đôi lời chúc, qua một đoạn video đăng trên Fanpage: chúc Cha luôn khỏe mạnh, tràn đầy hồng ân Thiên Chúa trên con đường loan báo Tin Mừng.</p>
`
},
{
  id: "2024-02-04-chuc-tet-cha-chanh-xu-trao-thuong-di-le",
  title: "Chúc Tết quý Cha đầu năm Giáp Thìn và trao thưởng các em chăm đi lễ",
  category: "tin-xu-doan",
  date: "2024-02-04",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-02-04_28659841_1.jpg",
  caption: "Thiếu nhi chúc Tết quý Cha tại thánh đường",
  lead: "Ngày 04/02/2024, các em quy tụ tại thánh đường chúc Tết quý Cha; Cha chánh xứ Vinh Sơn Vũ Văn Hướng trao phần thưởng cho những em chăm đi thờ đi lễ trong năm.",
  tags: ["Chúc Tết", "Giáp Thìn", "Khen thưởng"],
  photos: ["fb/2024/2024-02-04_28659841_1.jpg", "fb/2024/2024-02-04_28659841_2.jpg", "fb/2024/2024-02-04_28659841_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=702899728659841&set=pcb.702899878659826",
  fbDate: "04/02/2024",
  body: `
<p>Ngày 04/02/2024, trong không khí rộn ràng của mùa xuân, các em thiếu nhi cùng nhau quy tụ tại thánh đường để chúc Tết quý Cha: Cha Vinh Sơn và Cha Đaminh. Các em kính chúc quý Cha một năm mới tràn đầy hồng ân Thiên Chúa, hồn an xác mạnh và thêm khôn ngoan để vững bước trên con đường thánh đức.</p>
<p>Nhân dịp này, Cha chánh xứ Vinh Sơn Vũ Văn Hướng trao phần thưởng cho những em chăm chỉ đi thờ đi lễ hằng ngày trong năm qua. Việc đi lễ rất cần thiết đối với thiếu nhi; mong các em tiếp tục giữ tinh thần sốt sắng ấy.</p>
`
},
{
  id: "2024-02-12-hoi-cho-xuan-giap-thin-2024",
  title: "Hội chợ Xuân Giáp Thìn 2024, vui chơi lành mạnh mùng 3 Tết",
  category: "tin-xu-doan",
  date: "2024-02-12",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-02-11_58253498_1.jpg",
  caption: "Chuẩn bị gian hàng Hội chợ Xuân 2024",
  lead: "Mùng 3 Tết (12/02/2024), Xứ đoàn tổ chức hội chợ xuân với các trò chơi lành mạnh, bổ ích, nhờ sự giúp đỡ của quý Cha, quý Dì, Hội đồng Mục vụ, các ông bà trợ tá và các anh chị Huynh trưởng.",
  tags: ["Hội chợ Xuân", "Tết Giáp Thìn", "Gây quỹ"],
  photos: ["fb/2024/2024-02-11_58253498_1.jpg", "fb/2024/2024-02-11_58253498_2.jpg", "fb/2024/2024-02-12_78219346_1.jpg", "fb/2024/2024-02-12_78219346_2.jpg", "fb/2024/2024-02-12_24889258_1.jpg", "fb/2024/2024-02-13_24806198_1.jpg", "fb/2024/2024-02-13_24806198_2.jpg", "fb/2024/2024-02-13_58137388_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=708102824806198&set=pcb.708113588138455",
  fbDate: "13/02/2024",
  milestone: true, milestoneText: "Hội chợ Xuân Giáp Thìn 2024",
  body: `
<p>Hằng năm vào mùng 3 Tết Nguyên đán, được quý Cha, quý Dì giúp đỡ, Xứ đoàn tổ chức hội chợ xuân với những trò chơi lành mạnh, bổ ích để mọi người giải trí trong dịp Tết. Năm Giáp Thìn, hội chợ diễn ra ngày 12/02/2024.</p>
<p>Từ chiều 11/02, Fanpage đã đăng ảnh các gian hàng chuẩn bị. Sáng hôm sau, các gian hàng mở cửa đón mọi người. Những ngày sau đó, Xứ đoàn đăng thêm nhiều bộ ảnh để nhìn lại ngày hội.</p>
<p>Xứ đoàn xin cảm ơn quý Cha, quý Dì, quý Ban Hội đồng Mục vụ giáo xứ, quý ông bà trợ tá cùng các anh chị Hiệp sĩ, Huynh trưởng ở xa gần đã cộng tác để hội chợ vui vẻ, bổ ích và thành công.</p>
`
},
{
  id: "2024-04-01-trang-tri-1000-trung-phuc-sinh-2024",
  title: "Trang trí hơn 1000 quả trứng Phục sinh tặng giáo xứ",
  category: "tin-xu-doan",
  date: "2024-04-01",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-04-01_02224580_1.jpg",
  caption: "Các em trang trí trứng Phục sinh",
  lead: "Mừng Chúa Phục sinh 2024, các em thiếu nhi trang trí hơn 1000 quả trứng Phục sinh và tặng cho mọi người trong giáo xứ.",
  tags: ["Phục sinh", "Trứng Phục sinh", "Tuần Thánh"],
  photos: ["fb/2024/2024-04-01_02224580_1.jpg", "fb/2024/2024-04-01_02224580_2.jpg", "fb/2024/2024-04-01_02224580_3.jpg", "fb/2024/2024-03-23_73539968_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=733919002224580&set=pcb.733919898891157",
  fbDate: "01/04/2024",
  body: `
<p>Trong niềm vui ngày Chúa Giêsu Phục sinh, các em TNTT Đền Thánh Bác Trạch đã trang trí hơn 1000 quả trứng Phục sinh và tặng cho tất cả mọi người trong giáo xứ.</p>
<p>Chúa Phục sinh là dấu chỉ của sự sống và ánh sáng hy vọng. Các em kính chúc toàn thể cộng đoàn một mùa Phục sinh vui vẻ bên gia đình và người thân, đồng thời cảm ơn quý bậc, các ân nhân và thân nhân đã đồng hành giúp đỡ về vật chất lẫn tinh thần.</p>
<p>Trước đó, ngày 23/03/2024, Fanpage Bác Trạch Media đã đăng lịch cử hành phụng vụ Tuần Thánh và Đại lễ Phục sinh 2024 tại Đền Thánh Bác Trạch (hình cuối), và ngày 03/04 Xứ đoàn đăng thêm một bộ ảnh với dòng chữ “Háo hức mong chờ”.</p>
`
},
{
  id: "2024-06-26-chuc-thi-tot-nghiep-2024",
  title: "Xứ đoàn chúc các Huynh trưởng sĩ tử 2006 thi tốt nghiệp THPT",
  category: "tin-xu-doan",
  date: "2024-06-26",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-06-26_27233867_1.jpg",
  caption: "Lời chúc các sĩ tử 2006",
  lead: "Trước kỳ thi tốt nghiệp THPT 2024, Xứ đoàn chúc các Huynh trưởng và sĩ tử lứa 2006 bình tĩnh, tự tin và phó thác cho Chúa.",
  tags: ["Huynh trưởng", "Thi tốt nghiệp", "Lời chúc"],
  photos: ["fb/2024/2024-06-26_27233867_1.jpg", "fb/2024/2024-06-26_27233867_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=783826127233867&set=pcb.783827147233765",
  fbDate: "26/06/2024",
  body: `
<blockquote>“Hãy mạnh mẽ và can đảm. Đừng sợ hãi hay nản lòng, vì Chúa là Thiên Chúa của anh em ở với anh em mọi nơi.” <cite>Gs 1,9</cite></blockquote>
<p>Chưa đầy 24 giờ nữa, các sĩ tử 2006, trong đó có nhiều Huynh trưởng của Xứ đoàn, bước vào kỳ thi tốt nghiệp THPT, kỳ thi khép lại 12 năm đèn sách và đánh dấu sự trưởng thành của mỗi người.</p>
<p>Thay mặt Xứ đoàn, Ban Truyền thông chúc các Trưởng và các sĩ tử giữ vững tinh thần, tự tin làm bài, đặt niềm tin nơi Chúa. Xin Thiên Chúa và Mẹ Maria đồng hành, xin Chúa Thánh Thần ban ơn thông minh, hiểu biết để các bạn vượt qua kỳ thi vững vàng. Lời nhắn cuối: bình tĩnh, tự tin, chiến thắng, và nhớ đọc kinh cầu nguyện trước khi làm bài.</p>
`
},
{
  id: "2024-07-13-tham-nhi-vien-thanh-an-bui-chu",
  title: "Xứ đoàn đến thăm Nhi viện Thánh An, Giáo phận Bùi Chu",
  category: "tin-xu-doan",
  date: "2024-07-13",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-07-13_72883049_1.jpg",
  caption: "Chuyến thăm Nhi viện Thánh An",
  lead: "Bằng khoản tiền các em dành dụm trong Mùa Chay, tiền đi ve chai và tiền bỏ giỏ Thánh lễ thiếu nhi, Xứ đoàn đến thăm và giao lưu với các em ở Nhi viện Thánh An.",
  tags: ["Bác ái", "Nhi viện Thánh An", "Giáo phận Bùi Chu"],
  photos: ["fb/2024/2024-07-13_72883049_1.jpg", "fb/2024/2024-07-13_72883049_2.jpg", "fb/2024/2024-07-13_72883049_3.jpg", "fb/2024/2024-07-13_72883049_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=794000972883049&set=pcb.794003206216159",
  fbDate: "13/07/2024",
  milestone: true, milestoneText: "Chuyến bác ái thăm Nhi viện Thánh An",
  body: `
<blockquote>“Anh em hãy yêu thương nhau như Thầy đã yêu thương anh em.” <cite>Ga 15,12</cite></blockquote>
<p>Xứ đoàn Thiếu nhi Thánh Thể Lòng Chúa Thương Xót Bác Trạch vừa có chuyến đi ý nghĩa đến thăm Nhi viện Thánh An thuộc Giáo phận Bùi Chu (bài đăng ngày 12/07/2024). Qua chuyến thăm, các em được gặp gỡ, trò chuyện, giao lưu để hiểu hơn cuộc sống của nhau, và học được bài học quý về lòng nhân ái, yêu thương.</p>
<p>Để có chuyến đi này, mỗi em đã dành dụm tiền tiêu vặt trong Mùa Chay, cùng tham gia các buổi đi ve chai và góp tiền bỏ giỏ trong Thánh lễ thiếu nhi. Xứ đoàn cũng cảm ơn các ân nhân, thân nhân đã đóng góp vật chất lẫn tinh thần để chuyến đi thêm tốt đẹp.</p>
`
},
{
  id: "2024-08-30-trai-he-2024-gia-dinh-yeu-thuong",
  title: "Trại hè 2024 “Gia đình yêu thương”: Golgotha, thi nấu ăn và đêm lửa thiêng",
  category: "tin-xu-doan",
  date: "2024-08-30",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-08-30_73351312_1.jpg",
  caption: "Các đội trong buổi sáng Trại hè 2024",
  lead: "Trại hè 2024 mang chủ đề “Gia đình yêu thương” với phần thi “Đường lên đỉnh núi Golgotha”, thi nấu ăn chủ đề Gia đình và đêm Lửa thiêng; Fanpage đăng nhiều bộ ảnh nhìn lại.",
  tags: ["Trại hè", "Gia đình yêu thương", "Lửa thiêng"],
  photos: ["fb/2024/2024-08-30_73351312_1.jpg", "fb/2024/2024-08-30_73351312_2.jpg", "fb/2024/2024-08-30_73351312_3.jpg", "fb/2024/2024-09-01_56559877_1.jpg", "fb/2024/2024-09-01_56559877_2.jpg", "fb/2024/2024-09-03_49772441_1.jpg", "fb/2024/2024-09-03_49772441_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=822651673351312&set=pcb.822653890017757",
  fbDate: "30/08/2024",
  milestone: true, milestoneText: "Trại hè 2024 “Gia đình yêu thương”",
  body: `
<p><strong>Trại hè 2024</strong> mang chủ đề <strong>“Gia đình yêu thương”</strong>. Khi trại đã qua, Fanpage lần lượt đăng ảnh để các em nhớ lại từng khoảnh khắc.</p>
<ul>
  <li><strong>30/08:</strong> những hình ảnh buổi sáng ngày trại.</li>
  <li><strong>01/09:</strong> buổi chiều với phần thi <em>“Đường lên đỉnh núi Golgotha”</em> và phần thi nấu ăn chủ đề Gia đình; các thành viên trong đội đều rất nhiệt huyết.</li>
  <li><strong>03/09:</strong> hình ảnh đêm Lửa thiêng.</li>
</ul>
`
},
{
  id: "2024-10-02-chia-tay-thay-phero",
  title: "Chia tay Thầy Phêrô sau bảy tháng giúp xứ",
  category: "tin-xu-doan",
  date: "2024-10-02",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-10-02_97791676_1.jpg",
  caption: "Xứ đoàn chia tay Thầy Phêrô",
  lead: "Sau bảy tháng giúp xứ Bác Trạch, Thầy Phêrô được Xứ đoàn gửi lời tri ân và cầu chúc trước khi lên đường.",
  tags: ["Chia tay", "Thầy giúp xứ", "Tri ân"],
  photos: ["fb/2024/2024-10-02_97791676_1.jpg", "fb/2024/2024-10-02_97791676_2.jpg", "fb/2024/2024-10-02_97791676_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=844914697791676&set=pcb.844917934458019",
  fbDate: "02/10/2024",
  body: `
<p>Bảy tháng trôi qua rất nhanh. Thầy Phêrô về giúp xứ đã luôn lặng lẽ, vui vẻ lo tròn trách nhiệm trong mọi hoạt động của giáo xứ, nhất là công việc của Xứ đoàn. Thầy như “người bạn đồng hành” của thiếu nhi, mang đến lửa nhiệt huyết, niềm vui, tiếng cười và nhiều kỷ niệm đẹp. Từ ngày đến, trong thời gian ở, cho đến lúc ra đi, Thầy vẫn nhẹ nhàng, khiêm tốn, quan tâm, động viên và chia sẻ với mọi thành viên.</p>
<p>Hôm nay Xứ đoàn nói lời chia tay. Các em cảm ơn Thầy vì những bài giảng, những buổi sinh hoạt tối chung, những câu kinh tiếng đàn tiếng hát, và nhất là những lời dạy chân thành, xin ghi khắc trong tim. Xin Thiên Chúa gìn giữ và ban ơn để Thầy bước tiếp trên con đường đã chọn.</p>
`
},
{
  id: "2024-10-04-le-thanh-phanxico-assisi-bon-mang-huynh-truong-glv",
  title: "Mừng lễ thánh Phanxicô Assisi, bổn mạng Huynh trưởng và Giáo lý viên",
  category: "phung-vu",
  date: "2024-10-04",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-10-04_57666310_1.jpg",
  caption: "Mừng lễ thánh Phanxicô Assisi 04/10/2024",
  lead: "Ngày 04/10, lễ thánh Phanxicô Assisi, bổn mạng của Huynh trưởng và Giáo lý viên Đền Thánh Bác Trạch.",
  tags: ["Thánh Phanxicô Assisi", "Bổn mạng", "Huynh trưởng", "Giáo lý viên"],
  photos: ["fb/2024/2024-10-04_57666310_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=846168357666310&set=a.407640374852446",
  fbDate: "04/10/2024",
  body: `
<p>Ngày 04/10/2024, Giáo hội mừng lễ thánh Phanxicô Assisi, bổn mạng của Huynh trưởng và Giáo lý viên Đền Thánh Bác Trạch.</p>
<p>Xin thánh nhân nâng đỡ, hướng dẫn và đồng hành với các Huynh trưởng, Giáo lý viên, để qua đó các anh chị có thể mang Chúa đến cho mọi người xung quanh một cách thiêng liêng và sốt sắng hơn.</p>
`
},
{
  id: "2024-11-24-chia-tay-cha-da-minh",
  title: "Thiếu nhi tiễn Cha Đa-minh lên đường nhận sứ vụ mới",
  category: "tin-xu-doan",
  date: "2024-11-24",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-11-24_87484990_1.jpg",
  caption: "Xứ đoàn chia tay Cha Đa-minh",
  lead: "Xứ đoàn gửi lời cảm ơn và lời chúc bình an đến Cha Đa-minh, người đã đồng hành cùng thiếu nhi trong các Thánh lễ chiều Chúa nhật.",
  tags: ["Chia tay", "Cha Đa-minh", "Tri ân"],
  photos: ["fb/2024/2024-11-24_87484990_1.jpg", "fb/2024/2024-11-24_87484990_2.jpg", "fb/2024/2024-11-24_87484990_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=881314887484990&set=pcb.881316997484779",
  fbDate: "24/11/2024",
  body: `
<p>Trong thời gian Cha Đa-minh đồng hành cùng Xứ đoàn, mỗi bài giảng của Cha trong Thánh lễ chiều Chúa nhật đều chứa nhiều bài học dành cho thiếu nhi.</p>
<p>Dù không còn cùng đi chung một đoạn đường, các em vẫn luôn cầu nguyện và nhớ về Cha. Thiếu nhi chúc Cha lên đường bình an và hoàn thành sứ vụ Chúa trao, xin cảm ơn Cha.</p>
`
},
{
  id: "2024-12-05-don-cha-tan-pho-xu",
  title: "Cộng đoàn Đền Thánh Bác Trạch hân hoan đón Cha Tân Phó xứ",
  category: "tin-xu-doan",
  date: "2024-12-05",
  author: "Ban Truyền thông",
  image: D + "fb/2024/2024-12-05_54121625_1.jpg",
  caption: "Cộng đoàn đón Cha Tân Phó xứ",
  lead: "Đầu tháng 12/2024, cộng đoàn Đền Thánh Bác Trạch hân hoan đón Cha Tân Phó xứ.",
  tags: ["Cha Phó xứ", "Đón tiếp"],
  photos: ["fb/2024/2024-12-05_54121625_1.jpg", "fb/2024/2024-12-05_54121625_2.jpg", "fb/2024/2024-12-05_54121625_3.jpg", "fb/2024/2024-12-05_54121625_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=881739254121625&set=pcb.881747274120823",
  fbDate: "05/12/2024",
  milestone: true, milestoneText: "Giáo xứ đón Cha Tân Phó xứ",
  body: `
<p>Cộng đoàn Đền Thánh Bác Trạch hân hoan đón Cha Tân Phó xứ về phục vụ giáo xứ. Fanpage Xứ đoàn đăng bộ ảnh ghi lại buổi đón tiếp (bài đăng ngày 05/12/2024).</p>
`
}
];
var ALB = {
  "2024-02-04-chuc-tet-cha-chanh-xu-trao-thuong-di-le": "Chúc Tết 2024",
  "2024-02-12-hoi-cho-xuan-giap-thin-2024": "Hội chợ Xuân 2024",
  "2024-04-01-trang-tri-1000-trung-phuc-sinh-2024": "Trứng Phục sinh 2024",
  "2024-06-26-chuc-thi-tot-nghiep-2024": "Chúc sĩ tử 2024",
  "2024-07-13-tham-nhi-vien-thanh-an-bui-chu": "Thăm Nhi viện Thánh An 2024",
  "2024-08-30-trai-he-2024-gia-dinh-yeu-thuong": "Trại hè 2024",
  "2024-10-02-chia-tay-thay-phero": "Chia tay Thầy Phêrô 2024",
  "2024-11-24-chia-tay-cha-da-minh": "Chia tay Cha Đa-minh 2024",
  "2024-12-05-don-cha-tan-pho-xu": "Đón Cha Phó xứ 2024"
};
var G = [];
for (var i = 0; i < P.length; i++) {
  var p = P[i];
  if (!p.photos || !ALB[p.id]) continue;
  for (var j = 0; j < p.photos.length; j++) {
    G.push({ src: D + p.photos[j], caption: p.caption, album: ALB[p.id], date: p.date, post: p.id });
  }
}
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
(window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2025.js ===== */
(function () {
/* Biên niên 2025 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
var D = "assets/img/photos/";
var P = [
{
  id: "2025-01-13-sinh-nhat-di",
  title: "Mừng sinh nhật Dì, người đồng hành của Xứ đoàn",
  category: "tin-xu-doan",
  date: "2025-01-13",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-01-13_47555337_1.jpg",
  caption: "Xứ đoàn mừng sinh nhật Dì (12/01/2025)",
  lead: "Nhân sinh nhật Dì ngày 12/01/2025, các đoàn sinh gửi lời chúc và lòng biết ơn đến người luôn đồng hành trong mọi sinh hoạt.",
  tags: ["Sinh nhật", "Quý Dì", "Tri ân"],
  photos: ["fb/2025/2025-01-13_47555337_1.jpg", "fb/2025/2025-01-13_47555337_2.jpg", "fb/2025/2025-01-13_47555337_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=913944747555337&set=pcb.913945254221953",
  fbDate: "13/01/2025",
  body: `
<p>Ngày 12/01/2025 là sinh nhật của Dì. Nhân dịp này, Xứ đoàn kính chúc Dì luôn tràn đầy sức khỏe, niềm vui và hồng ân của Thiên Chúa.</p>
<p>Các em cảm ơn Dì vì đã yêu thương, dẫn dắt và đồng hành với Xứ đoàn trong mọi hoạt động. Xin Chúa ban cho Dì thêm sức mạnh và bình an để tiếp tục sứ vụ cao cả mà Người đã trao phó.</p>
`
},
{
  id: "2025-01-21-xo-so-mung-xuan-at-ty",
  title: "Xổ số mừng xuân Ất Tỵ 2025: gây quỹ cho sinh hoạt cả năm của Xứ đoàn",
  category: "thong-bao",
  date: "2025-01-21",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-01-21_87015813_1.jpg",
  caption: "Thông báo chương trình xổ số mừng xuân",
  lead: "Xứ đoàn mở chương trình “Xổ số mừng xuân Ất Tỵ 2025” với giá vé 20.000 đồng, mở thưởng tối mùng 3 Tết (31/01/2025) tại khuôn viên Nhà chung.",
  tags: ["Tết Ất Tỵ", "Gây quỹ", "Xổ số mừng xuân"],
  photos: ["fb/2025/2025-01-21_87015813_1.jpg", "fb/2025/2025-01-21_87015813_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=919339987015813&set=pcb.919342797015532",
  fbDate: "21/01/2025",
  body: `
<p>Để có kinh phí cho sinh hoạt cả năm, Xứ đoàn tổ chức chương trình <strong>“Xổ số mừng xuân Ất Tỵ 2025”</strong>, mời mọi người, không phân biệt tuổi tác, giới tính hay tôn giáo, cùng góp vui đầu năm.</p>
<table>
  <tr><th>Nội dung</th><th>Chi tiết</th></tr>
  <tr><td>Giá vé</td><td>20.000 đồng/vé</td></tr>
  <tr><td>Mở thưởng</td><td>19:00 – 21:00, mùng 3 Tết Nguyên đán (31/01/2025)</td></tr>
  <tr><td>Hạn dùng vé</td><td>Đến 19:00 mùng 5 Tết (02/02/2025); vé phải còn nguyên vẹn, không rách, ướt hay nhàu nát</td></tr>
  <tr><td>Địa điểm</td><td>Khuôn viên Nhà chung Đền Thánh Bác Trạch</td></tr>
</table>
<h3>Cơ cấu giải thưởng</h3>
<ul>
  <li>Giải đặc biệt: 1 xe máy điện</li>
  <li>Giải nhất: 1 máy tính xách tay</li>
  <li>2 giải nhì: 1 tủ và 1 ghế nằm</li>
  <li>3 giải ba: 3 bàn học</li>
  <li>20 giải khuyến khích</li>
</ul>
<p>Quý vị ở xa có thể đặt vé qua Fanpage của Xứ đoàn hoặc liên hệ trực tiếp Ban tổ chức. Xứ đoàn xin cảm ơn quý cộng đoàn và quý phụ huynh đã ủng hộ.</p>
`
},
{
  id: "2025-01-27-chuc-tet-quy-cha-quy-thay-quy-di",
  title: "Xứ đoàn chúc Tết quý Cha, quý Thầy, quý Dì đầu xuân Ất Tỵ",
  category: "tin-xu-doan",
  date: "2025-01-27",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-01-27_39946281_1.jpg",
  caption: "Xứ đoàn họp mặt chúc Tết quý Cha, quý Thầy, quý Dì",
  lead: "Trước thềm Tết Nguyên đán Ất Tỵ 2025, Xứ đoàn họp mặt chúc Tết Cha Vinh Sơn (chánh xứ), quý Đức ông Gieronimo, Cha Tuyên úy, quý Thầy và quý Dì.",
  tags: ["Tết Ất Tỵ", "Chúc Tết", "Quý Cha"],
  photos: ["fb/2025/2025-01-27_39946281_1.jpg", "fb/2025/2025-01-27_39946281_2.jpg", "fb/2025/2025-01-27_39946281_3.jpg", "fb/2025/2025-01-24_27490694_1.jpg", "fb/2025/2025-01-24_27490694_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=923368639946281&set=pcb.923371403279338",
  fbDate: "27/01/2025",
  body: `
<p>Giữa không khí rộn ràng của những ngày cuối năm, Xứ đoàn Giuse Đặng Đình Viên – Đền Thánh Bác Trạch đã họp mặt để chúc Tết Cha Vinh Sơn (Cha chánh xứ), quý Đức ông Gieronimo, Cha Tuyên úy, quý Thầy và quý Dì.</p>
<p>Xứ đoàn kính chúc quý Cha, quý Đức ông, quý Thầy, quý Dì một mùa xuân nhiều niềm vui và hạnh phúc, luôn bình an và tràn đầy hồng ân của Chúa Xuân.</p>
<p>Trước đó vài ngày (24/01), Fanpage cũng đăng một bộ ảnh “Tết đong đầy” ghi lại không khí chuẩn bị đón Tết của Xứ đoàn; vài hình ảnh được đưa kèm bài này.</p>
`
},
{
  id: "2025-01-30-hoi-cho-xuan-at-ty-2025",
  title: "Hội chợ Xuân Ất Tỵ 2025 tại Đền Thánh Bác Trạch",
  category: "tin-xu-doan",
  date: "2025-01-30",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-01-30_89743726_1.jpg",
  caption: "Khai mạc Hội chợ Xuân Ất Tỵ 2025",
  lead: "Từ ngày 30/01, Xứ đoàn mở hội chợ Xuân với gian hàng ẩm thực, trò chơi, tô tượng và nhà phao; ngày vui khép lại vào buổi sáng mùng 3 Tết.",
  tags: ["Hội chợ Xuân", "Tết Ất Tỵ", "Gây quỹ"],
  photos: ["fb/2025/2025-01-30_89743726_1.jpg", "fb/2025/2025-01-30_89743726_2.jpg", "fb/2025/2025-01-30_69746228_1.jpg", "fb/2025/2025-01-30_69746228_2.jpg", "fb/2025/2025-01-31_29702772_1.jpg", "fb/2025/2025-01-31_29702772_2.jpg", "fb/2025/2025-02-02_36207058_1.jpg", "fb/2025/2025-02-02_36207058_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=925369169746228&set=pcb.925370303079448",
  fbDate: "30/01/2025",
  milestone: true, milestoneText: "Hội chợ Xuân Ất Tỵ 2025",
  body: `
<p>Hội chợ Xuân là sinh hoạt quen thuộc mỗi dịp Tết của Xứ đoàn. Năm Ất Tỵ 2025, “phố ẩm thực xuân Bác Trạch” mở ra trong sân Đền Thánh với muôn vàn món ngon, cùng các gian hàng trò chơi, tô tượng và nhà phao dành cho các em nhỏ.</p>
<p>Ngày 30/01, chương trình khai mạc diễn ra trong tiếng cười nói của đông đảo bà con. Đến ngày 31/01, hội chợ tiếp tục và kết thúc lúc 11:30. Sau đó, Fanpage đăng thêm bộ ảnh nhìn lại ngày hội, từ các gian hàng, những món ăn đến phần quà dành cho người tham gia.</p>
<p>Song song với hội chợ là chương trình <a href="#">xổ số mừng xuân</a> mở thưởng tối mùng 3 Tết. Toàn bộ khoản thu được dùng cho sinh hoạt của Xứ đoàn trong năm.</p>
<p class="note">Fanpage còn đăng một đoạn video về hội chợ ngày 30/01.</p>
`
},
{
  id: "2025-02-23-cau-nguyen-cho-duc-thanh-cha-phanxico",
  title: "Hiệp ý cầu nguyện cho Đức Thánh Cha Phanxicô đang đau yếu",
  category: "phung-vu",
  date: "2025-02-23",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-02-23_46906856_1.jpg",
  caption: "Lời mời cầu nguyện cho Đức Thánh Cha Phanxicô",
  lead: "Xứ đoàn mời mọi người cầu nguyện cho Đức Thánh Cha Phanxicô khi ngài đang nhập viện vì bệnh nặng.",
  tags: ["Cầu nguyện", "Đức Thánh Cha Phanxicô"],
  photos: ["fb/2025/2025-02-23_46906856_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=986534146906856&set=a.992324539661150",
  fbDate: "23/02/2025",
  body: `
<p>Tối thứ Bảy 22/02, Phòng Báo chí Tòa Thánh cho biết Đức Thánh Cha Phanxicô đã trải qua một cơn khó thở, phải thở oxy kéo dài và được truyền máu; tiên lượng vẫn còn dè dặt.</p>
<p>Xứ đoàn chia sẻ lời mời cùng cầu nguyện xin Chúa gìn giữ và an ủi Đức Thánh Cha, để ngài có thể tiếp tục lặp lại lời nguyện cả đời tận hiến: <em>“Lạy Thiên Chúa, này con đây, con đến để thực thi ý Ngài”</em> (Dt 10,7). Xin Chúa cũng chúc lành cho các bác sĩ và nhân viên y tế đang chăm sóc ngài.</p>
`
},
{
  id: "2025-04-20-vui-choi-mung-chua-phuc-sinh-2025",
  title: "Vui chơi mừng Chúa Phục sinh 2025: “Thỏ Phục sinh tiếp sức”",
  category: "tin-xu-doan",
  date: "2025-04-20",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-04-20_50751386_1.jpg",
  caption: "Các em chơi mừng Chúa Phục sinh giữa trời nắng",
  lead: "Mừng Chúa Phục sinh, các em thiếu nhi có buổi sáng vui chơi với các trò “Thỏ Phục sinh tiếp sức” và “Chú thỏ chăm chỉ”, bất chấp nắng nóng.",
  tags: ["Phục sinh", "Mini game", "Vui chơi"],
  photos: ["fb/2025/2025-04-20_50751386_1.jpg", "fb/2025/2025-04-20_50751386_2.jpg", "fb/2025/2025-04-20_50751386_3.jpg", "fb/2025/2025-04-24_20437389_1.jpg", "fb/2025/2025-04-24_20437389_2.jpg", "fb/2025/2025-04-24_20437389_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=981984250751386&set=pcb.981989087417569",
  fbDate: "20/04/2025",
  body: `
<p>Nắng nóng không làm giảm tinh thần của các em thiếu nhi trong buổi sáng vui chơi mừng Chúa Phục sinh 2025. Chương trình mini game mang tên <strong>“Vui chơi mừng Chúa Phục sinh 2025”</strong>.</p>
<p>Phần mở màn gồm hai trò chơi vui nhộn và đòi hỏi tinh thần đoàn kết: <strong>“Thỏ Phục sinh tiếp sức”</strong> và <strong>“Chú thỏ chăm chỉ”</strong>. Ngày 24/04, Fanpage đăng thêm bộ ảnh phần một của chương trình để mọi người cùng xem lại.</p>
`
},
{
  id: "2025-04-21-duc-thanh-cha-phanxico-ve-nha-cha",
  title: "Đức Thánh Cha Phanxicô qua đời, hưởng thọ 88 tuổi",
  category: "phung-vu",
  date: "2025-04-21",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-04-21_40869850_1.jpg",
  caption: "Tin Đức Thánh Cha Phanxicô qua đời (21/04/2025)",
  lead: "Đức Thánh Cha Phanxicô đã được Chúa gọi về lúc 7:35 sáng 21/04/2025 theo giờ Rôma, thọ 88 tuổi.",
  tags: ["Đức Thánh Cha Phanxicô", "Cầu nguyện"],
  photos: ["fb/2025/2025-04-21_40869850_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=981124840869850&set=a.568367528812252",
  fbDate: "21/04/2025",
  body: `
<p>Lúc 7:35 sáng 21/04/2025 theo giờ Rôma (12:35 giờ Việt Nam), Đức Hồng y Kevin Farrell, Hồng y Nhiếp chính, thông báo Đức Thánh Cha Phanxicô đã qua đời tại Nhà trọ Thánh Marta, thọ 88 tuổi.</p>
<p>Theo lời thông báo, trọn cuộc đời ngài được hiến dâng để phục vụ Chúa và Hội Thánh, và ngài đã dạy chúng ta sống các giá trị Tin Mừng bằng lòng trung tín, can đảm và tình yêu rộng lớn, nhất là với người nghèo và những người bị gạt ra bên lề.</p>
<p>Xứ đoàn xin dâng lời cầu nguyện, phó thác linh hồn Đức Thánh Cha cho lòng thương xót vô biên của Thiên Chúa Ba Ngôi.</p>
`
},
{
  id: "2025-05-09-duc-giao-hoang-leo-xiv",
  title: "Đức Giáo hoàng Lêô XIV, vị Giáo hoàng thứ 267 của Hội Thánh",
  category: "phung-vu",
  date: "2025-05-09",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-05-09_96088068_1.jpg",
  caption: "Tân Giáo hoàng Lêô XIV",
  lead: "Ngày 08/05/2025, lễ Đức Mẹ Pompeii, Hồng y Robert Francis Prevost được bầu làm Giáo hoàng, lấy tông hiệu Lêô XIV.",
  tags: ["Giáo hoàng Lêô XIV", "Hội Thánh"],
  photos: ["fb/2025/2025-05-09_96088068_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=995284096088068&set=a.407640374852446",
  fbDate: "09/05/2025",
  body: `
<p>Ngày 08/05/2025, Hội Thánh Công giáo có Đức Tân Giáo hoàng: Đức Hồng y Robert Francis Prevost, chọn tông hiệu <strong>Lêô XIV</strong>, là vị Giáo hoàng thứ 267. Trước khi ban phép lành toàn xá, ngài cùng các tín hữu ở quảng trường Thánh Phêrô và khắp thế giới đọc kinh Kính Mừng.</p>
<p>Lời đầu tiên ngài gửi đến dân Chúa là “Bình an”, cùng lời mời gọi mỗi người trở nên cánh tay nối dài để xây dựng hòa bình. Xứ đoàn xin Thiên Chúa chúc lành cho toàn thể Hội Thánh dưới sự dẫn dắt của Đức Lêô XIV.</p>
<p class="note">Nội dung do Xứ đoàn chia sẻ lại từ Truyền thông Dòng Tên.</p>
`
},
{
  id: "2025-06-24-chuc-thi-tot-nghiep-2025",
  title: "Xứ đoàn chúc các Huynh trưởng sĩ tử 2007 thi tốt nghiệp bình an",
  category: "tin-xu-doan",
  date: "2025-06-24",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-06-24_32840764_1.jpg",
  caption: "Lời chúc các sĩ tử trước kỳ thi tốt nghiệp",
  lead: "Trước kỳ thi tốt nghiệp THPT 2025, Xứ đoàn gửi lời chúc và lời cầu nguyện đến các bạn Huynh trưởng thuộc lứa sinh năm 2007.",
  tags: ["Huynh trưởng", "Thi tốt nghiệp", "Lời chúc"],
  photos: ["fb/2025/2025-06-24_32840764_1.jpg", "fb/2025/2025-06-24_32840764_2.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1027757132840764&set=pcb.1027757646174046",
  fbDate: "24/06/2025",
  body: `
<blockquote>“Mọi sự tôi có thể làm được là trong Đấng đã ban sức mạnh cho tôi.” <cite>Pl 4,13</cite></blockquote>
<p>Kỳ thi tốt nghiệp là cột mốc sau bao năm học miệt mài, nên áp lực và lo lắng là điều khó tránh. Thay mặt toàn Xứ đoàn, Ban Truyền thông chúc các sĩ tử 2007 thi tốt, vững vàng và bình an trong Chúa.</p>
<p>Xứ đoàn cảm ơn các bạn vì luôn là tấm gương sống đức tin và phục vụ, và luôn nhớ đến các bạn trong lời cầu nguyện. Lời nhắn cuối: “Làm hết sức, rồi phó thác.”</p>
`
},
{
  id: "2025-07-07-thong-bao-trai-he-2025",
  title: "Thông báo Trại hè 2025 “Bước đi trong hy vọng”, ngày 10/07",
  category: "thong-bao",
  date: "2025-07-07",
  author: "Ban Truyền thông",
  event: { date: "2025-07-10", place: "Đền Thánh Bác Trạch", time: "05:45" },
  image: D + "fb/2025/2025-07-07_31852104_1.jpg",
  caption: "Thông báo Trại hè 2025",
  lead: "Trại hè truyền thống năm 2025 mang chủ đề “Bước đi trong hy vọng”, diễn ra ngày 10/07/2025, từ sáng sớm đến gần 22:00.",
  tags: ["Trại hè", "Thông báo", "Hy vọng"],
  photos: ["fb/2025/2025-07-07_31852104_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1037643731852104&set=a.407640374852446",
  fbDate: "07/07/2025",
  body: `
<p>Ngày 10/07/2025, Xứ đoàn tổ chức Trại hè, sinh hoạt truyền thống hằng năm, với chủ đề <strong>“Bước đi trong hy vọng”</strong>. Các em được mời đăng ký trong vài ngày tới.</p>
<h3>Chương trình</h3>
<table>
  <tr><th>Giờ</th><th>Nội dung</th></tr>
  <tr><td>05:45 – 06:15</td><td>Tập trung, khởi động</td></tr>
  <tr><td>06:15 – 06:30</td><td>Chào cờ, khai mạc</td></tr>
  <tr><td>06:30 – 07:15</td><td>Kịch, nhập trại</td></tr>
  <tr><td>07:15 – 07:40</td><td>Trang trí lều, vẽ cờ và bảng tên đội, chấm điểm, chụp ảnh từng đội</td></tr>
  <tr><td>07:50 – 10:15</td><td>Big game</td></tr>
  <tr><td>10:15 – 11:15</td><td>Thi nấu ăn</td></tr>
  <tr><td>11:15 – 12:30</td><td>Chấm điểm, ăn trưa, thu dọn</td></tr>
  <tr><td>12:30 – 14:00</td><td>Viếng Chúa, thi giáo lý</td></tr>
  <tr><td>14:00 – 14:15</td><td>Chuẩn bị đồ hóa trang</td></tr>
  <tr><td>14:15 – 14:30</td><td>Tập trung khởi động; Tiền sa mạc</td></tr>
  <tr><td>14:30 – 17:00</td><td>Hành trình sa mạc</td></tr>
  <tr><td>17:15 – 18:00</td><td>Dừng chân, nhận đồ ăn nhanh, giải tán</td></tr>
  <tr><td>18:00 – 19:00</td><td>Thánh lễ</td></tr>
  <tr><td>19:15 – 19:30</td><td>Hóa trang lửa thiêng</td></tr>
  <tr><td>19:30 – 21:45</td><td>Lửa thiêng</td></tr>
  <tr><td>21:45 – 22:00</td><td>Bế mạc, dọn vệ sinh</td></tr>
</table>
<p class="note">Lưu ý: các trại sinh mang theo ba lô có kem chống nắng, đồ hóa trang, nón mũ, vật dụng cá nhân, và một tinh thần thật nhiệt huyết.</p>
`
},
{
  id: "2025-07-10-trai-he-2025-buoc-di-trong-hy-vong",
  title: "Trại hè 2025 “Bước đi trong hy vọng”: những khoảnh khắc của các đội",
  category: "tin-xu-doan",
  date: "2025-07-10",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-07-10_08336283_1.jpg",
  caption: "Không khí buổi sáng Trại hè 2025",
  lead: "Trại hè 2025 diễn ra ngày 10/07 với nhập trại, big game, thi nấu ăn, hành trình sa mạc và đêm lửa thiêng; Fanpage sau đó đăng nhiều đợt ảnh để các em xem lại.",
  tags: ["Trại hè", "Big game", "Lửa thiêng"],
  photos: ["fb/2025/2025-07-10_08336283_1.jpg", "fb/2025/2025-07-10_08336283_2.jpg", "fb/2025/2025-07-14_71372400_1.jpg", "fb/2025/2025-07-14_71372400_2.jpg", "fb/2025/2025-07-15_88016715_1.jpg", "fb/2025/2025-07-15_88016715_2.jpg", "fb/2025/2025-07-18_17722002_1.jpg", "fb/2025/2025-07-19_44341286_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1039468608336283&set=pcb.1039471648335979",
  fbDate: "10/07/2025",
  milestone: true, milestoneText: "Trại hè 2025 “Bước đi trong hy vọng”",
  body: `
<p>Sáng 10/07/2025, <strong>Trại hè 2025 “Bước đi trong hy vọng”</strong> chính thức bắt đầu. Các đội nhập trại, trang trí lều, vẽ cờ và bảng tên rồi bước vào các phần thi suốt cả ngày. Lịch trình đầy đủ có trong <a href="#">bản thông báo</a> trước trại.</p>
<p>Những ngày sau trại, Fanpage lần lượt đăng nhiều bộ ảnh:</p>
<ul>
  <li><strong>10/07:</strong> vài hình ảnh buổi sáng ngày trại.</li>
  <li><strong>14/07:</strong> bộ ảnh chính thức ghi lại những phút vui chơi nhiệt huyết và đoàn kết của các đội.</li>
  <li><strong>15/07:</strong> hai phần chơi hài hước, sáng tạo của các đội.</li>
  <li><strong>18/07:</strong> ảnh nhắc lại ngày trại để các em nhớ.</li>
  <li><strong>19/07:</strong> giờ cơm trại. Bữa ăn đòi hỏi tinh thần đồng đội và sự khéo tay; tuy chưa no bụng, các trại sinh vẫn có rất nhiều niềm vui.</li>
</ul>
`
},
{
  id: "2025-07-14-chia-tay-thay-daminh",
  title: "Chia tay Thầy Đaminh sau 10 tháng giúp xứ",
  category: "tin-xu-doan",
  date: "2025-07-14",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-07-14_44677006_1.jpg",
  caption: "Xứ đoàn tiễn Thầy Đaminh",
  lead: "Sau 10 tháng đồng hành, Xứ đoàn gửi lời cảm ơn và chúc Thầy Đaminh bình an khi Thầy rời Bác Trạch.",
  tags: ["Chia tay", "Thầy giúp xứ", "Tri ân"],
  photos: ["fb/2025/2025-07-14_44677006_1.jpg", "fb/2025/2025-07-14_44677006_2.jpg", "fb/2025/2025-07-14_44677006_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1042728044677006&set=pcb.1042729731343504",
  fbDate: "14/07/2025",
  body: `
<p>Mười tháng đồng hành với Thầy Đaminh, Thầy giúp xứ, đã trôi qua rất nhanh. Giờ là lúc Xứ đoàn nói lời tạm biệt.</p>
<p>Các em cảm ơn Thầy vì luôn tươi cười, gần gũi, vui vẻ: trong các buổi học giáo lý, trong thánh lễ, qua những buổi sinh hoạt vui nhộn và cả giờ tập hát sôi nổi. Xứ đoàn chúc Thầy luôn vui, luôn bình an, giữ nụ cười quen thuộc để tiếp tục “truyền lửa” ở những nơi Thầy đến.</p>
<p>Dù Thầy ở đâu, các em thiếu nhi Bác Trạch vẫn mãi quý mến và biết ơn Thầy.</p>
`
},
{
  id: "2025-07-28-thi-tim-hieu-tin-mung-thanh-luca",
  title: "Cuộc thi “Tìm hiểu Tin Mừng theo thánh Luca” của Giáo hạt Bắc Tiền Hải tại Bác Trạch",
  category: "tin-xu-doan",
  date: "2025-07-28",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-07-28_94121486_1.jpg",
  caption: "Cuộc thi Tìm hiểu Tin Mừng theo thánh Luca",
  lead: "Giáo hạt Bắc Tiền Hải tổ chức cuộc thi “Tìm hiểu Tin Mừng theo thánh Luca” tại Đền Thánh Bác Trạch.",
  tags: ["Giáo hạt", "Tin Mừng Luca", "Cuộc thi"],
  photos: ["fb/2025/2025-07-28_94121486_1.jpg", "fb/2025/2025-07-28_94121486_2.jpg", "fb/2025/2025-07-28_94121486_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1048407294121486&set=pcb.1048408910787991",
  fbDate: "28/07/2025",
  body: `
<p>Đền Thánh Bác Trạch là nơi diễn ra cuộc thi <strong>“Tìm hiểu Tin Mừng theo thánh Luca”</strong> do Giáo hạt Bắc Tiền Hải tổ chức. Fanpage Xứ đoàn đăng bộ ảnh ghi lại không khí cuộc thi.</p>
`
},
{
  id: "2025-07-29-don-thanh-gia-dai-hoi-gioi-tre-giao-tinh-ha-noi",
  title: "Đón Thánh Giá Đại hội Giới trẻ Giáo tỉnh Hà Nội tại Đền Thánh Bác Trạch",
  category: "tin-xu-doan",
  date: "2025-07-29",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-07-29_04045025_1.jpg",
  caption: "Chương trình đón Thánh Giá tại Đền Thánh Bác Trạch",
  lead: "Đền Thánh Bác Trạch đón Thánh Giá Đại hội Giới trẻ Giáo tỉnh Hà Nội; tháng 11, Xứ đoàn còn chia sẻ lời của Đức cha Đa-minh Đặng Văn Cầu gửi các tham dự viên.",
  tags: ["Đại hội Giới trẻ", "Thánh Giá", "Giáo phận Thái Bình"],
  photos: ["fb/2025/2025-07-29_04045025_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1049171904045025&set=a.490298263265728",
  fbDate: "29/07/2025",
  body: `
<p>Chương trình đón Thánh Giá Đại hội Giới trẻ Giáo tỉnh Hà Nội đã diễn ra tại Đền Thánh Bác Trạch (bài đăng Fanpage ngày 29/07/2025).</p>
<h3>Lời của Đức cha Đa-minh gửi các bạn trẻ</h3>
<p>Ngày 17/11/2025, Xứ đoàn chia sẻ đoạn video của Đức cha Đa-minh Đặng Văn Cầu, Chủ chăn Giáo phận Thái Bình, gửi các tham dự viên Đại hội Giới trẻ Giáo tỉnh Hà Nội lần thứ XXI với chủ đề <em>“Chúng tôi cùng đi với anh”</em> (Ga 21,3). Ngài nhấn mạnh giới trẻ là tương lai của sự hiệp thông và sứ vụ, và đại hội là dịp để mọi người cùng bước đi dưới sự hướng dẫn của Chúa Thánh Thần.</p>
`
},
{
  id: "2025-08-28-tuyen-hua-ruoc-le-lan-dau-thang-cap",
  title: "Tuyên hứa, thăng cấp và Rước lễ lần đầu: “Một hành trình mới bắt đầu”",
  category: "tin-xu-doan",
  date: "2025-08-28",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-08-28_37968423_1.jpg",
  caption: "Các em đoàn sinh trong ngày tuyên hứa và rước lễ lần đầu",
  lead: "Các đoàn sinh được thăng cấp, tuyên hứa với tư cách mới, và nhiều em lần đầu rước Chúa vào lòng, mở đầu cho hành trình đức tin tiếp theo.",
  tags: ["Tuyên hứa", "Thăng cấp", "Rước lễ lần đầu"],
  photos: ["fb/2025/2025-08-28_37968423_1.jpg", "fb/2025/2025-08-28_37968423_2.jpg", "fb/2025/2025-08-28_37968423_3.jpg", "fb/2025/2025-08-28_37968423_4.jpg", "fb/2025/2025-08-28_37968423_5.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1076480537968423&set=pcb.1076487571301053",
  fbDate: "28/08/2025",
  milestone: true, milestoneText: "Tuyên hứa, thăng cấp, Rước lễ lần đầu",
  body: `
<p>Xin chúc mừng tất cả đoàn sinh Xứ đoàn Giuse Đặng Đình Viên đã được thăng cấp với tư cách mới. Đó vừa là niềm tự hào, vừa là lời cam kết trung thành bước đi trên con đường theo Chúa.</p>
<p>Đặc biệt, nhiều em hôm nay lần đầu được rước Chúa vào lòng, một khoảnh khắc thiêng liêng và là cột mốc quan trọng trong hành trình đức tin, đánh dấu bước trưởng thành mới của mỗi em.</p>
<p>Xứ đoàn chân thành cảm ơn quý Cha, quý Thầy, quý Dì, các ông bà trợ tá, Giáo lý viên và Huynh trưởng đã không ngừng yêu thương, đồng hành và tận tâm hướng dẫn các em trong suốt thời gian chuẩn bị. Những ân sủng nhận được hôm nay sẽ là động lực để mỗi em tiếp tục sống đức tin với trọn vẹn tình yêu và trách nhiệm.</p>
`
},
{
  id: "2025-09-04-khai-giang-nam-hoc-giao-ly-2025-2026",
  title: "Khai giảng năm học Giáo lý 2025–2026: “Em học cùng Chúa Giêsu”",
  category: "thong-bao",
  date: "2025-09-04",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-09-04_07361696_1.jpg",
  caption: "Thông báo khai giảng năm học Giáo lý 2025–2026",
  lead: "Năm học Giáo lý 2025–2026 khai giảng với chủ đề “Em học cùng Chúa Giêsu”; Xứ đoàn mời cộng đoàn tham dự và cầu nguyện cho các em.",
  tags: ["Khai giảng", "Năm học 2025–2026", "Giáo lý"],
  photos: ["fb/2025/2025-09-04_07361696_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1082547807361696&set=a.407640374852446",
  fbDate: "04/09/2025",
  milestone: true, milestoneText: "Khai giảng năm học Giáo lý 2025–2026",
  body: `
<blockquote>“Hãy để trẻ nhỏ đến với Thầy, đừng ngăn cấm chúng.” <cite>Mc 10,14</cite></blockquote>
<p>Kỳ nghỉ hè khép lại và mở ra một năm học mới với nhiều kiến thức, nhiều thử thách đang chờ các em. Lễ khai giảng năm học 2025–2026 mang chủ đề <strong>“Em học cùng Chúa Giêsu”</strong>, mong các em luôn học hỏi và noi gương Chúa Giêsu, Đường, Sự thật và Sự sống.</p>
<p>Để buổi lễ thêm long trọng, Xứ đoàn kính mời quý cộng đoàn cùng tham dự và cầu nguyện cho năm học mới tràn đầy niềm vui và ơn Chúa.</p>
`
},
{
  id: "2025-09-10-hop-phu-huynh-nam-hoc-2025-2026",
  title: "Họp phụ huynh đầu năm học Giáo lý 2025–2026, ngày 15/09",
  category: "thong-bao",
  date: "2025-09-10",
  author: "Ban Truyền thông",
  event: { date: "2025-09-15", place: "Tầng trệt Nhà chung Đền Thánh Bác Trạch", time: "19:30" },
  image: D + "fb/2025/2025-09-10_86939168_1.jpg",
  caption: "Thông báo họp phụ huynh năm học 2025–2026",
  lead: "Xứ đoàn mời quý phụ huynh dự buổi họp đầu năm lúc 19:30 thứ Hai 15/09/2025 tại tầng trệt Nhà chung Đền Thánh Bác Trạch.",
  tags: ["Họp phụ huynh", "Năm học 2025–2026"],
  photos: ["fb/2025/2025-09-10_86939168_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1086773086939168&set=a.407640381519112",
  fbDate: "10/09/2025",
  body: `
<table>
  <tr><th>Thời gian</th><td>19:30, thứ Hai, ngày 15/09/2025</td></tr>
  <tr><th>Địa điểm</th><td>Tầng trệt Nhà chung Đền Thánh Bác Trạch</td></tr>
</table>
<p>Buổi họp là dịp để quý phụ huynh trao đổi, chia sẻ về chương trình giáo dục đức tin của các em trong năm học mới. Sự tham gia của quý phụ huynh rất quan trọng đối với việc đồng hành cùng các em trên hành trình trưởng thành đức tin. Xứ đoàn mong quý vị đến đông đủ và đúng giờ.</p>
`
},
{
  id: "2025-09-12-mung-sinh-nhat-cha-xu-vinh-son",
  title: "Chúc mừng sinh nhật Cha xứ Vinh Sơn",
  category: "tin-xu-doan",
  date: "2025-09-12",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-09-12_33493030_1.jpg",
  caption: "Xứ đoàn chúc mừng sinh nhật Cha xứ",
  lead: "Xứ đoàn kính chúc mừng sinh nhật Cha xứ Vinh Sơn, tạ ơn Cha vì sự quan tâm dành cho Xứ đoàn và cộng đoàn dân Chúa.",
  tags: ["Sinh nhật", "Cha xứ"],
  photos: ["fb/2025/2025-09-12_33493030_1.jpg", "fb/2025/2025-09-12_33493030_2.jpg", "fb/2025/2025-09-12_33493030_3.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1087901133493030&set=pcb.1087903840159426",
  fbDate: "12/09/2025",
  body: `
<p>Xứ đoàn kính chúc Cha xứ Vinh Sơn một ngày sinh nhật ý nghĩa, hạnh phúc và tràn đầy hồng ân Thiên Chúa. Xin Chúa ban cho Cha sức khỏe, bình an và niềm vui trong công việc mục vụ.</p>
<p>Các em cảm ơn Cha vì tình thương, sự quan tâm và tất cả những gì Cha dành cho Xứ đoàn cũng như cộng đoàn dân Chúa nơi đây, và hứa luôn cầu nguyện cho Cha.</p>
`
},
{
  id: "2025-10-03-trung-thu-yeu-thuong-2025",
  title: "Trung thu Yêu thương 2025: Thánh lễ, rước đèn và phá cỗ, ngày 06/10",
  category: "thong-bao",
  date: "2025-10-03",
  author: "Ban Truyền thông",
  event: { date: "2025-10-06", place: "Giáo xứ Đền Thánh Bác Trạch", time: "17:00" },
  image: D + "fb/2025/2025-10-03_55043741_1.jpg",
  caption: "Thông báo chương trình Trung thu Yêu thương",
  lead: "Tối thứ Hai 06/10/2025 (15/8 Âm lịch), Xứ đoàn mời cộng đoàn dự Thánh lễ và văn nghệ “Trung thu Yêu thương” cùng các em thiếu nhi.",
  tags: ["Trung thu", "Rước đèn", "Thánh lễ"],
  photos: ["fb/2025/2025-10-03_55043741_1.jpg", "fb/2025/2025-10-06_38111596_1.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1105727355043741&set=a.407640381519112",
  fbDate: "03/10/2025",
  body: `
<p>Tết Trung thu không chỉ là niềm vui của trẻ em mà còn là dịp cảm nhận tình yêu và sự quan tâm của Chúa trong từng khoảnh khắc đời sống. Xứ đoàn kính mời cộng đoàn cùng tham dự Thánh lễ và buổi văn nghệ Trung thu, cầu nguyện và chung vui với các em.</p>
<p><strong>Địa điểm:</strong> Giáo xứ Đền Thánh Bác Trạch. <strong>Thời gian:</strong> thứ Hai, 06/10/2025 (15/8 Âm lịch).</p>
<table>
  <tr><th>Giờ</th><th>Nội dung</th></tr>
  <tr><td>17:00</td><td>Tập trung</td></tr>
  <tr><td>17:30</td><td>Tập hát</td></tr>
  <tr><td>18:00</td><td>Thánh lễ</td></tr>
  <tr><td>19:30</td><td>Khai mạc văn nghệ “Trung thu Yêu thương”, rước đèn, phá cỗ Trung thu</td></tr>
  <tr><td>21:45</td><td>Kết thúc</td></tr>
</table>
<p>Các em nhớ mang lồng đèn do mình tự làm để cùng Chúa vui rước đèn. Ngày 06/10, Fanpage nhắn các em chuẩn bị nhanh chân vì chương trình chỉ còn vài giờ nữa là bắt đầu.</p>
`
},
{
  id: "2025-11-21-mung-ngay-nha-giao-viet-nam-bao-tuong",
  title: "Nhà giáo Việt Nam 20/11: báo tường tri ân quý Cha, quý Dì và Giáo lý viên",
  category: "tin-xu-doan",
  date: "2025-11-21",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-11-21_10980305_1.jpg",
  caption: "Báo tường của các đội nhân ngày 20/11",
  lead: "Nhân ngày Nhà giáo Việt Nam 20/11, Xứ đoàn gửi lời chúc và những tờ báo tường của các em tới quý Cha, quý Dì và quý Giáo lý viên.",
  tags: ["20/11", "Báo tường", "Giáo lý viên"],
  photos: ["fb/2025/2025-11-21_10980305_1.jpg", "fb/2025/2025-11-21_10980305_2.jpg", "fb/2025/2025-11-21_10980305_3.jpg", "fb/2025/2025-11-21_10980305_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1146361710980305&set=pcb.1146368564312953",
  fbDate: "21/11/2025",
  body: `
<blockquote>“Các con hãy đi giảng dạy cho muôn dân.” <cite>Mt 28,19</cite></blockquote>
<p>Nhân ngày Nhà giáo Việt Nam 20/11, Xứ đoàn kính chúc quý Cha, quý Dì và quý Giáo lý viên sức khỏe, bình an và tràn đầy hồng ân Chúa. Xin cảm ơn những người đã vun trồng hạt giống Tin Mừng bằng nhiệt huyết, hy sinh và tình yêu thương.</p>
<p>Lòng biết ơn ấy được gửi gắm qua các tờ báo tường với nhiều điều ý nghĩa do các em cố gắng thực hiện. Mỗi trang báo là một lời tri ân nhỏ dành cho những người đã vun vén đức tin cho các em.</p>
`
},
{
  id: "2025-11-24-di-ve-chai-gay-quy-cac-giao-khu",
  title: "Đi ve chai tại các giáo khu gây quỹ cho hoạt động Xứ đoàn",
  category: "tin-xu-doan",
  date: "2025-11-24",
  author: "Ban Truyền thông",
  image: D + "fb/2025/2025-11-24_60726560_1.jpg",
  caption: "Hoạt động ve chai của Xứ đoàn, Chúa nhật 23/11/2025",
  lead: "Chúa nhật 23/11/2025, Xứ đoàn đi thu gom ve chai tại các giáo khu để gây quỹ, đồng thời giúp các em học tinh thần phục vụ.",
  tags: ["Ve chai", "Gây quỹ", "Giáo khu"],
  photos: ["fb/2025/2025-11-24_60726560_1.jpg", "fb/2025/2025-11-24_60726560_2.jpg", "fb/2025/2025-11-24_60726560_3.jpg", "fb/2025/2025-11-24_60726560_4.jpg"],
  fb: "https://www.facebook.com/photo/?fbid=1148899160726560&set=pcb.1148900464059763",
  fbDate: "24/11/2025",
  body: `
<p>Chúa nhật 23/11/2025, Xứ đoàn đi ve chai tại các giáo khu. Nhờ các gia đình chung tay và quảng đại, các em có dịp sinh hoạt, học hỏi trong tinh thần phục vụ, đồng thời góp phần gây quỹ cho các hoạt động sắp tới.</p>
<p>Xứ đoàn xin cảm ơn các gia đình đã ủng hộ và đồng hành. Xin Chúa chúc lành cho quý vị luôn bình an.</p>
`
}
];
var ALB = {
  "2025-01-13-sinh-nhat-di": "Sinh nhật Dì 2025",
  "2025-01-21-xo-so-mung-xuan-at-ty": "Xổ số mừng xuân 2025",
  "2025-01-27-chuc-tet-quy-cha-quy-thay-quy-di": "Chúc Tết 2025",
  "2025-01-30-hoi-cho-xuan-at-ty-2025": "Hội chợ Xuân 2025",
  "2025-04-20-vui-choi-mung-chua-phuc-sinh-2025": "Vui chơi mừng Chúa Phục sinh 2025",
  "2025-06-24-chuc-thi-tot-nghiep-2025": "Chúc sĩ tử 2025",
  "2025-07-07-thong-bao-trai-he-2025": "Trại hè 2025",
  "2025-07-10-trai-he-2025-buoc-di-trong-hy-vong": "Trại hè 2025",
  "2025-07-14-chia-tay-thay-daminh": "Chia tay Thầy Đaminh 2025",
  "2025-07-28-thi-tim-hieu-tin-mung-thanh-luca": "Thi Tin Mừng thánh Luca 2025",
  "2025-07-29-don-thanh-gia-dai-hoi-gioi-tre-giao-tinh-ha-noi": "Đón Thánh Giá Đại hội Giới trẻ 2025",
  "2025-08-28-tuyen-hua-ruoc-le-lan-dau-thang-cap": "Tuyên hứa và Rước lễ lần đầu 2025",
  "2025-09-04-khai-giang-nam-hoc-giao-ly-2025-2026": "Khai giảng 2025–2026",
  "2025-09-10-hop-phu-huynh-nam-hoc-2025-2026": "Họp phụ huynh 2025",
  "2025-09-12-mung-sinh-nhat-cha-xu-vinh-son": "Sinh nhật Cha xứ 2025",
  "2025-10-03-trung-thu-yeu-thuong-2025": "Trung thu 2025",
  "2025-11-21-mung-ngay-nha-giao-viet-nam-bao-tuong": "Nhà giáo 20/11/2025",
  "2025-11-24-di-ve-chai-gay-quy-cac-giao-khu": "Ve chai 2025"
};
var G = [];
for (var i = 0; i < P.length; i++) {
  var p = P[i];
  if (!p.photos || !ALB[p.id]) continue;
  for (var j = 0; j < p.photos.length; j++) {
    G.push({ src: D + p.photos[j], caption: p.caption, album: ALB[p.id], date: p.date, post: p.id });
  }
}
for (var k = 0; k < P.length; k++) { var q = P[k]; if (q.body) q.body = q.body.replace(/<a href="#">([^<]*)<\/a>/g, "$1"); }
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
(window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2026.js ===== */
(function () {
/* Biên niên 2026 – viết lại từ Fanpage Xứ đoàn (facebook.com/tnttbactrach) */
(function () {
  var Y = "fb/2026/";
  function ph(id, ns) { return ns.map(function (n) { return Y + id + "_" + n + ".jpg"; }); }
  var L = [];

  L.push(
/* ------------------------------------------------------------------ */
{
  id: "2026-02-09-hoi-thao-bong-da-keo-co-mung-xuan",
  album: "Hội thao Mừng Xuân Bính Ngọ 2026",
  title: "Hội thao bóng đá và kéo co mừng Xuân Bính Ngọ 2026",
  category: "tin-xu-doan",
  date: "2026-02-09",
  author: "Ban Truyền thông",
  caption: "Trận chung kết bóng đá và kéo co trên sân bóng Nhà thờ Bác Trạch",
  lead: "Hai ngày 7 và 8/2, sân bóng Nhà thờ Bác Trạch rộn tiếng cổ vũ: các em Xứ đoàn thi đấu bóng đá và kéo co trước thềm Tết, và khép lại hội thao bằng bữa cơm tất niên ấm cúng.",
  tags: ["Hội thao", "Mừng Xuân", "Bóng đá", "Kéo co"],
  photos: ph("2026-02-09_75065788", [1, 2, 3, 4]).concat(ph("2026-02-07_38572145", [1, 2, 3]), ph("2026-02-05_72079455", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1205506875065788&set=pcb.1205509185065557",
  fbDate: "09/02/2026",
  body: `
<p>Giữa những ngày cuối năm tất bật, Xứ đoàn Giuse Đặng Đình Viên tổ chức một hội thao nhỏ để các em có sân chơi lành mạnh, rèn sức khỏe, thêm tinh thần đồng đội và mang tiếng cười vào những ngày Tết sắp tới. Hai môn thi đấu là <strong>bóng đá</strong> và <strong>kéo co</strong>, ngay trên sân bóng Nhà thờ Bác Trạch.</p>

<table>
<tr><th>Thời gian</th><th>Nội dung</th></tr>
<tr><td>13g30 – 17g15, ngày 7/2/2026 (20 tháng Chạp)</td><td>Vòng loại, tìm các đội vào chung kết</td></tr>
<tr><td>7g00 – 11g00, ngày 8/2/2026 (21 tháng Chạp)</td><td>Trận chung kết bóng đá và kéo co</td></tr>
</table>

<h2>Vòng loại ngày 7/2</h2>
<p>Các cầu thủ và đội kéo co thi đấu hết mình trong tiếng cổ vũ của cha xứ Vinh Sơn, cha phó Đaminh, cha phó Giuse, thầy phó tế, quý Dì, quý ban trùm, quý ông bà Giáo lý viên và đông đảo thiếu nhi. Kết thúc vòng loại, các đội vào chung kết là:</p>
<ul>
<li><strong>Bóng đá:</strong> đội Phaolô Đổng và đội Toma Toán.</li>
<li><strong>Kéo co:</strong> đội Têrêsa và đội Cêcilia.</li>
</ul>

<h2>Chung kết và bữa cơm tất niên</h2>
<p>Trời âm u, gió se lạnh, nhưng các em vẫn thi đấu nhiệt huyết, vui chơi và không đặt nặng chuyện hơn thua. Cả Xứ đoàn nhắc nhau lời Thánh Don Bosco đã in trên lịch thi đấu: <em>“Các con cứ vui chơi miễn là đừng phạm tội.”</em></p>

<p>Sau những giờ thi đấu sôi nổi, bữa cơm tất niên của Xứ đoàn trở thành khoảnh khắc ấm cúng, làm mùa xuân thêm trọn vẹn tình hiệp nhất.</p>

<p>Xứ đoàn chân thành tri ân quý Cha, quý Thầy, quý Dì, quý ban trùm và ban Giáo lý viên đã hiện diện, nâng đỡ và động viên; cảm ơn ban hậu cần âm thầm phục vụ tận tình và quý ân nhân đã quảng đại giúp đỡ để hội thao diễn ra chu đáo.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-02-18-hoi-cho-mung-xuan-binh-ngo",
  album: "Hội chợ Mừng Xuân Bính Ngọ 2026",
  title: "Hội chợ mừng Xuân Bính Ngọ trên quảng trường Đền Thánh",
  category: "tin-xu-doan",
  date: "2026-02-18",
  author: "Ban Truyền thông",
  caption: "Các gian hàng của Xứ đoàn tại hội chợ xuân, quảng trường Đền Thánh Bác Trạch",
  lead: "Mùng 2 và mùng 3 Tết, quảng trường Đền Thánh Bác Trạch tưng bừng gian hàng ẩm thực và trò chơi, nơi các em Xứ đoàn đón khách đến vui xuân.",
  tags: ["Hội chợ xuân", "Tết Bính Ngọ", "Gian hàng"],
  photos: ph("2026-02-24_73848898", [1, 2]).concat(ph("2026-02-18_40989658", [1, 2, 3]), ph("2026-02-18_97664679", [1, 2]), ph("2026-02-19_60949836", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1217675773848898&set=pcb.1217683097181499",
  fbDate: "24/02/2026",
  milestone: true,
  milestoneText: "Hội chợ xuân đầu năm Bính Ngọ 2026",
  body: `
<p>Những ngày đầu xuân Bính Ngọ, quảng trường Đền Thánh Bác Trạch trở thành một khu hội chợ nhỏ. Tối 18/2 (mùng 2 Tết), các gian hàng ẩm thực lên đèn và người đến chơi tấp nập; sang ngày hôm sau, các trò chơi được mở để mọi người cùng vui xuân.</p>

<p>Xứ đoàn có mặt với các gian hàng của mình, vừa đón khách vừa gây quỹ cho những sinh hoạt trong năm. Hình ảnh các em đứng sau quầy, mời bạn bè và giáo dân ghé thăm, là một góc rất vui của mùa xuân năm nay.</p>

<p>Cảm ơn các anh chị Huynh trưởng, Giáo lý viên và quý phụ huynh đã chung tay dựng gian hàng, cùng toàn thể bà con đã đến ủng hộ các em.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-03-02-di-ve-chai-dau-nam",
  album: "Đi ve chai đầu năm 2026",
  title: "Lần đi ve chai đầu tiên của năm mới 2026",
  category: "tin-xu-doan",
  date: "2026-03-01",
  author: "Ban Truyền thông",
  caption: "Các em thu gom ve chai trong các giáo khu",
  lead: "Chúa nhật 1/3, Xứ đoàn đi thu gom ve chai khắp các giáo khu: một buổi sinh hoạt vất vả nhưng vui, vừa gây quỹ vừa giữ gìn môi trường.",
  tags: ["Ve chai", "Môi trường", "Sinh hoạt"],
  photos: ph("2026-03-02_46708994", [1, 2, 3, 4, 5]),
  fb: "https://www.facebook.com/photo/?fbid=1222408146708994&set=pcb.1222412713375204",
  fbDate: "02/03/2026",
  body: `
<p>Chúa nhật 1/3/2026, Xứ đoàn tổ chức buổi thu gom ve chai trong các giáo khu. Đây là lần đi ve chai đầu tiên của năm mới, mở đầu cho chuỗi sinh hoạt hăng say của các em.</p>

<p>Mong muốn của buổi đi là để các em tích cực tham gia, tránh xa những trò chơi điện tử và biết chung tay giữ gìn môi trường. Dù có chút vất vả, ai cũng cố gắng và vui vì được góp một phần nhỏ của mình.</p>

<p>Xứ đoàn xin chân thành cảm ơn các hộ gia đình đã luôn yêu thương, ủng hộ và đồng hành cùng các em. Xin Chúa chúc lành cho tất cả quý vị.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-03-08-quoc-te-phu-nu",
  album: "Mừng Quốc tế Phụ nữ 8/3 năm 2026",
  title: "Mừng ngày Quốc tế Phụ nữ 8/3: các bạn nam gửi quà tặng quý Dì, các chị và các bạn nữ",
  category: "tin-xu-doan",
  date: "2026-03-08",
  author: "Ban Truyền thông",
  caption: "Những món quà nhỏ nhân ngày 8/3",
  lead: "Chúa nhật 8/3, các bạn nam trong Xứ đoàn thay mặt cả đoàn gửi lời chúc và quà nhỏ đến quý Dì, các Huynh trưởng, Giáo lý viên và các bạn nữ.",
  tags: ["8/3", "Tri ân", "Sinh hoạt"],
  photos: ph("2026-03-09_26192556", [1, 2, 3, 4]),
  fb: "https://www.facebook.com/photo/?fbid=1227572526192556&set=pcb.1227572736192535",
  fbDate: "09/03/2026",
  body: `
<p>Chúa nhật 8/3/2026, nhân ngày Quốc tế Phụ nữ, các bạn nam trong Xứ đoàn Giuse Đặng Đình Viên đại diện cả đoàn gửi lời chúc tốt đẹp cùng những món quà nho nhỏ đến quý Dì, các anh chị Huynh trưởng, các Giáo lý viên và các bạn nữ.</p>

<p>Xứ đoàn cũng kính chúc các bà, các mẹ, các chị và các bạn nữ luôn nhiều sức khỏe, nhiều niềm vui và tràn đầy hồng ân Thiên Chúa.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-03-20-mung-thanh-giuse-bon-mang-cha-pho",
  album: "Mừng lễ Thánh Giuse 2026",
  title: "Mừng lễ Thánh Giuse, bổn mạng Cha phó Giuse",
  category: "tin-xu-doan",
  date: "2026-03-19",
  author: "Ban Truyền thông",
  caption: "Lời chúc của Xứ đoàn gửi Cha phó Giuse nhân lễ Thánh Giuse",
  lead: "Ngày 19/3/2026, Xứ đoàn hiệp dâng lời chúc mừng và cầu nguyện cho Cha phó Giuse nhân lễ Thánh Giuse, bổn mạng của Cha.",
  tags: ["Bổn mạng", "Thánh Giuse", "Chúc mừng"],
  photos: ph("2026-03-20_25428816", [1, 2, 3, 4]),
  fb: "https://www.facebook.com/photo/?fbid=1235209925428816&set=pcb.1235211548761987",
  fbDate: "20/03/2026",
  body: `
<p>Ngày 19/3/2026, mừng kính Thánh Giuse, Xứ đoàn Giuse Đặng Đình Viên xin hiệp dâng lời chúc mừng và cầu nguyện cho Cha phó Giuse nhân ngày bổn mạng của Cha.</p>

<p>Xin Thánh Giuse luôn đồng hành, nâng đỡ và chuyển cầu để Cha dồi dào sức khỏe, tràn đầy ơn Chúa và nhiệt thành trong sứ vụ mục tử, gặt hái nhiều hoa trái thiêng liêng trên hành trình phục vụ.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-03-28-mua-chay-tuan-thanh-2026",
  album: "Mùa Chay – Tuần Thánh 2026",
  title: "Mùa Chay và Tuần Thánh 2026: vào phòng riêng, cầu nguyện cùng Cha",
  category: "phung-vu",
  date: "2026-03-28",
  author: "Ban Truyền thông",
  caption: "Chương trình Tuần Thánh 2026 tại Đền Thánh Bác Trạch",
  lead: "Giữa Mùa Chay, Fanpage nhắc các em lời Chúa Giêsu về cầu nguyện kín đáo, rồi công bố chương trình Tuần Thánh 2026 tại Đền Thánh Bác Trạch.",
  tags: ["Mùa Chay", "Tuần Thánh", "Cầu nguyện"],
  photos: ph("2026-03-14_62863374", [1]).concat(ph("2026-03-28_48401762", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1238937848401762&set=a.490298263265728",
  fbDate: "28/03/2026",
  body: `
<p>Giữa Mùa Chay, ngày 14/3, Xứ đoàn gửi đến các em lời Chúa Giêsu trong bài Tin Mừng thánh Mátthêu:</p>

<blockquote>Còn anh, khi cầu nguyện, hãy vào phòng, đóng cửa lại, và cầu nguyện cùng Cha của anh, Đấng hiện diện nơi kín đáo.<cite>Mt 6,6</cite></blockquote>

<p>Đó là lời mời gọi đơn sơ cho mỗi đoàn sinh: tìm một chút thinh lặng mỗi ngày để trò chuyện với Chúa, không cần phô trương.</p>

<p>Ngày 28/3, Đền Thánh Bác Trạch công bố <strong>chương trình Tuần Thánh 2026</strong> (hình ảnh chương trình ở đầu bài). Tuần Thánh bắt đầu từ Chúa nhật Lễ Lá 29/3 và đưa cộng đoàn tới đại lễ Phục Sinh ngày 5/4. Xứ đoàn mời các em cùng gia đình sắp xếp để tham dự các nghi lễ trong tuần thiêng liêng này.</p>

<p class="note">Lịch giờ giấc chi tiết nằm trong hình chương trình của Đền Thánh; xem tại bài gốc trên Fanpage.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-04-06-lan-toa-niem-vui-phuc-sinh",
  album: "Mừng Phục Sinh 2026",
  title: "Lan tỏa niềm vui Phục Sinh: quà nhỏ trong giáo xứ và chuyến thăm những tâm hồn cần được an ủi",
  category: "tin-xu-doan",
  date: "2026-04-06",
  author: "Ban Truyền thông",
  caption: "Xứ đoàn mang Tin Mừng Phục Sinh đến với mọi nhà",
  lead: "Ngày Phục Sinh 5/4, các em trao những phần quà nhỏ trong giáo xứ; hôm sau, Xứ đoàn cùng Hội Lòng Chúa Thương Xót và quý Dì lên đường thăm những người cần được an ủi.",
  tags: ["Phục Sinh", "Bác ái", "Quà tặng"],
  photos: ph("2026-04-05_94071819", [1, 2, 3, 4]).concat(ph("2026-04-06_10681784", [1, 2, 3, 4])),
  fb: "https://www.facebook.com/photo/?fbid=1249346910681784&set=pcb.1249349780681497",
  fbDate: "06/04/2026",
  body: `
<h2>Quà Phục Sinh cho giáo xứ (5/4)</h2>
<p>Trong niềm vui đại lễ, Xứ đoàn chuẩn bị những phần quà nhỏ để sẻ chia hơi ấm Phục Sinh đến mọi người trong giáo xứ. Đó cũng là dịp để các em làm mới niềm tin, sống yêu thương và trân trọng những điều giản dị.</p>
<p>Xứ đoàn kính chúc quý Cha, quý Thầy, quý Dì và cộng đoàn một mùa Phục Sinh an lành, đồng thời cảm ơn các vị ân nhân đã luôn yêu thương, nâng đỡ các em.</p>

<h2>Mang ánh sáng Phục Sinh đến với mọi nhà (6/4)</h2>
<p>Niềm vui Phục Sinh không dừng lại ở tòa giảng mà lan qua những bước chân bác ái. Xứ đoàn cùng Hội Lòng Chúa Thương Xót và quý Dì nhà dòng lên đường, mang Tin Mừng Phục Sinh đến những tâm hồn đang cần được an ủi.</p>

<p>Các em cảm nhận sức sống mới nảy nở trong từng nghĩa cử yêu thương, và mong tinh thần phục vụ ấy cháy mãi để thiếu nhi trở thành những chứng nhân sống động cho tình thương của Thiên Chúa giữa lòng giáo xứ.</p>

<blockquote>Alleluia! Chúa đã sống lại thật rồi!</blockquote>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-04-10-dai-le-kinh-long-chua-thuong-xot-2026",
  album: "Đại lễ Kính Lòng Chúa Thương Xót 2026",
  title: "Đền Thánh Bác Trạch chuẩn bị Đại lễ Kính Lòng Chúa Thương Xót 11–12/4/2026",
  category: "tin-xu-doan",
  date: "2026-04-10",
  author: "Ban Truyền thông",
  caption: "Khuôn viên Đền Thánh được chỉnh trang cho ngày đại lễ",
  lead: "Cả giáo xứ chung tay dọn dẹp, trang trí lễ đài và khuôn viên để đón Đại lễ Kính Lòng Chúa Thương Xót, diễn ra ngày 11 và 12/4/2026.",
  tags: ["Lòng Chúa Thương Xót", "Đền Thánh", "Đại lễ"],
  photos: ph("2026-04-07_74203006", [1, 2, 3, 4]).concat(ph("2026-04-09_70796823", [1]), ph("2026-04-10_90647081", [1, 2, 3])),
  fb: "https://www.facebook.com/photo/?fbid=1249817990647081&set=pcb.1249824253979788",
  fbDate: "10/04/2026",
  milestone: true,
  milestoneText: "Đại lễ Kính Lòng Chúa Thương Xót 2026",
  body: `
<p>Những ngày đầu tháng 4, Đền Thánh Bác Trạch khẩn trương chuẩn bị cho <strong>Đại lễ Kính Lòng Chúa Thương Xót năm 2026</strong>, diễn ra vào ngày 11 và 12/4/2026.</p>

<h2>Cả giáo xứ cùng làm</h2>
<p>Từ ngày 7/4, các hội đoàn và quý cộng đoàn dọn dẹp khuôn viên, chỉnh trang Đền Thánh, dựng lễ đài, trang trí và lo những công việc cần thiết. Từng phần việc nhỏ được làm trong tinh thần hiệp nhất, yêu thương và phục vụ.</p>

<p>Ngày 9/4, Đền Thánh đăng chương trình <strong>Tuần chầu Chúa Giêsu Thánh Thể</strong> trong dịp Đại lễ (hình chương trình có trong bộ ảnh bên dưới).</p>

<p>Đến ngày 10/4, quý cha, quý tu sĩ và cộng đoàn đã hoàn tất mọi công tác: khuôn viên khang trang, lễ đài hoàn thiện, cờ hoa rực rỡ, sẵn sàng đón quý Đức Cha, quý Cha và dân Chúa khắp nơi về hành hương.</p>

<blockquote>Nguyện xin Lòng Chúa Thương Xót tuôn đổ muôn ơn lành trên tất cả con cái Chúa khắp nơi.</blockquote>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-06-08-tin-ngan-thang-6-si-tu-sa-mac",
  album: "Tin ngắn tháng 6/2026",
  title: "Tin ngắn tháng 6/2026: chúc các sĩ tử Huynh trưởng và khởi động mùa Sa mạc",
  category: "tin-xu-doan",
  date: "2026-06-08",
  author: "Ban Truyền thông",
  caption: "Lời chúc gửi các Huynh trưởng bước vào kỳ thi tốt nghiệp",
  lead: "Ngày 8/6, Xứ đoàn gửi lời cầu nguyện và chúc thi tốt đến các Huynh trưởng sinh năm 2008, đồng thời mở đăng ký mùa Sa mạc 2026.",
  tags: ["Huynh trưởng", "Thi tốt nghiệp", "Sa mạc"],
  photos: ph("2026-06-08_62290485", [1, 2, 3]).concat(ph("2026-06-08_21824059", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1299926562290485&set=pcb.1299928068957001",
  fbDate: "08/06/2026",
  body: `
<h2>Chúc các sĩ tử Huynh trưởng</h2>
<p>Hành trình mười hai năm đèn sách của các bạn Huynh trưởng sinh năm 2008 đang lật những trang cuối trước kỳ thi tốt nghiệp. Thay mặt toàn Xứ đoàn, các em gửi lời chúc các sĩ tử tự tin bước vào phòng thi, làm bài thật tốt và luôn bình an trong vòng tay Chúa.</p>

<blockquote>Hãy ký thác đường đời cho Chúa, tin tưởng vào Người, Người sẽ ra tay.<cite>Tv 37,5</cite></blockquote>

<p>Xứ đoàn cảm ơn các bạn vì đã luôn nhiệt thành phục vụ và là tấm gương sống đức tin, và luôn nhớ đến các bạn trong lời cầu nguyện.</p>

<h2>Mùa Sa mạc 2026 khởi động</h2>
<p>Cùng ngày, Fanpage nhắn các “Sa mạc sinh” ghi danh tham gia mùa huấn luyện Sa mạc 2026.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-07-04-chia-tay-di-maria-huong",
  album: "Tri ân Dì Maria Hường",
  title: "“Bước chân người gieo mầm tin yêu”: tạ ơn Dì Maria Hường sau hai năm đồng hành",
  category: "tin-xu-doan",
  date: "2026-07-04",
  author: "Ban Truyền thông",
  caption: "Xứ đoàn tri ân Dì Maria Hường trước ngày Dì nhận sứ vụ mới",
  lead: "Sau hai năm đồng hành cùng Xứ đoàn, Dì Maria Hường lên đường nhận sứ vụ mới. Các em gửi lời tri ân và hứa cầu nguyện cho Dì.",
  tags: ["Tri ân", "Quý Dì", "Chia tay"],
  photos: ph("2026-07-04_56816202", [1, 2, 3, 4, 5]),
  fb: "https://www.facebook.com/photo/?fbid=1321336056816202&set=pcb.1321337503482724",
  fbDate: "04/07/2026",
  body: `
<p>Thấm thoát đã hai năm Dì Maria Hường đồng hành cùng Xứ đoàn Giuse Đặng Đình Viên. Hai năm ấy đầy ắp kỷ niệm, có cả những vất vả lo toan, nhưng trên hết là tình thương vô bờ Dì dành cho từng người.</p>

<p>Cảm ơn Dì vì đã luôn lắng nghe, luôn bao dung và là điểm tựa tinh thần vững chắc của Xứ đoàn. Hôm nay, chia tay để Dì lên đường nhận sứ vụ mới, các em vừa buồn vừa tự hào.</p>

<blockquote>Dù ở đâu, Dì vẫn luôn là một phần rất đặc biệt của Xứ đoàn.</blockquote>

<p>Xứ đoàn nguyện chúc Dì đầy tràn hồng ân Chúa, tràn năng lượng và bình an trên mọi nẻo đường sứ vụ sắp tới.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-07-15-chung-tay-xay-nha-giao-ly",
  album: "Nhà Giáo lý Đền Thánh Bác Trạch",
  title: "Chung tay xây dựng Nhà Giáo lý Giáo xứ Đền Thánh Bác Trạch",
  category: "thong-bao",
  date: "2026-07-15",
  author: "Ban Truyền thông",
  caption: "Phối cảnh mặt tiền Nhà Giáo lý, trích từ thư ngỏ của Giáo xứ",
  lead: "Giáo xứ gửi thư ngỏ kêu gọi chung tay xây Nhà Giáo lý, nơi các em sẽ học hỏi đức tin trong những năm tới. Fanpage Xứ đoàn đã chia sẻ thư ngỏ vào tháng 7 và nhắc lại vào tháng 10.",
  tags: ["Nhà Giáo lý", "Thư ngỏ", "Xây dựng"],
  photos: ph("2026-07-15_32782866", [1, 2, 3]).concat(ph("2026-10-08_52216430", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1328460132782866&set=pcb.1328463709449175",
  fbDate: "15/07/2026",
  body: `
<p>Ngày 15/7/2026, Fanpage chia sẻ <strong>thư ngỏ chung tay xây dựng Nhà Giáo lý</strong> của Giáo xứ Đền Thánh Bác Trạch. Hình đầu bài là phối cảnh mặt tiền của công trình trong thư ngỏ.</p>

<p>Ngày 8/10, Fanpage nhắc lại dự án bằng một dòng đáng nhớ: <em>“Từ những viên gạch hôm nay, xây dựng niềm tin cho ngày mai.”</em></p>

<p>Với Xứ đoàn, đây là mái nhà chung cho các lớp Giáo lý và sinh hoạt của các em. Xin quý ân nhân, quý phụ huynh và cộng đoàn cùng hiệp ý cầu nguyện, góp công góp của theo khả năng của mình.</p>

<p class="note">Nội dung chi tiết (hạng mục, cách đóng góp) nằm trong thư ngỏ chính thức của Giáo xứ; xem bản đầy đủ tại bài gốc trên Fanpage.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-07-15-lop-them-suc-xung-toi-ruoc-le-lan-dau",
  album: "Lớp Thêm Sức và Rước lễ lần đầu 2026",
  title: "Lớp Xưng tội – Rước lễ lần đầu và lớp Thêm Sức 2026: từ buổi tập trung đầu tiên đến tĩnh tâm",
  category: "tin-xu-doan",
  date: "2026-08-19",
  author: "Ban Truyền thông",
  caption: "Buổi tĩnh tâm của các em lớp Thêm Sức tại Giáo xứ Đền Thánh Bác Trạch",
  lead: "Từ thông báo mở lớp cuối tháng 5, buổi tập trung đầu tiên 15/7, cuộc thi cuối khóa 14/8 đến buổi tĩnh tâm ngày 19/8, các em lớp Thêm Sức và lớp Xưng tội – Rước lễ lần đầu đang chuẩn bị tâm hồn đón nhận các Bí tích.",
  tags: ["Thêm Sức", "Rước lễ lần đầu", "Giáo lý", "Tĩnh tâm"],
  photos: ph("2026-07-15_02597424", [1, 2, 3, 4]).concat(ph("2026-08-19_56355445", [1]), ph("2026-08-14_76798113", [1]), ph("2026-05-26_03688406", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1359276956355445&set=pcb.1359279076355233",
  fbDate: "19/08/2026",
  body: `
<h2>26/5: thông báo mở lớp</h2>
<p>Đền Thánh Bác Trạch thông báo mở <strong>lớp Giáo lý Xưng tội – Rước lễ lần đầu</strong> và <strong>lớp Giáo lý Thêm Sức</strong> (hình thông báo ở cuối bộ ảnh).</p>

<h2>15/7: buổi tập trung đầu tiên</h2>
<p>“Gieo mầm tin yêu – Đón Chúa vào lòng”: đó là chủ đề buổi tập trung đầu tiên đầy năng lượng của các em hai lớp. Xứ đoàn chúc các em có một hành trình học Giáo lý thật vui và tràn đầy ơn Chúa Thánh Thần.</p>

<h2>14/8: cuộc thi kết thúc khóa Thêm Sức</h2>
<p>Giáo xứ tổ chức cuộc thi kết thúc khóa học Thêm Sức năm 2026 tại Đền Thánh Bác Trạch. Xứ đoàn chúc tất cả các thí sinh đạt kết quả tốt.</p>

<h2>19/8: tĩnh tâm “Hãy dọn đường cho Chúa”</h2>
<p>Chiều 19/8, các em lớp Thêm Sức có buổi tĩnh tâm. Các em gác lại những ồn ào bên ngoài vài giờ, tìm về sự bình an nội tâm và đón nhận ân sủng qua Bí tích Hòa Giải, để chuẩn bị tâm hồn xứng đáng đón nhận Chúa Thánh Thần.</p>

<blockquote>Nguyện xin Chúa Thánh Thần luôn đồng hành và nâng đỡ các em trên từng bước đường trưởng thành.</blockquote>
`
},
/*@@MORE@@*/
/* ------------------------------------------------------------------ */
{
  id: "2026-07-26-mung-thanh-gioakim-bon-mang-thay-pho-te",
  album: "Mừng lễ Thánh Gioakim 2026",
  title: "Mừng lễ Thánh Gioakim, bổn mạng Thầy phó tế Gioakim",
  category: "tin-xu-doan",
  date: "2026-07-26",
  author: "Ban Truyền thông",
  caption: "Xứ đoàn chúc mừng Thầy Gioakim nhân ngày lễ bổn mạng",
  lead: "Ngày 26/7, Xứ đoàn gửi lời chúc mừng và cảm ơn Thầy Gioakim vì sự quan tâm Thầy dành cho các em.",
  tags: ["Bổn mạng", "Thánh Gioakim", "Chúc mừng"],
  photos: ph("2026-07-26_71697727", [1, 2, 3, 4]),
  fb: "https://www.facebook.com/photo/?fbid=1339187471697727&set=pcb.1339188575030950",
  fbDate: "26/07/2026",
  body: `
<p>Mừng lễ Thánh Gioakim ngày 26/7/2026, Xứ đoàn Giuse Đặng Đình Viên gửi đến Thầy những lời chúc ấm áp và chân thành.</p>

<p>Cảm ơn Thầy đã luôn dành thời gian, tình cảm và sự quan tâm chu đáo cho các em. Dù công việc phụng sự bận rộn, Thầy vẫn đồng hành, nâng đỡ và tạo mọi điều kiện để Xứ đoàn có những giờ sinh hoạt, học tập thật trọn vẹn và sốt sắng.</p>

<p>Nhờ lời chuyển cầu của Thánh Quan thầy Gioakim, xin Chúa ban cho Thầy dồi dào sức khỏe, bình an và nhiều niềm vui, giữ trọn nụ cười rạng rỡ và ngọn lửa nhiệt huyết để tiếp tục dẫn dắt thế hệ thiếu nhi trên con đường đức tin.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-08-07-cuoc-thi-tin-mung-thanh-matheu",
  album: "Cuộc thi Tìm hiểu Tin Mừng theo Thánh Mátthêu 2026",
  title: "Cuộc thi Tìm hiểu Tin Mừng theo Thánh Mátthêu: từ Giáo hạt Bắc Tiền Hải đến chung kết Giáo phận Thái Bình",
  category: "tin-xu-doan",
  date: "2026-08-07",
  author: "Ban Truyền thông",
  caption: "Không khí cuộc thi Tin Mừng Mátthêu tại Đền Thánh Bác Trạch",
  lead: "Ngày 31/7, Đền Thánh Bác Trạch đón cuộc thi Tin Mừng theo Thánh Mátthêu của Giáo hạt Bắc Tiền Hải. Một tuần sau, các đội của giáo xứ dự chung kết Giáo phận Thái Bình, và giới Ông Bà cùng giới Trẻ đạt giải.",
  tags: ["Tin Mừng Mátthêu", "Cuộc thi", "Giáo hạt", "Giáo phận"],
  photos: ph("2026-07-31_84639149", [1, 2]).concat(ph("2026-07-31_44845598", [1, 2]), ph("2026-08-07_07585075", [1, 2]), ph("2026-08-07_90919780", [1]), ph("2026-08-07_90909330", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1347195490909330&set=pcb.1347199394242273",
  fbDate: "07/08/2026",
  body: `
<h2>31/7: vòng thi Giáo hạt tại Đền Thánh Bác Trạch</h2>
<p>Bầu khí tại Đền Thánh Bác Trạch hôm ấy rất sôi động với Cuộc thi Tìm hiểu Tin Mừng theo Thánh Mátthêu của Giáo hạt Bắc Tiền Hải. Không chỉ là một cuộc thi, đây còn là dịp để cộng đoàn cùng đào sâu Lời Chúa, hiểu Tin Mừng hơn và sống đức tin thiết thực mỗi ngày, theo lời kêu gọi của Đức Cha Đaminh, chủ chăn Giáo phận.</p>
<p>Sau vòng thi, kết quả của các giới thuộc các giáo xứ trong Giáo hạt được công bố, và Fanpage gửi lời chúc mừng tất cả.</p>

<h2>7/8: chung kết cấp Giáo phận</h2>
<p>Các đội của Đền Thánh Bác Trạch đi dự chung kết cuộc thi của Giáo phận Thái Bình, gồm đội Thiếu nhi Thánh Thể và đội Giới Trẻ. Xứ đoàn gửi lời chúc mọi người thi thật tốt.</p>

<p>Kết quả, <strong>giới Ông Bà và giới Trẻ của Giáo xứ</strong> đã xuất sắc đạt giải. Xin chúc mừng các đội và cảm ơn mọi người đã chuẩn bị, tập luyện suốt thời gian qua.</p>

<p class="note">Bài gốc không nêu thứ hạng cụ thể của từng giới.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-08-08-mung-thanh-daminh-bon-mang-cha-pho",
  album: "Mừng lễ Thánh Đaminh 2026",
  title: "Mừng lễ Thánh Đaminh, bổn mạng Cha phó Đaminh",
  category: "tin-xu-doan",
  date: "2026-08-08",
  author: "Ban Truyền thông",
  caption: "Lời chúc của Xứ đoàn gửi Cha phó Đaminh",
  lead: "Ngày 8/8, Xứ đoàn gửi lời chúc mừng bổn mạng đến Cha phó Đaminh, người luôn tận tâm lo cho từng giờ sinh hoạt và lớp Giáo lý của các em.",
  tags: ["Bổn mạng", "Thánh Đaminh", "Chúc mừng"],
  photos: ph("2026-08-08_83924819", [1]),
  fb: "https://www.facebook.com/photo/?fbid=1350249883924819&set=pcb.1350251027258038",
  fbDate: "08/08/2026",
  body: `
<p>Mừng lễ Thánh Đaminh ngày 8/8/2026, Xứ đoàn TNTT Giuse Đặng Đình Viên gói ghém lòng kính yêu gửi đến Cha những lời chúc ấm áp nhất.</p>

<p>Các em thấy mình thật may mắn vì luôn có Cha ở bên: Cha kiên nhẫn, thương yêu và dành trọn tâm huyết cho Xứ đoàn, tất bật lo từng chút từ giờ sinh hoạt đến lớp Giáo lý.</p>

<p>Nhờ lời chuyển cầu của Thánh Bổn mạng Đaminh, xin Chúa gìn giữ Cha trong bình an, ban cho Cha thật nhiều sức khỏe và niềm vui, để Cha luôn giữ nụ cười hiền hậu và sự nhiệt thành, tiếp tục dắt dìu đám học trò nhỏ đi đúng con đường của Chúa.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-08-10-thong-bao-trai-he-ta-da-yeu-con",
  album: "Trại hè Ta đã yêu con 2026",
  title: "Trại hè 2026 “Ta đã yêu con”: chương trình ngày 22/8 và bốn đội Sa mạc",
  category: "thong-bao",
  date: "2026-08-10",
  author: "Ban Tổ chức Trại hè",
  caption: "Thông báo Trại hè 2026 và Sa mạc hè 2026",
  lead: "Trại hè 2026 có chủ đề “Ta đã yêu con”, diễn ra ngày 22/8/2026 với Big Game, hành trình Sa mạc, Thánh lễ và đêm lửa thiêng.",
  tags: ["Trại hè", "Sa mạc", "Thông báo"],
  photos: ph("2026-08-10_27132808", [1]).concat(ph("2026-08-10_43766043", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1351503327132808&set=a.407640374852446",
  fbDate: "10/08/2026",
  body: `
<p>Ngày 10/8/2026, Xứ đoàn chính thức công bố: <strong>Trại hè 2026</strong> mang chủ đề <strong>“Ta đã yêu con”</strong>, tổ chức vào <strong>ngày 22/8/2026</strong>. Các em được nhắn rằng bao nhiêu năng lượng tích cả năm, hãy mang hết ra trại để cùng quậy với nhau.</p>

<h2>Chương trình trong ngày</h2>
<table>
<tr><th>Thời gian</th><th>Hoạt động</th></tr>
<tr><td colspan="2"><strong>Sáng – Khởi động</strong></td></tr>
<tr><td>06:00 – 06:30</td><td>Khởi động</td></tr>
<tr><td>06:30 – 07:00</td><td>Chào cờ, khai mạc và nhảy cử điệu</td></tr>
<tr><td>07:00 – 07:30</td><td>Kịch và nhập trại</td></tr>
<tr><td>07:30 – 08:00</td><td>Trang trí lều, thuyết trình và chấm điểm</td></tr>
<tr><td>08:00 – 10:30</td><td>Big Game</td></tr>
<tr><td>10:30 – 12:00</td><td>Ăn trưa, nghỉ ngơi và dọn dẹp</td></tr>
<tr><td colspan="2"><strong>Chiều – Bứt phá sa mạc</strong></td></tr>
<tr><td>12:00 – 13:00</td><td>Thi vẽ báo tường</td></tr>
<tr><td>13:00 – 13:30</td><td>Thuyết trình báo tường</td></tr>
<tr><td>13:30 – 14:00</td><td>Khởi động và hóa trang</td></tr>
<tr><td>14:00 – 17:00</td><td>Hành trình Sa mạc</td></tr>
<tr><td>17:00 – 18:30</td><td>Ăn nhẹ, dọn lều và tắm rửa</td></tr>
<tr><td colspan="2"><strong>Tối – Bùng nổ cảm xúc</strong></td></tr>
<tr><td>18:30 – 19:30</td><td>Thánh lễ</td></tr>
<tr><td>19:30 – 22:00</td><td>Đêm lửa thiêng (diễn kịch, nhảy chung, trao giải…)</td></tr>
<tr><td>22:00</td><td>Bế mạc và dọn dẹp</td></tr>
</table>

<h2>Hành trang</h2>
<p>Một chiếc balo thật to với kem chống nắng, đồ hóa trang, nón mũ, đồ cá nhân, và nhất là <strong>một trái tim nhiệt huyết</strong>. Các em muốn tham gia nhắn tin cho Ban Truyền thông (Fanpage) để đăng ký.</p>

<h2>Bốn đội Sa mạc hè 2026</h2>
<p>Cùng ngày, Ban Tổ chức và các Đội trưởng nhắn toàn thể thành viên các đội thả tim vào danh sách đội mình và bình luận dưới bài để đội trưởng lập danh sách, liên lạc và cập nhật thông tin. Bốn đội là:</p>
<ul>
<li>Đội 1: Têrêsa, khẩu hiệu “Đơn sơ”.</li>
<li>Đội 2: Giuse Khang, khẩu hiệu “Anh dũng”.</li>
<li>Đội 3: Anê Thành, khẩu hiệu “Kiên trung”.</li>
<li>Đội 4: Giuse Túc, khẩu hiệu “Nhiệt thành”.</li>
</ul>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-08-22-trai-he-ta-da-yeu-con",
  album: "Trại hè Ta đã yêu con 2026",
  title: "Trại hè “Ta đã yêu con” 2026: khai mạc dưới mưa, bừng cháy đêm lửa thiêng",
  category: "tin-xu-doan",
  date: "2026-08-22",
  author: "Ban Truyền thông",
  caption: "Khai mạc và nhập trại Trại hè “Ta đã yêu con” 2026",
  lead: "Ngày 22/8, Trại hè “Ta đã yêu con” diễn ra với những cơn mưa bất chợt lúc khai mạc, nhưng tinh thần các em vẫn bừng cháy từ Big Game, hành trình Sa mạc đến đêm lửa thiêng.",
  tags: ["Trại hè", "Sa mạc", "Đêm lửa thiêng"],
  photos: ph("2026-08-22_26130918", [1]).concat(ph("2026-08-24_79280236", [1]), ph("2026-08-22_22771755", [1]), ph("2026-08-28_62271771", [1]), ph("2026-09-02_28523701", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1361522226130918&set=pcb.1361524252797382",
  fbDate: "22/08/2026",
  milestone: true,
  milestoneText: "Trại hè “Ta đã yêu con” 2026",
  body: `
<p>Tối 21/8, Fanpage nhắn các em: dự báo thời tiết có thể mưa, nhưng dự báo tâm trạng của giáo xứ chắc chắn là “100% nắng ấm và nhiệt huyết”. Và ngày 22/8/2026, <strong>Trại hè “Ta đã yêu con”</strong> đã chính thức bắt đầu.</p>

<h2>Khai mạc và nhập trại</h2>
<p>Dù những cơn mưa bất chợt ghé qua ngay trong giờ khai mạc và nhập trại, các trại sinh vẫn hăng say, nhiệt huyết, hết sức bừng cháy. Ban Truyền thông lần lượt trả ảnh trong mục “Góc trả ảnh”: bộ ảnh khai mạc và nhập trại (24/8), khoảnh khắc Big Game (28/8), giờ nghỉ trưa sum vầy (30/8) và hành trình Sa mạc (2/9).</p>

<h2>Từ Big Game đến đêm lửa thiêng</h2>
<p>Chương trình đã công bố trước đó gồm Big Game buổi sáng, hành trình Sa mạc buổi chiều, Thánh lễ lúc 18:30, rồi đêm lửa thiêng với diễn kịch, nhảy chung và trao giải. Tối 22/8, Fanpage báo tin: đêm lửa thiêng của trại hè đã chính thức bắt đầu.</p>

<p>Xin cảm ơn Ban Tổ chức, các anh chị Huynh trưởng, Giáo lý viên và quý Cha, quý Dì đã đồng hành cùng các trại sinh, để mùa hè này thêm một kỷ niệm đáng nhớ.</p>

<p class="note">Fanpage đăng nhiều album trả ảnh trại hè với hàng trăm ảnh; website chọn đăng một số ảnh đại diện.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-08-25-mung-sinh-nhat-12-nam-xu-doan",
  album: "Sinh nhật 12 năm Xứ đoàn",
  title: "Mừng sinh nhật Xứ đoàn Giuse Đặng Đình Viên tròn 12 tuổi",
  category: "tin-xu-doan",
  date: "2026-08-25",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Ngày 25/8/2026, Xứ đoàn tròn 12 năm, một hành trình của biết bao thế hệ thiếu nhi cùng lớn lên trong tình yêu thương, đức tin và tinh thần phục vụ.",
  tags: ["Sinh nhật Xứ đoàn", "12 năm", "Kỷ niệm"],
  photos: [],
  fb: "https://www.facebook.com/tnttbactrach/videos/1638936787855137/",
  fbDate: "25/08/2026",
  milestone: true,
  milestoneText: "Xứ đoàn tròn 12 tuổi",
  body: `
<p>Hôm nay, Xứ đoàn Giuse Đặng Đình Viên mừng sinh nhật lần thứ mười hai. Mười hai năm là một hành trình của biết bao thế hệ thiếu nhi cùng lớn lên trong tình yêu thương, đức tin và tinh thần phục vụ.</p>

<p>Fanpage đăng một video chúc mừng nhân dịp này. Lời nguyện của các em rất đơn sơ:</p>

<blockquote>Nguyện xin Chúa luôn đồng hành, chúc lành để Xứ đoàn ngày một phát triển, mãi là mái nhà chung ngập tràn niềm vui, tiếng cười và tình thân.</blockquote>

<p>Chúc cho Xứ đoàn tuổi 12 luôn vững vàng, trưởng thành và nhiệt huyết.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-09-13-buoi-giao-ly-dau-tien-nam-hoc-moi",
  album: "Buổi Giáo lý đầu tiên năm học 2026–2027",
  title: "Buổi Giáo lý đầu tiên của năm học mới 2026–2027",
  category: "tin-xu-doan",
  date: "2026-09-13",
  author: "Ban Truyền thông",
  caption: "Các em trong buổi học Giáo lý đầu tiên của năm học mới",
  lead: "Chiều Chúa nhật 13/9, các em tập trung đông đủ cho buổi học Giáo lý đầu tiên, dưới sự hướng dẫn của quý Dì, các Trưởng và Giáo lý viên.",
  tags: ["Giáo lý", "Năm học mới"],
  photos: ph("2026-09-15_97463854", [1]),
  fb: "https://www.facebook.com/photo/?fbid=1381526197463854&set=pcb.1381529130796894",
  fbDate: "15/09/2026",
  body: `
<p>Chiều Chúa nhật 13/9/2026, sau những ngày nghỉ bên gia đình, các em thiếu nhi Xứ đoàn tại Đền thánh Bác Trạch tập trung đông đủ cho <strong>buổi học Giáo lý đầu tiên</strong> của năm học mới.</p>

<p>Các em lắng nghe Lời Chúa và học hỏi dưới sự hướng dẫn của quý Dì, quý Trưởng cùng các thầy cô Giáo lý viên. Xứ đoàn chúc các em giữ vững tinh thần hăng hái, chăm ngoan và có một năm học đạt nhiều kết quả tốt đẹp.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-09-24-dem-hoi-trung-thu-vui-trang-cung-chua",
  album: "Đêm hội Trung Thu 2026",
  title: "Đêm hội Trung Thu 2026: “Vui trăng cùng Chúa – cả nhà đoàn viên”",
  category: "tin-xu-doan",
  date: "2026-09-24",
  author: "Ban Truyền thông",
  caption: "Đêm hội Trung Thu tại Đài Đức Mẹ La Vang, Đền thánh Bác Trạch",
  lead: "Tối Thứ Năm 24/9, Đài Đức Mẹ La Vang rộn tiếng trống lân, tiếng hát và ánh đèn ông sao của các em trong đêm hội Trung Thu, khép lại bằng một bất ngờ chúc mừng sinh nhật Trưởng Xứ đoàn.",
  tags: ["Trung Thu", "Đêm hội", "Văn nghệ", "Rước đèn"],
  photos: ph("2026-09-25_56617658", [1]).concat(ph("2026-09-23_90104078", [1]), ph("2026-09-19_07132093", [1])),
  fb: "https://www.facebook.com/photo/?fbid=1389988156617658&set=pcb.1389998826616591",
  fbDate: "25/09/2026",
  milestone: true,
  milestoneText: "Đêm hội Trung Thu “Vui trăng cùng Chúa”",
  body: `
<p>Ngày 19/9, Xứ đoàn đã gửi lời chúc mừng một mùa Trung Thu trọn vẹn niềm vui đến mọi người, cùng một hình ảnh “gói chút rộn ràng của tiếng trống, gom chút ấm áp của tình thương”. Ngày 23/9, thư mời <strong>Đêm hội Trung Thu 2026</strong> được gửi tới quý cộng đoàn và các em thiếu nhi.</p>

<h2>Thời gian và địa điểm</h2>
<p>18h00 Thứ Năm, <strong>24/9/2026</strong> (14/8 âm lịch), tại <strong>Đài Đức Mẹ La Vang</strong>, Giáo xứ Đền thánh Bác Trạch.</p>

<h2>Chương trình</h2>
<table>
<tr><th>Giờ</th><th>Nội dung</th></tr>
<tr><td>18h00 – 19h15</td><td>Tập trung và tham dự Thánh lễ Trung Thu</td></tr>
<tr><td>19h15 – 19h30</td><td>Bày bàn ghế, ổn định chỗ ngồi tại Đài La Vang</td></tr>
<tr><td>19h30 – 19h40</td><td>Mở màn và Cha xứ phát biểu khai mạc</td></tr>
<tr><td>19h40 – 20h40</td><td>Văn nghệ và múa lân</td></tr>
<tr><td>20h40 – 20h50</td><td>Giờ cầu nguyện lắng đọng tạ ơn Chúa</td></tr>
<tr><td>20h50 – 21h10</td><td>Rước đèn ông sao và phát quà Trung Thu</td></tr>
</table>

<h2>Đêm hội đã diễn ra</h2>
<p>Đêm hội khép lại trong niềm vui rộn rã: nụ cười trong trẻo của các em, ánh mắt rạng rỡ bên chiếc đèn ông sao, những tiết mục văn nghệ cháy hết mình trong bầu khí ấm áp bên Đài Đức Mẹ La Vang.</p>

<p>Ở phần cuối chương trình, cả Xứ đoàn cùng tạo một bất ngờ nhỏ để chúc mừng <strong>sinh nhật Trưởng Xứ đoàn</strong>: chúc Trưởng sang tuổi mới luôn tràn đầy sức khỏe, nhiệt huyết, niềm vui và muôn ân sủng Chúa. Fanpage còn đăng video “Chiên Con Xứ đoàn nhà mình” như một món quà của mùa Trung Thu.</p>

<p>Xứ đoàn xin cảm ơn quý Cha, quý Thầy, quý Dì, quý Hội đồng Giáo xứ, quý phụ huynh, các anh chị Huynh trưởng và Giáo lý viên đã vất vả chuẩn bị để các em có một mùa Trung Thu ý nghĩa.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-10-02-y-luc-song-thang-10-thang-man-coi",
  album: "Ý lực sống tháng 10/2026",
  title: "Ý lực sống tháng 10, tháng Mân Côi: cầu cho tổ ấm, tri thức, những người mẹ",
  category: "phung-vu",
  date: "2026-10-02",
  author: "Ban Truyền thông",
  caption: "Ý lực sống tháng 10 – tháng Mân Côi",
  lead: "Bước vào tháng Mân Côi, mỗi Thiếu nhi Thánh Thể được mời biến những lời kinh hằng ngày thành món quà dâng Mẹ Maria.",
  tags: ["Ý lực sống", "Tháng Mân Côi", "Cầu nguyện"],
  photos: ph("2026-10-02_32605217", [1]),
  fb: "https://www.facebook.com/photo/?fbid=1396779232605217&set=a.407640381519112",
  fbDate: "02/10/2026",
  body: `
<p>Chào đón tháng 10, tháng Mân Côi, Xứ đoàn sống theo Ý lực sống: <strong>“Cầu nguyện cho: Tổ ấm – Tri thức – Những người mẹ”</strong>.</p>

<p>Cùng với những bông hoa hồng tươi thắm trên tay, mỗi Thiếu nhi Thánh Thể hãy biến những lời kinh Mân Côi hằng ngày thành món quà ý nghĩa nhất dâng lên Mẹ Maria. Các em nhắc nhau hy sinh, cầu nguyện và chu toàn nhiệm vụ mỗi ngày.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-10-08-tin-ngan-thang-10-bon-mang",
  album: "Tin ngắn tháng 10/2026",
  title: "Tin ngắn tháng 10/2026: mừng lễ hai Thánh Quan thầy Giới và bổn mạng Dì Maria",
  category: "tin-xu-doan",
  date: "2026-10-08",
  author: "Ban Truyền thông",
  caption: "Lời chúc mừng bổn mạng Dì Maria",
  lead: "Cuối tháng 9 và đầu tháng 10, Xứ đoàn hiệp mừng lễ kính hai Thánh Quan thầy Giới Nam và Giới Nữ, rồi chúc mừng bổn mạng Dì Maria.",
  tags: ["Bổn mạng", "Quý Dì", "Tin ngắn"],
  photos: ph("2026-10-08_95387794", [1]),
  fb: "https://www.facebook.com/photo/?fbid=1402286795387794&set=pcb.1402287478721059",
  fbDate: "08/10/2026",
  body: `
<h2>30/9: lễ kính hai Thánh Quan thầy Giới</h2>
<p>Ngày 30/9/2026, Fanpage hân hoan mừng lễ kính hai Thánh Quan thầy của Giới Nam và Giới Nữ Đền Thánh Bác Trạch.</p>

<h2>8/10: mừng bổn mạng Dì Maria</h2>
<p>Xứ đoàn kính chúc Dì Maria ngày bổn mạng tràn đầy niềm vui, bình an và mọi hồng phúc từ Thiên Chúa và Đức Mẹ Mân Côi. Xin Đức Mẹ luôn che chở, đồng hành với Dì trong công việc và cuộc sống. Xứ đoàn luôn cầu nguyện và yêu thương Dì.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-11-08-chao-co-dau-thang-11-co-danh-du-man-coi",
  album: "Chào cờ đầu tháng 11/2026",
  title: "Chào cờ đầu tháng 11: Cờ Danh Dự thuộc Lớp Thiếu nhi 1, quán quân “Mân Côi dâng Mẹ” là Lớp Thiếu nhi 2",
  category: "tin-xu-doan",
  date: "2026-11-08",
  author: "Ban Truyền thông",
  caption: "Buổi sinh hoạt và chào cờ đầu tháng 11 của Xứ đoàn",
  lead: "Chiều 8/11, sau nghi thức chào cờ đầu tháng là phần vinh danh các lớp: Lớp Thiếu nhi 1 nhận Cờ Danh Dự, Lớp Thiếu nhi 2 giành ngôi quán quân chiến dịch “Mân Côi dâng Mẹ”.",
  tags: ["Chào cờ", "Thi đua", "Mân Côi dâng Mẹ"],
  photos: ph("2026-11-08_39059146", [1, 2, 3]),
  fb: "https://www.facebook.com/photo/?fbid=1432239939059146&set=pcb.1432241172392356",
  fbDate: "08/11/2026",
  body: `
<p>Chiều Chúa nhật 8/11/2026, buổi sinh hoạt và chào cờ đầu tháng của Xứ đoàn diễn ra vui vẻ: vừa nghiêm trang chào cờ, vừa hồi hộp chờ phần vinh danh các “gương mặt vàng” của làng thi đua.</p>

<ul>
<li><strong>Lớp Thiếu nhi 1</strong> nhận lá Cờ Danh Dự về cho lớp.</li>
<li><strong>Lớp Thiếu nhi 2</strong> giành ngôi quán quân chiến dịch “Hoa Mân Côi dâng Mẹ”.</li>
</ul>

<p>Chiến dịch “Hoa Mân Côi dâng Mẹ” đã khép lại ngày 1/11 với tâm tình xin Mẹ giúp các đoàn sinh giữ mãi thói quen lần hạt mỗi ngày. Xứ đoàn chúc các lớp tiếp tục giữ vững phong độ trong tháng mới.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-11-13-ra-mat-website-xu-doan",
  album: "Ra mắt Website Xứ đoàn 2026",
  title: "Ra mắt website chính thức của Xứ đoàn Giuse Đặng Đình Viên",
  category: "thong-bao",
  date: "2026-11-13",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Tối 13/11, Fanpage Xứ đoàn chính thức giới thiệu trang web xudoantnttdenthanhbactrach.netlify.app – không gian lưu giữ tin sinh hoạt, biên niên, lịch Công giáo và hành trình khám phá Đền Thánh Bác Trạch.",
  tags: ["Website", "Truyền thông", "Dấu mốc"],
  photos: [],
  fb: "https://www.facebook.com/tnttbactrach/posts/pfbid0ydQU5eCc2z3D8VLd2nwMkftr2wdG7eC9XL5hDegRSa6YDYAvr4YZGpkMeXPWvuQSl",
  fbDate: "13/11/2026",
  milestone: true,
  milestoneText: "Ra mắt website chính thức của Xứ đoàn",
  body: `
<p>Tối Thứ Sáu 13/11/2026, Xứ đoàn Thiếu Nhi Thánh Thể Giuse Đặng Đình Viên – Giáo xứ Đền Thánh Bác Trạch chính thức giới thiệu trang web mới tại địa chỉ <a href="https://xudoantnttdenthanhbactrach.netlify.app" target="_blank" rel="noopener">xudoantnttdenthanhbactrach.netlify.app</a> và ghim trong mục <strong>Đáng chú ý</strong> trên Fanpage.</p>

<p>Song hành cùng Fanpage Facebook, website được xây dựng như một bản tin và tủ tư liệu lâu dài của Xứ đoàn, nơi các đoàn sinh, phụ huynh và quý cộng đoàn có thể dễ dàng tra cứu:</p>
<ul>
  <li><strong>Tin Xứ đoàn &amp; Biên niên:</strong> lưu giữ các bài viết, hình ảnh sinh hoạt của Xứ đoàn qua từng năm từ năm 2019 đến nay.</li>
  <li><strong>Lịch Công giáo:</strong> tra cứu màu phụng vụ, lễ kính hằng ngày, âm lịch và các ngày lễ trọng trong năm.</li>
  <li><strong>Khám phá Đền Thánh Bác Trạch:</strong> lịch sử ngôi thánh đường, mô hình tham quan Đền Thánh 3D, trò chơi <em>Chủ Nhật ở Bác Trạch</em> và chuyên trang kỹ năng TNTT (Morse, Semaphore, mật thư).</li>
</ul>

<p>Xứ đoàn thân mời quý cộng đoàn, quý phụ huynh và các em thiếu nhi thường xuyên ghé thăm, lưu lại địa chỉ trang web và chia sẻ rộng rãi để mọi người cùng đồng hành với sinh hoạt của Xứ đoàn.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-11-16-ngon-lua-tri-an-bao-tuong-20-11",
  album: "Ngày hội “Ngọn lửa tri ân” 2026",
  title: "Ngày hội “Ngọn lửa tri ân”: rực rỡ báo tường 20/11 và bữa cơm hiệp nhất",
  category: "tin-xu-doan",
  date: "2026-11-16",
  author: "Ban Truyền thông",
  caption: "Toàn thể Xứ đoàn bên những tờ báo tường tri ân 20/11 trước cung thánh Đền Thánh Bác Trạch",
  lead: "Chúa nhật 15/11, ngày hội “Ngọn lửa tri ân” diễn ra trọn vẹn với phần thi báo tường tâm huyết, giờ phút dâng lời cảm ơn quý Cha, quý Thầy, quý Dì, Giáo lý viên và bữa cơm thân mật toàn Xứ đoàn.",
  tags: ["Ngọn lửa tri ân", "20/11", "Báo tường", "Tri ân"],
  photos: ph("2026-11-15_51706818", [1, 3, 4])
    .concat(ph("2026-11-15_78347532", [1, 2, 3, 4]))
    .concat(ph("2026-11-16_61635407", [1, 2, 5]))
    .concat(ph("2026-11-16_98280550", [1, 2, 3, 4, 5])),
  fb: "https://www.facebook.com/tnttbactrach/posts/pfbid03wppKahzDYbxwZB7SrYRs6CED5W7EKuv6XY5okY2YmcML39sZCpWsnpLuS7xnRQml",
  fbDate: "15–16/11/2026",
  milestone: true,
  milestoneText: "Ngày hội “Ngọn lửa tri ân” & cuộc thi Báo tường 20/11",
  body: `
<p>Chúa nhật 15/11/2026, bầu khí tại Đền Thánh Bác Trạch thật ấm áp và rộn ràng trong ngày hội <strong>“Ngọn lửa tri ân”</strong> nhân dịp Ngày Nhà giáo Việt Nam 20/11. Lấy cảm hứng từ lòng biết ơn, toàn thể Xứ đoàn Giuse Đặng Đình Viên đã cùng nhau thắp lên ngọn lửa nhiệt huyết, đức tin và lòng kính trọng dâng lên quý Cha, quý Thầy, quý Dì, quý thầy cô Giáo lý viên và các anh chị Huynh trưởng.</p>

<h2>Những tờ báo tường “vắt óc” đầy tâm huyết</h2>
<p>Điểm nhấn của ngày hội là cuộc thi làm báo tường. Từ sáng sớm, các ngành và các lớp đã chung tay vẽ nét, nắn nót từng dòng chữ, trang trí bằng tất cả sự sáng tạo để gửi gắm lời tri ân mộc mạc nhất. Khoảnh khắc toàn Xứ đoàn cùng nâng cao những tác phẩm rực rỡ trước cung thánh Đền Thánh là hình ảnh đẹp khó quên của mùa 20/11 năm nay.</p>

<h2>Hậu trường vui nhộn và phút giây tri ân lắng đọng</h2>
<p>Bên cạnh những góc ảnh cận cảnh tác phẩm báo tường là vô vàn khoảnh khắc hậu trường hồn nhiên, vui tươi của các đội và những phút giây lắng đọng khi các em đại diện dâng tâm tình biết ơn cùng những món quà nhỏ gửi tới quý Cha, quý Thầy, quý Dì và Ban phụ trách.</p>

<h2>Bữa cơm thân mật khép lại ngày hội</h2>
<p>Trưa cùng ngày, toàn thể Xứ đoàn quây quần bên bữa cơm thân mật đầy ắp tiếng cười và những tràng pháo tay cổ vũ. Chủ đề <em>“Ngọn lửa tri ân”</em> khép lại trọn vẹn tình hiệp nhất, để lại hơn <strong>200 khung hình kỷ niệm</strong> được Ban Truyền thông chia làm 4 bộ ảnh trên Fanpage:</p>

<ul>
  <li><a href="https://www.facebook.com/tnttbactrach/posts/pfbid03wppKahzDYbxwZB7SrYRs6CED5W7EKuv6XY5okY2YmcML39sZCpWsnpLuS7xnRQml" target="_blank" rel="noopener">Phần 1 (15/11 · 81 ảnh):</a> Lưu giữ trọn vẹn tâm tình mến yêu &amp; thành quả báo tường.</li>
  <li><a href="https://www.facebook.com/tnttbactrach/posts/pfbid0kV9yGgmjpp56ugnohLJZYC5S2dNLAKyo1YMHc9RbKpjn8nSgyCmcHLjCBA1BKdQl" target="_blank" rel="noopener">Phần 2 (15/11 · 64 ảnh):</a> Kho tàng ảnh đẹp hậu trường &amp; cận cảnh tác phẩm.</li>
  <li><a href="https://www.facebook.com/tnttbactrach/posts/pfbid0khMGyigTzY1ewm1aRrpPRxm4mNSWQiYxASNJ6McMZsXfR2aPEG3vPMid4udLQkxvl" target="_blank" rel="noopener">Phần 3 (16/11 · 36 ảnh):</a> Tiếp nối dư âm ngày hội trong thánh đường.</li>
  <li><a href="https://www.facebook.com/tnttbactrach/posts/pfbid0ZFF4i4VrjkEtCc45YoUVmZkbgWmDa9j7frTvcHu9M2r4m2QbpST2TrGGWqjZT69Bl" target="_blank" rel="noopener">Phần 4 (16/11 · 36 ảnh):</a> Bữa trưa thân mật và những khoảnh khắc khép lại chủ đề.</li>
</ul>

<p class="hashtags">#XứĐoànGiuseĐặngĐìnhViên #denthanhbactrach #NgọnLửaTriÂn #20Tháng11</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-11-21-buoc-theo-thay-giesu-cung-quy-di-adoratrices",
  album: "Cùng quý Dì Hội Dòng Adoratrices tại Bác Trạch",
  title: "“Bước theo Thầy Giêsu, nụ cười luôn tươi”: khoảnh khắc cùng quý Dì Hội Dòng Adoratrices",
  category: "tin-xu-doan",
  date: "2026-11-21",
  author: "Ban Truyền thông",
  caption: "Các đoàn sinh Xứ đoàn chụp ảnh lưu niệm cùng quý Dì Hội Dòng Adoratrices trước cung thánh Đền Thánh Bác Trạch",
  lead: "Fanpage Xứ đoàn chia sẻ bộ ảnh tươi sáng từ Hội Dòng Nữ Tỳ Tôn Thờ Thánh Thể và Bác Ái (Adoratrices), ghi lại nụ cười rạng rỡ của các em thiếu nhi Bác Trạch bên quý Dì.",
  tags: ["Quý Dì", "Adoratrices", "Giáo lý", "Sinh hoạt"],
  photos: ph("2026-11-21_75096970", [1, 2, 3, 4, 5]),
  fb: "https://www.facebook.com/tnttbactrach/posts/pfbid08Bz5APszmFbGkGLLxHNkFP1Qne1ZcCX2VfNLjHJgaj5e3fU45LWULjfKKFQL2ANFl",
  fbDate: "21/11/2026",
  body: `
<p>Sáng 21/11/2026, Fanpage Xứ đoàn chia sẻ lại bộ ảnh gồm 13 khoảnh khắc đáng yêu từ <strong>Hội Dòng Nữ Tỳ Tôn Thờ Thánh Thể và Bác Ái – Adoratrices</strong> (đăng ngày 17/11/2026), kèm những câu thơ giản dị mà vui tươi về hành trình bước theo Chúa:</p>

<blockquote>
  “Người ta theo đuổi hào quang,<br>
  Còn em theo Chúa, nhẹ nhàng mà vui.<br>
  Thanh xuân chẳng có gì lùi,<br>
  Bước theo Thầy Giêsu, nụ cười luôn tươi!”
  <cite>Hội Dòng Nữ Tỳ Tôn Thờ Thánh Thể và Bác Ái – Adoratrices</cite>
</blockquote>

<p>Trong sắc khăn đủ năm ngành Chiên Con, Ấu Nhi, Thiếu Nhi, Nghĩa Sĩ và Huynh trưởng, các em thiếu nhi Đền Thánh Bác Trạch quây quần bên quý Dì giữa lòng thánh đường và trong các giờ sinh hoạt, học Giáo lý. Sự hiện diện dịu dàng và tận tụy của quý Dì luôn là điểm tựa thân thương cho Xứ đoàn trên từng chặng đường trưởng thành trong đức tin.</p>

<p class="hashtags">#GiáoXứBácTrạch #TháiBình #Adoratrices</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-11-30-khep-lai-nam-muc-vu-2026-cac-con-la-anh-sang",
  album: "Khép lại Năm Mục vụ 2026",
  title: "Khép lại Năm Mục vụ 2026 với “Các Con Là Ánh Sáng”, bước vào Mùa Vọng mới",
  category: "phung-vu",
  date: "2026-11-30",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Thước phim ngắn của Xứ đoàn khép lại hành trình Năm Mục vụ 2026 bằng bài hát chủ đề “Các Con Là Ánh Sáng”, mở ra một năm Phụng vụ mới cùng lời mời mang ánh sáng Chúa đến với mọi người.",
  tags: ["Mùa Vọng", "Năm Mục vụ", "Các Con Là Ánh Sáng", "Video"],
  photos: [],
  video: {
    url: "https://www.facebook.com/reel/2056586918381257/",
    label: "Xem thước phim (Reel) trên Facebook",
    note: "Bài hát chủ đề “Các Con Là Ánh Sáng” – khép lại Năm Mục vụ 2026"
  },
  fb: "https://www.facebook.com/reel/2056586918381257/",
  fbDate: "30/11/2026",
  body: `
<p>Ngay sau Chúa nhật I Mùa Vọng, trưa ngày 30/11/2026, Fanpage Xứ đoàn đăng tải thước phim ngắn mang giai điệu bài hát chủ đề <strong>“Các Con Là Ánh Sáng”</strong> để khép lại hành trình Năm Mục vụ 2026 đầy kỷ niệm.</p>

<blockquote>Khép lại hành trình Năm Mục vụ 2026 với bài hát chủ đề “Các Con Là Ánh Sáng”. Mùa Vọng trở về, mở ra một năm Phụng vụ mới, cùng nhau tiếp tục mang ánh sáng Chúa đến với mọi người.</blockquote>

<p>Bước sang năm Phụng vụ mới (năm B), mỗi đoàn sinh Thiếu Nhi Thánh Thể lại tiếp tục hành trình tỉnh thức, cầu nguyện và sống hy sinh mỗi ngày để chuẩn bị tâm hồn đón Chúa Hài Đồng trong dịp Giáng Sinh. Bạn cũng có thể đọc thêm gợi ý sống bốn tuần Mùa Vọng trong bài <a href="bai-viet.html?id=mua-vong-2026-nam-b">Mùa Vọng bắt đầu ngày 29/11: thắp từng ngọn nến, dọn từng góc lòng</a>.</p>
`
},
/* ------------------------------------------------------------------ */
{
  id: "2026-12-25-giang-sinh-2026-binh-an-o-lai-hang-da-chiikawa",
  album: "Giáng Sinh 2026 – Bình an ở lại",
  title: "Giáng Sinh 2026 – Bình an ở lại: góc hang đá Chiikawa và đêm bốc quà ấm áp",
  category: "tin-xu-doan",
  date: "2026-12-25",
  author: "Ban Truyền thông",
  featured: true,
  caption: "Hang đá Giáng Sinh 2026 của Xứ đoàn Giuse Đặng Đình Viên tại Đền Thánh Bác Trạch",
  lead: "Sau bao ngày tất bật chuẩn bị đón Chúa, góc hang đá Chiikawa siêu đáng yêu của Xứ đoàn đã lưu lại 50 khung hình rạng rỡ cùng thước phim đêm bốc quà Giáng Sinh thật vui và ấm áp.",
  tags: ["Giáng Sinh", "Hang đá", "Bốc quà", "Noel 2026"],
  photos: ph("2026-12-25_90795277", [1, 3, 4, 2, 5]),
  video: {
    url: "https://www.facebook.com/reel/1210710614832778/",
    label: "Xem thước phim đêm bốc quà Giáng Sinh trên Facebook",
    note: "GIÁNG SINH AN LÀNH – Buổi tối quây quần bốc quà tại hang đá (25/12/2026)"
  },
  fb: "https://www.facebook.com/tnttbactrach/posts/pfbid02ctTM22tvcQqpgyYLWXjHmaTkb8eRRhvKAHHnX4QFUx7Kx3RqEjfweofRRfCCbBsPl",
  fbDate: "25/12/2026",
  milestone: true,
  milestoneText: "Giáng Sinh 2026 – Hang đá Chiikawa và đêm bốc quà",
  body: `
<p>Mùa Giáng Sinh 2026 về trên Đền Thánh Bác Trạch mang theo bầu khí bình an và rộn ràng niềm vui. Sau nhiều ngày tất bật chuẩn bị, cắt dán từng bông tuyết giấy, dựng tiểu cảnh và thắp sáng từng dây đèn, <strong>góc hang đá Chiikawa siêu đáng yêu</strong> do chính tay các anh chị Huynh trưởng và các em trong Xứ đoàn thực hiện đã hoàn thiện và đón biết bao bước chân ghé thăm, chụp ảnh lưu niệm.</p>

<h2>Đêm bốc quà Giáng Sinh ấm áp bên hang đá</h2>
<p>Tiếp nối nét truyền thống thân thương đã gắn bó nhiều mùa Noel (như <a href="bai-viet.html?id=2023-12-26-huynh-truong-boc-qua-quay-quan-hang-da">đêm Giáng Sinh năm 2023</a>), sáng 25/12, Fanpage Xứ đoàn chia sẻ thước phim <strong>“Giáng Sinh an lành”</strong> ghi lại buổi tối thật vui và ấm cúng khi mọi người quây quần ngay bên hang đá cùng nhau bốc quà Giáng Sinh. Từng hộp quà bất ngờ, từng tràng cười giòn tan bên quý Cha và anh chị em đã làm nên một đêm Noel thật khó quên.</p>

<h2>Bình an ở lại qua 50 khung hình rạng rỡ</h2>
<p>Tối 25/12, Xứ đoàn tiếp tục gửi tặng cộng đoàn bộ ảnh <strong>“Giáng Sinh 2026 – Bình an ở lại”</strong> gồm 50 bức hình lưu giữ trọn vẹn vẻ đẹp lung linh của hang đá Bê-lem, góc trang trí Chiikawa ngộ nghĩnh và nụ cười rạng rỡ của đại gia đình Xứ đoàn.</p>

<blockquote>Nguyện xin Chúa Hài Đồng luôn chúc lành cho mọi người, và hẹn gặp lại trong các chương trình sắp tới!</blockquote>

<p class="note">Bộ ảnh đầy đủ gồm 50 hình hiện có trên <a href="https://www.facebook.com/tnttbactrach/posts/pfbid02ctTM22tvcQqpgyYLWXjHmaTkb8eRRhvKAHHnX4QFUx7Kx3RqEjfweofRRfCCbBsPl" target="_blank" rel="noopener">Fanpage Xứ đoàn</a>.</p>
`
}
/*@@END@@*/
  );

  var G = [];
  L.forEach(function (p) {
    var album = p.album; delete p.album;
    p.image = p.photos.length ? "assets/img/photos/" + p.photos[0] : "";
    if (!p.image) { delete p.image; delete p.caption; }
    (p.photos || []).forEach(function (f, i) {
      G.push({ src: "assets/img/photos/" + f, caption: i === 0 && p.caption ? p.caption : album, album: album, date: p.date, post: p.id });
    });
    if (!p.photos.length) delete p.photos;
  });
  (window.POSTS = window.POSTS || []).push.apply(window.POSTS, L);
  (window.GALLERY = window.GALLERY || []).push.apply(window.GALLERY, G);
})();
})();

/* ===== 2099-bo-sung.js ===== */
(function () {
/* Biên niên – bài bổ sung (các bài Fanpage thu thập sau khi các file năm đã viết xong) */
(function () {
var P = [
{
  id: "2023-12-26-huynh-truong-boc-qua-quay-quan-hang-da",
  title: "Đêm Giáng sinh 2023: Huynh trưởng bốc quà bí mật bên hang đá",
  category: "tin-xu-doan",
  date: "2023-12-26",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Sau Thánh lễ đêm Giáng sinh, các Huynh trưởng quây quần bên hang đá do chính mình dựng, trao nhau những món quà bí mật.",
  tags: ["Giáng sinh", "Huynh trưởng", "Hang đá"],
  fb: "https://www.facebook.com/tnttbactrach",
  fbDate: "26/12/2023",
  body: `
<p>Ngày Giáng sinh đã qua, nhưng dư âm của đêm thánh vẫn còn đọng lại. Ngày 26/12/2023, Fanpage Xứ đoàn kể lại khoảnh khắc ấm cúng của các Huynh trưởng sau Thánh lễ.</p>
<p>Bốc quà và quây quần trò chuyện đã trở thành một truyền thống đẹp của các Huynh trưởng. Mỗi người tự chuẩn bị một món quà bí mật cho nhau, và ai cũng háo hức xem mình nhận được món quà nào.</p>
<p>Còn gì vui hơn khi sau Thánh lễ, mọi người cùng quy tụ về bên hang đá do chính tay mình làm nên, gặp gỡ và chúc nhau một mùa Giáng sinh vui vẻ, an lành trong Chúa Hài Đồng Giêsu.</p>
`
},
{
  id: "2025-03-09-hanh-huong-nam-thanh-nha-tho-chinh-toa-thai-binh",
  title: "Xứ đoàn hành hương Năm Thánh tại Nhà thờ Chính tòa Thái Bình",
  category: "tin-xu-doan",
  date: "2025-03-09",
  author: "Ban Truyền thông",
  caption: "",
  lead: "Chiều Chúa nhật I Mùa Chay (09/03/2025), các đoàn sinh Xứ đoàn hành hương Năm Thánh tại Nhà thờ Chính tòa Thái Bình.",
  tags: ["Năm Thánh", "Hành hương", "Mùa Chay"],
  fb: "https://www.facebook.com/tnttbactrach",
  fbDate: "11/03/2025",
  body: `
<p>Chiều Chúa nhật thứ I Mùa Chay, ngày 09/03/2025, Xứ đoàn Giuse Đặng Đình Viên, Giáo xứ Đền Thánh Bác Trạch, có một chuyến đi đáng nhớ và đầy ý nghĩa thiêng liêng cho từng đoàn sinh: hành hương Năm Thánh tại Nhà thờ Chính tòa Thái Bình.</p>
<p class="note">Bài đăng Fanpage ngày 11/03/2025 chỉ còn phần mở đầu nên chưa có thêm chi tiết về lịch trình chuyến đi.</p>
`
}
];
(window.POSTS = window.POSTS || []).push.apply(window.POSTS, P);
})();
})();
