/* =====================================================================
   LỊCH CÔNG GIÁO – lịch Phụng vụ Rôma theo thực hành của Giáo hội Việt Nam
   Xứ đoàn TNTT Giuse Đặng Đình Viên – Giáo xứ Đền Thánh Bác Trạch
   ---------------------------------------------------------------------
   ES5 thuần, không cần build. Nạp sau data.js, trước app.js.
     LICH.info(date)          -> DayInfo của một ngày (Date hoặc "YYYY-MM-DD")
     LICH.month(year, month0) -> DayInfo[] mọi ngày trong tháng (month0: 0–11)
     LICH.easter(year)        -> Date (Chúa nhật Phục Sinh, lịch Gregorius)
     LICH.lunar(date)         -> âm lịch Việt Nam (thuật toán Hồ Ngọc Đức, múi giờ +7)
   Thêm: LICH.year(y), LICH.range(from, n), LICH.solar(ngày, tháng, năm âm, nhuận),
         LICH.colors, LICH.seasons, LICH.ranks, LICH.version
   Quy tắc: Bảng ngày Phụng vụ (Quy luật tổng quát về Năm Phụng vụ, số 59–61),
   Lịch Rôma chung (cập nhật đến sắc lệnh 2025–2026) và lịch riêng Việt Nam.
   ===================================================================== */
(function (root) {
  "use strict";

  var FL = Math.floor;
  var TZ = 7; // múi giờ Việt Nam

  /* ---------------- 1. Ngày Julius, tiện ích ---------------- */
  function jdn(y, m, d) {
    var a = FL((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + FL((153 * mm + 2) / 5) + 365 * yy + FL(yy / 4) - FL(yy / 100) + FL(yy / 400) - 32045;
  }
  function fromJdn(jd) {
    var a = jd + 32044, b = FL((4 * a + 3) / 146097), c = a - FL(146097 * b / 4),
      d = FL((4 * c + 3) / 1461), e = c - FL(1461 * d / 4), m = FL((5 * e + 2) / 153);
    return { d: e - FL((153 * m + 2) / 5) + 1, m: m + 3 - 12 * FL(m / 10), y: 100 * b + d - 4800 + FL(m / 10) };
  }
  function wd(jd) { return (jd + 1) % 7; } // 0 = Chúa nhật
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymdOf(jd) { var p = fromJdn(jd); return p.y + "-" + pad(p.m) + "-" + pad(p.d); }
  function dateOf(jd) { var p = fromJdn(jd); return new Date(p.y, p.m - 1, p.d); }
  function dm(jd) { var p = fromJdn(jd); return pad(p.d) + "/" + pad(p.m); }
  function toJd(x) {
    if (x == null) x = new Date();
    if (typeof x === "string") {
      var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(x);
      if (m) return jdn(+m[1], +m[2], +m[3]);
      x = new Date(x);
    }
    if (typeof x === "number") x = new Date(x);
    if (!(x instanceof Date) || isNaN(x.getTime())) x = new Date();
    return jdn(x.getFullYear(), x.getMonth() + 1, x.getDate());
  }
  function copy(o) { var r = {}, k; for (k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = o[k]; return r; }
  function fold(s) {
    s = String(s || "").toLowerCase();
    try { s = s.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) { /* trình duyệt cũ */ }
    return s.replace(/đ/g, "d");
  }

  /* ---------------- 2. Lễ Phục Sinh (Gregorius) ---------------- */
  function easterJd(y) {
    var a = y % 19, b = FL(y / 100), c = y % 100, d = FL(b / 4), e = b % 4, f = FL((b + 8) / 25),
      g = FL((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = FL(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = FL((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return jdn(y, FL(n / 31), (n % 31) + 1);
  }

  /* ---------------- 3. Âm lịch Việt Nam (Hồ Ngọc Đức, UTC+7) ---------------- */
  var PI = Math.PI;
  function newMoon(k) {
    var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180, Jd1, M, Mpr, F, C1, deltat;
    Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    if (T < -11) deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    else deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }
  function sunLongitude(jdn0) {
    var T = (jdn0 - 2451545.0) / 36525, T2 = T * T, dr = PI / 180, M, L0, DL, L;
    M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    L = (L0 + DL) * dr;
    return L - PI * 2 * FL(L / (PI * 2));
  }
  function getSunLongitude(dayNumber) { return FL(sunLongitude(dayNumber - 0.5 - TZ / 24) / PI * 6); }
  function getNewMoonDay(k) { return FL(newMoon(k) + 0.5 + TZ / 24); }
  var M11 = {};
  function getLunarMonth11(yy) {
    if (M11[yy]) return M11[yy];
    var off = jdn(yy, 12, 31) - 2415021, k = FL(off / 29.530588853), nm = getNewMoonDay(k);
    if (getSunLongitude(nm) >= 9) nm = getNewMoonDay(k - 1);
    M11[yy] = nm;
    return nm;
  }
  function getLeapMonthOffset(a11) {
    var k = FL((a11 - 2415021.076998695) / 29.530588853 + 0.5), last, i = 1, arc = getSunLongitude(getNewMoonDay(k + i));
    do { last = arc; i++; arc = getSunLongitude(getNewMoonDay(k + i)); } while (arc !== last && i < 14);
    return i - 1;
  }
  function solar2lunar(dayNumber) {
    var k = FL((dayNumber - 2415021.076998695) / 29.530588853), monthStart = getNewMoonDay(k + 1),
      yy = fromJdn(dayNumber).y, a11, b11, ly, diff, leap = 0, lm, lmd;
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k);
    a11 = getLunarMonth11(yy); b11 = a11;
    if (a11 >= monthStart) { ly = yy; a11 = getLunarMonth11(yy - 1); }
    else { ly = yy + 1; b11 = getLunarMonth11(yy + 1); }
    diff = FL((monthStart - a11) / 29);
    lm = diff + 11;
    if (b11 - a11 > 365) {
      lmd = getLeapMonthOffset(a11);
      if (diff >= lmd) { lm = diff + 10; if (diff === lmd) leap = 1; }
    }
    if (lm > 12) lm -= 12;
    if (lm >= 11 && diff < 4) ly -= 1;
    return { day: dayNumber - monthStart + 1, month: lm, year: ly, leap: leap };
  }
  function lunar2solarJd(ld, lm, ly, leap) {
    var a11, b11, k, off, leapOff, leapMonth;
    if (lm < 11) { a11 = getLunarMonth11(ly - 1); b11 = getLunarMonth11(ly); }
    else { a11 = getLunarMonth11(ly); b11 = getLunarMonth11(ly + 1); }
    k = FL(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    off = lm - 11; if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      leapOff = getLeapMonthOffset(a11);
      leapMonth = leapOff - 2; if (leapMonth < 0) leapMonth += 12;
      if (leap && lm !== leapMonth) return null;
      if (leap || off >= leapOff) off += 1;
    }
    return getNewMoonDay(k + off) + ld - 1;
  }
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var CONVAT = ["Chuột", "Trâu", "Hổ", "Mèo", "Rồng", "Rắn", "Ngựa", "Dê", "Khỉ", "Gà", "Chó", "Lợn"];
  function yearName(y) { return CAN[(y + 6) % 10] + " " + CHI[(y + 8) % 12]; }
  var LUNAR_CACHE = {};
  function lunarInfo(jd) {
    if (LUNAR_CACHE[jd]) return LUNAR_CACHE[jd];
    var L = solar2lunar(jd), yn = yearName(L.year),
      mName = L.month === 1 ? "Giêng" : L.month === 12 ? "Chạp" : String(L.month);
    var o = {
      day: L.day, month: L.month, year: L.year, leap: !!L.leap, yearName: yn,
      text: L.day + " tháng " + L.month + (L.leap ? " nhuận" : "") + " năm " + yn,
      short: L.day + "/" + L.month + (L.leap ? "n" : ""),
      long: (L.day <= 10 ? "Mồng " : "Ngày ") + L.day + " tháng " + mName + (L.leap ? " nhuận" : "") + " năm " + yn,
      dayCanChi: CAN[(jd + 9) % 10] + " " + CHI[(jd + 1) % 12],
      monthCanChi: CAN[(L.year * 12 + L.month + 3) % 10] + " " + CHI[(L.month + 1) % 12] + (L.leap ? " (nhuận)" : ""),
      animal: CONVAT[(L.year + 8) % 12]
    };
    LUNAR_CACHE[jd] = o;
    return o;
  }

  /* ---------------- 4. Màu, bậc lễ, mùa ---------------- */
  var COLORS = {
    white: { hex: "#ffffff", name: "Trắng" },
    red: { hex: "#c62828", name: "Đỏ" },
    green: { hex: "#2e7d32", name: "Xanh lá" },
    violet: { hex: "#6a1b9a", name: "Tím" },
    rose: { hex: "#f48fb1", name: "Hồng" },
    black: { hex: "#212121", name: "Đen" }
  };
  var CC = { w: "white", r: "red", g: "green", v: "violet", p: "rose", b: "black" };
  var RANKNAME = {
    triduum: "Tam Nhật Vượt Qua", solemnity: "Lễ trọng", feast: "Lễ kính", memorial: "Lễ nhớ",
    optional: "Lễ nhớ tùy ý", commemoration: "Kính nhớ", sunday: "Chúa nhật", privileged: "Ngày phụng vụ đặc biệt",
    weekday: "Ngày thường", tet: "Thánh lễ Tết", local: "Lễ riêng"
  };
  var SEASONS = {
    advent: "Mùa Vọng", christmas: "Mùa Giáng Sinh", lent: "Mùa Chay",
    triduum: "Tam Nhật Vượt Qua", easter: "Mùa Phục Sinh", ordinary: "Mùa Thường Niên"
  };
  var ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII",
    "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV"];
  var WDN = ["Chúa nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  var ORD = ["", "nhất", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám"];

  /* ---------------- 5. Lịch các thánh (Lịch Rôma chung + Việt Nam) ----------------
     [tháng, ngày, id, tên, bậc, màu, tên ngắn, từ năm, đến năm]
     Bậc: S lễ trọng (bảng ngày PV số 3) · SP lễ trọng riêng (số 4) · FL lễ kính Chúa (số 5)
          F lễ kính (số 7) · LF lễ kính riêng của Xứ đoàn (số 8) · M lễ nhớ (số 10)
          O lễ nhớ tùy ý (số 12) · SOULS lễ Cầu hồn · NOTE ghi nhớ (không phải cử hành chính thức) */
  var SANCTORAL = [
    [1, 2, "basilio-gregorio", "Thánh Basiliô Cả và Thánh Grêgôriô Nazianzênô, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Basiliô và Grêgôriô"],
    [1, 3, "danh-thanh-giesu", "Danh rất thánh Chúa Giêsu", "O", "w", "Danh Thánh Chúa Giêsu"],
    [1, 7, "raymundo", "Thánh Raymunđô Penyafort, linh mục", "O", "w", "T. Raymunđô"],
    [1, 13, "hilario", "Thánh Hilariô, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Hilariô"],
    [1, 17, "anton-vien-phu", "Thánh Antôn, viện phụ", "M", "w", "T. Antôn viện phụ"],
    [1, 20, "fabiano", "Thánh Fabianô, giáo hoàng, tử đạo", "O", "r", "T. Fabianô"],
    [1, 20, "sebastiano", "Thánh Sêbastianô, tử đạo", "O", "r", "T. Sêbastianô"],
    [1, 21, "agne", "Thánh Anê, trinh nữ, tử đạo", "M", "r", "T. Anê"],
    [1, 22, "vinhson-pho-te", "Thánh Vinhsơn, phó tế, tử đạo", "O", "r", "T. Vinhsơn"],
    [1, 24, "phanxico-salesio", "Thánh Phanxicô Salêsiô, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Phanxicô Salêsiô"],
    [1, 25, "phaolo-tro-lai", "Thánh Phaolô Tông đồ trở lại", "F", "w", "Thánh Phaolô trở lại"],
    [1, 26, "timotheo-tito", "Thánh Timôthê và Thánh Titô, giám mục", "M", "w", "T. Timôthê và Titô"],
    [1, 27, "angela-merici", "Thánh Angêla Mêrici, trinh nữ", "O", "w", "T. Angêla Mêrici"],
    [1, 28, "toma-aquino", "Thánh Tôma Aquinô, linh mục, tiến sĩ Hội Thánh", "M", "w", "T. Tôma Aquinô"],
    [1, 31, "gioan-bosco", "Thánh Gioan Bosco, linh mục", "M", "w", "T. Gioan Bosco"],

    [2, 2, "dang-chua", "Dâng Chúa Giêsu trong Đền Thánh", "FL", "w", "Dâng Chúa trong Đền Thánh"],
    [2, 3, "blasio", "Thánh Blasiô, giám mục, tử đạo", "O", "r", "T. Blasiô"],
    [2, 3, "ansgario", "Thánh Ansgariô, giám mục", "O", "w", "T. Ansgariô"],
    [2, 5, "agata", "Thánh Agata, trinh nữ, tử đạo", "M", "r", "T. Agata"],
    [2, 6, "phaolo-miki", "Thánh Phaolô Miki và các bạn, tử đạo", "M", "r", "T. Phaolô Miki và các bạn"],
    [2, 8, "gieronimo-emiliani", "Thánh Giêrônimô Emiliani", "O", "w", "T. Giêrônimô Emiliani"],
    [2, 8, "bakhita", "Thánh Giuseppina Bakhita, trinh nữ", "O", "w", "T. Giuseppina Bakhita"],
    [2, 10, "scholastica", "Thánh Scholastica, trinh nữ", "M", "w", "T. Scholastica"],
    [2, 11, "duc-me-lo-duc", "Đức Mẹ Lộ Đức", "O", "w", "Đức Mẹ Lộ Đức"],
    [2, 14, "cyrillo-methodio", "Thánh Cyrillô, đan sĩ, và Thánh Mêthôđiô, giám mục", "M", "w", "T. Cyrillô và Mêthôđiô"],
    [2, 17, "bay-thanh-lap-dong", "Bảy Thánh lập dòng Tôi Tớ Đức Mẹ", "O", "w", "Bảy Thánh lập dòng Tôi Tớ Đức Mẹ"],
    [2, 21, "phero-damiano", "Thánh Phêrô Đamianô, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Phêrô Đamianô"],
    [2, 22, "toa-thanh-phero", "Lập Tông tòa Thánh Phêrô, tông đồ", "F", "w", "Lập Tông tòa Thánh Phêrô"],
    [2, 23, "polycarpo", "Thánh Pôlycarpô, giám mục, tử đạo", "M", "r", "T. Pôlycarpô"],
    [2, 27, "gregorio-narek", "Thánh Grêgôriô Narek, viện phụ, tiến sĩ Hội Thánh", "O", "w", "T. Grêgôriô Narek", 2021],

    [3, 4, "casimiro", "Thánh Casimirô", "O", "w", "T. Casimirô"],
    [3, 7, "perpetua-felicita", "Thánh Perpêtua và Thánh Fêlicita, tử đạo", "M", "r", "T. Perpêtua và Fêlicita"],
    [3, 8, "gioan-thien-chua", "Thánh Gioan Thiên Chúa, tu sĩ", "O", "w", "T. Gioan Thiên Chúa"],
    [3, 9, "phanxica-roma", "Thánh Phanxica Rôma, nữ tu", "O", "w", "T. Phanxica Rôma"],
    [3, 17, "patricio", "Thánh Patriciô, giám mục", "O", "w", "T. Patriciô"],
    [3, 18, "cyrillo-gierusalem", "Thánh Cyrillô Giêrusalem, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Cyrillô Giêrusalem"],
    [3, 19, "giuse", "Thánh Giuse, Bạn trăm năm Đức Trinh Nữ Maria", "S", "w", "Thánh Giuse"],
    [3, 23, "turibio", "Thánh Turibiô Mogrovejo, giám mục", "O", "w", "T. Turibiô"],
    [3, 25, "truyen-tin", "Lễ Truyền Tin", "S", "w", "Lễ Truyền Tin"],

    [4, 2, "phanxico-paola", "Thánh Phanxicô Paola, ẩn tu", "O", "w", "T. Phanxicô Paola"],
    [4, 4, "isidoro", "Thánh Isiđôrô, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Isiđôrô"],
    [4, 5, "vinhson-ferrer", "Thánh Vinhsơn Ferrer, linh mục", "O", "w", "T. Vinhsơn Ferrer"],
    [4, 7, "gioan-la-salle", "Thánh Gioan Baotixita de La Salle, linh mục", "M", "w", "T. Gioan de La Salle"],
    [4, 11, "stanislao", "Thánh Stanislaô, giám mục, tử đạo", "M", "r", "T. Stanislaô"],
    [4, 13, "martino-1", "Thánh Martinô I, giáo hoàng, tử đạo", "O", "r", "T. Martinô I"],
    [4, 21, "anselmo", "Thánh Anselmô, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Anselmô"],
    [4, 23, "giorgio", "Thánh Giorgiô, tử đạo", "O", "r", "T. Giorgiô"],
    [4, 23, "adalberto", "Thánh Ađalbertô, giám mục, tử đạo", "O", "r", "T. Ađalbertô"],
    [4, 24, "fidele", "Thánh Fiđêlê Sigmaringen, linh mục, tử đạo", "O", "r", "T. Fiđêlê"],
    [4, 25, "marco", "Thánh Máccô, tác giả sách Tin Mừng", "F", "r", "Thánh Máccô"],
    [4, 28, "phero-chanel", "Thánh Phêrô Chanel, linh mục, tử đạo", "O", "r", "T. Phêrô Chanel"],
    [4, 28, "montfort", "Thánh Louis Maria Grignion de Montfort, linh mục", "O", "w", "T. Louis de Montfort"],
    [4, 29, "catarina-siena", "Thánh Catarina Siêna, trinh nữ, tiến sĩ Hội Thánh", "M", "w", "T. Catarina Siêna"],
    [4, 30, "pio-5", "Thánh Piô V, giáo hoàng", "O", "w", "T. Piô V"],

    [5, 1, "giuse-tho", "Thánh Giuse Thợ", "O", "w", "T. Giuse Thợ"],
    [5, 2, "athanasio", "Thánh Athanasiô, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Athanasiô"],
    [5, 3, "philipphe-giacobe", "Thánh Philipphê và Thánh Giacôbê, tông đồ", "F", "r", "T. Philipphê và Giacôbê"],
    [5, 10, "gioan-avila", "Thánh Gioan Avila, linh mục, tiến sĩ Hội Thánh", "O", "w", "T. Gioan Avila", 2021],
    [5, 12, "nereo-achilleo", "Thánh Nêrêô và Thánh Achillêô, tử đạo", "O", "r", "T. Nêrêô và Achillêô"],
    [5, 12, "pancratio", "Thánh Pancratiô, tử đạo", "O", "r", "T. Pancratiô"],
    [5, 13, "duc-me-fatima", "Đức Mẹ Fatima", "O", "w", "Đức Mẹ Fatima"],
    [5, 14, "matthia", "Thánh Matthia, tông đồ", "F", "r", "Thánh Matthia"],
    [5, 18, "gioan-1", "Thánh Gioan I, giáo hoàng, tử đạo", "O", "r", "T. Gioan I"],
    [5, 20, "benadino", "Thánh Bênađinô Siêna, linh mục", "O", "w", "T. Bênađinô Siêna"],
    [5, 21, "magallanes", "Thánh Cristôphôrô Magallanes, linh mục, và các bạn, tử đạo", "O", "r", "T. Cristôphôrô Magallanes"],
    [5, 22, "rita", "Thánh Rita Cascia, nữ tu", "O", "w", "T. Rita"],
    [5, 25, "beda", "Thánh Bêđa Khả Kính, linh mục, tiến sĩ Hội Thánh", "O", "w", "T. Bêđa"],
    [5, 25, "gregorio-7", "Thánh Grêgôriô VII, giáo hoàng", "O", "w", "T. Grêgôriô VII"],
    [5, 25, "maria-madalena-pazzi", "Thánh Maria Mađalêna Pazzi, trinh nữ", "O", "w", "T. Maria Mađalêna Pazzi"],
    [5, 26, "philipphe-neri", "Thánh Philipphê Nêri, linh mục", "M", "w", "T. Philipphê Nêri"],
    [5, 27, "augustino-canterbury", "Thánh Augustinô Canterbury, giám mục", "O", "w", "T. Augustinô Canterbury"],
    [5, 29, "phaolo-6", "Thánh Phaolô VI, giáo hoàng", "O", "w", "T. Phaolô VI", 2019],
    [5, 31, "duc-me-tham-vieng", "Đức Maria thăm viếng bà Êlisabét", "F", "w", "Đức Mẹ thăm viếng"],

    [6, 1, "giustino", "Thánh Giustinô, tử đạo", "M", "r", "T. Giustinô"],
    [6, 2, "marcellino-phero", "Thánh Marcellinô và Thánh Phêrô, tử đạo", "O", "r", "T. Marcellinô và Phêrô"],
    [6, 3, "carolo-lwanga", "Thánh Carôlô Lwanga và các bạn, tử đạo", "M", "r", "T. Carôlô Lwanga và các bạn"],
    [6, 5, "bonifacio", "Thánh Bônifaciô, giám mục, tử đạo", "M", "r", "T. Bônifaciô"],
    [6, 6, "norberto", "Thánh Norbertô, giám mục", "O", "w", "T. Norbertô"],
    [6, 9, "ephrem", "Thánh Ephrem, phó tế, tiến sĩ Hội Thánh", "O", "w", "T. Ephrem"],
    [6, 11, "barnaba", "Thánh Barnaba, tông đồ", "M", "r", "T. Barnaba"],
    [6, 13, "anton-padova", "Thánh Antôn Pađôva, linh mục, tiến sĩ Hội Thánh", "M", "w", "T. Antôn Pađôva"],
    [6, 19, "romualdo", "Thánh Rômualđô, viện phụ", "O", "w", "T. Rômualđô"],
    [6, 21, "luy-gonzaga", "Thánh Luy Gonzaga, tu sĩ", "M", "w", "T. Luy Gonzaga"],
    [6, 22, "paulino-nola", "Thánh Paulinô Nôla, giám mục", "O", "w", "T. Paulinô Nôla"],
    [6, 22, "fisher-more", "Thánh Gioan Fisher, giám mục, và Thánh Tôma More, tử đạo", "O", "r", "T. Gioan Fisher và Tôma More"],
    [6, 24, "gioan-tay-gia", "Sinh nhật Thánh Gioan Tẩy Giả", "S", "w", "Sinh nhật T. Gioan Tẩy Giả"],
    [6, 27, "cyrillo-alexandria", "Thánh Cyrillô Alexanđria, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Cyrillô Alexanđria"],
    [6, 28, "irene", "Thánh Irênê, giám mục, tử đạo", "M", "r", "T. Irênê", 0, 2021],
    [6, 28, "irene", "Thánh Irênê, giám mục, tử đạo, tiến sĩ Hội Thánh", "M", "r", "T. Irênê", 2022],
    [6, 29, "phero-phaolo", "Thánh Phêrô và Thánh Phaolô, tông đồ", "S", "r", "T. Phêrô và Phaolô"],
    [6, 30, "tu-dao-roma", "Các Thánh tử đạo tiên khởi của Giáo hội Rôma", "O", "r", "Các Thánh tử đạo Rôma"],

    [7, 3, "toma-tong-do", "Thánh Tôma, tông đồ", "F", "r", "Thánh Tôma"],
    [7, 4, "elisabet-bo-dao-nha", "Thánh Êlisabét Bồ Đào Nha", "O", "w", "T. Êlisabét Bồ Đào Nha"],
    [7, 5, "anton-zaccaria", "Thánh Antôn Maria Zaccaria, linh mục", "O", "w", "T. Antôn Zaccaria"],
    [7, 6, "maria-goretti", "Thánh Maria Goretti, trinh nữ, tử đạo", "O", "r", "T. Maria Goretti"],
    [7, 9, "trieu-vinh", "Thánh Augustinô Triệu Vinh, linh mục, và các bạn, tử đạo", "O", "r", "T. Augustinô Triệu Vinh"],
    [7, 11, "benedicto", "Thánh Bênêđictô, viện phụ", "M", "w", "T. Bênêđictô"],
    [7, 13, "henrico", "Thánh Henricô", "O", "w", "T. Henricô"],
    [7, 14, "camillo", "Thánh Camillô de Lellis, linh mục", "O", "w", "T. Camillô"],
    [7, 15, "bonaventura", "Thánh Bônaventura, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Bônaventura"],
    [7, 16, "duc-me-carmel", "Đức Mẹ núi Cát Minh", "O", "w", "Đức Mẹ núi Cát Minh"],
    [7, 20, "apollinare", "Thánh Apôlinariô, giám mục, tử đạo", "O", "r", "T. Apôlinariô"],
    [7, 21, "lorenso-brindisi", "Thánh Lôrensô Brinđisi, linh mục, tiến sĩ Hội Thánh", "O", "w", "T. Lôrensô Brinđisi"],
    [7, 22, "maria-madalena", "Thánh Maria Mađalêna", "M", "w", "T. Maria Mađalêna", 0, 2015],
    [7, 22, "maria-madalena", "Thánh Maria Mađalêna", "F", "w", "Thánh Maria Mađalêna", 2016],
    [7, 23, "birgitta", "Thánh Birgitta, nữ tu", "O", "w", "T. Birgitta"],
    [7, 24, "sarbelio", "Thánh Sarbêliô Makhluf, linh mục", "O", "w", "T. Sarbêliô"],
    [7, 25, "giacobe", "Thánh Giacôbê, tông đồ", "F", "r", "Thánh Giacôbê"],
    [7, 26, "gioakim-anna", "Thánh Gioakim và Thánh Anna, song thân Đức Trinh Nữ Maria", "M", "w", "T. Gioakim và Anna"],
    [7, 26, "anre-phu-yen", "Chân phước Anrê Phú Yên, thầy giảng, tử đạo", "NOTE", "r", "Cp. Anrê Phú Yên"],
    [7, 29, "macta", "Thánh Mácta", "M", "w", "T. Mácta", 0, 2020],
    [7, 29, "macta", "Thánh Mácta, Thánh Maria và Thánh Ladarô", "M", "w", "T. Mácta, Maria, Ladarô", 2021],
    [7, 30, "phero-kim-ngon", "Thánh Phêrô Kim Ngôn, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Phêrô Kim Ngôn"],
    [7, 31, "inhaxio-loyola", "Thánh Inhaxiô Loyola, linh mục", "M", "w", "T. Inhaxiô Loyola"],

    [8, 1, "anphongso", "Thánh Anphongsô Maria Liguori, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Anphongsô"],
    [8, 2, "eusebio", "Thánh Êusêbiô Vercelli, giám mục", "O", "w", "T. Êusêbiô"],
    [8, 2, "eymard", "Thánh Phêrô Julianô Eymard, linh mục", "O", "w", "T. Phêrô Eymard"],
    [8, 4, "vianney", "Thánh Gioan Maria Vianney, linh mục", "M", "w", "T. Gioan Maria Vianney"],
    [8, 5, "duc-ba-ca", "Cung hiến Đền thờ Đức Bà Cả", "O", "w", "Cung hiến Đền thờ Đức Bà"],
    [8, 6, "hien-dung", "Chúa Hiển Dung", "FL", "w", "Chúa Hiển Dung"],
    [8, 7, "xito-2", "Thánh Xíttô II, giáo hoàng, và các bạn, tử đạo", "O", "r", "T. Xíttô II và các bạn"],
    [8, 7, "cajetano", "Thánh Cajêtanô, linh mục", "O", "w", "T. Cajêtanô"],
    [8, 8, "daminh", "Thánh Đaminh, linh mục", "M", "w", "T. Đaminh"],
    [8, 9, "edith-stein", "Thánh Têrêsa Bênêđicta Thánh Giá, trinh nữ, tử đạo", "O", "r", "T. Têrêsa Bênêđicta"],
    [8, 10, "lorenso", "Thánh Lôrensô, phó tế, tử đạo", "F", "r", "Thánh Lôrensô"],
    [8, 11, "clara", "Thánh Clara, trinh nữ", "M", "w", "T. Clara"],
    [8, 12, "chantal", "Thánh Gioanna Phanxica de Chantal, nữ tu", "O", "w", "T. Gioanna de Chantal"],
    [8, 13, "pontiano-hippolyto", "Thánh Pontianô, giáo hoàng, và Thánh Hippôlytô, linh mục, tử đạo", "O", "r", "T. Pontianô và Hippôlytô"],
    [8, 14, "kolbe", "Thánh Maximilianô Maria Kolbe, linh mục, tử đạo", "M", "r", "T. Maximilianô Kolbe"],
    [8, 15, "len-troi", "Đức Maria Hồn Xác Lên Trời", "S", "w", "Đức Mẹ Lên Trời"],
    [8, 16, "stephano-hungari", "Thánh Stêphanô Hungari", "O", "w", "T. Stêphanô Hungari"],
    [8, 19, "gioan-eudes", "Thánh Gioan Euđê, linh mục", "O", "w", "T. Gioan Euđê"],
    [8, 20, "bernardo", "Thánh Bênađô, viện phụ, tiến sĩ Hội Thánh", "M", "w", "T. Bênađô"],
    [8, 21, "pio-10", "Thánh Piô X, giáo hoàng", "M", "w", "T. Piô X"],
    [8, 21, "dang-dinh-vien", "Thánh Giuse Đặng Đình Viên, linh mục, tử đạo – Bổn mạng Xứ đoàn", "LF", "r", "Bổn mạng Xứ đoàn"],
    [8, 22, "nu-vuong", "Đức Maria Nữ Vương", "M", "w", "Đức Maria Nữ Vương"],
    [8, 23, "rosa-lima", "Thánh Rôsa Lima, trinh nữ", "O", "w", "T. Rôsa Lima"],
    [8, 24, "bartolomeo", "Thánh Bartôlômêô, tông đồ", "F", "r", "Thánh Bartôlômêô"],
    [8, 25, "louis-phap", "Thánh Louis, vua nước Pháp", "O", "w", "T. Louis"],
    [8, 25, "calasanz", "Thánh Giuse Calasanz, linh mục", "O", "w", "T. Giuse Calasanz"],
    [8, 27, "monica", "Thánh Mônica", "M", "w", "T. Mônica"],
    [8, 28, "augustino", "Thánh Augustinô, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Augustinô"],
    [8, 29, "gioan-bi-tram", "Thánh Gioan Tẩy Giả bị trảm quyết", "M", "r", "T. Gioan Tẩy Giả bị trảm quyết"],

    [9, 3, "gregorio-ca", "Thánh Grêgôriô Cả, giáo hoàng, tiến sĩ Hội Thánh", "M", "w", "T. Grêgôriô Cả"],
    [9, 5, "teresa-calcutta", "Thánh Têrêsa Calcutta, trinh nữ", "O", "w", "T. Têrêsa Calcutta", 2025],
    [9, 8, "sinh-nhat-duc-me", "Sinh nhật Đức Trinh Nữ Maria", "F", "w", "Sinh nhật Đức Mẹ"],
    [9, 9, "phero-claver", "Thánh Phêrô Claver, linh mục", "O", "w", "T. Phêrô Claver"],
    [9, 12, "danh-duc-maria", "Danh rất thánh Đức Maria", "O", "w", "Danh Thánh Đức Maria"],
    [9, 13, "kim-khau", "Thánh Gioan Kim Khẩu, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Gioan Kim Khẩu"],
    [9, 14, "thanh-gia", "Suy tôn Thánh Giá", "FL", "r", "Suy tôn Thánh Giá"],
    [9, 15, "sau-bi", "Đức Mẹ Sầu Bi", "M", "w", "Đức Mẹ Sầu Bi"],
    [9, 16, "cornelio-cypriano", "Thánh Cornêliô, giáo hoàng, và Thánh Cyprianô, giám mục, tử đạo", "M", "r", "T. Cornêliô và Cyprianô"],
    [9, 17, "bellarmino", "Thánh Rôbertô Bellarminô, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Rôbertô Bellarminô"],
    [9, 17, "hildegard", "Thánh Hildegard Bingen, trinh nữ, tiến sĩ Hội Thánh", "O", "w", "T. Hildegard", 2021],
    [9, 19, "januario", "Thánh Januariô, giám mục, tử đạo", "O", "r", "T. Januariô"],
    [9, 20, "tu-dao-han-quoc", "Thánh Anrê Kim Têgon, linh mục, Thánh Phaolô Chung Hasang và các bạn, tử đạo", "M", "r", "Các Thánh tử đạo Hàn Quốc"],
    [9, 21, "mattheu", "Thánh Mátthêu, tông đồ, tác giả sách Tin Mừng", "F", "r", "Thánh Mátthêu"],
    [9, 23, "pio-pietrelcina", "Thánh Piô Pietrelcina, linh mục", "M", "w", "T. Piô Pietrelcina"],
    [9, 26, "cosma-damiano", "Thánh Cosma và Thánh Đamianô, tử đạo", "O", "r", "T. Cosma và Đamianô"],
    [9, 27, "vinhson-phaolo", "Thánh Vinhsơn Phaolô, linh mục", "M", "w", "T. Vinhsơn Phaolô"],
    [9, 28, "venceslao", "Thánh Venceslaô, tử đạo", "O", "r", "T. Venceslaô"],
    [9, 28, "lorenzo-ruiz", "Thánh Lôrensô Ruiz và các bạn, tử đạo", "O", "r", "T. Lôrensô Ruiz và các bạn"],
    [9, 29, "tong-lanh-thien-than", "Các Tổng lãnh Thiên thần Micae, Gabriel và Raphael", "F", "w", "Các Tổng lãnh Thiên thần"],
    [9, 30, "gieronimo", "Thánh Giêrônimô, linh mục, tiến sĩ Hội Thánh", "M", "w", "T. Giêrônimô"],

    [10, 1, "teresa-hai-dong", "Thánh Têrêsa Hài Đồng Giêsu, trinh nữ, tiến sĩ Hội Thánh", "M", "w", "T. Têrêsa Hài Đồng Giêsu"],
    [10, 2, "thien-than-ho-thu", "Các Thiên thần Hộ thủ", "M", "w", "Các Thiên thần Hộ thủ"],
    [10, 4, "phanxico-assisi", "Thánh Phanxicô Assisi", "M", "w", "T. Phanxicô Assisi"],
    [10, 5, "faustina", "Thánh Faustina Kowalska, trinh nữ", "O", "w", "T. Faustina", 2020],
    [10, 6, "bruno", "Thánh Brunô, linh mục", "O", "w", "T. Brunô"],
    [10, 7, "man-coi", "Đức Mẹ Mân Côi", "M", "w", "Đức Mẹ Mân Côi"],
    [10, 9, "dionysio", "Thánh Điônysiô, giám mục, và các bạn, tử đạo", "O", "r", "T. Điônysiô và các bạn"],
    [10, 9, "gioan-leonardi", "Thánh Gioan Lêônarđi, linh mục", "O", "w", "T. Gioan Lêônarđi"],
    [10, 9, "newman", "Thánh Gioan Henry Newman, linh mục, tiến sĩ Hội Thánh", "O", "w", "T. Gioan Henry Newman", 2026],
    [10, 11, "gioan-23", "Thánh Gioan XXIII, giáo hoàng", "O", "w", "T. Gioan XXIII", 2014],
    [10, 14, "callisto", "Thánh Callistô I, giáo hoàng, tử đạo", "O", "r", "T. Callistô I"],
    [10, 15, "teresa-avila", "Thánh Têrêsa Giêsu (Avila), trinh nữ, tiến sĩ Hội Thánh", "M", "w", "T. Têrêsa Avila"],
    [10, 16, "hedwige", "Thánh Hedwige, nữ tu", "O", "w", "T. Hedwige"],
    [10, 16, "alacoque", "Thánh Margarita Maria Alacoque, trinh nữ", "O", "w", "T. Margarita Maria Alacoque"],
    [10, 17, "inhaxio-antiokia", "Thánh Inhaxiô Antiôkia, giám mục, tử đạo", "M", "r", "T. Inhaxiô Antiôkia"],
    [10, 18, "luca", "Thánh Luca, tác giả sách Tin Mừng", "F", "r", "Thánh Luca"],
    [10, 19, "brebeuf-jogues", "Thánh Gioan Brêbeuf, Thánh Isaac Jogues, linh mục, và các bạn, tử đạo", "O", "r", "T. Gioan Brêbeuf và các bạn"],
    [10, 19, "phaolo-thanh-gia", "Thánh Phaolô Thánh Giá, linh mục", "O", "w", "T. Phaolô Thánh Giá"],
    [10, 22, "gioan-phaolo-2", "Thánh Gioan Phaolô II, giáo hoàng", "O", "w", "T. Gioan Phaolô II", 2014],
    [10, 23, "capistrano", "Thánh Gioan Capistranô, linh mục", "O", "w", "T. Gioan Capistranô"],
    [10, 24, "claret", "Thánh Antôn Maria Claret, giám mục", "O", "w", "T. Antôn Maria Claret"],
    [10, 28, "simon-giuda", "Thánh Simon và Thánh Giuđa, tông đồ", "F", "r", "T. Simon và Giuđa"],

    [11, 1, "cac-thanh", "Các Thánh Nam Nữ", "S", "w", "Các Thánh Nam Nữ"],
    [11, 2, "cau-hon", "Cầu cho các tín hữu đã qua đời", "SOULS", "v", "Cầu cho các tín hữu đã qua đời"],
    [11, 3, "martino-porres", "Thánh Martinô Porres, tu sĩ", "O", "w", "T. Martinô Porres"],
    [11, 4, "borromeo", "Thánh Carôlô Borrômêô, giám mục", "M", "w", "T. Carôlô Borrômêô"],
    [11, 9, "lateran", "Cung hiến Thánh đường Latêranô", "FL", "w", "Cung hiến Thánh đường Latêranô"],
    [11, 10, "leo-ca", "Thánh Lêô Cả, giáo hoàng, tiến sĩ Hội Thánh", "M", "w", "T. Lêô Cả"],
    [11, 11, "martino-tours", "Thánh Martinô Tours, giám mục", "M", "w", "T. Martinô Tours"],
    [11, 12, "giosaphat", "Thánh Giosaphát, giám mục, tử đạo", "M", "r", "T. Giosaphát"],
    [11, 15, "alberto", "Thánh Albertô Cả, giám mục, tiến sĩ Hội Thánh", "O", "w", "T. Albertô Cả"],
    [11, 16, "margarita-scotland", "Thánh Margarita Scotland", "O", "w", "T. Margarita Scotland"],
    [11, 16, "gertrude", "Thánh Gertruđê, trinh nữ", "O", "w", "T. Gertruđê"],
    [11, 17, "elisabet-hungari", "Thánh Êlisabét Hungari, nữ tu", "M", "w", "T. Êlisabét Hungari"],
    [11, 18, "cung-hien-phero-phaolo", "Cung hiến Thánh đường Thánh Phêrô và Thánh đường Thánh Phaolô, tông đồ", "O", "w", "Cung hiến TĐ Phêrô và Phaolô"],
    [11, 21, "dang-minh", "Đức Mẹ dâng mình trong Đền thờ", "M", "w", "Đức Mẹ dâng mình"],
    [11, 22, "cecilia", "Thánh Cêcilia, trinh nữ, tử đạo", "M", "r", "T. Cêcilia"],
    [11, 23, "clemente", "Thánh Clêmentê I, giáo hoàng, tử đạo", "O", "r", "T. Clêmentê I"],
    [11, 23, "columbano", "Thánh Côlumbanô, viện phụ", "O", "w", "T. Côlumbanô"],
    [11, 24, "tu-dao-vn", "Các Thánh Tử Đạo Việt Nam (Thánh Anrê Dũng Lạc, linh mục, và các bạn, tử đạo)", "SP", "r", "Các Thánh Tử Đạo VN"],
    [11, 25, "catarina-alexandria", "Thánh Catarina Alexanđria, trinh nữ, tử đạo", "O", "r", "T. Catarina Alexanđria"],
    [11, 30, "anre", "Thánh Anrê, tông đồ", "F", "r", "Thánh Anrê"],

    [12, 3, "xavie", "Thánh Phanxicô Xaviê, linh mục", "M", "w", "T. Phanxicô Xaviê"],
    [12, 4, "damasceno", "Thánh Gioan Đamascênô, linh mục, tiến sĩ Hội Thánh", "O", "w", "T. Gioan Đamascênô"],
    [12, 6, "nicola", "Thánh Nicôla, giám mục", "O", "w", "T. Nicôla"],
    [12, 7, "ambrosio", "Thánh Ambrôsiô, giám mục, tiến sĩ Hội Thánh", "M", "w", "T. Ambrôsiô"],
    [12, 8, "vo-nhiem", "Đức Maria Vô Nhiễm Nguyên Tội", "S", "w", "Đức Mẹ Vô Nhiễm"],
    [12, 9, "juan-diego", "Thánh Gioan Điđacô Cuauhtlatoatzin", "O", "w", "T. Gioan Điđacô"],
    [12, 10, "loreto", "Đức Mẹ Loretô", "O", "w", "Đức Mẹ Loretô", 2019],
    [12, 11, "damaso", "Thánh Đamasô I, giáo hoàng", "O", "w", "T. Đamasô I"],
    [12, 12, "guadalupe", "Đức Mẹ Guađalupê", "O", "w", "Đức Mẹ Guađalupê"],
    [12, 13, "lucia", "Thánh Luxia, trinh nữ, tử đạo", "M", "r", "T. Luxia"],
    [12, 14, "gioan-thanh-gia", "Thánh Gioan Thánh Giá, linh mục, tiến sĩ Hội Thánh", "M", "w", "T. Gioan Thánh Giá"],
    [12, 21, "canisio", "Thánh Phêrô Canisiô, linh mục, tiến sĩ Hội Thánh", "O", "w", "T. Phêrô Canisiô"],
    [12, 23, "gioan-kety", "Thánh Gioan Kêty, linh mục", "O", "w", "T. Gioan Kêty"],
    [12, 26, "stephano", "Thánh Stêphanô, tử đạo tiên khởi", "F", "r", "Thánh Stêphanô"],
    [12, 27, "gioan-tong-do", "Thánh Gioan, tông đồ, tác giả sách Tin Mừng", "F", "w", "Thánh Gioan Tông đồ"],
    [12, 28, "anh-hai", "Các Thánh Anh Hài, tử đạo", "F", "r", "Các Thánh Anh Hài"],
    [12, 29, "becket", "Thánh Tôma Becket, giám mục, tử đạo", "O", "r", "T. Tôma Becket"],
    [12, 31, "sylvestro", "Thánh Sylvestrô I, giáo hoàng", "O", "w", "T. Sylvestrô I"]
  ];
  var RK = {
    S: { rank: "solemnity", prec: 3 }, SP: { rank: "solemnity", prec: 4 }, SOULS: { rank: "solemnity", prec: 3, rankName: "Lễ Cầu hồn" },
    FL: { rank: "feast", prec: 5 }, F: { rank: "feast", prec: 7 }, LF: { rank: "feast", prec: 8, rankName: "Lễ kính – Bổn mạng Xứ đoàn", local: true },
    M: { rank: "memorial", prec: 10 }, O: { rank: "optional", prec: 12 }, NOTE: { rank: "commemoration", prec: 99, rankName: "Kính nhớ tại Việt Nam" }
  };
  function mkS(s) {
    var r = RK[s[4]];
    return { id: s[2], name: s[3], rank: r.rank, prec: r.prec, rankName: r.rankName || null, color: CC[s[5]], short: s[6], kind: "sanctoral", local: !!r.local, code: s[4] };
  }
  var MMC = { id: "me-hoi-thanh", name: "Đức Maria, Mẹ Hội Thánh", rank: "memorial", prec: 10, color: "white", short: "Đức Maria, Mẹ Hội Thánh", kind: "sanctoral", code: "M" };
  var IHM = { id: "trai-tim-duc-me", name: "Trái Tim Vô Nhiễm Đức Mẹ", rank: "memorial", prec: 10, color: "white", short: "Trái Tim Vô Nhiễm Đức Mẹ", kind: "sanctoral", code: "M" };
  var BVM_SAT = { id: "duc-me-thu-bay", name: "Lễ Đức Mẹ ngày thứ Bảy", rank: "optional", prec: 12.5, color: "white", short: "Đức Mẹ ngày thứ Bảy", kind: "sanctoral", code: "O" };
  var TET = [
    { id: "tet-giao-thua", name: "Giao thừa – Thánh lễ tạ ơn cuối năm và đón năm mới", short: "Giao thừa", prec: 8.9 },
    { id: "tet-mong-1", name: "Mồng Một Tết – Cầu bình an cho năm mới", short: "Mồng Một Tết", prec: 5.5 },
    { id: "tet-mong-2", name: "Mồng Hai Tết – Kính nhớ Tổ tiên và Ông bà Cha mẹ", short: "Mồng Hai Tết", prec: 5.5 },
    { id: "tet-mong-3", name: "Mồng Ba Tết – Thánh hóa công ăn việc làm", short: "Mồng Ba Tết", prec: 5.5 }
  ];

  /* ---------------- 6. Mùa Phụng vụ (phần riêng mùa) ---------------- */
  var YD = {};
  function yearData(Y) {
    if (YD[Y]) return YD[Y];
    var E = easterJd(Y), xmas = jdn(Y, 12, 25), w = wd(xmas), adv = xmas - (w === 0 ? 7 : w) - 21,
      j2 = jdn(Y, 1, 2), epi = j2 + ((7 - wd(j2)) % 7), bap = epi >= jdn(Y, 1, 7) ? epi + 1 : epi + 7, hf = 0, k;
    for (k = 26; k <= 31; k++) if (wd(jdn(Y, 12, k)) === 0) hf = jdn(Y, 12, k);
    if (!hf) hf = jdn(Y, 12, 30);
    var D = {
      Y: Y, E: E, ash: E - 46, lent1: E - 42, palm: E - 7, thu: E - 3, fri: E - 2, sat: E - 1, mercy: E + 7,
      asc: E + 42, ascThu: E + 39, pent: E + 49, mmc: E + 50, trin: E + 56, corpus: E + 63, sacred: E + 68, ihm: E + 69,
      adv: adv, xmas: xmas, ctk: adv - 7, epi: epi, bap: bap, hf: hf, sun1: bap - wd(bap),
      tet: lunar2solarJd(1, 1, Y, 0)
    };
    YD[Y] = D;
    return D;
  }
  function T0(o) { o.kind = "temporal"; return o; }
  function temporal(jd) {
    var p = fromJdn(jd), D = yearData(p.y), w = wd(jd), wk, n;
    if (jd >= D.adv && jd < D.xmas) {
      wk = FL((jd - D.adv) / 7) + 1;
      if (w === 0) return T0({ id: "cn-vong-" + wk, season: "advent", week: wk, dayName: "Chúa nhật " + ROMAN[wk] + " Mùa Vọng", name: "Chúa nhật " + ROMAN[wk] + " Mùa Vọng", rank: "sunday", prec: 2, color: wk === 3 ? "rose" : "violet", short: "CN " + ROMAN[wk] + " Mùa Vọng" });
      return T0({ id: "vong", season: "advent", week: wk, dayName: WDN[w] + " tuần " + ROMAN[wk] + " Mùa Vọng", name: WDN[w] + " tuần " + ROMAN[wk] + " Mùa Vọng", rank: "weekday", prec: p.m === 12 && p.d >= 17 ? 9 : 13, color: "violet", short: "" });
    }
    if (jd >= D.xmas) {
      if (jd === D.xmas) return T0({ id: "giang-sinh", season: "christmas", week: null, dayName: "Lễ Chúa Giáng Sinh", name: "Chúa Giáng Sinh", rank: "solemnity", prec: 2, color: "white", short: "Giáng Sinh" });
      n = p.d - 24;
      if (jd === D.hf) return T0({ id: "thanh-gia-that", season: "christmas", week: null, dayName: (w === 0 ? "Chúa nhật" : "Ngày thứ " + ORD[n]) + " trong Tuần Bát Nhật Giáng Sinh", name: "Thánh Gia Thất: Chúa Giêsu, Đức Maria và Thánh Giuse", rank: "feast", prec: 5, color: "white", short: "Thánh Gia Thất" });
      return T0({ id: "bat-nhat-giang-sinh", season: "christmas", week: null, dayName: "Ngày thứ " + ORD[n] + " trong Tuần Bát Nhật Giáng Sinh", name: "Ngày thứ " + ORD[n] + " trong Tuần Bát Nhật Giáng Sinh", rank: "weekday", rankName: "Tuần Bát Nhật Giáng Sinh", prec: 9, color: "white", short: "" });
    }
    if (jd <= D.bap) {
      if (p.m === 1 && p.d === 1) return T0({ id: "me-thien-chua", season: "christmas", week: null, dayName: "Ngày Bát Nhật lễ Giáng Sinh", name: "Đức Maria, Mẹ Thiên Chúa", rank: "solemnity", prec: 3, color: "white", short: "Đức Maria, Mẹ Thiên Chúa" });
      if (jd < D.epi) return T0({ id: "giang-sinh-ngay-thuong", season: "christmas", week: null, dayName: WDN[w] + ", ngày " + p.d + " tháng Giêng – Mùa Giáng Sinh", name: "Ngày " + p.d + " tháng Giêng – Mùa Giáng Sinh", rank: "weekday", prec: 13, color: "white", short: "" });
      if (jd === D.epi) return T0({ id: "hien-linh", season: "christmas", week: null, dayName: "Chúa nhật Lễ Hiển Linh", name: "Chúa Hiển Linh", rank: "solemnity", prec: 2, color: "white", short: "Chúa Hiển Linh" });
      if (jd === D.bap) return T0({ id: "chiu-phep-rua", season: "christmas", week: null, dayName: WDN[w] + " sau lễ Hiển Linh", name: "Chúa Giêsu chịu Phép Rửa", rank: "feast", prec: 5, color: "white", short: "Chúa chịu Phép Rửa" });
      return T0({ id: "sau-hien-linh", season: "christmas", week: null, dayName: WDN[w] + " sau lễ Hiển Linh", name: WDN[w] + " sau lễ Hiển Linh", rank: "weekday", prec: 13, color: "white", short: "" });
    }
    if (jd < D.ash) {
      wk = FL((jd - D.sun1) / 7) + 1;
      return ordinary(w, wk);
    }
    if (jd < D.palm) {
      if (jd === D.ash) return T0({ id: "le-tro", season: "lent", week: null, dayName: "Thứ Tư Lễ Tro", name: "Thứ Tư Lễ Tro", rank: "privileged", rankName: "Khởi đầu Mùa Chay", prec: 2, color: "violet", short: "Lễ Tro" });
      if (jd < D.lent1) return T0({ id: "sau-le-tro", season: "lent", week: null, dayName: WDN[w] + " sau Lễ Tro", name: WDN[w] + " sau Lễ Tro", rank: "weekday", prec: 9, color: "violet", short: "" });
      wk = FL((jd - D.lent1) / 7) + 1;
      if (w === 0) return T0({ id: "cn-chay-" + wk, season: "lent", week: wk, dayName: "Chúa nhật " + ROMAN[wk] + " Mùa Chay", name: "Chúa nhật " + ROMAN[wk] + " Mùa Chay", rank: "sunday", prec: 2, color: wk === 4 ? "rose" : "violet", short: "CN " + ROMAN[wk] + " Mùa Chay" });
      return T0({ id: "chay", season: "lent", week: wk, dayName: WDN[w] + " tuần " + ROMAN[wk] + " Mùa Chay", name: WDN[w] + " tuần " + ROMAN[wk] + " Mùa Chay", rank: "weekday", prec: 9, color: "violet", short: "" });
    }
    if (jd < D.thu) {
      if (jd === D.palm) return T0({ id: "le-la", season: "lent", week: null, dayName: "Chúa nhật Lễ Lá", name: "Chúa nhật Lễ Lá – Tưởng niệm Chúa Giêsu vào thành Giêrusalem", rank: "sunday", prec: 2, color: "red", short: "Chúa nhật Lễ Lá" });
      return T0({ id: "tuan-thanh", season: "lent", week: null, dayName: WDN[w] + " Tuần Thánh", name: WDN[w] + " Tuần Thánh", rank: "privileged", rankName: "Tuần Thánh", prec: 2, color: "violet", short: WDN[w] + " Tuần Thánh" });
    }
    if (jd < D.E) {
      if (jd === D.thu) return T0({ id: "tiec-ly", season: "triduum", week: null, dayName: "Thứ Năm Tuần Thánh", name: "Thứ Năm Tuần Thánh – Thánh lễ Tiệc Ly", rank: "triduum", prec: 1, color: "white", short: "Thứ Năm Tuần Thánh" });
      if (jd === D.fri) return T0({ id: "thuong-kho", season: "triduum", week: null, dayName: "Thứ Sáu Tuần Thánh", name: "Thứ Sáu Tuần Thánh – Tưởng niệm cuộc Thương Khó của Chúa", rank: "triduum", prec: 1, color: "red", short: "Thứ Sáu Tuần Thánh" });
      return T0({ id: "canh-thuc", season: "triduum", week: null, dayName: "Thứ Bảy Tuần Thánh", name: "Thứ Bảy Tuần Thánh – Đêm Canh thức Vượt Qua", rank: "triduum", prec: 1, color: "white", short: "Thứ Bảy Tuần Thánh" });
    }
    if (jd <= D.pent) {
      n = jd - D.E;
      if (n === 0) return T0({ id: "phuc-sinh", season: "easter", week: 1, dayName: "Chúa nhật Phục Sinh", name: "Đại lễ Chúa Phục Sinh", rank: "solemnity", prec: 1, color: "white", short: "Phục Sinh" });
      if (n < 7) return T0({ id: "bat-nhat-phuc-sinh", season: "easter", week: 1, dayName: WDN[w] + " trong Tuần Bát Nhật Phục Sinh", name: WDN[w] + " trong Tuần Bát Nhật Phục Sinh", rank: "solemnity", rankName: "Lễ trọng (Tuần Bát Nhật Phục Sinh)", prec: 2, color: "white", short: "Bát nhật Phục Sinh" });
      if (jd === D.pent) return T0({ id: "hien-xuong", season: "easter", week: null, dayName: "Chúa nhật Chúa Thánh Thần Hiện Xuống", name: "Chúa Thánh Thần Hiện Xuống", rank: "solemnity", prec: 2, color: "red", short: "Chúa Thánh Thần Hiện Xuống" });
      wk = FL(n / 7) + 1;
      if (jd === D.asc) return T0({ id: "thang-thien", season: "easter", week: 7, dayName: "Chúa nhật VII Phục Sinh", name: "Chúa Thăng Thiên", rank: "solemnity", prec: 2, color: "white", short: "Chúa Thăng Thiên" });
      if (w === 0) return T0({ id: wk === 2 ? "long-thuong-xot" : "cn-phuc-sinh-" + wk, season: "easter", week: wk, dayName: "Chúa nhật " + ROMAN[wk] + " Phục Sinh", name: "Chúa nhật " + ROMAN[wk] + " Phục Sinh" + (wk === 2 ? " – Chúa nhật Lòng Chúa Thương Xót" : wk === 4 ? " – Chúa Chiên Lành" : ""), rank: "sunday", prec: 2, color: "white", short: "CN " + ROMAN[wk] + " Phục Sinh" });
      return T0({ id: "phuc-sinh-ngay-thuong", season: "easter", week: wk, dayName: WDN[w] + " tuần " + ROMAN[wk] + " Phục Sinh", name: WDN[w] + " tuần " + ROMAN[wk] + " Phục Sinh", rank: "weekday", prec: 13, color: "white", short: "" });
    }
    wk = 34 - FL((D.adv - 1 - jd) / 7);
    if (jd === D.trin) return T0({ id: "ba-ngoi", season: "ordinary", week: wk, dayName: "Chúa nhật Chúa Ba Ngôi", name: "Chúa Ba Ngôi Cực Thánh", rank: "solemnity", prec: 3, color: "white", short: "Chúa Ba Ngôi" });
    if (jd === D.corpus) return T0({ id: "minh-mau-thanh", season: "ordinary", week: wk, dayName: "Chúa nhật Mình Máu Thánh Chúa", name: "Mình và Máu Thánh Chúa Kitô", rank: "solemnity", prec: 3, color: "white", short: "Mình Máu Thánh Chúa" });
    if (jd === D.sacred) return T0({ id: "thanh-tam", season: "ordinary", week: wk, dayName: WDN[w] + " tuần " + ROMAN[wk] + " Thường niên", name: "Thánh Tâm Chúa Giêsu", rank: "solemnity", prec: 3, color: "white", short: "Thánh Tâm Chúa Giêsu" });
    if (jd === D.ctk) return T0({ id: "kito-vua", season: "ordinary", week: 34, dayName: "Chúa nhật XXXIV Thường niên", name: "Chúa Giêsu Kitô, Vua Vũ Trụ", rank: "solemnity", prec: 3, color: "white", short: "Chúa Kitô Vua" });
    return ordinary(w, wk);
  }
  function ordinary(w, wk) {
    if (w === 0) return T0({ id: "cn-thuong-nien-" + wk, season: "ordinary", week: wk, dayName: "Chúa nhật " + ROMAN[wk] + " Thường niên", name: "Chúa nhật " + ROMAN[wk] + " Thường niên", rank: "sunday", prec: 6, color: "green", short: "CN " + ROMAN[wk] + " Thường niên" });
    return T0({ id: "thuong-nien", season: "ordinary", week: wk, dayName: WDN[w] + " tuần " + ROMAN[wk] + " Thường niên", name: WDN[w] + " tuần " + ROMAN[wk] + " Thường niên", rank: "weekday", prec: 13, color: "green", short: "" });
  }

  /* ---------------- 7. Xếp lịch cả năm: dời lễ, bỏ lễ, kính nhớ ---------------- */
  var BUILT = {};
  function buildYear(Y) {
    if (BUILT[Y]) return BUILT[Y];
    var D = yearData(Y), start = jdn(Y, 1, 1), end = jdn(Y, 12, 31), cand = {}, notes = {}, i, jd, T;
    function add(j, c) { (cand[j] = cand[j] || []).push(c); }
    function note(j, s) { (notes[j] = notes[j] || []).push(s); }
    for (i = 0; i < SANCTORAL.length; i++) {
      var s = SANCTORAL[i];
      if (s[7] && Y < s[7]) continue;
      if (s[8] && Y > s[8]) continue;
      add(jdn(Y, s[0], s[1]), mkS(s));
    }
    if (Y >= 2018) add(D.mmc, copy(MMC));
    add(D.ihm, copy(IHM));
    /* Tết Nguyên Đán (âm lịch) */
    for (i = 0; i < 4; i++) {
      var t = copy(TET[i]);
      t.rank = "tet"; t.color = "white"; t.kind = "tet";
      add(D.tet - 1 + i, t);
    }
    /* Đặc ân Tòa Thánh (Bộ Phụng tự, 26/11/1998): Thứ Tư Lễ Tro trùng mồng 1–3 Tết thì dời nghi thức Lễ Tro sang mồng 4 */
    if (D.ash >= D.tet && D.ash <= D.tet + 2) {
      var cs = cand[D.ash];
      for (i = 0; i < cs.length; i++) if (cs[i].kind === "tet") { cs[i].prec = 1.5; cs[i].indult = true; }
      add(D.tet + 3, { id: "le-tro-doi", name: "Nghi thức Lễ Tro (dời từ Thứ Tư " + dm(D.ash) + " theo đặc ân cho Giáo hội Việt Nam)", short: "Lễ Tro (dời)", rank: "privileged", rankName: "Khởi đầu Mùa Chay", prec: 1.6, color: "violet", kind: "temporal" });
      note(D.ash, "Thứ Tư Lễ Tro trùng Tết: theo đặc ân Tòa Thánh ban cho Việt Nam, nghi thức làm phép và xức tro, giữ chay và kiêng thịt được dời sang " + WDN[wd(D.tet + 3)] + " " + dm(D.tet + 3) + " (mồng Bốn Tết). Hôm nay cử hành Thánh lễ Tết.");
    }
    /* Lượt 1: dời các lễ trọng bị ngăn trở */
    function occupied(j) {
      if (temporal(j).prec <= 8) return true;
      var l = cand[j] || [], q;
      for (q = 0; q < l.length; q++) if (l[q].prec <= 8 && l[q].kind !== "tet" && !l[q].movedTo) return true;
      return false;
    }
    for (jd = start; jd <= end; jd++) {
      var list = cand[jd];
      if (!list) continue;
      T = temporal(jd);
      for (i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.rank !== "solemnity" || c.transferred || c.external) continue;
        var blocked = T.prec <= c.prec, q;
        for (q = 0; q < list.length; q++) if (list[q] !== c && list[q].prec < c.prec && !list[q].movedTo) blocked = true;
        if (!blocked) continue;
        var target;
        if (c.id === "giuse" && jd >= D.palm && jd <= D.E) target = D.palm - 1;
        else if (c.id === "truyen-tin" && jd >= D.palm && jd <= D.E + 7) target = D.E + 8;
        else if (c.id === "gioan-tay-gia" && jd === D.sacred) target = jd - 1;
        else { target = jd + 1; while (occupied(target)) target++; }
        c.movedTo = target;
        var mv = copy(c);
        delete mv.movedTo;
        mv.transferred = true; mv.from = jd;
        add(target, mv);
        note(jd, c.name + ": năm nay dời sang " + WDN[wd(target)] + " " + dm(target) + ".");
        if (c.id === "tu-dao-vn" && T.id === "kito-vua") {
          /* Việt Nam 2024: 24/11 trùng lễ Chúa Kitô Vua -> mừng trọng thể vào Chúa nhật trước (17/11), lễ trọng dời sang Thứ Hai 25/11 */
          var ex = copy(c);
          delete ex.movedTo;
          ex.external = true; ex.prec = 5.9; ex.rankName = "Lễ trọng (mừng trọng thể)";
          ex.name = "Các Thánh Tử Đạo Việt Nam (mừng trọng thể)";
          add(jd - 7, ex);
          note(jd, "Năm nay Giáo hội Việt Nam mừng trọng thể Các Thánh Tử Đạo Việt Nam vào Chúa nhật " + dm(jd - 7) + "; lễ trọng được cử hành Thứ Hai " + dm(target) + ".");
        }
      }
    }
    var out = { D: D, cand: cand, notes: notes };
    BUILT[Y] = out;
    return out;
  }

  function cel(c, extra) {
    var col = COLORS[c.color] || COLORS.white, o = {
      id: c.id, name: c.name, rank: c.rank, rankName: c.rankName || RANKNAME[c.rank] || "", color: c.color,
      colorHex: col.hex, colorName: col.name, short: c.short || c.name, kind: c.kind, bio: BIO[c.id] || null
    };
    if (c.local) o.local = true;
    if (c.transferred) { o.transferred = true; o.note = "Dời từ ngày " + dm(c.from); }
    if (c.external) o.note = "Mừng trọng thể vào Chúa nhật trước lễ Chúa Kitô Vua";
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }

  function resolveDay(jd) {
    var p = fromJdn(jd), B = buildYear(p.y), D = B.D, T = temporal(jd), w = wd(jd), list = [], i, c;
    var raw = B.cand[jd] || [];
    for (i = 0; i < raw.length; i++) if (!raw[i].movedTo) list.push(raw[i]);
    /* sắp theo thứ tự ưu tiên; ngày phụng vụ (phần riêng mùa) thắng khi bằng bậc */
    var all = [T].concat(list).sort(function (a, b) { return a.prec - b.prec || (a === T ? -1 : b === T ? 1 : 0); });
    var win = all[0], cels = [], omitted = [], seconds = [];
    /* hai lễ nhớ bắt buộc trùng nhau */
    var mems = [];
    for (i = 0; i < list.length; i++) if (list[i].prec === 10) mems.push(list[i]);
    if (mems.length > 1 && win.prec === 10) {
      var hasMMC = false;
      for (i = 0; i < mems.length; i++) if (mems[i].id === "me-hoi-thanh") hasMMC = true;
      if (hasMMC) { // Đức Maria Mẹ Hội Thánh được ưu tiên (Bộ Phụng tự, 24/3/2018)
        for (i = 0; i < mems.length; i++) if (mems[i].id !== "me-hoi-thanh") mems[i] = copy(mems[i]), mems[i].prec = 98, mems[i].dropped = true;
      } else { // vd. Trái Tim Vô Nhiễm Đức Mẹ trùng lễ nhớ khác: cả hai thành tùy ý
        for (i = 0; i < mems.length; i++) { mems[i] = copy(mems[i]); mems[i].prec = 12; mems[i].rank = "optional"; mems[i].rankName = "Lễ nhớ (năm nay tùy ý)"; }
      }
      list = [];
      for (i = 0; i < raw.length; i++) if (!raw[i].movedTo && raw[i].prec !== 10) list.push(raw[i]);
      list = list.concat(mems);
      all = [T].concat(list).sort(function (a, b) { return a.prec - b.prec || (a === T ? -1 : b === T ? 1 : 0); });
      win = all[0];
    }
    var tetWin = win.kind === "tet";
    cels.push(cel(win));
    for (i = 1; i < all.length; i++) {
      c = all[i];
      if (c === T) continue;
      if (c.dropped) { omitted.push(cel(c, { reason: "Nhường cho lễ nhớ Đức Maria, Mẹ Hội Thánh" })); continue; }
      if (c.kind === "tet" || c.code === "NOTE" || c.local) { seconds.push(cel(c)); continue; }
      if (win.local && c.prec >= 10 && c.prec < 13) { seconds.push(cel(c, { rankName: RANKNAME[c.rank] + " (theo lịch chung)" })); continue; }
      if (c.prec >= 10 && c.prec < 13) {
        if (win === T && T.prec === 9 || tetWin || (win.prec === 9)) {
          seconds.push(cel(c, { rank: "commemoration", rankName: "Kính nhớ (lễ nhớ thành tùy ý)" }));
        } else if (win.prec >= 12 && c.prec >= 12) {
          seconds.push(cel(c)); // nhiều lễ nhớ tùy ý: chọn một
        } else if (win.prec >= 10 && c.prec >= 12) {
          omitted.push(cel(c, { reason: "Trùng lễ nhớ bắt buộc" }));
        } else {
          omitted.push(cel(c, { reason: "Năm nay không cử hành vì trùng " + (win.rank === "sunday" ? "Chúa nhật" : "ngày lễ cao hơn") }));
        }
        continue;
      }
      if (c.prec < 10) omitted.push(cel(c, { reason: "Năm nay không cử hành vì trùng " + (win.rank === "sunday" ? "Chúa nhật" : "ngày lễ cao hơn") }));
    }
    /* Lễ Đức Mẹ ngày thứ Bảy: thứ Bảy Mùa Thường Niên không có lễ nhớ bắt buộc */
    if (w === 6 && T.season === "ordinary" && win.prec >= 12 && !mems.length) seconds.push(cel(BVM_SAT));
    /* Ngày thường vẫn là lựa chọn khi chỉ có lễ nhớ tùy ý */
    if (win !== T && win.prec >= 12) seconds.push(cel(T, { rank: "weekday", rankName: "Ngày thường (có thể chọn)" }));
    cels = cels.concat(seconds);
    return { jd: jd, T: T, win: win, cels: cels, omitted: omitted, D: D, notes: B.notes[jd] || [] };
  }

  /* ---------------- 8. Ngày đặc biệt ---------------- */
  function specials(R) {
    var jd = R.jd, p = fromJdn(jd), D = R.D, Y = p.y, w = wd(jd), s = [], md = p.m * 100 + p.d, i, ids = {};
    for (i = 0; i < R.cels.length; i++) ids[R.cels[i].id] = R.cels[i];
    var litY = jd >= D.adv ? Y + 1 : Y, cyc = ["C", "A", "B"][litY % 3];
    if (p.d === 1) {
      var mon = { 3: "Tháng Ba – tháng kính Thánh Giuse", 5: "Tháng Năm – tháng Hoa kính Đức Mẹ", 6: "Tháng Sáu – tháng kính Thánh Tâm Chúa Giêsu", 10: "Tháng Mười – tháng Mân Côi", 11: "Tháng Mười Một – tháng cầu cho các linh hồn" }[p.m];
      if (mon) s.push(mon);
    }
    if (md === 101) s.push("Ngày Thế giới Hòa bình");
    if (md === 118) s.push("Khai mạc Tuần cầu nguyện cho sự hiệp nhất các Kitô hữu (18–25/1)");
    if (md === 125) s.push("Bế mạc Tuần cầu nguyện cho sự hiệp nhất các Kitô hữu");
    if (md === 202) s.push("Ngày Thế giới Đời sống Thánh hiến");
    if (md === 211) s.push("Ngày Thế giới Bệnh nhân");
    if (md === 901 && Y >= 2015) s.push("Ngày Thế giới cầu nguyện cho việc chăm sóc thụ tạo");
    if (md === 427 && Y >= 2015) s.push("Kỷ niệm cung hiến thánh đường Đền Thánh Bác Trạch (27/4/2014)");
    if (md === 726) s.push("Ngày Giáo lý viên Việt Nam (lễ Chân phước Anrê Phú Yên)");
    if (Y >= 2020 && jd === D.sun1 + 14) s.push("Chúa nhật Lời Chúa");
    if (jd === D.tet) s.push("Tết Nguyên Đán " + lunarInfo(jd).yearName);
    if (jd === D.mercy) s.push("Lễ Bổn mạng Đền Thánh kính Lòng Chúa Thương Xót Bác Trạch");
    if (jd === D.E + 21) s.push("Ngày Thế giới cầu nguyện cho ơn thiên triệu");
    if (jd === D.asc) s.push("Ngày Thế giới Truyền thông Xã hội");
    if (jd === D.pent) s.push("Kết thúc Mùa Phục Sinh");
    if (jd === D.sacred) s.push("Ngày Thế giới cầu nguyện cho sự thánh hóa các linh mục");
    if (jd === D.bap) s.push("Kết thúc Mùa Giáng Sinh");
    if (jd === D.thu) s.push("Tưởng niệm Chúa Giêsu lập Bí tích Thánh Thể và Chức Linh mục");
    if (Y >= 2021 && p.m === 7 && w === 0 && p.d >= 22 && p.d <= 28) s.push("Ngày Thế giới Ông bà và Người cao tuổi");
    if (Y >= 2019 && p.m === 9 && w === 0 && p.d >= 24) s.push("Ngày Thế giới Di dân và Tị nạn");
    if (p.m === 10 && w === 0 && p.d >= 18 && p.d <= 24) s.push("Chúa nhật Truyền giáo – Ngày Thế giới Truyền giáo");
    if (Y >= 2017 && jd === D.ctk - 7) s.push("Ngày Thế giới Người nghèo");
    if (jd === D.ctk) { s.push("Bổn mạng Phong trào Thiếu Nhi Thánh Thể Việt Nam"); if (Y >= 2021) s.push("Ngày Giới trẻ Thế giới cấp giáo phận"); }
    if (jd === D.adv) s.push("Bắt đầu năm Phụng vụ mới – Chúa nhật năm " + cyc + ", ngày thường năm " + (litY % 2 ? "I" : "II"));
    if (jd === D.adv + 14) s.push("Chúa nhật Gaudete (“Hãy vui lên”) – có thể dùng màu hồng");
    if (jd === D.E - 21) s.push("Chúa nhật Laetare (“Hãy vui lên”) – có thể dùng màu hồng");
    if ((jd === D.ash && R.win.id === "le-tro") || ids["le-tro-doi"] || jd === D.fri) s.push("Ngày giữ chay và kiêng thịt");
    if (md === 1225 || md === 815 || md === 1101 || jd === D.asc) s.push("Lễ buộc");
    if (ids.giuse) s.push("Thánh Giuse – Bổn mạng Giáo hội Việt Nam");
    if (ids["tu-dao-vn"]) s.push("Bổn mạng Giáo hội Việt Nam");
    if (ids["dang-dinh-vien"] && R.win.id !== "dang-dinh-vien") s.push("Xứ đoàn mừng Bổn mạng Thánh Giuse Đặng Đình Viên");
    for (i = 0; i < R.notes.length; i++) s.push(R.notes[i]);
    return s;
  }

  /* ---------------- 9. Bài đọc ---------------- */
  var READ_FROM = jdn(2021, 6, 1); // Vatican News tiếng Việt có lưu trữ theo ngày từ khoảng 2021
  function readingsUrl(jd) {
    if (jd < READ_FROM || jd > toJd(new Date()) + 20) return null;
    var p = fromJdn(jd);
    return "https://www.vaticannews.va/vi/loi-chua-hang-ngay/" + p.y + "/" + pad(p.m) + "/" + pad(p.d) + ".html";
  }
  var READ_ID = {
    "le-tro": { r1: "Ge 2,12-18", ps: "Tv 50", r2: "2 Cr 5,20 – 6,2", gospel: "Mt 6,1-6.16-18" },
    "le-tro-doi": { r1: "Ge 2,12-18", ps: "Tv 50", r2: "2 Cr 5,20 – 6,2", gospel: "Mt 6,1-6.16-18" },
    "tiec-ly": { r1: "Xh 12,1-8.11-14", ps: "Tv 115", r2: "1 Cr 11,23-26", gospel: "Ga 13,1-15" },
    "thuong-kho": { r1: "Is 52,13 – 53,12", ps: "Tv 30", r2: "Dt 4,14-16; 5,7-9", gospel: "Ga 18,1 – 19,42" },
    "phuc-sinh": { r1: "Cv 10,34a.37-43", ps: "Tv 117", r2: "Cl 3,1-4 (hoặc 1 Cr 5,6b-8)", gospel: "Ga 20,1-9", note: "Thánh lễ ban ngày" },
    "me-thien-chua": { r1: "Ds 6,22-27", ps: "Tv 66", r2: "Gl 4,4-7", gospel: "Lc 2,16-21" },
    "hien-linh": { r1: "Is 60,1-6", ps: "Tv 71", r2: "Ep 3,2-3a.5-6", gospel: "Mt 2,1-12" },
    "dang-chua": { r1: "Ml 3,1-4", ps: "Tv 23", r2: "Dt 2,14-18", gospel: "Lc 2,22-40" },
    "giuse": { r1: "2 Sm 7,4-5a.12-14a.16", ps: "Tv 88", r2: "Rm 4,13.16-18.22", gospel: "Mt 1,16.18-21.24a (hoặc Lc 2,41-51a)" },
    "truyen-tin": { r1: "Is 7,10-14; 8,10", ps: "Tv 39", r2: "Dt 10,4-10", gospel: "Lc 1,26-38" },
    "gioan-tay-gia": { r1: "Is 49,1-6", ps: "Tv 138", r2: "Cv 13,22-26", gospel: "Lc 1,57-66.80", note: "Thánh lễ ban ngày" },
    "phero-phaolo": { r1: "Cv 12,1-11", ps: "Tv 33", r2: "2 Tm 4,6-8.17-18", gospel: "Mt 16,13-19", note: "Thánh lễ ban ngày" },
    "len-troi": { r1: "Kh 11,19a; 12,1-6a.10ab", ps: "Tv 44", r2: "1 Cr 15,20-27a", gospel: "Lc 1,39-56", note: "Thánh lễ ban ngày" },
    "thanh-gia": { r1: "Ds 21,4b-9", ps: "Tv 77", r2: "Pl 2,6-11", gospel: "Ga 3,13-17" },
    "cac-thanh": { r1: "Kh 7,2-4.9-14", ps: "Tv 23", r2: "1 Ga 3,1-3", gospel: "Mt 5,1-12a" },
    "vo-nhiem": { r1: "St 3,9-15.20", ps: "Tv 97", r2: "Ep 1,3-6.11-12", gospel: "Lc 1,26-38" },
    "tu-dao-vn": { r1: "2 Mcb 7,1.20-23.27b-29", ps: "Tv 125", r2: "Rm 8,31b-39", gospel: "Lc 9,23-26" }
  };
  var READ_CTK = {
    A: { r1: "Ed 34,11-12.15-17", ps: "Tv 22", r2: "1 Cr 15,20-26.28", gospel: "Mt 25,31-46" },
    B: { r1: "Đn 7,13-14", ps: "Tv 92", r2: "Kh 1,5-8", gospel: "Ga 18,33b-37" },
    C: { r1: "2 Sm 5,1-3", ps: "Tv 121", r2: "Cl 1,12-20", gospel: "Lc 23,35-43" }
  };
  var READ_ASC = { A: "Mt 28,16-20", B: "Mc 16,15-20", C: "Lc 24,46-53" };
  /* các ngày đã đối chiếu với Vatican News tiếng Việt */
  var READ_DATE = {
    "2026-02-18": { r1: "Hc 44,1.10-15", ps: "Tv 127", r2: "Ep 6,1-4.18-23", gospel: "Mt 15,1-6", note: "Thánh lễ Mồng Hai Tết" },
    "2026-11-12": { r1: "Plm 7-20", ps: "Tv 145,6b-7a.7b-8.9-10", gospel: "Lc 17,20-25" },
    "2026-11-15": { r1: "Cn 31,10-13.19-20.30-31", ps: "Tv 127,1-2.3.4-5", r2: "1 Tx 5,1-6", gospel: "Mt 25,14-30" },
    "2026-11-29": { r1: "Is 63,16b-17.19b; 64,2b-7", ps: "Tv 79,2ac.3b.15-16.18-19", r2: "1 Cr 1,3-9", gospel: "Mc 13,33-37" }
  };
  function readingsFor(ymd, win, cycle) {
    if (READ_DATE[ymd]) return copy(READ_DATE[ymd]);
    if (win.id === "kito-vua") return copy(READ_CTK[cycle]);
    if (win.id === "thang-thien") return { r1: "Cv 1,1-11", ps: "Tv 46", r2: "Ep 1,17-23", gospel: READ_ASC[cycle] };
    if (READ_ID[win.id]) return copy(READ_ID[win.id]);
    return null;
  }

  /* ---------------- 10. Sự kiện Xứ đoàn (window.FEASTS trong data.js) ---------------- */
  var LITWORDS = ["chua nhat", "le ", "thanh ", "duc me", "duc maria", "giang sinh", "phuc sinh", "kito vua", "cau cho", "mua vong", "mua chay", "hien linh", "tu dao"];
  function eventsFor(ymd) {
    var F = root.FEASTS || [], out = [], i, e, md = ymd.slice(5);
    for (i = 0; i < F.length; i++) {
      e = F[i];
      if (!e || (e.date !== ymd && e.date !== md)) continue;
      var o = copy(e), f = fold(e.name) + " ", j;
      o.liturgical = false;
      for (j = 0; j < LITWORDS.length; j++) if (f.indexOf(LITWORDS[j]) === 0 || f.indexOf(" " + LITWORDS[j]) >= 0) o.liturgical = true;
      out.push(o);
    }
    return out;
  }

  /* ---------------- 11. API ---------------- */
  function info(date) {
    var jd = toJd(date), R = resolveDay(jd), T = R.T, D = R.D, p = fromJdn(jd), main = R.cels[0];
    var litY = jd >= D.adv ? p.y + 1 : p.y, cycle = ["C", "A", "B"][litY % 3], ymd = ymdOf(jd), saint = null, i;
    for (i = 0; i < R.cels.length; i++) {
      var c = R.cels[i];
      if ((c.kind === "sanctoral" || c.local) && c.bio && c.rank !== "weekday") { saint = { id: c.id, name: c.name, bio: c.bio }; break; }
    }
    var omittedSaint = null;
    if (!saint) for (i = 0; i < R.omitted.length; i++) if (R.omitted[i].bio) { omittedSaint = R.omitted[i]; break; }
    return {
      ymd: ymd, date: dateOf(jd), weekday: wd(jd), weekdayName: WDN[wd(jd)],
      season: T.season, seasonName: SEASONS[T.season], week: T.week == null ? null : T.week,
      dayName: T.dayName, sundayCycle: cycle, weekdayCycle: litY % 2 ? "I" : "II", liturgicalYear: litY,
      title: main.name, short: main.short, rank: main.rank, rankName: main.rankName,
      color: main.color, colorHex: main.colorHex, colorName: main.colorName,
      celebrations: R.cels, omitted: R.omitted, saint: saint, omittedSaint: omittedSaint,
      special: specials(R), events: eventsFor(ymd), lunar: lunarInfo(jd),
      readingsUrl: readingsUrl(jd), readings: readingsFor(ymd, R.win, cycle),
      isSunday: wd(jd) === 0, isSolemnity: main.rank === "solemnity" || main.rank === "triduum",
      precedence: R.win.prec
    };
  }
  function month(year, month0) {
    var y = year + FL(month0 / 12), m = ((month0 % 12) + 12) % 12, first = jdn(y, m + 1, 1), last = jdn(m === 11 ? y + 1 : y, m === 11 ? 1 : m + 2, 1), out = [], jd;
    for (jd = first; jd < last; jd++) out.push(info(ymdOf(jd)));
    return out;
  }
  function range(from, n) {
    var jd = toJd(from), out = [], i;
    for (i = 0; i < n; i++) out.push(info(ymdOf(jd + i)));
    return out;
  }
  function lunar(date) { return copy(lunarInfo(toJd(date))); }
  function solar(ld, lm, ly, leap) { var j = lunar2solarJd(ld, lm, ly, leap ? 1 : 0); return j == null ? null : dateOf(j); }
  function keyDates(y) {
    var D = yearData(y), litY = y + 1, k = function (jd, name) { return { ymd: ymdOf(jd), date: dateOf(jd), name: name, weekday: WDN[wd(jd)] }; };
    return {
      year: y, liturgicalYearFromAdvent: litY, sundayCycle: ["C", "A", "B"][y % 3], weekdayCycle: y % 2 ? "I" : "II",
      list: [
        k(D.epi, "Chúa Hiển Linh"), k(D.bap, "Chúa Giêsu chịu Phép Rửa – kết thúc Mùa Giáng Sinh"),
        k(D.tet, "Tết Nguyên Đán " + yearName(y)), k(D.ash, "Thứ Tư Lễ Tro – bắt đầu Mùa Chay"),
        k(D.palm, "Chúa nhật Lễ Lá"), k(D.thu, "Thứ Năm Tuần Thánh"), k(D.fri, "Thứ Sáu Tuần Thánh"),
        k(D.E, "Chúa nhật Phục Sinh"), k(D.mercy, "Chúa nhật Lòng Chúa Thương Xót"), k(D.asc, "Chúa Thăng Thiên (Việt Nam mừng vào Chúa nhật)"),
        k(D.pent, "Chúa Thánh Thần Hiện Xuống"), k(D.trin, "Chúa Ba Ngôi"), k(D.corpus, "Mình Máu Thánh Chúa (Chúa nhật)"),
        k(D.sacred, "Thánh Tâm Chúa Giêsu"), k(D.ctk, "Chúa Giêsu Kitô Vua – Bổn mạng TNTT"), k(D.adv, "Chúa nhật I Mùa Vọng – năm " + ["C", "A", "B"][litY % 3]),
        k(D.xmas, "Chúa Giáng Sinh"), k(D.hf, "Thánh Gia Thất")
      ],
      ordinaryWeekAfterPentecost: 34 - FL((D.adv - 1 - (D.pent + 1)) / 7),
      dates: {
        epiphany: ymdOf(D.epi), baptism: ymdOf(D.bap), tet: ymdOf(D.tet), ashWednesday: ymdOf(D.ash), palmSunday: ymdOf(D.palm),
        holyThursday: ymdOf(D.thu), goodFriday: ymdOf(D.fri), easter: ymdOf(D.E), divineMercy: ymdOf(D.mercy), ascension: ymdOf(D.asc),
        pentecost: ymdOf(D.pent), trinity: ymdOf(D.trin), corpusChristi: ymdOf(D.corpus), sacredHeart: ymdOf(D.sacred),
        christTheKing: ymdOf(D.ctk), advent1: ymdOf(D.adv), christmas: ymdOf(D.xmas), holyFamily: ymdOf(D.hf),
        previousAdvent1: ymdOf(yearData(y - 1).adv), previousChristmas: ymdOf(yearData(y - 1).xmas)
      }
    };
  }

  /* ---------------- 12. Tiểu sử (viết riêng cho thiếu nhi) ---------------- */
  var BIO = {
    /* phần riêng mùa */
    "giang-sinh": "Đêm Giáng Sinh, Con Thiên Chúa đã làm người, sinh ra trong hang đá nghèo ở Bêlem. Thiên Chúa yêu thương chúng ta đến nỗi trở nên một em bé bé nhỏ ở giữa loài người. Ở Việt Nam, đây là một trong bốn lễ buộc trong năm.",
    "thanh-gia-that": "Chúa Giêsu đã lớn lên trong một gia đình bình thường ở Nadarét, cùng với Đức Maria và Thánh Giuse. Thánh Gia là mẫu gương cho mọi gia đình: yêu thương, cầu nguyện và giúp đỡ nhau trong những việc nhỏ mỗi ngày.",
    "me-thien-chua": "Ngày đầu năm dương lịch, Hội Thánh mừng Đức Maria là Mẹ Thiên Chúa, vì Con của Mẹ là Chúa Giêsu, thật là Thiên Chúa. Đây cũng là ngày thứ tám (bát nhật) của lễ Giáng Sinh và là Ngày Thế giới Hòa bình.",
    "hien-linh": "“Hiển Linh” nghĩa là Thiên Chúa tỏ mình ra cho muôn dân. Các nhà đạo sĩ từ phương Đông theo ngôi sao đến bái lạy Hài Nhi Giêsu và dâng vàng, nhũ hương, mộc dược. Ở Việt Nam, lễ được mừng vào Chúa nhật từ ngày 2 đến ngày 8 tháng Giêng.",
    "chiu-phep-rua": "Chúa Giêsu xin Thánh Gioan Tẩy Giả làm phép rửa cho Người ở sông Giođan. Chúa Thánh Thần ngự xuống và có tiếng Chúa Cha phán: “Đây là Con yêu dấu của Ta”. Lễ này khép lại Mùa Giáng Sinh và nhắc chúng ta nhớ ngày mình được rửa tội.",
    "le-tro": "Thứ Tư Lễ Tro mở đầu Mùa Chay bốn mươi ngày chuẩn bị mừng lễ Phục Sinh. Tro được rắc trên đầu nhắc chúng ta rằng con người là bụi tro, hãy sám hối và tin vào Tin Mừng. Đây là ngày giữ chay và kiêng thịt.",
    "le-tro-doi": "Năm nay Thứ Tư Lễ Tro trùng với những ngày Tết cổ truyền. Theo đặc ân Tòa Thánh ban cho Giáo hội Việt Nam (năm 1998), nghi thức làm phép và xức tro, cùng việc giữ chay và kiêng thịt, được dời sang mồng Bốn Tết. Mùa Chay là thời gian sám hối, cầu nguyện và chia sẻ với người nghèo.",
    "le-la": "Chúa nhật Lễ Lá mở đầu Tuần Thánh. Chúng ta cầm cành lá tung hô Chúa Giêsu vào thành Giêrusalem như một vị Vua hiền lành, rồi lắng nghe bài Thương Khó kể lại cuộc khổ nạn của Người.",
    "tuan-thanh": "Tuần Thánh là tuần lễ thánh nhất trong năm. Hội Thánh đồng hành với Chúa Giêsu trong những ngày cuối đời Người ở Giêrusalem và chuẩn bị bước vào Tam Nhật Vượt Qua.",
    "tiec-ly": "Chiều Thứ Năm Tuần Thánh, chúng ta nhớ lại Bữa Tiệc Ly: Chúa Giêsu lập Bí tích Thánh Thể và Chức Linh mục, rồi rửa chân cho các môn đệ để dạy bài học yêu thương phục vụ. Thánh lễ chiều nay mở đầu Tam Nhật Vượt Qua.",
    "thuong-kho": "Thứ Sáu Tuần Thánh, Hội Thánh tưởng niệm Chúa Giêsu chịu chết trên Thập Giá để cứu chuộc chúng ta. Hôm nay không cử hành Thánh lễ; cộng đoàn nghe bài Thương Khó, cầu nguyện cho toàn thế giới và hôn kính Thánh Giá. Đây là ngày giữ chay và kiêng thịt.",
    "canh-thuc": "Thứ Bảy Tuần Thánh, Hội Thánh lặng lẽ bên mộ Chúa. Khi đêm xuống, Đêm Canh thức Vượt Qua bắt đầu với lửa mới, cây nến Phục Sinh và lời loan báo vui mừng: Chúa đã sống lại! Đây là đêm cực thánh của cả năm.",
    "phuc-sinh": "Chúa Giêsu đã sống lại từ cõi chết, chiến thắng tội lỗi và sự chết. Đây là lễ lớn nhất trong năm, nền tảng niềm tin của người Kitô hữu. Niềm vui Phục Sinh kéo dài suốt năm mươi ngày cho đến lễ Chúa Thánh Thần Hiện Xuống.",
    "bat-nhat-phuc-sinh": "Tám ngày đầu Mùa Phục Sinh được mừng như một ngày lễ trọng kéo dài, gọi là Tuần Bát Nhật Phục Sinh. Mỗi ngày Hội Thánh hát vang Alleluia và nghe kể lại những lần Chúa Phục Sinh hiện ra với các môn đệ.",
    "long-thuong-xot": "Năm 2000, Thánh Gioan Phaolô II đặt Chúa nhật II Phục Sinh làm Chúa nhật Lòng Chúa Thương Xót, theo sứ điệp Chúa trao cho Thánh Faustina. Hôm nay chúng ta tín thác vào lòng thương xót của Chúa và tập thương xót người khác. Đây cũng là lễ Bổn mạng của Đền Thánh kính Lòng Chúa Thương Xót Bác Trạch.",
    "thang-thien": "Bốn mươi ngày sau khi sống lại, Chúa Giêsu lên trời trước mắt các môn đệ và sai các ông đi rao giảng Tin Mừng cho muôn dân. Ở Việt Nam, lễ Thăng Thiên được mừng vào Chúa nhật VII Phục Sinh và là một trong bốn lễ buộc.",
    "hien-xuong": "Năm mươi ngày sau lễ Phục Sinh, Chúa Thánh Thần hiện xuống trên các Tông đồ dưới hình những lưỡi lửa. Các ông được biến đổi và can đảm rao giảng Tin Mừng bằng nhiều thứ tiếng. Lễ này kết thúc Mùa Phục Sinh.",
    "ba-ngoi": "Chúa nhật sau lễ Hiện Xuống, Hội Thánh mừng mầu nhiệm một Thiên Chúa duy nhất mà có Ba Ngôi: Cha, Con và Thánh Thần. Mỗi lần làm dấu Thánh Giá, chúng ta tuyên xưng mầu nhiệm này.",
    "minh-mau-thanh": "Lễ Mình và Máu Thánh Chúa tôn vinh Chúa Giêsu hiện diện thật trong Bí tích Thánh Thể. Nhiều giáo xứ rước kiệu Thánh Thể thật trọng thể; với các em Thiếu Nhi Thánh Thể, đây là ngày lễ rất đặc biệt. Ở Việt Nam, lễ được mừng vào Chúa nhật sau lễ Chúa Ba Ngôi.",
    "thanh-tam": "Thứ Sáu sau Chúa nhật lễ Mình Máu Thánh Chúa, Hội Thánh tôn kính Trái Tim Chúa Giêsu, biểu tượng tình yêu vô bờ Chúa dành cho mỗi người. Tháng Sáu là tháng kính Thánh Tâm, và hôm nay cũng là ngày cầu nguyện cho các linh mục.",
    "kito-vua": "Chúa nhật cuối cùng của năm Phụng vụ, Hội Thánh tôn vinh Chúa Giêsu là Vua vũ trụ, Vua của sự thật, tình yêu và hòa bình. Lễ do Đức Giáo hoàng Piô XI thiết lập năm 1925. Chúa Kitô Vua là Bổn mạng của Phong trào Thiếu Nhi Thánh Thể Việt Nam.",
    "duc-me-thu-bay": "Vào các ngày thứ Bảy Mùa Thường Niên không có lễ nhớ bắt buộc, linh mục có thể cử hành Thánh lễ kính Đức Mẹ. Đây là truyền thống lâu đời của Hội Thánh, dành ngày thứ Bảy để tôn kính Đức Maria.",
    "tet-giao-thua": "Đêm Giao thừa, các tín hữu đến nhà thờ tạ ơn Chúa vì năm cũ và phó dâng năm mới trong tay Chúa. Nhiều giáo xứ có tục hái lộc đầu xuân bằng những câu Lời Chúa để mang về nhà suy niệm.",
    "tet-mong-1": "Mồng Một Tết, Giáo hội Việt Nam dâng Thánh lễ cầu bình an cho năm mới. Chúng ta xin Chúa chúc lành cho gia đình, quê hương, và chúc nhau một năm mới an lành trong tình yêu Chúa.",
    "tet-mong-2": "Mồng Hai Tết, các tín hữu dâng Thánh lễ kính nhớ tổ tiên, ông bà và cha mẹ. Đây là cách người Công giáo Việt Nam sống đạo hiếu: biết ơn những người đã sinh thành, dưỡng dục mình và cầu nguyện cho các ngài.",
    "tet-mong-3": "Mồng Ba Tết, Thánh lễ thánh hóa công ăn việc làm xin Chúa chúc lành cho việc học hành và làm ăn trong năm mới, để mọi việc ta làm đều đẹp lòng Chúa và giúp ích cho mọi người.",
    "me-hoi-thanh": "Dưới chân Thập Giá, Chúa Giêsu đã trao Đức Maria làm mẹ của người môn đệ Chúa yêu (Ga 19,25-27), tức là Mẹ của mọi tín hữu. Năm 2018, Đức Giáo hoàng Phanxicô ấn định lễ nhớ này vào Thứ Hai sau lễ Hiện Xuống, vì Mẹ luôn ở giữa Hội Thánh như trong ngày Chúa Thánh Thần hiện xuống.",
    "trai-tim-duc-me": "Tin Mừng kể rằng Đức Maria “ghi nhớ mọi điều và suy niệm trong lòng”. Lễ Trái Tim Vô Nhiễm Đức Mẹ, mừng ngay sau lễ Thánh Tâm Chúa Giêsu, mời chúng ta học nơi Mẹ một trái tim trong sạch, biết lắng nghe và yêu mến Chúa.",

    /* tháng Giêng */
    "basilio-gregorio": "Thánh Basiliô và Thánh Grêgôriô là đôi bạn thân từ thời đi học, sống vào thế kỷ IV ở vùng nay là Thổ Nhĩ Kỳ. Cả hai đều làm giám mục, giảng dạy rất hay về Thiên Chúa Ba Ngôi và bảo vệ đức tin đúng đắn. Thánh Basiliô còn lập nhà thương để chăm sóc người nghèo và người bệnh.",
    "danh-thanh-giesu": "Tên “Giêsu” nghĩa là “Thiên Chúa cứu độ”, do sứ thần báo cho Thánh Giuse đặt cho Hài Nhi (Mt 1,21). Hôm nay chúng ta tập gọi Danh Chúa với lòng yêu mến và không bao giờ dùng Danh Người cách bất kính.",
    "raymundo": "Thánh Raymunđô Penyafort (thế kỷ XIII) là linh mục dòng Đaminh người Tây Ban Nha, rất giỏi về luật. Ngài sắp xếp lại các luật lệ của Hội Thánh theo lệnh Đức Giáo hoàng và từng làm Bề trên Tổng quyền dòng Đaminh, nhưng luôn hiền lành và tận tâm giải tội.",
    "hilario": "Thánh Hilariô là giám mục thành Poachiê (Pháp) vào thế kỷ IV. Ngài can đảm bảo vệ niềm tin rằng Chúa Giêsu thật là Thiên Chúa, dù vì thế mà bị đi đày. Ngài được tôn là tiến sĩ Hội Thánh.",
    "anton-vien-phu": "Thánh Antôn sống ở Ai Cập vào thế kỷ III–IV. Nghe Tin Mừng mời gọi bán của cải cho người nghèo, ngài làm theo ngay rồi vào sa mạc sống cầu nguyện. Nhiều người đến học với ngài, nên ngài được gọi là cha của đời sống đan tu.",
    "fabiano": "Thánh Fabianô làm Giáo hoàng ở Rôma vào thế kỷ III. Ngài chăm lo tổ chức Hội Thánh và chịu tử đạo năm 250 trong cuộc bách hại của hoàng đế Đêciô.",
    "sebastiano": "Thánh Sêbastianô là một Kitô hữu ở Rôma vào khoảng cuối thế kỷ III; truyền thống kể ngài là một người lính. Ngài đã can đảm làm chứng cho Chúa Kitô đến chết và là một trong những vị tử đạo được kính nhớ nhiều nhất ở Rôma.",
    "agne": "Thánh Anê là một thiếu nữ ở Rôma, chịu tử đạo khi còn rất trẻ trong thời bách hại. Em đã dâng trọn đời mình cho Chúa Giêsu và không chịu bỏ đức tin dù bị đe dọa. Tên Anê gợi nhớ hình ảnh con chiên hiền lành.",
    "vinhson-pho-te": "Thánh Vinhsơn là phó tế của giáo phận Saragossa (Tây Ban Nha). Ngài bị tra tấn dã man vì đức tin và qua đời năm 304. Lòng can đảm của ngài khiến nhiều người cảm phục Chúa Kitô.",
    "phanxico-salesio": "Thánh Phanxicô Salêsiô (1567–1622) là giám mục Giơnevơ. Ngài nổi tiếng hiền hòa, kiên nhẫn và viết sách giúp mọi người, kể cả giáo dân bình thường, nên thánh trong đời sống hằng ngày. Ngài là bổn mạng các nhà báo và người viết văn Công giáo.",
    "phaolo-tro-lai": "Saolô từng bắt bớ các Kitô hữu. Trên đường đi Đamát, ngài được Chúa Giêsu Phục Sinh gọi tên và từ đó trở thành Tông đồ Phaolô, hăng say rao giảng Tin Mừng cho muôn dân. Câu chuyện nhắc chúng ta: Chúa có thể biến đổi bất cứ trái tim nào.",
    "timotheo-tito": "Thánh Timôthê và Thánh Titô là hai môn đệ thân tín của Thánh Phaolô. Thánh Phaolô giao cho các ngài coi sóc các cộng đoàn ở Êphêsô và đảo Crêta, và viết cho các ngài những lá thư nay có trong Kinh Thánh.",
    "angela-merici": "Thánh Angêla Mêrici (1474–1540) người Ý, đã lập Tu hội Thánh Ursula để dạy dỗ các em gái, nhất là các em nghèo. Ngài tin rằng giáo dục đức tin cho trẻ em là cách đổi mới gia đình và xã hội.",
    "toma-aquino": "Thánh Tôma Aquinô (1225–1274) là linh mục dòng Đaminh, một trong những nhà thần học vĩ đại nhất của Hội Thánh. Ngài viết rất nhiều sách giải thích đức tin nhưng luôn khiêm tốn cầu nguyện trước Thánh Thể. Ngài là bổn mạng các trường Công giáo và học sinh, sinh viên.",
    "gioan-bosco": "Thánh Gioan Bosco (1815–1888) là linh mục người Ý, hết lòng lo cho các thiếu niên nghèo ở thành Turinô. Ngài dạy các em học nghề, học giáo lý và vui chơi lành mạnh, rồi lập Tu hội Salêdiêng. Ngài là bổn mạng của giới trẻ.",

    /* tháng Hai */
    "dang-chua": "Bốn mươi ngày sau lễ Giáng Sinh, Đức Maria và Thánh Giuse đưa Hài Nhi Giêsu lên Đền thờ để dâng cho Thiên Chúa. Cụ Simêon và bà Anna nhận ra Hài Nhi là Đấng Cứu Thế, là ánh sáng muôn dân. Vì thế hôm nay có nghi thức làm phép nến, và cũng là Ngày Thế giới Đời sống Thánh hiến.",
    "blasio": "Thánh Blasiô là giám mục thành Sêbastê (Armênia), chịu tử đạo vào đầu thế kỷ IV. Truyền thống kể ngài đã cứu một em bé bị hóc xương cá, vì thế có tục làm phép cổ họng vào ngày lễ của ngài.",
    "ansgario": "Thánh Ansgariô (thế kỷ IX) là đan sĩ rồi làm giám mục, đã mang Tin Mừng đến Đan Mạch và Thụy Điển. Ngài được gọi là “Tông đồ của miền Bắc Âu”.",
    "agata": "Thánh Agata là một thiếu nữ ở đảo Sicilia (Ý), chịu tử đạo vào thế kỷ III. Ngài kiên quyết giữ lòng trung thành với Chúa Kitô dù bị tra tấn. Tên Thánh Agata được nhắc trong Kinh Nguyện Thánh Thể I.",
    "phaolo-miki": "Thánh Phaolô Miki là một tu sĩ Dòng Tên người Nhật. Năm 1597, ngài cùng 25 người bạn, trong đó có cả các thiếu niên, bị đóng đinh trên đồi ở Nagasaki vì đức tin. Trên thập giá, ngài vẫn rao giảng và tha thứ cho những người giết mình.",
    "gieronimo-emiliani": "Thánh Giêrônimô Emiliani (1486–1537) từng là sĩ quan ở Vênêxia. Sau khi hoán cải, ngài dành đời mình chăm sóc trẻ mồ côi và người nghèo, rồi lập một tu hội để tiếp tục công việc ấy. Ngài là bổn mạng các trẻ mồ côi.",
    "bakhita": "Thánh Giuseppina Bakhita (khoảng 1869–1947) sinh ở Sudan, bị bắt làm nô lệ từ nhỏ và chịu nhiều đau khổ. Khi biết Chúa, chị được tự do, lãnh nhận Bí tích Rửa Tội rồi trở thành nữ tu ở Ý. Chị luôn hiền hòa và tha thứ cho cả những người từng đánh đập mình.",
    "scholastica": "Thánh Scholastica (thế kỷ VI) là em gái của Thánh Bênêđictô; truyền thống cho rằng hai anh em là song sinh. Chị lập một cộng đoàn nữ đan sĩ gần đan viện của anh và sống trọn đời cầu nguyện, yêu mến Chúa.",
    "duc-me-lo-duc": "Năm 1858, tại Lộ Đức (Pháp), Đức Mẹ đã hiện ra nhiều lần với cô bé nghèo Bernadette và tự xưng: “Ta là Đấng Vô Nhiễm Nguyên Tội”. Nhiều bệnh nhân đến đây cầu nguyện bên dòng suối, nên ngày 11/2 cũng là Ngày Thế giới Bệnh nhân.",
    "cyrillo-methodio": "Hai anh em Thánh Cyrillô và Thánh Mêthôđiô (thế kỷ IX) đã rao giảng Tin Mừng cho các dân tộc Slavơ. Các ngài sáng tạo chữ viết để dịch Kinh Thánh và sách phụng vụ sang tiếng địa phương. Các ngài là bổn mạng châu Âu.",
    "bay-thanh-lap-dong": "Bảy thương gia thành Phlorensa (Ý) vào thế kỷ XIII đã bỏ mọi sự để sống cầu nguyện và hãm mình. Các ngài lập Dòng Tôi Tớ Đức Mẹ, đặc biệt suy niệm những nỗi đau của Đức Maria dưới chân Thánh Giá.",
    "phero-damiano": "Thánh Phêrô Đamianô (1007–1072) mồ côi từ nhỏ, sau trở thành đan sĩ rồi làm hồng y. Ngài hăng say giúp Hội Thánh canh tân đời sống cho thánh thiện hơn và được tôn là tiến sĩ Hội Thánh.",
    "toa-thanh-phero": "Lễ này nhắc rằng Chúa Giêsu đã chọn Thánh Phêrô làm đá tảng và trao cho ngài nhiệm vụ chăm sóc đoàn chiên. “Tông tòa” (chiếc ghế) là biểu tượng sứ mạng giảng dạy và giữ gìn hiệp nhất, nay được trao cho Đức Giáo hoàng. Hôm nay chúng ta đặc biệt cầu nguyện cho Đức Thánh Cha.",
    "polycarpo": "Thánh Pôlycarpô là môn đệ của Thánh Gioan Tông đồ và làm giám mục thành Smyrna. Khi đã già, ngài bị bắt và được bảo hãy chối Chúa để khỏi chết, nhưng ngài đáp rằng suốt 86 năm Chúa chưa hề làm hại ngài, sao ngài có thể phản bội Vua mình. Ngài chịu tử đạo khoảng năm 155.",
    "gregorio-narek": "Thánh Grêgôriô Narek (khoảng 950–1003) là đan sĩ và thi sĩ người Armênia. Ngài để lại cuốn “Sách Than Van”, những lời cầu nguyện của một tâm hồn biết mình yếu đuối nhưng hết lòng tin vào lòng thương xót Chúa. Năm 2015, Đức Giáo hoàng Phanxicô tôn ngài làm tiến sĩ Hội Thánh.",

    /* tháng Ba */
    "casimiro": "Thánh Casimirô (1458–1484) là hoàng tử Ba Lan. Dù sống trong cung điện, ngài vẫn ăn mặc giản dị, siêng năng cầu nguyện, yêu mến Đức Mẹ và giúp đỡ người nghèo. Ngài qua đời khi mới 25 tuổi.",
    "perpetua-felicita": "Thánh Perpêtua là một người mẹ trẻ, còn Thánh Fêlicita là một người nữ tỳ đang mang thai. Hai ngài cùng các bạn bị bắt ở Carthagô (Bắc Phi) và chịu tử đạo năm 203. Những trang nhật ký Thánh Perpêtua viết trong tù vẫn còn đến hôm nay.",
    "gioan-thien-chua": "Thánh Gioan Thiên Chúa (1495–1550) người Bồ Đào Nha, sau khi hoán cải đã dành trọn đời chăm sóc người bệnh và người nghèo ở Granađa (Tây Ban Nha). Những người theo ngài lập nên Dòng Bác Ái Thánh Gioan Thiên Chúa. Ngài là bổn mạng các bệnh viện và người bệnh.",
    "phanxica-roma": "Thánh Phanxica Rôma (1384–1440) là một người vợ, người mẹ hiền đức ở Rôma. Bà chăm lo gia đình chu đáo, đồng thời phục vụ người nghèo và bệnh nhân, rồi lập một cộng đoàn phụ nữ chuyên làm việc bác ái.",
    "patricio": "Thánh Patriciô (thế kỷ V) lúc trẻ bị bắt sang Ailen làm nô lệ. Sau khi trốn thoát và trở thành linh mục, rồi giám mục, ngài trở lại chính nơi ấy để rao giảng Tin Mừng. Ngài là bổn mạng nước Ailen.",
    "cyrillo-gierusalem": "Thánh Cyrillô (thế kỷ IV) là giám mục Giêrusalem. Ngài nổi tiếng với những bài giáo lý dạy người dự tòng chuẩn bị lãnh Bí tích Rửa Tội, đến nay vẫn còn được đọc. Ngài được tôn là tiến sĩ Hội Thánh.",
    "giuse": "Thánh Giuse là người thợ mộc thành Nadarét, được Thiên Chúa chọn làm bạn trăm năm của Đức Maria và cha nuôi của Chúa Giêsu. Ngài âm thầm, công chính và luôn vâng nghe lời Chúa để bảo vệ Thánh Gia. Thánh Giuse là Bổn mạng Hội Thánh hoàn vũ và được Giáo hội Việt Nam tôn kính là Bổn mạng.",
    "turibio": "Thánh Turibiô Mogrovejo (1538–1606) người Tây Ban Nha, làm Tổng Giám mục Lima (Pêru). Ngài đi bộ hàng ngàn cây số để thăm giáo dân, học tiếng người bản xứ và bảo vệ họ khỏi bị đối xử bất công.",
    "truyen-tin": "Sứ thần Gabriel được sai đến báo tin cho Đức Maria ở Nadarét rằng Mẹ sẽ thụ thai và sinh Con Thiên Chúa. Mẹ thưa: “Này tôi là nữ tỳ của Chúa”. Chín tháng trước lễ Giáng Sinh, chúng ta mừng giây phút Con Thiên Chúa làm người trong lòng Mẹ.",

    /* tháng Tư */
    "phanxico-paola": "Thánh Phanxicô Paola (1416–1507) người Ý, sống khổ hạnh và cầu nguyện từ khi còn trẻ. Ngài lập Dòng Anh Em Hèn Mọn Nhất, mời gọi sống khiêm nhường và hãm mình như trong Mùa Chay quanh năm.",
    "isidoro": "Thánh Isiđôrô (khoảng 560–636) là Tổng Giám mục Sêvilla (Tây Ban Nha). Ngài rất ham học và viết một bộ sách như bách khoa toàn thư để dạy dỗ dân chúng. Ngài được tôn là tiến sĩ Hội Thánh.",
    "vinhson-ferrer": "Thánh Vinhsơn Ferrer (1350–1419) là linh mục dòng Đaminh người Tây Ban Nha. Ngài đi khắp nhiều nước châu Âu giảng thuyết, kêu gọi mọi người sám hối, và giúp rất nhiều người trở về với Chúa.",
    "gioan-la-salle": "Thánh Gioan Baotixita de La Salle (1651–1719) là linh mục người Pháp. Ngài lập Dòng Sư huynh Trường Kitô (Dòng La San) để mở trường dạy học miễn phí cho trẻ em nghèo. Ngài là bổn mạng các nhà giáo.",
    "stanislao": "Thánh Stanislaô (1030–1079) là giám mục thành Cracôvia (Ba Lan). Ngài can đảm khiển trách nhà vua vì những việc làm sai trái và bị giết khi đang cử hành Thánh lễ. Ngài là bổn mạng nước Ba Lan.",
    "martino-1": "Thánh Martinô I là Giáo hoàng vào thế kỷ VII. Ngài bảo vệ giáo lý Chúa Giêsu là Thiên Chúa thật và người thật, nên bị hoàng đế bắt đi đày, và qua đời nơi lưu đày năm 655.",
    "anselmo": "Thánh Anselmô (1033–1109) là đan sĩ người Ý, sau làm Tổng Giám mục Canterbury (Anh). Ngài là nhà tư tưởng lớn, dạy rằng đức tin luôn khao khát hiểu biết Thiên Chúa hơn. Ngài được tôn là tiến sĩ Hội Thánh.",
    "giorgio": "Thánh Giorgiô là một người lính chịu tử đạo vào khoảng đầu thế kỷ IV ở vùng Palestine. Hình ảnh ngài cưỡi ngựa diệt rồng là biểu tượng đức tin chiến thắng sự dữ. Ngài là bổn mạng của nhiều nước và của phong trào Hướng đạo.",
    "adalberto": "Thánh Ađalbertô (khoảng 956–997) là giám mục thành Praha. Ngài đi truyền giáo cho dân Phổ bên bờ biển Baltic và chịu tử đạo tại đó.",
    "fidele": "Thánh Fiđêlê (1578–1622) từng là luật sư hay bênh vực người nghèo, rồi vào dòng Capuxinô. Ngài được sai đi giảng đạo ở Thụy Sĩ và chịu tử đạo khi đang thi hành sứ vụ.",
    "marco": "Thánh Máccô là tác giả cuốn Tin Mừng ngắn nhất, có lẽ cũng được viết sớm nhất. Ngài từng đồng hành với Thánh Phaolô và Thánh Phêrô trong việc rao giảng. Biểu tượng của ngài là con sư tử.",
    "phero-chanel": "Thánh Phêrô Chanel (1803–1841) là linh mục Dòng Đức Mẹ (Marist) người Pháp. Ngài đến truyền giáo ở đảo Futuna (Thái Bình Dương) và bị giết tại đó. Ngài là vị tử đạo đầu tiên của châu Đại Dương.",
    "montfort": "Thánh Louis Maria Grignion de Montfort (1673–1716) là linh mục người Pháp, đi giảng đạo cho người dân quê nghèo. Ngài dạy mọi người tận hiến cho Chúa Giêsu qua Đức Maria và để lại cuốn sách nổi tiếng về lòng sùng kính Đức Mẹ.",
    "catarina-siena": "Thánh Catarina Siêna (1347–1380) là một thiếu nữ người Ý giàu lòng cầu nguyện, yêu thương người nghèo và người bệnh. Ngài can đảm viết thư khuyên Đức Giáo hoàng rời Avignon trở về Rôma. Ngài là tiến sĩ Hội Thánh và bổn mạng nước Ý, châu Âu.",
    "pio-5": "Thánh Piô V (1504–1572) là Giáo hoàng xuất thân dòng Đaminh. Ngài thực hiện những điều Công đồng Triđentinô đề ra, cho ban hành sách Giáo lý và Sách lễ Rôma, đồng thời khuyến khích mọi người lần chuỗi Mân Côi.",

    /* tháng Năm */
    "giuse-tho": "Thánh Giuse làm thợ mộc để nuôi sống Thánh Gia. Lễ này do Đức Giáo hoàng Piô XII thiết lập năm 1955, nhắc chúng ta rằng lao động là cách cộng tác với Thiên Chúa và phục vụ người khác.",
    "athanasio": "Thánh Athanasiô (khoảng 296–373) là giám mục thành Alexanđria (Ai Cập). Ngài kiên quyết bảo vệ niềm tin rằng Chúa Giêsu là Thiên Chúa thật, nên đã bị đi đày tới năm lần. Ngài được tôn là tiến sĩ Hội Thánh.",
    "philipphe-giacobe": "Thánh Philipphê và Thánh Giacôbê (con ông Anphê) là hai trong mười hai Tông đồ. Thánh Philipphê từng xin Chúa Giêsu cho thấy Chúa Cha, và Chúa đáp: ai thấy Thầy là thấy Chúa Cha (Ga 14,9). Cả hai đã rao giảng Tin Mừng và làm chứng cho Chúa đến cùng.",
    "gioan-avila": "Thánh Gioan Avila (1499–1569) là linh mục người Tây Ban Nha, được gọi là “Tông đồ miền Anđaluxia”. Ngài giảng thuyết hăng say, chăm lo đào tạo linh mục và giúp ý kiến cho nhiều vị thánh cùng thời. Năm 2012, ngài được tôn làm tiến sĩ Hội Thánh.",
    "nereo-achilleo": "Thánh Nêrêô và Thánh Achillêô là hai người lính ở Rôma. Theo truyền thống, sau khi tin Chúa, các ngài bỏ binh nghiệp và chịu tử đạo vào khoảng đầu thế kỷ IV.",
    "pancratio": "Thánh Pancratiô là một thiếu niên ở Rôma, theo truyền thống chịu tử đạo khi mới khoảng 14 tuổi vào đầu thế kỷ IV. Em can đảm tuyên xưng đức tin trước mặt mọi người.",
    "duc-me-fatima": "Năm 1917, tại Fatima (Bồ Đào Nha), Đức Mẹ hiện ra với ba trẻ chăn chiên Luxia, Phanxicô và Giaxinta. Mẹ xin mọi người năng lần chuỗi Mân Côi, cầu nguyện cho hòa bình và cho các tội nhân trở lại. Hai anh em Phanxicô và Giaxinta đã được tôn phong hiển thánh năm 2017.",
    "matthia": "Sau khi Giuđa phản bội, các Tông đồ cầu nguyện rồi bắt thăm chọn Thánh Matthia vào nhóm Mười Hai (Cv 1,15-26). Ngài là người đã theo Chúa Giêsu từ đầu và làm chứng về sự Phục Sinh của Người.",
    "gioan-1": "Thánh Gioan I là Giáo hoàng vào đầu thế kỷ VI. Ngài bị vua Theodoric bắt giam và qua đời trong ngục năm 526 vì bảo vệ Hội Thánh.",
    "benadino": "Thánh Bênađinô Siêna (1380–1444) là linh mục dòng Phanxicô. Ngài đi khắp nước Ý giảng thuyết và phổ biến lòng tôn kính Danh Thánh Chúa Giêsu với ba chữ IHS.",
    "magallanes": "Thánh Cristôphôrô Magallanes và các bạn là những linh mục và giáo dân Mêhicô bị giết trong những năm Giáo hội nước này bị bách hại (1915–1937). Trước khi chết, Thánh Cristôphôrô đã tha thứ cho những người hành quyết mình.",
    "rita": "Thánh Rita (1381–1457) người Ý, là một người vợ hiền đức đã kiên nhẫn cầu nguyện cho chồng hoán cải. Sau khi chồng và các con qua đời, bà vào đan viện dòng Augustinô. Thánh Rita thường được gọi là “vị thánh của những trường hợp khó khăn”.",
    "beda": "Thánh Bêđa Khả Kính (khoảng 673–735) là đan sĩ người Anh. Ngài dành cả đời học hỏi, dạy học và viết sách, nổi tiếng nhất là cuốn lịch sử Giáo hội nước Anh. Ngài được tôn là tiến sĩ Hội Thánh.",
    "gregorio-7": "Thánh Grêgôriô VII (khoảng 1020–1085) là Giáo hoàng đã can đảm canh tân Hội Thánh và bảo vệ quyền tự do của Hội Thánh trước sự can thiệp của vua chúa. Ngài qua đời nơi lưu đày ở Salernô.",
    "maria-madalena-pazzi": "Thánh Maria Mađalêna Pazzi (1566–1607) là nữ tu dòng Cát Minh ở Phlorensa (Ý). Ngài sống đời cầu nguyện sâu xa và chịu đựng nhiều bệnh tật với lòng yêu mến Chúa.",
    "philipphe-neri": "Thánh Philipphê Nêri (1515–1595) là linh mục ở Rôma, nổi tiếng vui tính và hài hước. Ngài thu hút giới trẻ đến với Chúa qua những buổi cầu nguyện, ca hát và làm việc bác ái, rồi lập Hội Giảng thuyết (Oratoriô).",
    "augustino-canterbury": "Thánh Augustinô là đan sĩ được Đức Giáo hoàng Grêgôriô Cả sai đến nước Anh năm 597 để rao giảng Tin Mừng. Ngài trở thành Tổng Giám mục tiên khởi của Canterbury.",
    "phaolo-6": "Thánh Phaolô VI (1897–1978) là Giáo hoàng đã tiếp tục và kết thúc Công đồng Vaticanô II. Ngài là Giáo hoàng đầu tiên đi máy bay đến thăm cả năm châu, luôn quan tâm đến hòa bình và người nghèo. Ngài được phong hiển thánh năm 2018.",
    "duc-me-tham-vieng": "Sau khi nhận lời sứ thần, Đức Maria vội vã lên đường thăm người chị họ Êlisabét đang mang thai. Gặp Mẹ, bà Êlisabét được đầy Thánh Thần và em bé Gioan nhảy mừng trong lòng mẹ. Đức Maria cất lời ca ngợi Thiên Chúa bằng bài Magnificat (Lc 1,39-56).",

    /* tháng Sáu */
    "giustino": "Thánh Giustinô là một triết gia đi tìm chân lý và đã gặp Chúa Kitô khi đọc Kinh Thánh. Ngài viết sách giải thích đức tin cho người ngoại, kể cả việc các Kitô hữu cử hành Thánh lễ Chúa nhật. Ngài chịu tử đạo ở Rôma khoảng năm 165.",
    "marcellino-phero": "Thánh Marcellinô là linh mục, còn Thánh Phêrô là người giúp việc trừ quỷ ở Rôma. Các ngài chịu tử đạo năm 304 thời hoàng đế Điôclêtianô, và tên hai ngài có trong Kinh Nguyện Thánh Thể I.",
    "carolo-lwanga": "Thánh Carôlô Lwanga và các bạn là những người trẻ phục vụ trong triều đình vua Uganda (châu Phi). Vì từ chối làm điều trái luật Chúa, các ngài bị thiêu sống năm 1886. Các ngài là gương can đảm cho người trẻ.",
    "bonifacio": "Thánh Bônifaciô (khoảng 675–754) là đan sĩ người Anh, được gọi là “Tông đồ nước Đức” vì đã rao giảng Tin Mừng ở đó suốt nhiều năm. Ngài chịu tử đạo khi đang đi truyền giáo ở vùng Frisia.",
    "norberto": "Thánh Norbertô (khoảng 1080–1134) từng sống thoải mái nơi triều đình; sau khi hoán cải, ngài trở thành nhà giảng thuyết nghèo khó. Ngài lập Dòng Prémontré, sau làm Tổng Giám mục Magdeburg (Đức) và rất yêu mến Thánh Thể.",
    "ephrem": "Thánh Ephrem (khoảng 306–373) là phó tế người Syria. Ngài viết rất nhiều bài thánh ca để dạy giáo lý, nên được gọi là “cây đàn của Chúa Thánh Thần”. Ngài được tôn là tiến sĩ Hội Thánh.",
    "barnaba": "Thánh Barnaba tên thật là Giuse, được các Tông đồ gọi là Barnaba, nghĩa là “người an ủi”. Ngài bán ruộng lấy tiền góp cho cộng đoàn rồi cùng Thánh Phaolô đi truyền giáo (Cv 4,36-37; 13,1-3). Ngài cũng được gọi là Tông đồ.",
    "anton-padova": "Thánh Antôn Pađôva (khoảng 1195–1231) sinh ở Lisbon (Bồ Đào Nha), là linh mục dòng Phanxicô. Ngài giảng thuyết rất hay, hiểu biết Kinh Thánh sâu rộng và thương yêu người nghèo. Nhiều người cầu xin ngài khi bị mất đồ.",
    "romualdo": "Thánh Rômualđô (khoảng 951–1027) là đan sĩ người Ý. Ngài lập dòng Camaldoli, kết hợp đời sống ẩn tu với đời sống cộng đoàn để chuyên chăm cầu nguyện.",
    "luy-gonzaga": "Thánh Luy Gonzaga (1568–1591) là con nhà quý tộc người Ý nhưng từ bỏ tất cả để vào Dòng Tên. Ngài qua đời khi mới 23 tuổi vì nhiễm bệnh lúc chăm sóc người bệnh dịch ở Rôma. Ngài là bổn mạng giới trẻ.",
    "paulino-nola": "Thánh Paulinô (khoảng 354–431) là một người giàu có và có chức quyền. Sau khi theo Chúa, ông cùng vợ bán của cải giúp người nghèo, rồi làm giám mục thành Nôla (Ý).",
    "fisher-more": "Thánh Gioan Fisher là giám mục, còn Thánh Tôma More là luật gia, từng giữ chức Đại Chưởng ấn nước Anh. Năm 1535, cả hai bị vua Henry VIII xử tử vì trung thành với Hội Thánh và với lương tâm mình. Thánh Tôma More là bổn mạng các chính khách.",
    "gioan-tay-gia": "Thánh Gioan Tẩy Giả là con ông Dacaria và bà Êlisabét, ra đời trước Chúa Giêsu sáu tháng. Ngài được sai đến dọn đường cho Chúa và chỉ cho mọi người thấy Chúa Giêsu là Chiên Thiên Chúa. Ngoài Chúa Giêsu và Đức Maria, ngài là vị thánh duy nhất được Hội Thánh mừng cả ngày sinh nhật.",
    "cyrillo-alexandria": "Thánh Cyrillô (khoảng 376–444) là giám mục thành Alexanđria. Tại Công đồng Êphêsô năm 431, ngài bảo vệ giáo lý Đức Maria là Mẹ Thiên Chúa. Ngài được tôn là tiến sĩ Hội Thánh.",
    "irene": "Thánh Irênê (khoảng 130–202) là giám mục thành Lyon (Pháp), từng học với Thánh Pôlycarpô. Ngài viết sách bảo vệ đức tin đúng đắn trước các lạc thuyết. Năm 2022, Đức Giáo hoàng Phanxicô tôn ngài làm tiến sĩ Hội Thánh với danh hiệu “Tiến sĩ của sự hiệp nhất”.",
    "phero-phaolo": "Thánh Phêrô là ngư phủ được Chúa Giêsu chọn làm đá tảng của Hội Thánh, còn Thánh Phaolô là Tông đồ của dân ngoại. Hai ngài đã rao giảng Tin Mừng và chịu tử đạo tại Rôma. Hội Thánh mừng kính hai cột trụ đức tin này trong cùng một ngày.",
    "tu-dao-roma": "Sau trận hỏa hoạn lớn ở Rôma năm 64, hoàng đế Nêrô đổ lỗi cho các Kitô hữu và giết hại rất nhiều người. Ngay sau lễ Thánh Phêrô và Thánh Phaolô, Hội Thánh kính nhớ những vị tử đạo tiên khởi ấy."
  };
  (function (o) { for (var k in o) BIO[k] = o[k]; })({
    /* tháng Bảy */
    "toma-tong-do": "Thánh Tôma là một trong mười hai Tông đồ. Lúc đầu ông không tin Chúa đã sống lại, nhưng khi gặp Chúa Phục Sinh, ông thốt lên: “Lạy Chúa tôi, lạy Thiên Chúa của tôi!” (Ga 20,28). Theo truyền thống, ngài đã đi rao giảng đến tận Ấn Độ.",
    "elisabet-bo-dao-nha": "Thánh Êlisabét (1271–1336) là hoàng hậu nước Bồ Đào Nha. Bà rất thương người nghèo và nhiều lần đứng ra hòa giải những cuộc xung đột trong hoàng tộc, nên được gọi là người kiến tạo hòa bình.",
    "anton-zaccaria": "Thánh Antôn Maria Zaccaria (1502–1539) từng học làm bác sĩ, sau trở thành linh mục. Ngài lập dòng Barnabite và hăng say giúp mọi người sống đạo sốt sắng, yêu mến Thánh Thể và học theo Thánh Phaolô.",
    "maria-goretti": "Thánh Maria Goretti (1890–1902) là một cô bé nhà nghèo ở Ý. Em bị một thanh niên tấn công và qua đời khi mới 11 tuổi, sau khi đã tha thứ cho người làm hại mình. Về sau người ấy hối cải và có mặt trong ngày em được tôn phong hiển thánh.",
    "trieu-vinh": "Thánh Augustinô Triệu Vinh là một người lính Trung Hoa, cảm phục đức tin của một vị giám mục bị giam nên đã theo đạo rồi trở thành linh mục. Ngài chịu tử đạo năm 1815. Hôm nay Hội Thánh kính nhớ ngài cùng 119 vị tử đạo Trung Hoa.",
    "benedicto": "Thánh Bênêđictô (khoảng 480–547) người Ý, lập đan viện Montê Cassinô và viết bản Luật dòng với tinh thần “cầu nguyện và làm việc”. Các đan viện theo luật của ngài đã gìn giữ đức tin và văn hóa châu Âu suốt nhiều thế kỷ. Ngài là bổn mạng châu Âu.",
    "henrico": "Thánh Henricô (973–1024) là vua nước Đức và hoàng đế. Ngài dùng quyền bính để phục vụ dân, xây dựng nhà thờ và giúp Hội Thánh canh tân.",
    "camillo": "Thánh Camillô (1550–1614) từng là một người lính ham mê cờ bạc. Sau khi hoán cải, ngài dành đời chăm sóc bệnh nhân và lập dòng Camillô với dấu chữ thập đỏ trên áo. Ngài là bổn mạng người bệnh và nhân viên y tế.",
    "bonaventura": "Thánh Bônaventura (1217–1274) là tu sĩ dòng Phanxicô, giáo sư thần học ở Paris, sau làm hồng y. Ngài dạy rằng tình yêu đưa con người đến gần Thiên Chúa. Ngài được tôn là tiến sĩ Hội Thánh.",
    "duc-me-carmel": "Núi Cát Minh (Carmel) ở Đất Thánh là nơi ngôn sứ Êlia cầu nguyện. Những ẩn sĩ sống trên núi này tôn kính Đức Mẹ, và từ đó hình thành Dòng Cát Minh. Áo Đức Bà là dấu chỉ lòng tin tưởng phó thác cho Mẹ.",
    "apollinare": "Thánh Apôlinariô là giám mục tiên khởi của thành Ravenna (Ý). Ngài chịu nhiều đau khổ vì rao giảng Tin Mừng và được tôn kính như một vị tử đạo.",
    "lorenso-brindisi": "Thánh Lôrensô Brinđisi (1559–1619) là linh mục dòng Capuxinô, biết nhiều ngôn ngữ và giảng thuyết rất hay. Ngài được tôn là tiến sĩ Hội Thánh.",
    "maria-madalena": "Thánh Maria Mađalêna được Chúa Giêsu chữa lành và đã theo Người đến tận chân Thập Giá. Sáng Phục Sinh, bà là người đầu tiên gặp Chúa sống lại và được sai đi báo tin cho các Tông đồ, nên được gọi là “Tông đồ của các Tông đồ”. Từ năm 2016, ngày kính bà được nâng lên bậc lễ kính.",
    "birgitta": "Thánh Birgitta (1303–1373) người Thụy Điển, là người vợ và người mẹ của tám người con. Sau khi chồng qua đời, bà lập Dòng Đấng Cứu Thế và sống cầu nguyện, suy niệm cuộc Thương Khó của Chúa. Bà là một trong các bổn mạng của châu Âu.",
    "sarbelio": "Thánh Sarbêliô Makhluf (1828–1898) là đan sĩ, linh mục người Libăng. Ngài sống ẩn tu, cầu nguyện và hãm mình suốt nhiều năm. Sau khi ngài qua đời, nhiều người được ơn lành nhờ lời chuyển cầu của ngài.",
    "giacobe": "Thánh Giacôbê, con ông Dêbêđê và là anh của Thánh Gioan, là một trong ba Tông đồ thân cận nhất của Chúa Giêsu. Ngài là Tông đồ đầu tiên chịu tử đạo, bị vua Hêrôđê giết vào khoảng năm 44 (Cv 12,2).",
    "gioakim-anna": "Theo truyền thống, Thánh Gioakim và Thánh Anna là cha mẹ của Đức Trinh Nữ Maria, tức là ông bà của Chúa Giêsu. Các ngài nhắc chúng ta biết ơn, yêu thương và cầu nguyện cho ông bà mình.",
    "anre-phu-yen": "Chân phước Anrê Phú Yên là một thầy giảng trẻ, được xem là vị tử đạo tiên khởi của Việt Nam. Ngài chịu chết vì đức tin ngày 26/7/1644 khi mới khoảng 19 tuổi, và được Đức Gioan Phaolô II phong chân phước năm 2000. Ngài là gương sáng cho các giáo lý viên và người trẻ.",
    "macta": "Chị em Mácta, Maria và người em trai Ladarô ở làng Bêtania là những người bạn thân thiết của Chúa Giêsu. Mácta tận tình đón tiếp Chúa, Maria ngồi lắng nghe lời Người, còn Ladarô được Chúa cho sống lại. Từ năm 2021, Hội Thánh mừng kính cả ba chị em trong cùng một ngày.",
    "phero-kim-ngon": "Thánh Phêrô Kim Ngôn (khoảng 380–450) là giám mục thành Ravenna (Ý). Ngài được gọi là “Kim Ngôn” (lời vàng) vì những bài giảng ngắn gọn mà sâu sắc. Ngài được tôn là tiến sĩ Hội Thánh.",
    "inhaxio-loyola": "Thánh Inhaxiô Loyola (1491–1556) từng là sĩ quan người Tây Ban Nha. Khi nằm dưỡng thương, ngài đọc sách về Chúa Giêsu và các thánh rồi quyết tâm đổi đời. Ngài lập Dòng Tên, sống cho “vinh danh Thiên Chúa hơn”.",

    /* tháng Tám */
    "anphongso": "Thánh Anphongsô Maria Liguori (1696–1787) từng là luật sư nổi tiếng ở Napôli (Ý), sau trở thành linh mục và lập Dòng Chúa Cứu Thế. Ngài viết nhiều sách giúp mọi người cầu nguyện, yêu mến Chúa và Đức Mẹ. Ngài là tiến sĩ Hội Thánh.",
    "eusebio": "Thánh Êusêbiô (khoảng 283–371) là giám mục thành Vercelli (Ý). Ngài bị đi đày vì bảo vệ đức tin vào thần tính của Chúa Giêsu, và đã cho các linh mục của mình sống chung như một cộng đoàn.",
    "eymard": "Thánh Phêrô Julianô Eymard (1811–1868) là linh mục người Pháp rất yêu mến Thánh Thể. Ngài lập Dòng Thánh Thể để tôn thờ Chúa Giêsu Thánh Thể và giúp mọi người năng rước lễ.",
    "vianney": "Thánh Gioan Maria Vianney (1786–1859) là cha xứ làng Ars nhỏ bé ở nước Pháp. Ngài học hành vất vả nhưng rất thánh thiện, mỗi ngày ngồi tòa giải tội nhiều giờ liền để đón tội nhân trở về. Ngài là bổn mạng các cha xứ.",
    "duc-ba-ca": "Đền thờ Đức Bà Cả ở Rôma được xây dựng sau Công đồng Êphêsô (năm 431), nơi Hội Thánh tuyên xưng Đức Maria là Mẹ Thiên Chúa. Đây là một trong những thánh đường cổ nhất kính Đức Mẹ.",
    "hien-dung": "Chúa Giêsu đưa ba môn đệ Phêrô, Giacôbê và Gioan lên núi cao và biến đổi hình dạng trước mặt các ông: dung nhan Người chói lọi như mặt trời. Tiếng Chúa Cha phán: “Đây là Con yêu dấu của Ta, hãy vâng nghe lời Người”. Biến cố này giúp các môn đệ vững tin trước cuộc khổ nạn.",
    "xito-2": "Thánh Xíttô II là Giáo hoàng bị bắt và xử tử năm 258 cùng bốn phó tế, khi đang cử hành phụng vụ với các tín hữu trong hầm mộ ở Rôma. Thánh Lôrensô chịu tử đạo ít ngày sau đó.",
    "cajetano": "Thánh Cajêtanô (1480–1547) là linh mục người Ý. Ngài cùng các bạn lập một dòng tu để canh tân đời sống hàng giáo sĩ, và mở nhiều nơi giúp đỡ người nghèo, người bệnh.",
    "daminh": "Thánh Đaminh (1170–1221) là linh mục người Tây Ban Nha, đã lập Dòng Anh em Giảng thuyết (Dòng Đaminh) để rao giảng chân lý bằng lời nói và đời sống khó nghèo. Theo truyền thống, ngài có công phổ biến việc lần chuỗi Mân Côi.",
    "edith-stein": "Thánh Têrêsa Bênêđicta Thánh Giá (Edith Stein, 1891–1942) là một nữ triết gia gốc Do Thái. Sau khi tìm được chân lý nơi Chúa Kitô, bà vào dòng Cát Minh. Bà bị giết tại trại tập trung Auschwitz năm 1942 và là một bổn mạng của châu Âu.",
    "lorenso": "Thánh Lôrensô là phó tế ở Rôma, coi sóc của cải của Hội Thánh để giúp người nghèo. Khi bị quan đòi nộp kho báu, ngài dẫn đến những người nghèo khó và nói đây là kho tàng của Hội Thánh. Ngài chịu tử đạo năm 258.",
    "clara": "Thánh Clara (1194–1253) là thiếu nữ thành Assisi, đã theo gương Thánh Phanxicô sống khó nghèo vì Chúa. Ngài lập Dòng Thánh Clara, các nữ tu chuyên chăm cầu nguyện.",
    "chantal": "Thánh Gioanna Phanxica de Chantal (1572–1641) là một người mẹ người Pháp. Sau khi chồng qua đời, bà được Thánh Phanxicô Salêsiô hướng dẫn và cùng ngài lập Dòng Thăm Viếng.",
    "pontiano-hippolyto": "Thánh Pontianô là Giáo hoàng, còn Thánh Hippôlytô là một linh mục từng bất đồng với các giáo hoàng. Cả hai cùng bị đày đến mỏ đá ở đảo Sardinia, ở đó đã làm hòa với nhau và chết vì đức tin khoảng năm 235.",
    "kolbe": "Thánh Maximilianô Maria Kolbe (1894–1941) là linh mục dòng Phanxicô người Ba Lan, rất yêu mến Đức Mẹ. Trong trại tập trung Auschwitz, ngài xin chết thay cho một người cha có gia đình. Ngài là gương mẫu của tình yêu dám hy sinh mạng sống vì anh em.",
    "len-troi": "Khi kết thúc cuộc đời trần thế, Đức Maria được Thiên Chúa đưa lên trời cả hồn lẫn xác. Năm 1950, Đức Giáo hoàng Piô XII long trọng công bố đây là tín điều đức tin. Ở Việt Nam đây là lễ buộc; Mẹ là dấu chỉ niềm hy vọng rằng chúng ta cũng được mời gọi về vinh quang với Chúa.",
    "stephano-hungari": "Thánh Stêphanô (khoảng 975–1038) là vị vua đầu tiên của nước Hungari. Ngài giúp dân tộc mình đón nhận Tin Mừng, xây dựng nhà thờ và cai trị công bằng.",
    "gioan-eudes": "Thánh Gioan Euđê (1601–1680) là linh mục người Pháp. Ngài đi giảng đạo khắp nơi, lo đào tạo linh mục và cổ võ lòng sùng kính Thánh Tâm Chúa Giêsu và Trái Tim Đức Mẹ.",
    "bernardo": "Thánh Bênađô (1090–1153) là viện phụ đan viện Clairvaux (Pháp). Ngài nổi tiếng với những bài giảng ngọt ngào về Chúa và Đức Mẹ, được gọi là “Tiến sĩ mật ngọt”, và đã giúp Dòng Xitô lan rộng.",
    "pio-10": "Thánh Piô X (1835–1914) là Giáo hoàng xuất thân từ một gia đình nghèo ở Ý. Ngài cho phép thiếu nhi được rước lễ lần đầu sớm hơn, khi đã biết phân biệt Bánh Thánh, và khuyến khích mọi người năng rước lễ. Vì thế ngài rất gần gũi với các em Thiếu Nhi Thánh Thể.",
    "dang-dinh-vien": "Thánh Giuse Đặng Đình Viên (khoảng 1787–1838) quê làng Tiên Chu (Hưng Yên), là một linh mục nhiệt thành phục vụ giáo dân trong thời cấm đạo. Khi lính tra tấn một cậu bé để bắt khai nơi ngài ẩn trốn, ngài đã tự bước ra nộp mình để cứu em. Ngài bị xử trảm tại Hưng Yên ngày 21/8/1838 và được tôn phong hiển thánh năm 1988. Ngài là Bổn mạng của Xứ đoàn chúng ta.",
    "nu-vuong": "Một tuần sau lễ Đức Mẹ Lên Trời, Hội Thánh mừng Đức Maria là Nữ Vương trời đất. Mẹ làm Nữ Vương không phải để được phục vụ, nhưng để chăm sóc và cầu bầu cho con cái mình. Lễ này do Đức Piô XII thiết lập năm 1954.",
    "rosa-lima": "Thánh Rôsa Lima (1586–1617) là vị thánh đầu tiên của châu Mỹ được tôn phong. Ngài sống cầu nguyện, hy sinh và chăm sóc người nghèo, người bệnh ngay tại nhà mình ở Lima (Pêru).",
    "bartolomeo": "Thánh Bartôlômêô, thường được nhận là ông Nathanaen, là một trong mười hai Tông đồ. Chúa Giêsu khen ông là người Israel chân thật, lòng dạ không gian dối (Ga 1,47). Theo truyền thống, ngài đã rao giảng Tin Mừng và chịu tử đạo.",
    "louis-phap": "Thánh Louis IX (1214–1270) là vua nước Pháp. Ngài cai trị công minh, cầu nguyện mỗi ngày và tự tay phục vụ người nghèo, người bệnh.",
    "calasanz": "Thánh Giuse Calasanz (1557–1648) là linh mục người Tây Ban Nha. Ngài mở trường học miễn phí cho trẻ em nghèo ở Rôma và lập một dòng tu chuyên dạy dỗ thiếu nhi.",
    "monica": "Thánh Mônica (khoảng 331–387) là mẹ của Thánh Augustinô. Suốt nhiều năm, bà kiên nhẫn cầu nguyện và khóc lóc xin cho con trai hoán cải, và Chúa đã nhận lời. Bà là gương mẫu cho các bà mẹ Công giáo.",
    "augustino": "Thánh Augustinô (354–430) thời trẻ sống buông thả và đi tìm hạnh phúc ở nhiều nơi. Nhờ lời cầu nguyện của mẹ là Thánh Mônica và những bài giảng của Thánh Ambrôsiô, ngài trở lại, rồi làm giám mục thành Hippô (Bắc Phi). Ngài dạy rằng lòng người chỉ được bình an khi nghỉ yên trong Chúa.",
    "gioan-bi-tram": "Thánh Gioan Tẩy Giả can đảm nói lên sự thật khi chỉ trích vua Hêrôđê lấy vợ của anh mình. Vì thế ngài bị bắt giam và bị chém đầu (Mc 6,17-29). Ngài đã sống và chết để làm chứng cho sự thật.",

    /* tháng Chín */
    "gregorio-ca": "Thánh Grêgôriô Cả (khoảng 540–604) từng là quan chức thành Rôma, rồi trở thành đan sĩ và Giáo hoàng. Ngài chăm lo người nghèo, sai các đan sĩ đi rao giảng ở nước Anh và tự gọi mình là “tôi tớ của các tôi tớ Thiên Chúa”. Ngài là tiến sĩ Hội Thánh.",
    "teresa-calcutta": "Mẹ Têrêsa (1910–1997) là nữ tu đã dành trọn đời phục vụ những người nghèo nhất ở Calcutta (Ấn Độ). Mẹ lập Dòng Thừa Sai Bác Ái, được trao giải Nobel Hòa bình năm 1979 và được phong hiển thánh năm 2016. Từ năm 2025, lễ nhớ của Mẹ được ghi vào Lịch Rôma chung.",
    "sinh-nhat-duc-me": "Chín tháng sau lễ Đức Mẹ Vô Nhiễm Nguyên Tội (8/12), Hội Thánh mừng sinh nhật Đức Maria. Sự ra đời của Mẹ như bình minh báo hiệu Đấng Cứu Thế sắp đến.",
    "phero-claver": "Thánh Phêrô Claver (1580–1654) là linh mục Dòng Tên người Tây Ban Nha. Tại hải cảng Cartagena (Côlômbia), suốt gần bốn mươi năm ngài chăm sóc hàng ngàn người nô lệ bị đưa từ châu Phi sang, và tự gọi mình là “nô lệ của những người nô lệ”.",
    "danh-duc-maria": "Tên Maria rất thân thương với các Kitô hữu. Lễ này mời chúng ta kêu cầu Danh Mẹ với lòng tin tưởng, như con cái gọi mẹ mình.",
    "kim-khau": "Thánh Gioan (khoảng 349–407) là Tổng Giám mục Constantinôpôli, giảng thuyết hay đến nỗi được gọi là “Kim Khẩu” (miệng vàng). Ngài can đảm lên tiếng bênh vực người nghèo nên bị đi đày và qua đời nơi lưu đày. Ngài là tiến sĩ Hội Thánh.",
    "thanh-gia": "Lễ Suy tôn Thánh Giá nhắc lại việc cung hiến Đền thờ Mộ Thánh ở Giêrusalem vào thế kỷ IV, nơi tôn kính Thánh Giá Chúa. Thánh Giá, xưa là dụng cụ hình phạt, nay trở thành dấu chỉ tình yêu và chiến thắng của Chúa Giêsu.",
    "sau-bi": "Ngay sau lễ Suy tôn Thánh Giá, chúng ta nhớ đến Đức Maria đứng dưới chân Thập Giá với nỗi đau như lưỡi gươm đâm thâu lòng Mẹ, như cụ Simêon đã nói trước (Lc 2,35). Mẹ đau khổ nhưng vẫn tin và hiệp thông với Con mình.",
    "cornelio-cypriano": "Thánh Cornêliô là Giáo hoàng, còn Thánh Cyprianô là giám mục thành Carthagô; hai vị sống vào thế kỷ III. Các ngài cùng gìn giữ sự hiệp nhất của Hội Thánh và nhân từ với những người từng chối đạo nay muốn quay về. Cả hai đều chịu tử đạo.",
    "bellarmino": "Thánh Rôbertô Bellarminô (1542–1621) là linh mục Dòng Tên, sau làm hồng y. Ngài soạn sách giáo lý ngắn gọn để dạy thiếu nhi và người bình dân. Ngài là tiến sĩ Hội Thánh.",
    "hildegard": "Thánh Hildegard Bingen (1098–1179) là nữ đan viện phụ người Đức. Bà viết sách về Thiên Chúa và thiên nhiên, sáng tác nhiều bài thánh ca và hiểu biết cả về cây thuốc. Năm 2012, Đức Bênêđictô XVI tôn bà làm tiến sĩ Hội Thánh.",
    "januario": "Thánh Januariô là giám mục thành Bênêvêntô (Ý), chịu tử đạo vào khoảng đầu thế kỷ IV. Ngài là bổn mạng thành Napôli, nơi còn lưu giữ di tích máu của ngài.",
    "tu-dao-han-quoc": "Đức tin đến Hàn Quốc nhờ các giáo dân tự tìm đọc sách đạo vào cuối thế kỷ XVIII. Trong những cuộc bách hại sau đó, nhiều tín hữu đã chết vì Chúa, trong đó có Thánh Anrê Kim Têgon, linh mục tiên khởi người Hàn, và giáo dân Phaolô Chung Hasang. Năm 1984, Đức Gioan Phaolô II phong hiển thánh cho 103 vị tử đạo Hàn Quốc.",
    "mattheu": "Thánh Mátthêu (còn gọi là Lêvi) từng là người thu thuế. Khi Chúa Giêsu gọi “Hãy theo Ta”, ông liền đứng dậy bỏ bàn thu thuế đi theo Người. Ngài là Tông đồ và là tác giả sách Tin Mừng thứ nhất.",
    "pio-pietrelcina": "Thánh Piô Pietrelcina (1887–1968), quen gọi là cha Piô, là linh mục dòng Capuxinô người Ý. Ngài dành nhiều giờ ngồi tòa giải tội và cầu nguyện, mang trên mình các dấu thánh giống vết thương của Chúa Giêsu. Ngài được phong hiển thánh năm 2002.",
    "cosma-damiano": "Thánh Cosma và Thánh Đamianô là hai anh em làm thầy thuốc, theo truyền thống là anh em sinh đôi. Các ngài chữa bệnh mà không lấy tiền và đã chịu tử đạo. Tên hai ngài có trong Kinh Nguyện Thánh Thể I.",
    "vinhson-phaolo": "Thánh Vinhsơn Phaolô (1581–1660) là linh mục người Pháp, cả đời phục vụ người nghèo. Ngài lập Tu hội Truyền giáo và cùng Thánh Louise de Marillac lập Tu hội Nữ tử Bác ái. Ngài là bổn mạng các hội đoàn bác ái.",
    "venceslao": "Thánh Venceslaô (khoảng 907–935) là công tước xứ Bohemia (nay thuộc Cộng hòa Séc). Ngài sống đạo đức, thương người nghèo, nhưng bị chính em trai sát hại. Ngài là bổn mạng của người Séc.",
    "lorenzo-ruiz": "Thánh Lôrensô Ruiz là một giáo dân người Philippines có vợ con. Năm 1637, ngài cùng các bạn bị giết ở Nhật Bản vì không chịu chối đạo. Ngài là vị thánh tử đạo đầu tiên của Philippines.",
    "tong-lanh-thien-than": "Hôm nay Hội Thánh mừng ba Tổng lãnh Thiên thần có tên trong Kinh Thánh: Micae (“Ai bằng Thiên Chúa?”) chiến đấu chống sự dữ; Gabriel báo tin vui cho Đức Maria; Raphael đồng hành với cậu Tôbia và chữa lành ông Tôbít. Các ngài là sứ giả và người bảo vệ của Thiên Chúa.",
    "gieronimo": "Thánh Giêrônimô (khoảng 347–420) là linh mục rất giỏi các ngôn ngữ cổ. Ngài sống nhiều năm ở Bêlem để dịch Kinh Thánh sang tiếng Latinh. Ngài dạy rằng không biết Kinh Thánh là không biết Chúa Kitô.",

    /* tháng Mười */
    "teresa-hai-dong": "Thánh Têrêsa Hài Đồng Giêsu (1873–1897) vào dòng Cát Minh ở Lisieux (Pháp) khi mới 15 tuổi và qua đời lúc 24 tuổi. Chị dạy “con đường thơ ấu”: làm những việc nhỏ bé hằng ngày với tình yêu lớn và tin tưởng vào Chúa như em bé tin cha mẹ. Chị là bổn mạng các xứ truyền giáo và là tiến sĩ Hội Thánh.",
    "thien-than-ho-thu": "Thiên Chúa trao cho mỗi người chúng ta một Thiên thần Hộ thủ để gìn giữ và soi sáng ta trên đường về với Chúa. Chúa Giêsu nói thiên thần của các em nhỏ luôn được chiêm ngưỡng nhan Cha trên trời (Mt 18,10).",
    "phanxico-assisi": "Thánh Phanxicô (khoảng 1181–1226) là con một thương gia giàu có ở Assisi (Ý). Ngài từ bỏ tất cả để sống nghèo khó như Chúa Giêsu, yêu thương mọi người và mọi loài Chúa dựng nên. Ngài lập Dòng Anh em Hèn mọn và là bổn mạng của những người chăm sóc môi trường.",
    "faustina": "Thánh Faustina Kowalska (1905–1938) là nữ tu người Ba Lan. Chúa Giêsu tỏ cho chị biết lòng thương xót bao la của Người, và chị đã ghi lại trong cuốn Nhật ký. Nhờ chị mà có bức ảnh Lòng Chúa Thương Xót với hàng chữ “Lạy Chúa Giêsu, con tín thác vào Chúa”.",
    "bruno": "Thánh Brunô (khoảng 1030–1101) là một giáo sư nổi tiếng, rồi bỏ tất cả để sống cầu nguyện trong núi vắng. Ngài lập Dòng Khổ tu Carthusiô, sống thinh lặng để lắng nghe Chúa.",
    "man-coi": "Lễ Đức Mẹ Mân Côi nhắc lại chiến thắng Lepanto năm 1571 mà các Kitô hữu tin là nhờ lần chuỗi Mân Côi. Khi lần chuỗi, chúng ta cùng Đức Mẹ suy ngắm cuộc đời Chúa Giêsu qua các mầu nhiệm Vui, Sáng, Thương, Mừng. Tháng Mười được gọi là tháng Mân Côi.",
    "dionysio": "Thánh Điônysiô là giám mục tiên khởi của thành Paris. Ngài cùng hai người bạn chịu tử đạo vào khoảng thế kỷ III. Ngài là bổn mạng nước Pháp.",
    "gioan-leonardi": "Thánh Gioan Lêônarđi (khoảng 1541–1609) từng là dược sĩ, rồi trở thành linh mục ở Lucca (Ý). Ngài dạy giáo lý cho trẻ em, lập một tu hội linh mục và góp phần khởi đầu cơ quan truyền giáo của Tòa Thánh.",
    "newman": "Thánh Gioan Henry Newman (1801–1890) là một mục sư Anh giáo nổi tiếng ở Oxford. Sau nhiều năm tìm kiếm chân lý, ngài gia nhập Giáo hội Công giáo, trở thành linh mục rồi hồng y. Ngài được phong hiển thánh năm 2019, được tôn làm tiến sĩ Hội Thánh năm 2025, và từ năm 2026 lễ nhớ của ngài được ghi vào Lịch Rôma chung.",
    "gioan-23": "Thánh Gioan XXIII (1881–1963) là con một gia đình nông dân nghèo ở Ý. Khi làm Giáo hoàng, ngài hiền hậu, vui tươi và đã triệu tập Công đồng Vaticanô II. Ngài được phong hiển thánh năm 2014; ngày lễ nhớ là ngày khai mạc Công đồng (11/10/1962).",
    "callisto": "Thánh Callistô I từng là nô lệ, sau làm phó tế coi sóc nghĩa trang của Hội Thánh ở Rôma (nay gọi là hầm mộ Thánh Callistô), rồi làm Giáo hoàng. Ngài chịu tử đạo khoảng năm 222.",
    "teresa-avila": "Thánh Têrêsa Avila (1515–1582) là nữ tu dòng Cát Minh người Tây Ban Nha. Ngài canh tân dòng Cát Minh và viết nhiều sách dạy cầu nguyện như một cuộc trò chuyện thân tình với Chúa. Năm 1970, ngài là người nữ đầu tiên được tôn làm tiến sĩ Hội Thánh.",
    "hedwige": "Thánh Hedwige (1174–1243) là nữ công tước xứ Silesia (Ba Lan). Bà dùng của cải để lập bệnh viện, đan viện và giúp người nghèo; sau khi chồng qua đời, bà sống trong đan viện.",
    "alacoque": "Thánh Margarita Maria Alacoque (1647–1690) là nữ tu Dòng Thăm Viếng ở Paray-le-Monial (Pháp). Chúa Giêsu tỏ cho chị biết Trái Tim yêu thương của Người, và từ đó lòng sùng kính Thánh Tâm cùng việc rước lễ Thứ Sáu đầu tháng được lan rộng.",
    "inhaxio-antiokia": "Thánh Inhaxiô là giám mục thành Antiôkia. Khoảng năm 107, ngài bị giải về Rôma để xử tử và trên đường đi đã viết bảy lá thư cho các cộng đoàn. Ngài ví mình như hạt lúa mì được nghiền nát để trở nên bánh tinh tuyền dâng Chúa Kitô.",
    "luca": "Thánh Luca là thầy thuốc và là bạn đồng hành của Thánh Phaolô. Ngài viết sách Tin Mừng thứ ba và sách Công vụ Tông đồ, kể nhiều về lòng thương xót của Chúa và về Đức Maria.",
    "brebeuf-jogues": "Thánh Gioan Brêbeuf, Thánh Isaac Jogues và các bạn là những linh mục, tu sĩ Dòng Tên người Pháp đến truyền giáo cho thổ dân ở Canađa và Bắc Mỹ. Các ngài chịu tử đạo trong những năm 1642–1649.",
    "phaolo-thanh-gia": "Thánh Phaolô Thánh Giá (1694–1775) là linh mục người Ý, lập Dòng Thương Khó. Ngài giảng về cuộc Thương Khó của Chúa Giêsu như dấu chứng lớn nhất của tình yêu Thiên Chúa.",
    "gioan-phaolo-2": "Thánh Gioan Phaolô II (1920–2005) là Giáo hoàng người Ba Lan, đi thăm hơn một trăm quốc gia và rất yêu mến giới trẻ; ngài khởi xướng Đại hội Giới trẻ Thế giới. Năm 1988, chính ngài tôn phong 117 Thánh Tử Đạo Việt Nam. Ngài được phong hiển thánh năm 2014.",
    "capistrano": "Thánh Gioan Capistranô (1386–1456) từng là luật gia và quan cai trị, sau vào dòng Phanxicô. Ngài đi giảng thuyết khắp châu Âu, kêu gọi mọi người sám hối.",
    "claret": "Thánh Antôn Maria Claret (1807–1870) là linh mục người Tây Ban Nha, lập Dòng Con Trái Tim Vô Nhiễm Đức Mẹ (Dòng Claret), sau làm Tổng Giám mục Santiago de Cuba. Ngài rất chú trọng việc in và phổ biến sách báo Công giáo.",
    "simon-giuda": "Thánh Simon (biệt danh “Nhiệt Thành”) và Thánh Giuđa Tađêô là hai trong mười hai Tông đồ. Theo truyền thống, hai ngài đã cùng đi rao giảng Tin Mừng và chịu tử đạo.",

    /* tháng Mười Một */
    "cac-thanh": "Lễ Các Thánh mừng kính tất cả những người đã sống thánh thiện và đang hưởng hạnh phúc với Chúa trên trời, kể cả những vị không ai biết tên. Lễ nhắc chúng ta rằng ai cũng được mời gọi nên thánh ngay trong đời sống hằng ngày. Ở Việt Nam đây là lễ buộc.",
    "cau-hon": "Hôm nay Hội Thánh cầu nguyện cho tất cả các tín hữu đã qua đời, đặc biệt cho ông bà, cha mẹ và người thân của chúng ta. Lời cầu nguyện, việc lành và Thánh lễ của chúng ta có thể giúp các linh hồn sớm được hưởng nhan thánh Chúa.",
    "martino-porres": "Thánh Martinô Porres (1579–1639) là tu sĩ dòng Đaminh ở Lima (Pêru), con của một quý ông Tây Ban Nha và một phụ nữ da màu. Ngài làm những việc bình thường trong tu viện, chăm sóc người bệnh và cả các con vật với lòng khiêm nhường, yêu thương.",
    "borromeo": "Thánh Carôlô Borrômêô (1538–1584) là Tổng Giám mục Milanô (Ý). Ngài lập chủng viện, lo dạy giáo lý và tận tình chăm sóc người dân trong trận dịch hạch năm 1576.",
    "lateran": "Đền thờ Latêranô ở Rôma là nhà thờ chính tòa của Đức Giáo hoàng, được gọi là “mẹ và đầu của mọi nhà thờ”. Lễ cung hiến đền thờ này nhắc chúng ta hiệp nhất với Đức Thánh Cha, và mỗi người chúng ta cũng là đền thờ của Chúa Thánh Thần.",
    "leo-ca": "Thánh Lêô Cả (mất năm 461) là Giáo hoàng nổi tiếng với những lá thư giải thích rõ Chúa Giêsu là Thiên Chúa thật và người thật. Ngài cũng can đảm gặp vua Attila để bảo vệ thành Rôma.",
    "martino-tours": "Thánh Martinô (khoảng 316–397) từng là một người lính. Truyền thống kể ngài đã cắt đôi chiếc áo choàng chia cho một người ăn xin, và đêm ấy thấy Chúa Giêsu mặc nửa chiếc áo đó. Về sau ngài làm giám mục thành Tours (Pháp).",
    "giosaphat": "Thánh Giosaphát (khoảng 1580–1623) sinh ở Ucraina, là đan sĩ rồi Tổng Giám mục Polotsk thuộc Giáo hội Công giáo nghi lễ Đông phương. Ngài hết lòng xây dựng sự hiệp nhất giữa các Kitô hữu Đông phương với Đức Giáo hoàng, và bị những người chống đối sát hại năm 1623. Ngài nhắc chúng ta cầu nguyện cho mọi Kitô hữu được nên một.",
    "alberto": "Thánh Albertô Cả (khoảng 1200–1280) là tu sĩ dòng Đaminh, giám mục, và là nhà bác học hiểu biết cả thần học lẫn khoa học tự nhiên. Ngài là thầy của Thánh Tôma Aquinô và là bổn mạng các nhà khoa học.",
    "margarita-scotland": "Thánh Margarita (khoảng 1045–1093) là hoàng hậu nước Scotland. Bà là người mẹ chăm lo giáo dục tám người con, siêng năng cầu nguyện và hằng ngày giúp đỡ người nghèo, trẻ mồ côi.",
    "gertrude": "Thánh Gertruđê (1256 – khoảng 1302) là nữ đan sĩ người Đức, thường được gọi là Gertruđê Cả. Ngài có đời sống cầu nguyện sâu xa và là một trong những người sớm cổ võ lòng sùng kính Thánh Tâm Chúa Giêsu.",
    "elisabet-hungari": "Thánh Êlisabét (1207–1231) là công chúa nước Hungari. Dù sống trong lâu đài, bà luôn chăm sóc người nghèo, lập bệnh viện và tự tay phục vụ người bệnh. Bà qua đời khi mới 24 tuổi.",
    "cung-hien-phero-phaolo": "Hội Thánh mừng kỷ niệm cung hiến hai đền thờ lớn ở Rôma được xây trên mộ Thánh Phêrô và Thánh Phaolô. Mộ hai vị Tông đồ, cột trụ của đức tin, là nơi hành hương của tín hữu khắp thế giới.",
    "dang-minh": "Truyền thống kể rằng khi còn nhỏ, Đức Maria được cha mẹ đưa vào Đền thờ để dâng cho Thiên Chúa. Lễ này mời chúng ta, như Mẹ, dâng trọn cuộc đời mình cho Chúa từ khi còn bé.",
    "cecilia": "Thánh Cêcilia là một thiếu nữ Rôma chịu tử đạo vào khoảng thế kỷ III. Truyền thống kể rằng ngài luôn hát ca ngợi Chúa trong lòng, vì thế ngài là bổn mạng các ca đoàn và giới âm nhạc.",
    "clemente": "Thánh Clêmentê I là Giáo hoàng thứ tư sau Thánh Phêrô, vào cuối thế kỷ I. Lá thư ngài gửi các tín hữu ở Côrintô khuyên họ sống hòa thuận là một văn bản rất xưa của Hội Thánh.",
    "columbano": "Thánh Côlumbanô (khoảng 543–615) là đan sĩ người Ailen. Ngài cùng các bạn đi qua nước Pháp, Thụy Sĩ và Ý để rao giảng và lập nhiều đan viện.",
    "tu-dao-vn": "Suốt mấy thế kỷ, rất nhiều tín hữu Việt Nam đã đổ máu vì đức tin. Ngày 19/6/1988, Đức Gioan Phaolô II tôn phong 117 vị lên bậc hiển thánh (96 vị người Việt và 21 vị thừa sai), gồm giám mục, linh mục, thầy giảng và nhiều giáo dân, trong đó có Thánh Anrê Dũng Lạc và Thánh Giuse Đặng Đình Viên, Bổn mạng Xứ đoàn. Các ngài là Bổn mạng Giáo hội Việt Nam.",
    "catarina-alexandria": "Theo truyền thống, Thánh Catarina là một thiếu nữ thông thái ở thành Alexanđria (Ai Cập), chịu tử đạo vào đầu thế kỷ IV. Ngài là bổn mạng các triết gia và sinh viên.",
    "anre": "Thánh Anrê là anh của Thánh Phêrô và là một ngư phủ. Ngài là một trong những người đầu tiên theo Chúa Giêsu và đã dẫn em mình đến gặp Chúa (Ga 1,40-42). Truyền thống kể ngài chịu tử đạo trên thập giá hình chữ X.",

    /* tháng Mười Hai */
    "xavie": "Thánh Phanxicô Xaviê (1506–1552) là một trong những thành viên đầu tiên của Dòng Tên. Ngài đi truyền giáo ở Ấn Độ, quần đảo Mã Lai và Nhật Bản, rửa tội cho rất nhiều người, rồi qua đời trên một hòn đảo gần Trung Hoa. Ngài là bổn mạng các xứ truyền giáo.",
    "damasceno": "Thánh Gioan Đamascênô (khoảng 675–749) là đan sĩ, linh mục ở gần Giêrusalem. Ngài viết nhiều sách giải thích đức tin và bảo vệ việc tôn kính ảnh thánh. Ngài là tiến sĩ Hội Thánh.",
    "nicola": "Thánh Nicôla là giám mục thành Myra (nay thuộc Thổ Nhĩ Kỳ) vào thế kỷ IV. Truyền thống kể ngài âm thầm tặng quà cho người nghèo, nhất là trẻ em, và hình ảnh “ông già Noel” bắt nguồn từ ngài.",
    "ambrosio": "Thánh Ambrôsiô (khoảng 340–397) đang làm quan tổng trấn thì được dân thành Milanô chọn làm giám mục khi chưa lãnh Bí tích Rửa Tội. Ngài giảng thuyết hay, sáng tác thánh ca và đã rửa tội cho Thánh Augustinô. Ngài là tiến sĩ Hội Thánh.",
    "vo-nhiem": "Ngay từ giây phút đầu tiên hiện hữu trong lòng mẹ, Đức Maria đã được Thiên Chúa gìn giữ khỏi mọi vết nhơ tội nguyên tổ, để chuẩn bị làm Mẹ Đấng Cứu Thế. Năm 1854, Đức Giáo hoàng Piô IX công bố tín điều Đức Mẹ Vô Nhiễm Nguyên Tội.",
    "juan-diego": "Thánh Gioan Điđacô (Juan Diego) là một nông dân người bản xứ ở Mêhicô. Năm 1531, Đức Mẹ hiện ra với ông trên đồi Tepeyac và để lại hình ảnh của Mẹ trên tấm áo choàng của ông.",
    "loreto": "Đền thánh Loretô (Ý) gìn giữ một ngôi nhà nhỏ, theo truyền thống là ngôi nhà của Thánh Gia ở Nadarét. Lễ nhớ này được thêm vào lịch chung năm 2019, nhắc chúng ta về mầu nhiệm Con Thiên Chúa làm người và về mái ấm gia đình. Đức Mẹ Loretô là bổn mạng những người đi máy bay.",
    "damaso": "Thánh Đamasô I (khoảng 305–384) là Giáo hoàng đã khuyến khích Thánh Giêrônimô dịch Kinh Thánh sang tiếng Latinh. Ngài cũng tu sửa các hầm mộ và ghi lại những lời ca ngợi các vị tử đạo.",
    "guadalupe": "Năm 1531, Đức Mẹ hiện ra với Thánh Gioan Điđacô ở Mêhicô với dung mạo một thiếu nữ bản xứ. Hình Đức Mẹ in trên áo choàng của ông vẫn được tôn kính đến nay. Đức Mẹ Guađalupê là bổn mạng châu Mỹ.",
    "lucia": "Thánh Luxia là một thiếu nữ ở Syracusa (đảo Sicilia, Ý), chịu tử đạo khoảng năm 304. Tên Luxia nghĩa là “ánh sáng”, nhắc chúng ta sống như con cái sự sáng. Tên ngài có trong Kinh Nguyện Thánh Thể I.",
    "gioan-thanh-gia": "Thánh Gioan Thánh Giá (1542–1591) là linh mục dòng Cát Minh người Tây Ban Nha. Ngài cùng Thánh Têrêsa Avila canh tân dòng Cát Minh, từng bị giam cầm và chịu nhiều đau khổ, nhưng đã viết những bài thơ tuyệt đẹp về tình yêu Thiên Chúa. Ngài là tiến sĩ Hội Thánh.",
    "canisio": "Thánh Phêrô Canisiô (1521–1597) là linh mục Dòng Tên người Hà Lan. Ngài soạn sách giáo lý giúp người Công giáo ở Đức và các nước lân cận hiểu và giữ vững đức tin. Ngài là tiến sĩ Hội Thánh.",
    "gioan-kety": "Thánh Gioan Kêty (1390–1473) là linh mục, giáo sư Đại học Cracôvia (Ba Lan). Ngài nổi tiếng thương người nghèo, thường cho họ cả quần áo, giày dép của mình.",
    "stephano": "Ngay sau lễ Giáng Sinh, Hội Thánh mừng Thánh Stêphanô, một trong bảy phó tế đầu tiên và là vị tử đạo tiên khởi. Khi bị ném đá, ngài cầu xin Chúa tha tội cho những người giết mình, giống như Chúa Giêsu (Cv 7,59-60).",
    "gioan-tong-do": "Thánh Gioan, em của Thánh Giacôbê, là người môn đệ được Chúa Giêsu thương mến. Ngài được Chúa trao Đức Maria làm mẹ dưới chân Thập Giá, và đã viết sách Tin Mừng thứ tư cùng những lá thư nói nhiều về tình yêu.",
    "anh-hai": "Vua Hêrôđê vì sợ mất ngôi đã ra lệnh giết các bé trai ở Bêlem, mong giết được Hài Nhi Giêsu (Mt 2,16-18). Các em bé vô tội ấy được Hội Thánh tôn kính như những vị tử đạo. Hôm nay chúng ta cầu nguyện cho trẻ em được bảo vệ và yêu thương.",
    "becket": "Thánh Tôma Becket (1118–1170) từng là Chưởng ấn rồi làm Tổng Giám mục Canterbury (Anh). Ngài bảo vệ quyền tự do của Hội Thánh trước nhà vua và bị sát hại ngay trong nhà thờ chính tòa.",
    "sylvestro": "Thánh Sylvestrô I làm Giáo hoàng từ năm 314 đến năm 335, khi Hội Thánh vừa được tự do sau những cuộc bách hại. Dưới thời ngài, nhiều đền thờ lớn ở Rôma được xây dựng."
  });

  function missingBios() {
    var miss = [], seen = {}, i, ids = ["giang-sinh", "thanh-gia-that", "me-thien-chua", "hien-linh", "chiu-phep-rua", "le-tro", "le-tro-doi", "le-la",
      "tuan-thanh", "tiec-ly", "thuong-kho", "canh-thuc", "phuc-sinh", "bat-nhat-phuc-sinh", "long-thuong-xot", "thang-thien", "hien-xuong", "ba-ngoi",
      "minh-mau-thanh", "thanh-tam", "kito-vua", "duc-me-thu-bay", "me-hoi-thanh", "trai-tim-duc-me", "tet-giao-thua", "tet-mong-1", "tet-mong-2", "tet-mong-3"];
    for (i = 0; i < SANCTORAL.length; i++) ids.push(SANCTORAL[i][2]);
    for (i = 0; i < ids.length; i++) if (!BIO[ids[i]] && !seen[ids[i]]) { miss.push(ids[i]); seen[ids[i]] = 1; }
    return miss;
  }
  /* nguồn tham khảo cho các mục riêng (hiển thị ở trang Lịch Công giáo) */
  var SOURCES = [
    { text: "Lời Chúa hằng ngày – Vatican News tiếng Việt", url: "https://www.vaticannews.va/vi/loi-chua-hang-ngay.html" },
    { text: "Ủy ban Phụng tự HĐGMVN: Thông báo về việc cử hành Lễ Tro năm 2026 (đặc ân ngày 26/11/1998)", url: "https://hdgmvietnam.com/chi-tiet/uy-ban-phung-tu-thong-bao-ve-viec-cu-hanh-le-tro-nam-2026" },
    { text: "Giáo phận Thái Bình: Đền Thánh kính Lòng Chúa Thương Xót Bác Trạch", url: "https://giaophanthaibinh.net/den-thanh-kinh-long-chua-thuong-xot-bac-trach" },
    { text: "Bộ Phụng tự: Sắc lệnh ghi Thánh Gioan Henry Newman vào Lịch Rôma chung (9/11/2025)", url: "https://www.vatican.va/content/romancuria/en/dicasteri/dicastero-culto-divino-e-disciplina-sacramenti/documenti/20251109-decreto-iscrizione-newman.html" },
    { text: "Phòng Báo chí Tòa Thánh: Thánh Têrêsa Calcutta vào Lịch Rôma chung (11/2/2025)", url: "https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2025/02/11/250211b.html" },
    { text: "Tổng Giáo phận Hà Nội: Thánh Giuse Đặng Đình Viên, linh mục (1787–1838)", url: "https://www.tonggiaophanhanoi.org/ngay-21-8-thanh-giuse-dang-dinh-vien-linh-muc-1787-1838/" }
  ];

  root.LICH = {
    version: "1.0.0",
    sources: SOURCES,
    _missingBios: missingBios,
    info: info,
    month: month,
    range: range,
    easter: function (y) { return dateOf(easterJd(y)); },
    lunar: lunar,
    solar: solar,
    year: keyDates,
    colors: COLORS,
    seasons: SEASONS,
    ranks: RANKNAME,
    _jdn: jdn
  };
})(window);
