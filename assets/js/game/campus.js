// ============================================================================
//  KHUÔN VIÊN XỨ ĐOÀN — dựng thêm 9 khu mà mô hình tham quan chưa có
// ============================================================================
//  Mô hình 3D sẵn có đã cho ta: Đền Thánh, thềm bậc, quảng trường lát đá,
//  đài Đức Mẹ La Vang, hàng cọ, cột đèn. File này dựng thêm:
//
//    Z01 cổng chính      Z02 cổng phụ        Z03 quán cô Xúc Xích
//    Z05 nhà Giáo lý     Z06 mái hiên        Z07 nhà xứ
//    Z10 sân khấu        Z11 phòng âm thanh  Z13 bãi xe
//    + tường rào, cột cờ, bốn ô xếp hàng, ghế đá, bụi cây trốn
//
//  HỆ TOẠ ĐỘ (mét), lấy theo mô hình sẵn có:
//    Nhà thờ   : x -21..21,  z -95..12
//    Thềm bậc  : x -19..19,  z 0.6..10,  cao y = 1.2
//    Quảng trường lát đá sẵn: x -34..34, z 12..132
//    Tháp chuông: tâm x = ±10.7
//  Càng +z càng ra xa nhà thờ (phía cổng chính).
// ============================================================================

import * as THREE from 'three';
import { Batch, mat, boxMM, norm, srand, rnd, rr } from '../church3d/util.js';
import * as T from '../church3d/textures.js';

// Cao độ thềm nhà thờ (D.F trong mô hình gốc).
const F = 1.2;

// ---------------------------------------------------------------------------
//  KÍCH THƯỚC CHÍNH — sửa ở đây là dịch được cả khu
// ---------------------------------------------------------------------------
export const KT = {
  // tường rào
  tuongX: 62, tuongZ: 134, tuongNam: 15, tuongCao: 2.4, tuongDay: 0.4,
  // cổng chính (trên tường bắc)
  congMo: 9,
  // cổng phụ (trên tường tây), khoảng z
  congPhuZ0: 80, congPhuZ1: 86,
  // nhà Giáo lý
  glX0: 46, glX1: 58, glZ0: 40, glZ1: 94, glCao: 4.2,
  hlX0: 41.2, hlX1: 46, mhY: 3.4,           // hành lang + cao độ mái hiên
  // nhà xứ
  nxX0: 44, nxX1: 58, nxZ0: 102, nxZ1: 120, nxCao: 7.2,
  // sân khấu
  skX0: -56, skX1: -44, skZ0: 46, skZ1: 60, skCao: 1.0,
  // phòng âm thanh
  atX0: -58, atX1: -50, atZ0: 64, atZ1: 72, atCao: 3.2,
  // bãi xe
  bxX0: -56, bxX1: -44, bxZ0: 98, bxZ1: 116, bxCao: 2.6,
  // quán cổng (ngoài tường tây)
  quanX: -70, quanZ: 83,
  // cột cờ
  coX: 0, coZ: 24, coCao: 11,
};

// ---------------------------------------------------------------------------
//  ĐIỂM ĐÁNH DẤU (tương ứng mục 6 của tài liệu thiết kế)
// ---------------------------------------------------------------------------
export const MOC = {
  // --- 13 khu vực ---
  Z01_CONG_CHINH: [0, 130],
  Z02_CONG_PHU: [-60, 83],
  Z03_QUAN_CONG: [KT.quanX + 4, KT.quanZ],
  Z04_SAN_CHINH: [0, 31],
  Z05_NHA_GIAO_LY: [43.6, 66],
  Z06_MAI_HIEN: [43.6, 64],
  Z07_NHA_XU: [50, 111],
  Z08_DAI_DUC_ME: [-31, 20],
  Z09_THAP_CHUONG: [-12.5, 12.6],
  Z10_SAN_KHAU: [-50, 53],
  Z11_PHONG_AM_THANH: [-54, 68],
  Z12_NHA_THO: [0, 8],
  Z13_BAI_XE: [-50, 107],

  // --- bốn ô xếp hàng trước cột cờ, từ trái sang ---
  HANG_CHIEN_CON: [-5.25, 32],
  HANG_AU_NHI: [-1.75, 32],
  HANG_THIEU_NHI: [1.75, 32],
  HANG_NGHIA_SI: [5.25, 32],

  // --- lộ trình tuần tra (mục 6.3) ---
  WP_HT_A_01: [-4.5, 129.5],
  WP_HT_B_01: [4.5, 129.5],
  WP_HT_C_01: [0, 31], WP_HT_C_02: [-27, 25], WP_HT_C_03: [-46, 103], WP_HT_C_04: [-18, 78],
  WP_HT_D_01: [43.6, 44], WP_HT_D_02: [43.6, 90],
  WP_HT_E_01: [47, 112], WP_HT_E_02: [-12, 17], WP_HT_E_03: [-41, 54],
  WP_TRUM_01: [-27, 22], WP_TRUM_02: [-2, 14],
  WP_BHG2_01: [45, 104], WP_BHG2_02: [2, 34],
  WP_BV_01: [-46, 105], WP_BV_02: [-13, 15], WP_BV_03: [43.6, 58], WP_BV_04: [-20, 95],

  // --- điểm trốn ---
  TRON_SAU_DAI_DUC_ME: [-37, 20],
  TRON_GAM_SAN_KHAU: [-50, 53],
  TRON_LUM_CAY_DONG: [27, 72],
  TRON_LUM_CAY_TAY: [-27, 112],
  TRON_SAU_QUAN: [-73, 90],
  TRON_GOC_BAI_XE: [-54, 114],

  // --- chỗ đậu xe ---
  XE_DAP_MINI: [-52.5, 101],
  XE_DAP_DIEN: [-48.5, 101],
  XE_LOA: [-53, 66.5],
  XE_LOI: [-52.5, 112],

  // --- điểm tương tác ---
  BAN_CHI_SO: [43.6, 50],
  HOP_CAU_DAO: [-14.6, 12.4],
  THANG_GO: [51, 123],
  CHO_DUNG_THANG: [43.6, 64],
  KHAN_TREN_MAI: [43.0, 64],
  LUA_TRAI: [-38, 53],
  SPAWN: [43.6, 68],
  CUA_LOP_HOC: [45.9, 66],
};

export function mocV3(ten, y = 0) {
  const m = MOC[ten];
  if (!m) { console.warn('[campus] không có mốc', ten); return new THREE.Vector3(); }
  return new THREE.Vector3(m[0], y, m[1]);
}

// ---------------------------------------------------------------------------
//  VẬT LIỆU THÊM CHO GAME
// ---------------------------------------------------------------------------
export function themVatLieuGame(M) {
  const lam = (o) => new THREE.MeshLambertMaterial(o);
  const bang = (txt, w, h, bg, fg) => lam({ map: T.plaque(txt, w, h, bg, fg) });

  M.gTuong = lam({ map: T.stucco('#d6cdbd', 'gtuong') });
  M.gTruTuong = lam({ map: T.stucco('#b9ab95', 'gtru') });
  M.gSat = new THREE.MeshPhongMaterial({ color: 0x2f3338, shininess: 40, specular: 0x555555 });
  M.gTole = lam({ color: 0x5a7fa8 });
  M.gToleDo = lam({ color: 0xb4532f });
  M.gGo = lam({ map: T.wood('g', '#8a5a33') });
  M.gGoSan = lam({ map: T.wood('gs', '#6a4428') });
  M.gVach = lam({ color: 0xf4f2ec });            // vạch sơn trắng
  M.gBeTong = lam({ map: T.stucco('#9c9c98', 'gbt') });
  M.gCo = lam({ color: 0xc8161d, side: THREE.DoubleSide });
  M.gCoVang = lam({ color: 0xe8c22a, side: THREE.DoubleSide });
  M.gBui = lam({ color: 0x3f6b2e });
  M.gNhua = lam({ color: 0x2a6fb0 });            // bàn ghế nhựa quán
  M.gNhuaDo = lam({ color: 0xc0392b });
  M.gInox = new THREE.MeshPhongMaterial({ color: 0xb8bcc0, shininess: 70, specular: 0x999999 });
  M.gKinh = lam({ color: 0x9fc4d8, transparent: true, opacity: 0.45 });
  M.gLoa = lam({ color: 0x23262a });
  M.gDen = new THREE.MeshBasicMaterial({ color: 0xfff3d0 });

  M.bangCong = bang('ĐỀN THÁNH BÁC TRẠCH', 1024, 96, '#c8161d', '#ffffff');
  M.bangGiaoLy = bang('NHÀ GIÁO LÝ', 512, 96, '#1d4e89', '#ffffff');
  M.bangNhaXu = bang('NHÀ XỨ', 256, 96, '#7a1f17', '#f3e3b0');
  M.bangAmThanh = bang('PHÒNG ÂM THANH', 512, 96, '#2b2b2e', '#e8d39a');
  M.bangBaiXe = bang('BÃI XE', 256, 96, '#2b2b2e', '#e8d39a');
  M.bangQuan = bang('XÚC XÍCH · TRÀ TẮC', 512, 96, '#e8c22a', '#7a1f17');
  M.bangSanKhau = bang('XỨ ĐOÀN TNTT', 512, 96, '#1d4e89', '#ffe9a8');
  for (let i = 0; i < 4; i++) M['bangLop' + i] = bang('Lớp ' + (i + 1), 128, 96, '#e8e3d8', '#43504f');
  return M;
}

// ---------------------------------------------------------------------------
//  DỰNG
// ---------------------------------------------------------------------------
export function buildCampus(M) {
  const B = new Batch(); srand(20261112);
  const rects = [];   // [x0, z0, x1, z1, yTran]  yTran = chỉ cản khi người chơi ở dưới cao độ này
  const circles = []; // [x, z, r, yTran]
  const platforms = []; // [{x0,z0,x1,z1,y}] mặt sàn đứng được
  const diemTron = []; // {x, z, r, chui}

  const CAN = (x0, z0, x1, z1, yTran = 99) => rects.push([Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1), yTran]);
  // chiLeo = mặt sàn chỉ tới được bằng cách leo (mái hiên). NPC, xe và điểm
  // hồi sinh không bao giờ được đặt lên đó.
  const SAN = (x0, z0, x1, z1, y, chiLeo) => platforms.push({
    x0: Math.min(x0, x1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), z1: Math.max(z0, z1), y, chiLeo: !!chiLeo,
  });
  const box = (k, x0, y0, z0, x1, y1, z1, s = 3) => B.add(k, boxMM(x0, y0, z0, x1, y1, z1), null, { s });
  // tấm phẳng nằm ngang (nền, vạch sơn)
  const tam = (k, x0, z0, x1, z1, y, s = 4) => {
    const g = new THREE.PlaneGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0)); g.rotateX(-Math.PI / 2);
    g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); B.add(k, g, null, { s });
  };
  // bảng chữ đứng, quay theo trục y
  const bangChu = (k, x, y, z, w, h, ry) => B.add(k, new THREE.PlaneGeometry(w, h), mat(x, y, z, ry));

  // =========================================================================
  //  TƯỜNG RÀO + CỔNG
  // =========================================================================
  const TC = KT.tuongCao, TD = KT.tuongDay, TX = KT.tuongX, TZ = KT.tuongZ, TN = KT.tuongNam;

  const doanTuong = (x0, z0, x1, z1) => {
    box('gTuong', x0, 0, z0, x1, TC, z1, 2.5);
    box('gTruTuong', x0 - 0.04, TC, z0 - 0.04, x1 + 0.04, TC + 0.22, z1 + 0.04, 2);
    CAN(x0 - 0.1, z0 - 0.1, x1 + 0.1, z1 + 0.1);
  };
  const truTuong = (x, z, h = TC + 0.5) => {
    box('gTruTuong', x - 0.3, 0, z - 0.3, x + 0.3, h, z + 0.3, 2);
    box('gTruTuong', x - 0.38, h, z - 0.38, x + 0.38, h + 0.18, z + 0.38, 2);
    B.add('white', new THREE.SphereGeometry(0.2, 8, 6), mat(x, h + 0.3, z));
    CAN(x - 0.42, z - 0.42, x + 0.42, z + 0.42);
  };

  // tường bắc, chừa cổng chính ở giữa
  doanTuong(-TX, TZ - TD / 2, -KT.congMo, TZ + TD / 2);
  doanTuong(KT.congMo, TZ - TD / 2, TX, TZ + TD / 2);
  // tường tây, chừa cổng phụ
  doanTuong(-TX - TD / 2, TN, -TX + TD / 2, KT.congPhuZ0);
  doanTuong(-TX - TD / 2, KT.congPhuZ1, -TX + TD / 2, TZ);
  // tường đông liền mạch
  doanTuong(TX - TD / 2, TN, TX + TD / 2, TZ);
  // hai đoạn nam nối vào hông nhà thờ
  doanTuong(-TX, TN - TD / 2, -21, TN + TD / 2);
  doanTuong(21, TN - TD / 2, TX, TN + TD / 2);
  // trụ tường mỗi 8 m
  for (let z = TN; z <= TZ; z += 8) { truTuong(-TX, z); truTuong(TX, z); }
  for (let x = -TX; x <= TX; x += 8) if (Math.abs(x) > KT.congMo + 1) truTuong(x, TZ);

  // --- Z01 cổng chính: hai trụ lớn, vòm chữ, hai cánh sắt ---
  {
    const g = KT.congMo;
    for (const s of [-1, 1]) {
      const x = s * g;
      box('gTruTuong', x - 0.75, 0, TZ - 0.75, x + 0.75, 5.4, TZ + 0.75, 2);
      box('gTruTuong', x - 0.95, 5.4, TZ - 0.95, x + 0.95, 5.75, TZ + 0.95, 2);
      B.add('white', new THREE.ConeGeometry(0.8, 1.3, 4), mat(x, 6.4, TZ, Math.PI / 4));
      B.add('gold', new THREE.SphereGeometry(0.22, 8, 6), mat(x, 7.2, TZ));
      CAN(x - 0.85, TZ - 0.85, x + 0.85, TZ + 0.85);
    }
    // dầm vòm ngang trên cổng + bảng tên
    box('gTruTuong', -g - 0.4, 5.4, TZ - 0.3, g + 0.4, 6.5, TZ + 0.3, 2);
    bangChu('bangCong', 0, 5.95, TZ - 0.33, 2 * g - 0.4, 0.78, Math.PI);
    bangChu('bangCong', 0, 5.95, TZ + 0.33, 2 * g - 0.4, 0.78, 0);
    // hai cánh cổng sắt (hé mở): thanh dọc + khung
    for (const s of [-1, 1]) {
      const w = g - 0.5;                                          // bề rộng một cánh
      const hx = s * (g - 0.1), ryc = s * (Math.PI / 2 - 0.35);  // bản lề sát trụ, mở vào sân
      // hệ cục bộ: cánh trải theo +x tính từ bản lề, dày theo z
      const canh = (gg) => B.add('gSat', gg, mat(hx, 0, TZ, ryc));
      canh(boxMM(0, 0.12, -0.05, w, 0.24, 0.05));
      canh(boxMM(0, 1.28, -0.05, w, 1.40, 0.05));
      canh(boxMM(0, 2.50, -0.06, w, 2.64, 0.06));
      for (let i = 0; i <= 9; i++) {
        const u = (i / 9) * w;
        canh(boxMM(u - 0.045, 0.12, -0.045, u + 0.045, 2.64, 0.045));
        const cone = new THREE.ConeGeometry(0.07, 0.22, 4); cone.translate(u, 2.76, 0);
        B.add('gold', cone, mat(hx, 0, TZ, ryc));
      }
    }
  }

  // --- Z02 cổng phụ: một cánh nhỏ khép hờ, bản lề kêu cót két ---
  {
    const z0 = KT.congPhuZ0, z1 = KT.congPhuZ1, x = -TX;
    for (const z of [z0, z1]) truTuong(x, z, TC + 0.3);
    // một cánh nhỏ, khép hờ — bản lề ở trụ phía z0
    const w = z1 - z0 - 0.9;
    const hz = z0 + 0.45;
    const ry = -0.55;                     // hé vào trong sân
    // hệ cục bộ: cánh trải theo +z (từ bản lề ra), dày theo x
    const canh = (gg) => B.add('gSat', gg, mat(x, 0, hz, ry));
    canh(boxMM(-0.05, 0.10, 0, 0.05, 0.22, w));
    canh(boxMM(-0.05, 1.98, 0, 0.05, 2.10, w));
    for (let i = 0; i <= 6; i++) {
      const u = (i / 6) * w;
      canh(boxMM(-0.04, 0.10, u - 0.04, 0.04, 2.10, u + 0.04));
    }
    // lối đi lát ra quán
    tam('gBeTong', x - 9, z0 + 0.3, x + 1, z1 - 0.3, 0.03);
  }

  // =========================================================================
  //  Z03 QUÁN CÔ XÚC XÍCH (ngoài cổng sắt)
  // =========================================================================
  {
    const X = KT.quanX, Z = KT.quanZ;
    tam('gBeTong', X - 4.5, Z - 5, X + 4.5, Z + 5, 0.04);
    // 4 cột thép + mái tôn dốc
    for (const [dx, dz] of [[-3.6, -4.2], [3.6, -4.2], [-3.6, 4.2], [3.6, 4.2]]) {
      box('gSat', X + dx - 0.07, 0, Z + dz - 0.07, X + dx + 0.07, 2.6, Z + dz + 0.07, 1);
      CAN(X + dx - 0.12, Z + dz - 0.12, X + dx + 0.12, Z + dz + 0.12);
    }
    const mai = boxMM(-4.1, 0, -4.7, 4.1, 0.09, 4.7);
    B.add('gTole', mai, mat(X, 2.78, Z, 0, 1, 1, 1, 0, 0.09), { s: 1.4 });
    // quầy bán: bàn inox + chảo + thùng đá + bình trà
    box('gInox', X - 2.6, 0, Z - 0.5, X + 2.6, 0.9, Z + 0.5, 1);
    CAN(X - 2.7, Z - 0.6, X + 2.7, Z + 0.6);
    B.add('gSat', new THREE.CylinderGeometry(0.52, 0.46, 0.22, 16), mat(X - 1.7, 1.0, Z));
    B.add('gInox', new THREE.CylinderGeometry(0.34, 0.3, 0.5, 14), mat(X + 0.4, 1.15, Z));
    B.add('gNhuaDo', boxMM(-0.5, 0, -0.38, 0.5, 0.6, 0.38), mat(X + 1.9, 0.9, Z));
    // xiên cá viên cắm trong khay
    for (let i = 0; i < 9; i++) B.add('gGo', new THREE.CylinderGeometry(0.018, 0.018, 0.5, 4), mat(X - 1.7 + (i - 4) * 0.1, 1.3, Z + 0.1, 0, 1, 1, 1, 0.2, 0.1));
    // 3 bộ bàn ghế nhựa thấp
    for (const [bx, bz] of [[-2.8, 3.1], [0.2, 3.4], [2.9, 2.9]]) {
      B.add('gNhua', new THREE.CylinderGeometry(0.55, 0.5, 0.08, 12), mat(X + bx, 0.52, Z + bz));
      for (let i = 0; i < 3; i++) { const a = i * 2.1; B.add('gNhua', boxMM(-0.04, 0, -0.04, 0.04, 0.52, 0.04), mat(X + bx + Math.cos(a) * 0.4, 0, Z + bz + Math.sin(a) * 0.4)); }
      for (let i = 0; i < 2; i++) {
        const a = i * 3.0 + 0.6, sx = X + bx + Math.cos(a) * 1.05, sz = Z + bz + Math.sin(a) * 1.05;
        B.add('gNhuaDo', boxMM(-0.2, 0.3, -0.2, 0.2, 0.36, 0.2), mat(sx, 0, sz));
        for (const [ex, ez] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) B.add('gNhuaDo', boxMM(-0.025, 0, -0.025, 0.025, 0.3, 0.025), mat(sx + ex, 0, sz + ez));
      }
    }
    bangChu('bangQuan', X, 2.25, Z - 4.76, 7.4, 0.74, 0);
    bangChu('bangQuan', X, 2.25, Z + 4.76, 7.4, 0.74, Math.PI);
    // bụi cây sau quán làm chỗ trốn
    diemTron.push({ x: -73, z: 90, r: 2.6, chui: false, ten: 'sau quán' });
  }

  // =========================================================================
  //  Z05 NHÀ GIÁO LÝ + Z06 MÁI HIÊN
  // =========================================================================
  {
    const { glX0, glX1, glZ0, glZ1, glCao, hlX0, hlX1, mhY } = KT;
    // nền hành lang cao 0.25
    tam('gBeTong', hlX0 - 0.6, glZ0 - 0.6, glX1, glZ1 + 0.6, 0.25);
    SAN(hlX0 - 0.6, glZ0 - 0.6, glX1, glZ1 + 0.6, 0.25);
    box('steps', hlX0 - 0.9, 0, glZ0 - 0.6, hlX0 - 0.6, 0.25, glZ1 + 0.6, 2);
    // thân nhà: tường ngoài + tường trong (mặt hành lang)
    box('gTuong', glX0, 0.25, glZ0, glX1, glCao, glZ0 + 0.3, 2.5);   // đầu hồi nam
    box('gTuong', glX0, 0.25, glZ1 - 0.3, glX1, glCao, glZ1, 2.5);   // đầu hồi bắc
    box('gTuong', glX1 - 0.3, 0.25, glZ0, glX1, glCao, glZ1, 2.5);   // tường sau
    CAN(glX0 - 0.1, glZ0 - 0.1, glX1 + 0.1, glZ1 + 0.1, mhY);        // cả khối nhà chặn ở dưới mái
    // mặt tiền có 5 cửa lớp + cửa sổ
    const cuaZ = [46, 56, 66, 76, 86];
    let zz = glZ0;
    for (const cz of cuaZ) {
      box('gTuong', glX0, 0.25, zz, glX0 + 0.3, glCao, cz - 1.1, 2.5);
      // ô cửa: khung + cánh hé
      box('gGo', glX0 - 0.02, 0.25, cz - 1.1, glX0 + 0.32, 2.5, cz - 1.0, 1);
      box('gGo', glX0 - 0.02, 0.25, cz + 1.0, glX0 + 0.32, 2.5, cz + 1.1, 1);
      box('gGo', glX0 - 0.02, 2.4, cz - 1.1, glX0 + 0.32, 2.5, cz + 1.1, 1);
      B.add('door', boxMM(-0.04, 0, -0.95, 0.04, 2.1, 0.95), mat(glX0 + 0.5, 0.3, cz, 0.35), { s: 1.2 });
      // cửa sổ lá sách phía trên
      B.add('louver', boxMM(glX0 + 0.02, 2.8, cz - 0.8, glX0 + 0.08, 3.7, cz + 0.8), null, { s: 1 });
      zz = cz + 1.1;
    }
    box('gTuong', glX0, 0.25, zz, glX0 + 0.3, glCao, glZ1, 2.5);
    // mái ngói nhà chính: hai tấm dốc gặp nhau ở đỉnh
    {
      const mx = (glX0 + glX1) / 2, mz = (glZ0 + glZ1) / 2;
      const nua = (glX1 - glX0) / 2 + 0.5, cao = 2.3, sau = glZ1 - glZ0 + 1.2;
      const L = Math.hypot(nua, cao), goc = Math.atan2(cao, nua);
      for (const s of [-1, 1]) {
        const g = boxMM(-L / 2, -0.07, -sau / 2, L / 2, 0.07, sau / 2);
        B.add('roof', g, mat(mx - s * nua / 2, glCao + cao / 2, mz, 0, 1, 1, 1, 0, s * goc), { s: 1.6 });
      }
      // đòn nóc
      box('trimL', mx - 0.18, glCao + cao - 0.05, glZ0 - 0.6, mx + 0.18, glCao + cao + 0.16, glZ1 + 0.6, 1.5);
    }
    // mái hiên: tấm dốc nhẹ che hành lang + hàng cột
    {
      const w = hlX1 - hlX0 + 0.8;
      const g = boxMM(-w / 2, 0, -(glZ1 - glZ0 + 1.2) / 2, w / 2, 0.12, (glZ1 - glZ0 + 1.2) / 2);
      B.add('gToleDo', g, mat((hlX0 + hlX1) / 2 - 0.4, mhY, (glZ0 + glZ1) / 2, 0, 1, 1, 1, 0, -0.06), { s: 1.4 });
      // sàn mái hiên đứng được (Z06) — chỉ lên được bằng thang
      SAN(hlX0 - 0.8, glZ0 - 0.6, hlX1 + 0.1, glZ1 + 0.6, mhY + 0.12, true);
      // cột hành lang
      for (let z = glZ0 + 2; z <= glZ1 - 2; z += 6) {
        box('trimL', hlX0 - 0.2, 0.25, z - 0.2, hlX0 + 0.2, mhY, z + 0.2, 1.4);
        circles.push([hlX0, z, 0.34, mhY]);
      }
      // gờ chắn mép mái cho đỡ rơi
      box('gToleDo', hlX0 - 0.84, mhY + 0.12, glZ0 - 0.64, hlX0 - 0.74, mhY + 0.42, glZ1 + 0.64, 1);
      CAN(hlX0 - 0.9, glZ0 - 0.7, hlX0 - 0.7, glZ1 + 0.7, mhY + 0.5);
    }
    bangChu('bangGiaoLy', hlX0 - 0.86, 2.0, (glZ0 + glZ1) / 2, 6.4, 1.2, -Math.PI / 2);
    // bàn chị Sổ ở đầu hành lang
    {
      const [bx, bz] = MOC.BAN_CHI_SO;
      box('pew', bx - 0.45, 0.25, bz - 1.0, bx + 0.45, 0.98, bz + 1.0, 1);
      CAN(bx - 0.5, bz - 1.1, bx + 0.5, bz + 1.1, 2);
      B.add('cloth', boxMM(-0.5, 0, -1.05, 0.5, 0.04, 1.05), mat(bx, 0.98, bz));
      // quyển sổ điểm danh
      B.add('white', boxMM(-0.16, 0, -0.22, 0.16, 0.05, 0.22), mat(bx + 0.1, 1.02, bz + 0.3, 0.3));
      // thùng đựng Phiếu Bé Ngoan
      B.add('gNhuaDo', boxMM(-0.22, 0, -0.16, 0.22, 0.26, 0.16), mat(bx - 0.1, 1.02, bz - 0.5));
    }
  }

  // =========================================================================
  //  Z07 NHÀ XỨ (có phòng hội đồng) + thang gỗ phía sau
  // =========================================================================
  {
    const { nxX0, nxX1, nxZ0, nxZ1, nxCao } = KT;
    tam('gBeTong', nxX0 - 1.2, nxZ0 - 1.2, nxX1 + 0.6, nxZ1 + 0.6, 0.3);
    SAN(nxX0 - 1.2, nxZ0 - 1.2, nxX1 + 0.6, nxZ1 + 0.6, 0.3);
    box('steps', nxX0 - 1.6, 0, nxZ0 - 1.2, nxX0 - 1.2, 0.3, nxZ1 + 0.6, 2);
    // khối nhà hai tầng
    box('gTuong', nxX0, 0.3, nxZ0, nxX1, nxCao, nxZ1, 3);
    CAN(nxX0 - 0.1, nxZ0 - 0.1, nxX1 + 0.1, nxZ1 + 0.1);
    // gờ phân tầng + diềm mái
    box('trimL', nxX0 - 0.18, 3.5, nxZ0 - 0.18, nxX1 + 0.18, 3.75, nxZ1 + 0.18, 2);
    box('trimL', nxX0 - 0.3, nxCao, nxZ0 - 0.3, nxX1 + 0.3, nxCao + 0.35, nxZ1 + 0.3, 2);
    // mái ngói bốn dốc (chóp cụt)
    {
      const w = nxX1 - nxX0 + 1.2, d = nxZ1 - nxZ0 + 1.2;
      const g = new THREE.CylinderGeometry(0.1, Math.hypot(w, d) / 2, 2.4, 4);
      g.rotateY(Math.PI / 4); g.scale(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414);
      B.add('roof', g, mat((nxX0 + nxX1) / 2, nxCao + 1.55, (nxZ0 + nxZ1) / 2), { s: 1.6 });
    }
    // cửa chính + cửa sổ hai tầng (mặt hướng ra sân, x = nxX0)
    B.add('door', boxMM(-0.05, 0, -1.0, 0.05, 2.4, 1.0), mat(nxX0 - 0.03, 0.3, nxZ0 + 4), { s: 1.2 });
    for (let z = nxZ0 + 8; z < nxZ1 - 1; z += 4) {
      for (const y of [0.9, 4.2]) {
        B.add('shutter', boxMM(-0.06, 0, -0.7, 0.06, 1.5, 0.7), mat(nxX0 - 0.04, y, z), { s: 1 });
        box('trimL', nxX0 - 0.16, y - 0.14, z - 0.85, nxX0 - 0.02, y + 1.64, z + 0.85, 1);
      }
    }
    // phòng hội đồng: ô kính lớn ở đầu nam, bóng đá bay vào đây là 3 sao
    B.add('gKinh', boxMM(-0.04, 0, -1.6, 0.04, 2.0, 1.6), mat(nxX0 - 0.05, 0.9, nxZ0 + 1.9));
    box('trimL', nxX0 - 0.16, 0.76, nxZ0 + 0.2, nxX0 - 0.02, 3.04, nxZ0 + 3.6, 1);
    bangChu('bangNhaXu', nxX0 - 0.2, 3.0, nxZ0 + 7, 2.6, 0.9, -Math.PI / 2);
  }

  // =========================================================================
  //  Z10 SÂN KHẤU + khu lửa trại
  // =========================================================================
  {
    const { skX0, skX1, skZ0, skZ1, skCao } = KT;
    // bệ sân khấu: mặt gỗ, vách trước hở để chui vào gầm
    tam('gGoSan', skX0, skZ0, skX1, skZ1, skCao, 2);
    SAN(skX0, skZ0, skX1, skZ1, skCao);
    // ba mặt kín, mặt hướng khán giả (x = skX1) để hở gầm
    box('gBeTong', skX0, 0, skZ0, skX0 + 0.4, skCao, skZ1, 2);
    box('gBeTong', skX0, 0, skZ0, skX1, skCao, skZ0 + 0.4, 2);
    box('gBeTong', skX0, 0, skZ1 - 0.4, skX1, skCao, skZ1, 2);
    CAN(skX0 - 0.1, skZ0 - 0.1, skX0 + 0.5, skZ1 + 0.1, skCao);
    CAN(skX0 - 0.1, skZ0 - 0.1, skX1 + 0.1, skZ0 + 0.5, skCao);
    CAN(skX0 - 0.1, skZ1 - 0.5, skX1 + 0.1, skZ1 + 0.1, skCao);
    // mép trước có bậc lên
    for (let i = 0; i < 3; i++) box('steps', skX1 + i * 0.35, 0, skZ0 + 4, skX1 + 0.35 + i * 0.35, skCao - i * 0.33, skZ0 + 8, 1.5);
    SAN(skX1, skZ0 + 4, skX1 + 1.1, skZ0 + 8, skCao * 0.66);
    // gầm sân khấu là điểm trốn, chỉ ngành nhỏ chui lọt
    diemTron.push({ x: skX0 + 6, z: (skZ0 + skZ1) / 2, r: 4.2, chui: true, ten: 'gầm sân khấu' });
    // khung mái che sân khấu + phông
    for (const z of [skZ0 + 0.8, skZ1 - 0.8]) for (const x of [skX0 + 0.8, skX1 - 0.8]) {
      box('gSat', x - 0.09, skCao, z - 0.09, x + 0.09, skCao + 5.2, z + 0.09, 1);
      circles.push([x, z, 0.16, 99]);
    }
    box('gSat', skX0 + 0.6, skCao + 5.2, skZ0 + 0.6, skX1 - 0.6, skCao + 5.4, skZ1 - 0.6, 2);
    {
      const w = skX1 - skX0 - 0.8, d = skZ1 - skZ0 - 0.8;
      B.add('gTole', boxMM(-w / 2, 0, -d / 2, w / 2, 0.1, d / 2),
        mat((skX0 + skX1) / 2, skCao + 5.45, (skZ0 + skZ1) / 2), { s: 1.4 });
    }
    // phông sau sân khấu
    B.add('redL', boxMM(-0.05, 0, -(skZ1 - skZ0) / 2 + 1, 0.05, 4.4, (skZ1 - skZ0) / 2 - 1), mat(skX0 + 0.55, skCao, (skZ0 + skZ1) / 2));
    bangChu('bangSanKhau', skX0 + 0.62, skCao + 3.4, (skZ0 + skZ1) / 2, 7.2, 1.1, Math.PI / 2);
    // vòng lửa trại: vòng đá + củi
    {
      const [lx, lz] = MOC.LUA_TRAI;
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; B.add('stone', new THREE.IcosahedronGeometry(0.3, 0), mat(lx + Math.cos(a) * 1.5, 0.18, lz + Math.sin(a) * 1.5, a, 1, 0.8, 1)); }
      for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; B.add('gGo', new THREE.CylinderGeometry(0.09, 0.11, 1.7, 5), mat(lx + Math.cos(a) * 0.4, 0.75, lz + Math.sin(a) * 0.4, 0, 1, 1, 1, Math.cos(a) * 0.4, Math.sin(a) * 0.4)); }
      circles.push([lx, lz, 1.8, 99]);
    }
    // ghế băng khán giả
    for (let i = 0; i < 5; i++) {
      const x = skX1 + 3 + i * 2.2;
      box('pew', x - 0.22, 0, skZ0 + 2, x + 0.22, 0.44, skZ1 - 2, 1);
      CAN(x - 0.3, skZ0 + 2, x + 0.3, skZ1 - 2, 1.0);
    }
  }

  // =========================================================================
  //  Z11 PHÒNG ÂM THANH
  // =========================================================================
  {
    const { atX0, atX1, atZ0, atZ1, atCao } = KT;
    tam('gBeTong', atX0, atZ0, atX1 + 0.5, atZ1, 0.2);
    SAN(atX0, atZ0, atX1 + 0.5, atZ1, 0.2);
    box('gTuong', atX0, 0.2, atZ0, atX1, atCao, atZ1, 2.5);
    CAN(atX0 - 0.1, atZ0 - 0.1, atX1 + 0.1, atZ1 + 0.1);
    box('trimL', atX0 - 0.25, atCao, atZ0 - 0.25, atX1 + 0.25, atCao + 0.3, atZ1 + 0.25, 2);
    {
      const w = atX1 - atX0 + 0.6, d = atZ1 - atZ0 + 0.6;
      B.add('gTole', boxMM(-w / 2, 0, -d / 2, w / 2, 0.1, d / 2),
        mat((atX0 + atX1) / 2, atCao + 0.38, (atZ0 + atZ1) / 2, 0, 1, 1, 1, 0, -0.05), { s: 1.4 });
    }
    // cửa sắt + ô cửa kính nhìn ra sân khấu
    B.add('gSat', boxMM(-0.04, 0, -0.5, 0.04, 2.1, 0.5), mat(atX1 + 0.02, 0.2, atZ0 + 2));
    B.add('gKinh', boxMM(-0.04, 0, -1.3, 0.04, 1.0, 1.3), mat(atX1 + 0.02, 1.3, atZ1 - 2.6));
    // dàn loa và micro bên trong, nhìn qua kính thấy được
    B.add('gLoa', boxMM(-0.3, 0, -0.45, 0.3, 1.3, 0.45), mat(atX1 - 1.2, 0.2, atZ0 + 5.2));
    B.add('gLoa', boxMM(-0.5, 0, -0.35, 0.5, 0.9, 0.35), mat(atX0 + 1.4, 0.2, atZ1 - 2.6));
    B.add('gSat', new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), mat(atX0 + 2.4, 1.1, atZ1 - 2.2));
    B.add('dark', new THREE.SphereGeometry(0.09, 8, 6), mat(atX0 + 2.4, 1.85, atZ1 - 2.2));
    bangChu('bangAmThanh', atX1 + 0.06, 2.6, (atZ0 + atZ1) / 2, 4.6, 0.85, Math.PI / 2);
    // hai loa đại treo hai bên sân khấu
    for (const z of [KT.skZ0 + 1.5, KT.skZ1 - 1.5]) B.add('gLoa', boxMM(-0.35, 0, -0.5, 0.35, 1.1, 0.5), mat(KT.skX1 - 1.2, KT.skCao + 3.6, z));
  }

  // =========================================================================
  //  Z13 BÃI XE
  // =========================================================================
  {
    const { bxX0, bxX1, bxZ0, bxZ1, bxCao } = KT;
    tam('gBeTong', bxX0, bxZ0, bxX1, bxZ1, 0.06);
    // vạch sơn chia ô
    for (let z = bxZ0 + 1.6; z < bxZ1 - 1; z += 1.6) tam('gVach', bxX0 + 0.4, z - 0.05, bxX1 - 0.4, z + 0.05, 0.08, 1);
    // cột + mái tôn
    for (const x of [bxX0 + 0.8, bxX1 - 0.8]) for (let z = bxZ0 + 1; z <= bxZ1 - 1; z += 5.6) {
      box('gSat', x - 0.08, 0.06, z - 0.08, x + 0.08, bxCao, z + 0.08, 1);
      circles.push([x, z, 0.15, bxCao]);
    }
    {
      const w = bxX1 - bxX0 + 1.0, d = bxZ1 - bxZ0 + 1.0;
      B.add('gTole', boxMM(-w / 2, 0, -d / 2, w / 2, 0.1, d / 2),
        mat((bxX0 + bxX1) / 2, bxCao + 0.2, (bxZ0 + bxZ1) / 2, 0, 1, 1, 1, 0, 0.05), { s: 1.4 });
    }
    bangChu('bangBaiXe', bxX1 - 0.9, 2.1, (bxZ0 + bxZ1) / 2, 2.6, 0.9, Math.PI / 2);
    // giá dựng xe (thanh sắt uốn)
    for (let z = bxZ0 + 2.4; z < bxZ1 - 2; z += 3.2) B.add('gSat', new THREE.TorusGeometry(0.35, 0.035, 5, 10, Math.PI), mat(bxX0 + 3, 0.06, z, Math.PI / 2, 1, 1, 1, 0, 0));
    diemTron.push({ x: bxX1 - 2, z: bxZ1 - 2, r: 2.4, chui: false, ten: 'góc bãi xe' });
  }

  // =========================================================================
  //  Z04 SÂN CHÍNH: cột cờ + bốn ô xếp hàng
  // =========================================================================
  {
    const { coX, coZ, coCao } = KT;
    // bệ cột cờ ba bậc
    for (let i = 0; i < 3; i++) box('steps', coX - 2.2 + i * 0.5, 0, coZ - 2.2 + i * 0.5, coX + 2.2 - i * 0.5, 0.16 * (i + 1), coZ + 2.2 - i * 0.5, 2);
    SAN(coX - 2.2, coZ - 2.2, coX + 2.2, coZ + 2.2, 0.48);
    B.add('white', new THREE.CylinderGeometry(0.1, 0.17, coCao, 10), mat(coX, 0.48 + coCao / 2, coZ));
    B.add('gold', new THREE.SphereGeometry(0.17, 8, 6), mat(coX, 0.48 + coCao + 0.14, coZ));
    circles.push([coX, coZ, 0.3, 99]);
    // bốn ô xếp hàng: vạch sơn + bảng tên ngành nhỏ dưới chân
    const O = [['CHIEN_CON', 0], ['AU_NHI', 1], ['THIEU_NHI', 2], ['NGHIA_SI', 3]];
    for (const [, i] of O) {
      const cx = -5.25 + i * 3.5;
      tam('gVach', cx - 1.5, 27.9, cx + 1.5, 28.0, 0.06, 1);
      tam('gVach', cx - 1.5, 35.9, cx + 1.5, 36.0, 0.06, 1);
      tam('gVach', cx - 1.55, 27.9, cx - 1.45, 36.0, 0.06, 1);
      tam('gVach', cx + 1.45, 27.9, cx + 1.55, 36.0, 0.06, 1);
      B.add('bangLop' + i, new THREE.PlaneGeometry(1.5, 0.5), mat(cx, 0.07, 26.9, 0, 1, 1, 1, -Math.PI / 2));
    }
  }

  // =========================================================================
  //  Z09 CHÂN THÁP CHUÔNG: hộp cầu dao
  // =========================================================================
  {
    const [hx, hz] = MOC.HOP_CAU_DAO;
    // trụ bê tông nhỏ đỡ hộp, đặt sát mép thềm
    box('gBeTong', hx - 0.35, 0, hz - 0.25, hx + 0.35, 1.1, hz + 0.25, 1.5);
    CAN(hx - 0.45, hz - 0.35, hx + 0.45, hz + 0.35, 2);
    box('gSat', hx - 0.32, 1.1, hz - 0.2, hx + 0.32, 1.85, hz + 0.2, 1);
    // nắp hộp hé mở + mảnh giấy ghi thứ tự cầu dao
    B.add('gSat', boxMM(-0.3, 0, -0.02, 0.3, 0.72, 0.02), mat(hx, 1.14, hz - 0.22, 0, 1, 1, 1, 0, -0.45));
    B.add('white', new THREE.PlaneGeometry(0.26, 0.2), mat(hx + 0.02, 1.52, hz - 0.33, 0, 1, 1, 1, -0.3));
  }

  // =========================================================================
  //  GHẾ ĐÁ, BỤI CÂY TRỐN, THÙNG RÁC
  // =========================================================================
  {
    const gheDa = (x, z, ry) => {
      B.add('stone', boxMM(-0.9, 0, -0.22, 0.9, 0.12, 0.22), mat(x, 0.34, z, ry));
      for (const u of [-0.7, 0.7]) B.add('stone', boxMM(-0.14, 0, -0.2, 0.14, 0.34, 0.2), mat(x + Math.cos(ry) * u, 0, z + Math.sin(ry) * u, ry));
      CAN(x - 1.0, z - 0.4, x + 1.0, z + 0.4, 0.9);
    };
    for (const [x, z, r] of [[-12, 46, 0], [12, 46, 0], [-12, 76, 0], [12, 76, 0], [-12, 110, 0], [12, 110, 0], [37, 56, Math.PI / 2], [37, 80, Math.PI / 2]]) gheDa(x, z, r);

    // bụi cây thấp làm điểm trốn
    const bui = (x, z, s) => {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        B.add('gBui', new THREE.IcosahedronGeometry(1, 1), mat(x + Math.cos(a) * s * 0.55, s * 0.52, z + Math.sin(a) * s * 0.55, a, s * 0.78, s * 0.56, s * 0.78));
      }
      B.add('gBui', new THREE.IcosahedronGeometry(1, 1), mat(x, s * 0.72, z, 0, s, s * 0.7, s));
    };
    for (const [x, z, s, chui, ten] of [
      [27, 72, 2.3, false, 'lùm cây phía đông'],
      [-27, 112, 2.3, false, 'lùm cây phía tây'],
      [-37, 20, 2.6, false, 'sau đài Đức Mẹ'],
      [52, 32, 2.0, false, 'góc sân đông'],
      [-52, 32, 2.0, false, 'góc sân tây'],
      [-73, 90, 2.2, false, 'sau quán'],
    ]) { bui(x, z, s); diemTron.push({ x, z, r: s * 1.5, chui, ten }); circles.push([x, z, s * 0.5, 1.4]); }

    // thùng rác (dùng cho việc tốt nhặt rác)
    for (const [x, z] of [[-9, 36], [9, 36], [38, 50], [38, 86], [-40, 62], [-40, 104], [-9, 128], [9, 128]]) {
      B.add('gNhua', new THREE.CylinderGeometry(0.32, 0.26, 0.8, 10), mat(x, 0.4, z));
      B.add('dark', new THREE.CylinderGeometry(0.34, 0.34, 0.06, 10), mat(x, 0.83, z));
      circles.push([x, z, 0.4, 1.1]);
    }
  }

  // =========================================================================
  //  NHÀ DÂN NGOÀI TƯỜNG (thay cho dãy nhà ngẫu nhiên của mô hình tham quan)
  // =========================================================================
  {
    const nha = (x, z, ry) => {
      const w = rr(6, 9), d = rr(7, 12), h = rr(3.4, 8);
      B.add('house', boxMM(-w / 2, 0, -d / 2, w / 2, h, d / 2), mat(x, 0, z, ry), { s: 3 });
      const rf = new THREE.ConeGeometry(Math.hypot(w, d) / 2 * 1.02, rr(1.5, 2.6), 4);
      rf.rotateY(Math.PI / 4); rf.scale(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414);
      B.add(rnd() < 0.7 ? 'houseRoof' : 'houseRoof2', rf, mat(x, h + 0.7, z, ry));
    };
    for (let z = 20; z < 150; z += 13) { nha(-TX - 16 - rr(0, 6), z + rr(-3, 3), rr(-0.1, 0.1)); nha(TX + 16 + rr(0, 6), z + rr(-3, 3), rr(-0.1, 0.1)); }
    for (let x = -TX; x <= TX; x += 15) if (Math.abs(x) > 14) nha(x + rr(-4, 4), TZ + 16 + rr(0, 7), Math.PI / 2 + rr(-0.1, 0.1));
  }

  // =========================================================================
  //  NỀN CỎ CHO HAI DẢI KHU NGOÀI QUẢNG TRƯỜNG
  // =========================================================================
  tam('grass', -TX, TN, -34, TZ, 0.012, 8);
  tam('grass', 34, TN, TX, TZ, 0.012, 8);
  tam('grass', -TX - 12, TN, -TX, TZ + 10, 0.012, 8);

  // =========================================================================
  //  MẶT SÀN SẴN CÓ: thềm nhà thờ + quảng trường
  // =========================================================================
  SAN(-19, 0.6, 19, 10, F);                     // thềm nhà thờ
  SAN(-21, 10, 21, 12.4, F * 0.5);              // bậc trước thềm
  CAN(-19.2, -0.4, 19.2, 0.8, 99);              // mặt tiền nhà thờ (không đi xuyên)
  CAN(-21.5, -96, -15, 12, 99);                 // hông tây nhà thờ
  CAN(15, -96, 21.5, 12, 99);                   // hông đông nhà thờ
  // đài Đức Mẹ (đã có trong mô hình) — chặn phần bệ và thân cây
  CAN(-36.5, 13.5, -26.5, 26.5, 99);

  const grp = B.build(M, {
    shadow: {
      gTuong: { c: 1, r: 1 }, gTruTuong: { c: 1, r: 1 }, gSat: { c: 1 }, gTole: { c: 1, r: 1 },
      gToleDo: { c: 1, r: 1 }, gGo: { c: 1, r: 1 }, gGoSan: { r: 1 }, gBeTong: { r: 1 },
      roof: { c: 1, r: 1 }, steps: { r: 1 }, trimL: { c: 1, r: 1 }, white: { c: 1, r: 1 },
      stone: { c: 1, r: 1 }, house: { c: 1, r: 1 }, houseRoof: { c: 1 }, houseRoof2: { c: 1 },
      gBui: { c: 1, r: 1 }, pew: { c: 1, r: 1 }, grass: { r: 1 }, gVach: { r: 1 },
    },
  });
  grp.name = 'campus';

  // =========================================================================
  //  VẬT THỂ ĐỘNG (game di chuyển / bật tắt được)
  // =========================================================================
  const dong = new THREE.Group(); dong.name = 'campus-dong';

  // --- chiếc thang gỗ ---
  const thang = new THREE.Group(); thang.name = 'thang';
  {
    const go = M.gGo;
    for (const u of [-0.26, 0.26]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.4, 0.05), go);
      r.position.set(u, 2.2, 0); thang.add(r);
    }
    for (let i = 0; i <= 10; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.05, 0.04), go);
      b.position.set(0, 0.2 + i * 0.4, 0); thang.add(b);
    }
    const [tx, tz] = MOC.THANG_GO;
    thang.position.set(tx, 0, tz);
    thang.rotation.set(0, 0.4, Math.PI / 2 - 0.12);  // nằm dựa tường
    dong.add(thang);
  }

  // --- lá cờ trên cột cờ ---
  const co = new THREE.Group(); co.name = 'co';
  {
    const g = new THREE.PlaneGeometry(1.8, 1.2, 8, 1);
    const m = new THREE.Mesh(g, M.gCo); m.position.set(0.9, 0, 0);
    co.add(m); co.position.set(KT.coX + 0.12, 0.48 + KT.coCao - 1.5, KT.coZ);
    dong.add(co);
  }

  // --- ngọn lửa trại (bật trong Nhiệm vụ 4) ---
  const lua = new THREE.Group(); lua.name = 'lua';
  {
    const [lx, lz] = MOC.LUA_TRAI;
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(0.4 - i * 0.05, 1.6 + i * 0.3, 6),
        new THREE.MeshBasicMaterial({ color: i < 2 ? 0xffd27a : 0xff7a2a, transparent: true, opacity: 0.75 }));
      m.position.set(Math.cos(i) * 0.2, 1.0 + i * 0.12, Math.sin(i) * 0.2);
      lua.add(m);
    }
    lua.position.set(lx, 0, lz); lua.visible = false;
    dong.add(lua);
  }

  // --- bốn cầu dao trong hộp điện ---
  const cauDao = new THREE.Group(); cauDao.name = 'cauDao';
  {
    const [hx, hz] = MOC.HOP_CAU_DAO;
    for (let i = 0; i < 4; i++) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.05), M.gNhuaDo);
      c.position.set(hx - 0.21 + i * 0.14, 1.46, hz - 0.17);
      c.userData.chiSo = i; c.userData.bat = false;
      cauDao.add(c);
    }
    dong.add(cauDao);
  }

  return {
    group: grp, dong, thang, co, lua, cauDao,
    colliders: { rects, circles },
    platforms, diemTron,
    moc: MOC, tris: B.tris,
  };
}

// ---------------------------------------------------------------------------
//  HÀM TRA CAO ĐỘ SÀN
// ---------------------------------------------------------------------------
//  yHienTai dùng để phân biệt "đang đứng dưới mái hiên" và "đang đứng trên
//  mái hiên": chỉ nhận mặt sàn nào không cao hơn chân người chơi quá 0.7 m.
export function taoHamSan(platforms) {
  return function caoSan(x, z, yHienTai = 0) {
    let best = 0;
    for (const p of platforms) {
      if (x < p.x0 || x > p.x1 || z < p.z0 || z > p.z1) continue;
      if (p.y > yHienTai + 0.7) continue;
      if (p.y > best) best = p.y;
    }
    return best;
  };
}

// Mặt đất đi tới được tại (x,z) — bỏ qua các mặt chỉ leo mới tới (mái hiên).
// Dùng để đặt NPC, xe, điểm hồi sinh và các đồ vật nằm trên sân.
export function taoHamSanCaoNhat(platforms) {
  return function sanCaoNhat(x, z) {
    let best = 0;
    for (const p of platforms) {
      if (p.chiLeo) continue;
      if (x < p.x0 || x > p.x1 || z < p.z0 || z > p.z1) continue;
      if (p.y > best) best = p.y;
    }
    return best;
  };
}
