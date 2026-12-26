// Điểm tham quan + lời giới thiệu ngắn (dữ kiện theo research/history/notes.md; còn lại là mô tả những gì nhìn thấy)
import { LAVANG } from './site.js';

const L = LAVANG, c = Math.cos(L.ry), s = Math.sin(L.ry);
const lv = (u, y, n) => [L.x + u * c + n * s, y, L.z - u * s + n * c];

export const HOTSPOTS = [
  {
    id: 'mat-tien', label: 'Mặt tiền', mode: 'orbit', cam: [-8, 12, 96], target: [0, 25, -8],
    title: 'Mặt tiền Đền Thánh',
    text: 'Mặt tiền theo lối Gothic: hai tháp chuông vuông ôm lấy khoang giữa, ba cổng vòm nhọn có phù điêu mạ vàng; phía trên là chiếc đồng hồ lớn và tượng Chúa Giêsu Lòng Thương Xót trong hốc đầu hồi. Tường sơn xanh lam nhạt, gờ chỉ màu trắng. Đền Thánh dài khoảng 92,5 m, rộng 32 m; khởi công ngày 13/10/2006, làm phép ngày 13/10/2013, và ngày 27/4/2014 được cung hiến, nâng lên Đền Thánh kính Lòng Chúa Thương Xót.'
  },
  {
    id: 'thap-chuong', label: 'Tháp chuông', mode: 'orbit', cam: [46, 36, 44], target: [10.7, 38, -6],
    title: 'Hai tháp chuông',
    text: 'Theo số liệu công bố, hai tháp chuông cao khoảng 61 m. Đỉnh tháp không có mũi nhọn lớn mà là một “vương miện” gồm bốn tháp nhỏ ở góc, các đầu hồi nhọn và rất nhiều chóp nhỏ. Tháp có 6 quả chuông, quả lớn nhất nặng khoảng 3 tấn; giữa mặt tiền là đồng hồ đường kính 4 m.'
  },
  {
    id: 'cua-chinh', label: 'Cửa chính', mode: 'orbit', cam: [0, 4.2, 25], target: [0, 7.5, 0],
    title: 'Cửa chính và hai bên hông',
    text: 'Cổng chính gồm nhiều lớp vòm lõm, tympanum mạ vàng, hai bên có cột trắng với tượng thiên thần; trước cửa là sân thềm đá rộng nhiều bậc. Hai bên hông nhà thờ có các hiên cột Corinth trắng đỡ trán tường tam giác – nét cổ điển hoà với khung Gothic. Bấm “Vào bên trong” để bước qua cửa chính.'
  },
  {
    id: 'long-nha-tho', label: 'Lòng nhà thờ', mode: 'walk', pos: [0, -15], yaw: 0, pitch: 0.12,
    title: 'Lòng nhà thờ',
    text: 'Lòng chính và hai lòng bên được ngăn bởi hàng cột tròn sơn giả đá cẩm thạch hồng, đầu cột kiểu Corinth thếp vàng. Trần vòm có gân, nền xanh nhạt, gân vàng; trên các vòm cuốn là tầng hành lang trắng – vàng và cửa sổ cao. Dọc lòng bên là cửa chớp, ô kính màu hình quạt, cửa sổ tròn và các chặng Đàng Thánh Giá. Nhà thờ có hơn 120 tấm kính tranh.'
  },
  {
    id: 'cung-thanh', label: 'Gian cung thánh', mode: 'walk', pos: [0, -57.5], yaw: 0, pitch: 0.32,
    title: 'Gian cung thánh',
    text: 'Gian cung thánh đặt cao hơn lòng nhà thờ nhiều bậc, giữa trải thảm đỏ. Phía trên là vòm chóp trên trống tròn có cửa sổ; đỉnh vòm có hình chim bồ câu – biểu tượng Chúa Thánh Thần, bốn lá vòm có tranh tròn. Phía sau là hậu cung hình bán nguyệt với nửa vòm có gân và vòng cửa sổ kính màu hình các thánh.'
  },
  {
    id: 'ban-tho', label: 'Bàn thờ', mode: 'walk', pos: [0, -70.2], yaw: 0, pitch: 0.18,
    title: 'Bàn thờ và tượng Chúa Lòng Thương Xót',
    text: 'Bàn thờ chính đặt trước khung retable gỗ chạm kiểu Gothic sơn đỏ son thếp vàng, nhiều tầng hốc tượng và chóp nhọn. Hốc giữa là tượng Chúa Giêsu Lòng Thương Xót – tước hiệu của Đền Thánh; lễ bổn mạng mừng vào Chúa nhật II Phục Sinh hằng năm. Hai bên là các bàn thờ phụ cùng kiểu đỏ – vàng.'
  },
  {
    id: 'duc-me', label: 'Đài Đức Mẹ', mode: 'orbit', cam: lv(2.5, 3.6, 15), target: lv(0, 4.2, -3),
    title: 'Đài Đức Mẹ La Vang',
    text: 'Trong khuôn viên có đài Đức Mẹ La Vang: tượng Mẹ mặc áo dài, bế Chúa Hài Đồng, đứng trên bệ đá khắc “Ave Maria”; phía sau là thân cây đắp vữa, hai bên có bình sứ men lam. Đây là nơi Xứ đoàn thắp nến, đọc kinh trong tháng Mân Côi. (Vị trí đài trong mô hình chỉ mang tính minh hoạ.)'
  }
];

export const ABOUT = 'Mô hình dựng lại gần đúng từ ảnh chụp, không theo bản vẽ kỹ thuật; kích thước chỉ mang tính tham khảo.';
