// ============================================================================
//  CHỦ NHẬT Ở BÁC TRẠCH — ứng dụng game
// ============================================================================
//  Dùng lại mô hình 3D của trang tham quan (Đền Thánh, quảng trường, đài Đức
//  Mẹ), dựng thêm khuôn viên xứ đoàn, rồi chạy vòng lặp game.
//
//  Không nạp nội thất nhà thờ: bên trong Đền Thánh là vùng trang nghiêm, game
//  không mô phỏng Thánh lễ (tài liệu mục 1.3 và 1.4), nên để máy nhẹ hơn nhiều.
// ============================================================================

import * as THREE from 'three';
import { nextFrame, clamp } from '../church3d/util.js';
import * as T from '../church3d/textures.js';
import { makeMaterials } from '../church3d/materials.js';
import { buildExterior, buildMainDoor } from '../church3d/exterior.js';
import { buildSite } from '../church3d/site.js';

import { buildCampus, themVatLieuGame, taoHamSan, taoHamSanCaoNhat, MOC } from './campus.js';
import { KhoVatLieu, MAU, taoBongBay } from './nhanvat.js';
import { DieuKhien } from './dieukhien.js';
import { CameraRig } from './camera3.js';
import { NguoiChoi, trongVungTrangNghiem } from './player.js';
import { SaoKyLuat } from './wanted.js';
import { QuanLyNPC, HuynhTruong, BanHanhGiao, AuNhi, ChienCon, ConVang, NPC } from './npc.js';
import { QuanLyPhuongTien } from './vehicles.js';
import { QuanLyNhiemVu } from './quest.js';
import { taoDanhSachNhiemVu } from './quests.js';
import { HoiThoai } from './dialogue.js';
import { CapSach } from './inventory.js';
import { DongHoGame } from './gametime.js';
import { LuuGame } from './save.js';
import { AmThanh } from './audio.js';
import { GiaoDien } from './ui.js';
import { HieuUng } from './hieuung.js';
import { NGANH, THU_TU_HANG, TEN_THANH, BAT_SU_KIEN_CHA_XU, VIEC_TOT } from './noidung/cauhinh.js';
import { GIOI_THIEU, CAU_NGAU_NHIEN, SU_KIEN } from './noidung/thoai.js';

const $ = (id) => document.getElementById(id);

// ===========================================================================
//  ĐIỂM TƯƠNG TÁC
// ===========================================================================
class TuongTac {
  constructor(G) { this.G = G; this.ds = []; this.hienTai = null; }

  them(d) { this.xoa(d.ma); this.ds.push(d); return d; }
  xoa(ma) { const i = this.ds.findIndex((d) => d.ma === ma); if (i >= 0) this.ds.splice(i, 1); }
  xoaNhom(mas) { for (const m of mas) this.xoa(m); }

  _viTri(d) {
    if (d.theoHam) return d.theoHam();
    if (d.viTri) return { x: d.viTri[0], z: d.viTri[1] };
    if (d.mocTen) { const m = MOC[d.mocTen]; return m ? { x: m[0], z: m[1] } : null; }
    return null;
  }

  ganNhat() {
    const G = this.G;
    const p = G.player;
    if (!p || p.dangBiKhoa || p.state === 'BI_TOM' || p.state === 'LEO_TREO') return null;
    let best = null, bd = 1e9;

    // 1. các điểm đã đăng ký
    for (const d of this.ds) {
      if (d.dieuKien && !d.dieuKien(G)) continue;
      const v = this._viTri(d);
      if (!v) continue;
      const dist = Math.hypot(p.x - v.x, p.z - v.z);
      if (dist < (d.r || 2.4) && dist < bd) { bd = dist; best = d; }
    }
    if (best) return best;

    // 2. phương tiện
    if (p.state !== 'LAI_XE') {
      const xe = G.phuongTien.ganNhat(p.x, p.z, 2.4);
      if (xe) return { ma: '_XE', nhan: 'Lên ' + xe.ten + (xe.daMoKhoa ? '' : ' (chưa xin phép)'), khi: () => p.lenXe(xe) };
    } else {
      return { ma: '_XUONG_XE', nhan: 'Xuống xe', khi: () => p.xuongXe() };
    }

    // 3. nói chuyện với NPC
    let npc = null, nd = 2.6;
    for (const n of G.npc.ds) {
      if (!n.g.visible) continue;
      const dist = n.cach(p);
      if (dist < nd) { nd = dist; npc = n; }
    }
    if (npc) {
      const q = G.quest.sanSangCuaNguoi(npc.ma);
      if (q && !G.quest.hienTai) return { ma: '_NV', nhan: 'Nhận nhiệm vụ: ' + q.ten, khi: () => G.quest.batDau(q) };
      if (npc.ma === 'CO_XUC_XICH') return { ma: '_QUAN', nhan: 'Mua hàng ở quán', khi: () => G.ui.moCuaHang(true) };
      if (npc.ma === 'CHI_SO') return { ma: '_SO', nhan: 'Gặp chị Sổ (đổi Phiếu, câu đố)', khi: () => G.ui.moCuaHang(false) };
      if ((npc.loai === 'HUYNH_TRUONG' || npc.loai === 'BAN_HANH_GIAO') && G.wanted.sao > 0 && G.wanted.sao <= 2) {
        return { ma: '_TU_THU', nhan: 'Tự thú và xin lỗi (về 0 sao, không bị ghi sổ)', khi: () => G.wanted.tuThu(npc) };
      }
      return {
        ma: '_NOI', nhan: 'Nói chuyện với ' + (npc.ten || 'bạn'),
        khi: () => {
          const nhom = CAU_NGAU_NHIEN[npc.nhomCau] || ['Chào bạn!'];
          npc.noiCho = 0;
          npc.noi(G.ui.thayTen(nhom[Math.floor(Math.random() * nhom.length)]));
          if (npc.rig.vayTay) npc.rig.vayTay();
        },
      };
    }
    return null;
  }

  capNhat() {
    const d = this.ganNhat();
    this.hienTai = d;
    this.G.ui.datGoiYTuongTac(d ? d.nhan : null);
  }

  thuc() {
    const d = this.hienTai;
    if (!d) return false;
    d.khi(this.G);
    return true;
  }
}

// ===========================================================================
//  KHỞI ĐỘNG
// ===========================================================================
export async function start(root) {
  const stage = $('g-stage');
  const tien = (p, txt) => {
    const b = $('g-load-bar'); if (b) b.style.width = Math.round(p * 100) + '%';
    const t = $('g-load-text'); if (t && txt) t.textContent = txt;
  };

  // --- chất lượng ---
  let chatLuong = 'high';
  try {
    const s = localStorage.getItem('g-chatluong');
    if (s === 'low' || s === 'high') chatLuong = s;
    else {
      const tho = matchMedia('(pointer: coarse)').matches;
      const nho = Math.min(screen.width, screen.height) < 820;
      chatLuong = (tho && nho) || (navigator.deviceMemory || 4) <= 2 ? 'low' : 'high';
    }
  } catch (e) { /* bỏ qua */ }

  tien(0.06, 'Đang chuẩn bị khung vẽ…');
  await nextFrame();

  const renderer = new THREE.WebGLRenderer({ antialias: chatLuong === 'high', powerPreference: 'high-performance' });
  const dpr = () => Math.min(window.devicePixelRatio || 1, chatLuong === 'low' ? 1.2 : 1.6);
  renderer.setPixelRatio(dpr());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  stage.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', 'Khung chơi game 3D sân Đền Thánh Bác Trạch');
  renderer.domElement.tabIndex = 0;
  T.setAniso(Math.min(8, renderer.capabilities.getMaxAnisotropy()));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 1200);
  const skyTex = T.sky();
  scene.background = skyTex;
  scene.fog = new THREE.Fog(0xc9d8e2, 150, 620);

  const hemi = new THREE.HemisphereLight(0xd6e4f5, 0x7d7262, 1.1);
  const sun = new THREE.DirectionalLight(0xfff0dc, 2.4);
  sun.position.set(-70, 95, 85); sun.target.position.set(0, 0, 40);
  sun.castShadow = true;
  const sm = chatLuong === 'low' ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 10, far: 340 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05;
  scene.add(hemi, sun, sun.target);

  tien(0.16, 'Đang vẽ hoạ tiết…');
  await nextFrame();
  const M = themVatLieuGame(makeMaterials(chatLuong));

  tien(0.3, 'Đang dựng Đền Thánh…');
  await nextFrame();
  const ext = buildExterior(M);
  scene.add(ext.group);
  const cua = buildMainDoor(M);
  scene.add(cua);

  tien(0.5, 'Đang dựng quảng trường và đài Đức Mẹ…');
  await nextFrame();
  const site = buildSite(M);
  // Ẩn dãy nhà dân ngẫu nhiên của trang tham quan — khuôn viên game có tường
  // rào và dãy nhà riêng, để hai thứ không chồng lên nhau.
  for (const ten of ['house', 'houseRoof', 'houseRoof2']) {
    const m = site.getObjectByName(ten);
    if (m) m.visible = false;
  }
  scene.add(site);

  tien(0.66, 'Đang dựng nhà Giáo lý, cổng, sân khấu, bãi xe…');
  await nextFrame();
  const campus = buildCampus(M);
  scene.add(campus.group);
  scene.add(campus.dong);

  // =========================================================================
  //  THẾ GIỚI — va chạm, cao độ sàn, điểm trốn
  // =========================================================================
  const caoSan = taoHamSan(campus.platforms);
  const sanCaoNhat = taoHamSanCaoNhat(campus.platforms);
  const col = campus.colliders;

  const theGioi = {
    moc: Object.assign({}, MOC),
    colliders: col,
    platforms: campus.platforms,
    caoSan, sanCaoNhat,

    giaiVaCham(x, z, y, r) {
      for (let it = 0; it < 3; it++) {
        for (const b of col.rects) {
          const yT = b[4] === undefined ? 99 : b[4];
          if (y >= yT - 0.12) continue;
          const nx = clamp(x, b[0], b[2]), nz = clamp(z, b[1], b[3]);
          const dx = x - nx, dz = z - nz, d2 = dx * dx + dz * dz;
          if (d2 < r * r) {
            if (d2 > 1e-8) { const d = Math.sqrt(d2), p = (r - d) / d; x += dx * p; z += dz * p; }
            else {
              const l = x - b[0], rr = b[2] - x, t = z - b[1], bb = b[3] - z;
              const m2 = Math.min(l, rr, t, bb);
              if (m2 === l) x = b[0] - r; else if (m2 === rr) x = b[2] + r;
              else if (m2 === t) z = b[1] - r; else z = b[3] + r;
            }
          }
        }
        for (const c of col.circles) {
          const yT = c[3] === undefined ? 99 : c[3];
          if (y >= yT - 0.12) continue;
          const dx = x - c[0], dz = z - c[1], d = Math.hypot(dx, dz), m2 = c[2] + r;
          if (d < m2 && d > 1e-6) { x = c[0] + (dx / d) * m2; z = c[1] + (dz / d) * m2; }
        }
      }
      return [x, z];
    },

    // Có vật cản giữa hai điểm? Rà 8 điểm trên đoạn thẳng.
    biChe(ax, ay, az, bx, by, bz) {
      const N = 8;
      for (let i = 1; i <= N; i++) {
        const t = i / (N + 1);
        const x = ax + (bx - ax) * t, y = ay + (by - ay) * t, z = az + (bz - az) * t;
        for (const b of col.rects) {
          const yT = b[4] === undefined ? 99 : b[4];
          if (y >= yT) continue;
          if (x > b[0] && x < b[2] && z > b[1] && z < b[3]) return true;
        }
        for (const c of col.circles) {
          const yT = c[3] === undefined ? 99 : c[3];
          if (y >= yT) continue;
          const dx = x - c[0], dz = z - c[1];
          if (dx * dx + dz * dz < c[2] * c[2]) return true;
        }
      }
      return false;
    },

    oDiemTron(x, z, nganh) {
      for (const d of campus.diemTron) {
        if (d.chui && nganh && !nganh.chui_duoc) continue;
        if (Math.hypot(x - d.x, z - d.z) < d.r) return d;
      }
      return null;
    },

    oCuaMinh: null,
  };

  // =========================================================================
  //  GỘP CÁC HỆ THỐNG
  // =========================================================================
  const G = {
    scene, camera, renderer, theGioi, campus, M, skyTex,
    lights: { hemi, sun },
    kho: new KhoVatLieu(),
    tamDung: false,
    suKien: { chaXuDangDiNgang: 0, caDoanDangTap: false, sanTron: false },
  };

  G.save = new LuuGame(G);
  G.audio = new AmThanh();
  G.inv = new CapSach(G);
  G.gameTime = new DongHoGame(G);
  G.ui = new GiaoDien(G);
  G.dialogue = new HoiThoai(G, G.ui.e.thoai);
  G.wanted = new SaoKyLuat(G);
  G.quest = new QuanLyNhiemVu(G);
  G.quest.dangKy(taoDanhSachNhiemVu());
  G.hieuUng = new HieuUng(G);
  scene.add(G.hieuUng.nhom);
  G.tuongTac = new TuongTac(G);

  // =========================================================================
  //  MÀN BẮT ĐẦU
  // =========================================================================
  tien(0.8, 'Đang chuẩn bị đồ hoạ…');
  await nextFrame();
  try { if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera); } catch (e) { /* bỏ qua */ }
  tien(1, 'Xong');
  root.dataset.state = 'ready';
  const tai = $('g-loading'); if (tai) tai.hidden = true;

  const coBanLuu = G.save.coBanLuu();
  const chon = await G.ui.manBatDau(TEN_THANH, GIOI_THIEU, coBanLuu);
  G.audio.khoiDong();
  G.audio.tiepTuc();

  if (chon.moi) {
    G.save.xoa();
    G.save.d.ten = chon.ten;
    G.save.d.tenThanh = chon.tenThanh;
    G.save.d.nganh = chon.nganh;
  } else {
    G.save.tai();
    G.inv.nhap(G.save.d);
    G.wanted.nhap(G.save.d);
    G.gameTime.nhap(G.save.d.thoiGian);
  }

  const maNganh = G.save.d.nganh || 'THIEU_NHI';
  const nganhCfg = NGANH[maNganh] || NGANH.THIEU_NHI;

  // ô xếp hàng của ngành người chơi
  {
    const i = THU_TU_HANG.indexOf(maNganh);
    const cx = -5.25 + (i < 0 ? 2 : i) * 3.5;
    theGioi.oCuaMinh = [cx - 1.5, 27.9, cx + 1.5, 36.0];
    theGioi.moc.HANG_CUA_MINH = [cx, 32];
  }

  // =========================================================================
  //  NGƯỜI CHƠI, CAMERA, ĐIỀU KHIỂN
  // =========================================================================
  const player = new NguoiChoi(G.kho, theGioi, nganhCfg);
  player.game = G;
  G.player = player;
  scene.add(player.g);
  {
    const s = theGioi.moc.SPAWN;
    player.datViTri(s[0], s[1], Math.PI);
  }

  const cam = new CameraRig(camera, theGioi);
  cam.datNgay(Math.PI, 0.28);
  G.cam = cam;

  const dk = new DieuKhien(renderer.domElement, { joy: $('g-joy'), joyKnob: $('g-joy-knob') });
  G.dk = dk;
  dk.bat();

  // =========================================================================
  //  NPC
  // =========================================================================
  const npc = new QuanLyNPC(G);
  G.npc = npc;
  scene.add(npc.nhom);

  const wp = (...tens) => tens.map((t) => {
    const m = MOC[t];
    return m ? [m[0], m[1], 0] : [0, 0, 0];
  });

  // --- hai Huynh trưởng trực cổng ---
  const htA = npc.them(new HuynhTruong(G, {
    ma: 'HT_A', ten: 'Huynh trưởng trực cổng',
    x: MOC.WP_HT_A_01[0], z: MOC.WP_HT_A_01[1], coDinh: true, boGoc: Math.PI,
  }));
  const htB = npc.them(new HuynhTruong(G, {
    ma: 'HT_B', ten: 'Huynh trưởng trực cổng',
    x: MOC.WP_HT_B_01[0], z: MOC.WP_HT_B_01[1], coDinh: true, boGoc: 0,
  }));

  // --- anh Còi: tổ kỷ luật, tuần tra sân ---
  npc.them(new HuynhTruong(G, {
    ma: 'HT_COI', ten: 'Anh Còi', mu: true,
    x: MOC.WP_HT_C_01[0], z: MOC.WP_HT_C_01[1],
    wps: wp('WP_HT_C_01', 'WP_HT_C_02', 'WP_HT_C_03', 'WP_HT_C_04'),
  }));

  // --- Huynh trưởng hành lang: dừng nhìn sân 3 giây ở mỗi đầu ---
  npc.them(new HuynhTruong(G, {
    ma: 'HT_D', ten: 'Huynh trưởng hành lang',
    x: MOC.WP_HT_D_01[0], z: MOC.WP_HT_D_01[1],
    wps: [[MOC.WP_HT_D_01[0], MOC.WP_HT_D_01[1], 3], [MOC.WP_HT_D_02[0], MOC.WP_HT_D_02[1], 3]],
  }));

  // --- Huynh trưởng lưu động: chỉ ra sân từ 2 sao ---
  npc.them(new HuynhTruong(G, {
    ma: 'HT_E', ten: 'Huynh trưởng lưu động', laLuuDong: true,
    x: MOC.WP_HT_E_01[0], z: MOC.WP_HT_E_01[1],
    wps: wp('WP_HT_E_01', 'WP_HT_E_02', 'WP_HT_E_03'),
  }));

  // --- bác Trùm và bác Ban Hành Giáo thứ hai ---
  npc.them(new BanHanhGiao(G, {
    ma: 'BHG_TRUM', ten: 'Bác Trùm',
    x: MOC.WP_TRUM_01[0], z: MOC.WP_TRUM_01[1],
    wps: [[MOC.WP_TRUM_01[0], MOC.WP_TRUM_01[1], 4], [MOC.WP_TRUM_02[0], MOC.WP_TRUM_02[1], 4]],
  }));
  const bhg2 = npc.them(new BanHanhGiao(G, {
    ma: 'BHG_2', ten: 'Bác Ban Hành Giáo',
    x: MOC.WP_BHG2_01[0], z: MOC.WP_BHG2_01[1],
    wps: [[MOC.WP_BHG2_01[0], MOC.WP_BHG2_01[1], 3], [MOC.WP_BHG2_02[0], MOC.WP_BHG2_02[1], 3]],
  }));
  bhg2.hienThi = false; bhg2.g.visible = false;

  // --- bác bảo vệ: quét lá, không bắt ai ---
  npc.them(new NPC(G, {
    ma: 'BAC_BAO_VE', ten: 'Bác bảo vệ', loai: 'BAO_VE', nhomCau: 'BAC_BAO_VE',
    x: MOC.WP_BV_01[0], z: MOC.WP_BV_01[1], tocDoDi: 1.4,
    wps: [[MOC.WP_BV_01[0], MOC.WP_BV_01[1], 5], [MOC.WP_BV_02[0], MOC.WP_BV_02[1], 5],
      [MOC.WP_BV_03[0], MOC.WP_BV_03[1], 5], [MOC.WP_BV_04[0], MOC.WP_BV_04[1], 5]],
    rig: { cao: 0.98, mauKhan: 0, mauAo: MAU.aoBaCo, mauQuan: MAU.quanNau, mauToc: 0xb9b4ad, beo: 1.05 },
  }));

  // --- chị Sổ ở bàn đầu hành lang ---
  npc.them(new NPC(G, {
    ma: 'CHI_SO', ten: 'Chị Sổ', loai: 'HUYNH_TRUONG_PHU', coDinh: true, boGoc: -Math.PI / 2,
    x: MOC.BAN_CHI_SO[0] - 1.2, z: MOC.BAN_CHI_SO[1],
    rig: { cao: 1.0, mauKhan: NGANH.HUYNH_TRUONG.mau_khan, mauDa: MAU.da[2] },
  }));

  // --- cô Xúc Xích ở quán ngoài cổng ---
  npc.them(new NPC(G, {
    ma: 'CO_XUC_XICH', ten: 'Cô Xúc Xích', loai: 'HANG_RONG', nhomCau: 'CO_XUC_XICH',
    coDinh: true, boGoc: Math.PI / 2,
    x: MOC.Z03_QUAN_CONG[0] - 2.2, z: MOC.Z03_QUAN_CONG[1],
    rig: { cao: 0.96, mauKhan: 0, mauAo: 0xd94f5c, mauQuan: 0x3a3f45, mauDa: MAU.da[1], beo: 1.08 },
  }));

  // --- Tí Sún, Tổ trưởng Na, anh Kèn ---
  npc.them(new NPC(G, {
    ma: 'TI_SUN', ten: 'Tí Sún', loai: 'DOAN_SINH', nhomCau: 'TI_SUN_CANH',
    coDinh: true, boGoc: -Math.PI / 2,
    x: MOC.SPAWN[0] - 1.6, z: MOC.SPAWN[1] + 1.4,
    rig: { cao: nganhCfg.cao, mauKhan: nganhCfg.mau_khan, mauDa: MAU.da[1], mauToc: 0x3d2a1c },
  }));
  npc.them(new NPC(G, {
    ma: 'TO_TRUONG_NA', ten: 'Tổ trưởng Na', loai: 'DOAN_SINH',
    coDinh: true, boGoc: -Math.PI / 2,
    x: MOC.CUA_LOP_HOC[0] - 1.8, z: MOC.CUA_LOP_HOC[1] + 2.4,
    rig: { cao: nganhCfg.cao, mauKhan: nganhCfg.mau_khan, mauDa: MAU.da[3] },
  }));
  npc.them(new NPC(G, {
    ma: 'ANH_KEN', ten: 'Anh Kèn', loai: 'HUYNH_TRUONG_PHU',
    coDinh: true, boGoc: Math.PI / 2,
    x: MOC.Z10_SAN_KHAU[0] + 8, z: MOC.Z10_SAN_KHAU[1],
    rig: { cao: 1.02, mauKhan: NGANH.HUYNH_TRUONG.mau_khan, mu: true },
  }));

  // --- con Vàng ---
  npc.them(new ConVang(G, { ma: 'CON_VANG', x: -20, z: 60 }));

  // --- các em Chiên Con chạy lung tung ---
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    npc.them(new ChienCon(G, {
      ma: 'CC_' + i, ten: 'Em Chiên Con',
      x: Math.cos(a) * 12, z: 40 + Math.sin(a) * 12, banKinh: 16,
      rig: { cao: NGANH.CHIEN_CON.cao, mauKhan: NGANH.CHIEN_CON.mau_khan, mauDa: MAU.da[i % 4] },
    }));
  }

  // --- các em Ấu Nhi làm tai mắt ---
  for (let i = 0; i < 4; i++) {
    const p = [[18, 56], [-18, 70], [30, 96], [-30, 50]][i];
    npc.them(new AuNhi(G, {
      ma: 'AN_' + i, ten: 'Em Ấu Nhi', x: p[0], z: p[1],
      wps: [[p[0], p[1], 3], [p[0] + 6, p[1] + 5, 3], [p[0] - 5, p[1] + 7, 3]],
    }));
  }

  // --- đoàn sinh nền: Thiếu Nhi và Nghĩa Sĩ ---
  for (let i = 0; i < 10; i++) {
    const ng = i < 6 ? 'THIEU_NHI' : 'NGHIA_SI';
    const p = [[8, 50], [-8, 52], [14, 74], [-14, 78], [22, 44], [-22, 44],
      [10, 96], [-10, 98], [26, 112], [-26, 66]][i];
    npc.them(new NPC(G, {
      ma: (ng === 'NGHIA_SI' ? 'NS_' : 'TN_') + i,
      ten: ng === 'NGHIA_SI' ? 'Anh Nghĩa Sĩ' : 'Bạn đoàn sinh',
      loai: ng === 'NGHIA_SI' ? 'NGHIA_SI' : 'DOAN_SINH',
      nhomCau: ng === 'NGHIA_SI' ? 'NGHIA_SI' : null,
      x: p[0], z: p[1], tocDoDi: 2.0,
      wps: [[p[0], p[1], 4], [p[0] + 7, p[1] + 6, 4], [p[0] - 6, p[1] - 4, 4]],
      rig: { cao: NGANH[ng].cao, mauKhan: NGANH[ng].mau_khan, mauDa: MAU.da[i % 4], mauToc: i % 3 ? MAU.tocDen : MAU.tocNau },
    }));
  }

  // =========================================================================
  //  PHƯƠNG TIỆN
  // =========================================================================
  const phuongTien = new QuanLyPhuongTien(G);
  G.phuongTien = phuongTien;
  phuongTien.taoTatCa();
  scene.add(phuongTien.nhom);

  // =========================================================================
  //  ĐIỂM TƯƠNG TÁC CỐ ĐỊNH — việc tốt và chỗ sinh hoạt
  // =========================================================================
  {
    const vt = (ma, x, z, maViec, nhan, r = 2.2) => G.tuongTac.them({
      ma, viTri: [x, z], r, nhan,
      dieuKien: () => !G.wanted.viecTotDaLam.has(maViec),
      khi: () => G.wanted.lamViecTot(maViec),
    });
    // thùng rác: nhặt rác
    vt('VT_RAC_1', -9, 36, 'NHAT_RAC', 'Nhặt rác trên sân');
    vt('VT_RAC_2', 38, 50, 'NHAT_RAC', 'Nhặt rác trên sân');
    // quét lá giúp bác bảo vệ
    vt('VT_LA', MOC.WP_BV_02[0] + 2, MOC.WP_BV_02[1] + 2, 'QUET_LA', 'Quét lá giúp bác bảo vệ', 3);
    // bưng ghế cho ca đoàn / xếp ghế
    vt('VT_GHE', MOC.Z10_SAN_KHAU[0] + 8, MOC.Z10_SAN_KHAU[1] + 4, 'BUNG_GHE', 'Bưng ghế cho ca đoàn', 3.5);
    vt('VT_XEP_GHE', -12, 46, 'XEP_GHE', 'Xếp ghế sau giờ sinh hoạt');
    // tưới cây quanh đài Đức Mẹ
    vt('VT_TUOI', MOC.Z08_DAI_DUC_ME[0] + 4, MOC.Z08_DAI_DUC_ME[1], 'TUOI_CAY', 'Tưới cây quanh đài Đức Mẹ', 3.5);

    // dắt em Chiên Con đi lạc về hàng
    G.tuongTac.them({
      ma: 'VT_DAT_EM', theoHam: () => {
        const cc = npc.locLoai('CHIEN_CON').find((n) => n.cach(player) < 2.4 && n.khoc > 0);
        return cc ? { x: cc.x, z: cc.z } : null;
      }, r: 2.4, nhan: 'Dỗ em và dắt em về hàng',
      dieuKien: () => npc.locLoai('CHIEN_CON').some((n) => n.cach(player) < 2.4 && n.khoc > 0),
      khi: () => {
        const cc = npc.locLoai('CHIEN_CON').find((n) => n.cach(player) < 2.4 && n.khoc > 0);
        if (cc) { cc.doHet(); G.wanted.lamViecTot('DAT_EM_VE_HANG'); }
      },
    });

    // sinh hoạt vòng tròn: kéo co, nhảy dây, đá cầu
    G.tuongTac.them({
      ma: 'SINH_HOAT', mocTen: 'Z04_SAN_CHINH', r: 9, nhan: 'Chơi sinh hoạt vòng tròn',
      dieuKien: () => !G.quest.hienTai && (G.gameTime.luat === 'VONG_TRON' || G.gameTime.luat === 'TU_DO'),
      khi: async () => {
        const tro = ['Kéo co', 'Nhảy dây', 'Đá cầu'][Math.floor(Math.random() * 3)];
        const diem = await G.ui.mgNhipDieu(10, 2, tro + ' — bấm đúng nhịp');
        if (diem >= 0.6) { G.inv.themPhieu(3); G.ui.nhacNgan('Thắng ' + tro.toLowerCase() + '! +3 Phiếu.'); }
        else G.ui.nhacNgan('Thua rồi. Mai chơi lại.');
      },
    });

    // chuông tháp chuông và micro phòng âm thanh: hai trò 5 sao
    G.tuongTac.them({
      ma: 'BAM_CHUONG', mocTen: 'Z09_THAP_CHUONG', r: 3, nhan: 'Bấm chuông nhà thờ (rất không nên)',
      dieuKien: () => !G.quest.hienTai && !G.gameTime.banDem,
      khi: () => {
        G.audio.chuong(3);
        G.ui.nhacNgan('Chuông đổ nhầm giờ! Cả xứ ngẩng lên.');
        const ai = npc.aiDangThay() || npc.huynhTruongGanNhat(player.x, player.z);
        G.wanted.baoViPham('BAM_CHUONG', ai);
      },
    });
    G.tuongTac.them({
      ma: 'HAT_KARAOKE', mocTen: 'Z11_PHONG_AM_THANH', r: 4, nhan: 'Chiếm micro hát karaoke (rất không nên)',
      dieuKien: () => !G.quest.hienTai,
      khi: () => {
        G.audio.loaNhacNham();
        G.ui.nhacNgan('Tiếng hát của bạn vang khắp khuôn viên Đền Thánh.');
        const ai = npc.aiDangThay() || npc.huynhTruongGanNhat(player.x, player.z);
        G.wanted.baoViPham('HAT_KARAOKE', ai);
      },
    });
  }

  // =========================================================================
  //  SỰ KIỆN NGẪU NHIÊN KHI CHƠI TỰ DO
  // =========================================================================
  let choSuKien = 40;
  function suKienNgauNhien(dt) {
    if (G.quest.hienTai) return;
    choSuKien -= dt;
    if (choSuKien > 0) return;
    choSuKien = 55 + Math.random() * 70;

    const ds = ['MUA_RAO', 'XE_KEM', 'CA_DOAN_TAP_HAT', 'VANG_THA_DEP'];
    if (BAT_SU_KIEN_CHA_XU) ds.push('CHA_XU');
    const ma = ds[Math.floor(Math.random() * ds.length)];
    const sk = SU_KIEN[ma];
    G.ui.nhacNgan('⟡ ' + sk.ten);

    if (ma === 'CHA_XU') {
      // mọi cuộc rượt đuổi tạm dừng 5 giây: ai cũng đứng nghiêm chào
      G.suKien.chaXuDangDiNgang = 5;
      for (const n of npc.ds) if (n.dungTai !== undefined) n.dungTai = 5;
      G.ui.bongNoi({ x: player.x + 2, z: player.z + 2, y: 0 }, sk.loi);
      setTimeout(() => { G.suKien.chaXuDangDiNgang = 0; }, 5200);
    } else if (ma === 'MUA_RAO') {
      G.suKien.sanTron = true;
      G.ui.nhacNgan(sk.loi);
      setTimeout(() => { G.suKien.sanTron = false; G.ui.nhacNgan('Mưa tạnh rồi.'); }, 38000);
    } else if (ma === 'XE_KEM') {
      // cả sân ùa ra cổng, Huynh trưởng bận giữ trật tự 20 giây
      for (const n of npc.ds) {
        if (n.loai === 'HUYNH_TRUONG') n.bamVao = 20;
        else if (n.dich !== undefined) n.dich = [MOC.Z01_CONG_CHINH[0] + (Math.random() - 0.5) * 10, MOC.Z01_CONG_CHINH[1] - 6];
      }
      G.ui.nhacNgan(sk.loi);
    } else if (ma === 'CA_DOAN_TAP_HAT') {
      G.suKien.caDoanDangTap = true;
      G.ui.nhacNgan(sk.loi + ' Khu gần nhà thờ thành vùng đi nhẹ nói khẽ — chạy ở đây là 1 sao.');
      setTimeout(() => { G.suKien.caDoanDangTap = false; }, 45000);
    } else if (ma === 'VANG_THA_DEP') {
      const v = npc.tim('CON_VANG');
      if (v) { v.dich = [player.x, player.z]; v.dungTai = 0; v.vuiVe = true; }
      G.ui.nhacNgan(sk.loi + ' Đuổi kịp con Vàng để lấy lại dép.');
    }
  }

  // =========================================================================
  //  VÒNG LẶP
  // =========================================================================
  const resize = () => {
    const w = stage.clientWidth || 1, h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 68 : 58;
    camera.updateProjectionMatrix();
    if (G.ui.e.banDo) { G.ui.e.banDo.width = 150; G.ui.e.banDo.height = 140; }
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  let last = performance.now();
  let raf = 0;
  let hienThi = true;
  let accShadow = 0;

  // hai Huynh trưởng trực cổng đổi hướng: chừa 4 giây cả hai cùng quay ra cổng
  function trucCong(now) {
    const cyc = (now / 1000) % 24;
    let aRa, bRa;
    if (cyc < 4 || (cyc >= 12 && cyc < 16)) { aRa = true; bRa = true; }
    else if (cyc < 12) { aRa = false; bRa = true; }
    else { aRa = true; bRa = false; }
    htA.boGoc = aRa ? 0 : Math.PI;
    htB.boGoc = bRa ? 0 : Math.PI;
  }

  function vong(now) {
    raf = requestAnimationFrame(vong);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;

    dk.capNhat();

    // tạm dừng
    if (dk.tamDung) {
      G.tamDung = !G.tamDung;
      G.ui.moTamDung(G.tamDung);
      if (G.tamDung) dk.tat(); else dk.bat();
    }

    if (!G.tamDung && !G.dialogue.dangChay) {
      trucCong(now);
      G.gameTime.update(dt);

      // camera trước, để nhân vật đi theo hướng nhìn
      cam.xoay(dk.nhinX, dk.nhinY);
      if (dk.zoom) cam.phongTo(dk.zoom);

      player.update(dt, dk, cam.yaw);
      player.khongDungVatPham = trongVungTrangNghiem(player.x, player.z);

      npc.capNhat(dt);
      phuongTien.capNhat(dt);
      G.wanted.update(dt);
      G.quest.update(dt);
      G.hieuUng.capNhat(dt);
      suKienNgauNhien(dt);

      // tương tác
      G.tuongTac.capNhat();
      if (dk.tuongTac) G.tuongTac.thuc();

      // vật phẩm
      if (dk.oVatPham) G.inv.dungONhanh(dk.oVatPham);
      if (dk.moCap) G.ui.moCapSach();
      if (dk.batDauBan) G.inv.dungVatPham('SUNG_NUOC');

      // bốc đầu / còi ngân khi đang lái xe đạp điện
      if (player.state === 'LAI_XE' && player.xe && player.xe.ma === 'XE_DAP_DIEN') {
        if (dk.phim.has('Ngoi')) player.xe.bocDau();
        if (dk.phim.has('KeyR')) player.xe.coiNgan();
      }
      // xe loa bật nhạc
      if (player.state === 'LAI_XE' && player.xe && player.xe.ma === 'XE_LOA' && dk.moCap) {
        player.xe.batNhac(!player.xe.nhacBat);
      }

      // âm thanh bước chân
      G.audio.depBuoc(dt, player.state === 'LAI_XE' ? 0 : player.tocDoThat, G.inv.co('DEP_TO_ONG'));
      G.audio.nenSanChoi(dt, G.gameTime.luat === 'GIAI_LAO');
    }

    cam.update(dt, player.viTri);

    // HUD
    G.ui.capNhatTheLuc(player.theLuc, player.theLucToiDa);
    G.ui.capNhatONhanh();
    G.ui.capNhatGio(G.gameTime.chuoi(), G.gameTime.tenKhung);
    const w = stage.clientWidth || 1, h = stage.clientHeight || 1;
    G.ui.capNhatBongs(dt, camera, w, h);
    G.ui.capNhatChiDan(camera, w, h);
    G.ui.veBanDo(dt);

    // bóng đổ: cập nhật thưa cho nhẹ máy
    accShadow += dt;
    if (accShadow > 0.5) { accShadow = 0; renderer.shadowMap.needsUpdate = true; }

    renderer.render(scene, camera);
    dk.xoaCo();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf && hienThi) { last = performance.now(); raf = requestAnimationFrame(vong); }
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      hienThi = es[0].isIntersecting;
      if (hienThi && !raf) { last = performance.now(); raf = requestAnimationFrame(vong); }
      else if (!hienThi && raf) { cancelAnimationFrame(raf); raf = 0; }
    }).observe(root);
  }

  // toàn màn hình (iOS không có Fullscreen API: giả lập bằng CSS)
  const fsBtn = $('g-fs');
  const doiFs = () => {
    const on = !!(document.fullscreenElement || document.webkitFullscreenElement) || root.classList.contains('is-fs');
    if (fsBtn) fsBtn.setAttribute('aria-label', on ? 'Thoát toàn màn hình' : 'Toàn màn hình');
    setTimeout(resize, 80);
  };
  if (fsBtn) fsBtn.addEventListener('click', () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document); return;
    }
    if (root.classList.contains('is-fs')) {
      root.classList.remove('is-fs'); document.documentElement.style.overflow = ''; doiFs(); return;
    }
    const gia = () => { root.classList.add('is-fs'); document.documentElement.style.overflow = 'hidden'; doiFs(); };
    const req = root.requestFullscreen || root.webkitRequestFullscreen;
    if (req) { try { const p = req.call(root); if (p && p.catch) p.catch(gia); } catch (e) { gia(); } } else gia();
  });
  document.addEventListener('fullscreenchange', doiFs);
  document.addEventListener('webkitfullscreenchange', doiFs);

  // Esc vẫn thoát được tạm dừng dù lúc đó bộ điều khiển đã tắt
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (G.tamDung) { e.preventDefault(); G.tamDung = false; G.ui.moTamDung(false); dk.bat(); return; }
    if (root.classList.contains('is-fs')) { e.preventDefault(); if (fsBtn) fsBtn.click(); }
  });

  // menu tạm dừng
  const td = $('g-tamdung');
  if (td) td.addEventListener('click', (e) => {
    const b = e.target.closest('[data-td]');
    if (!b) return;
    const a = b.dataset.td;
    if (a === 'tiep') { G.tamDung = false; G.ui.moTamDung(false); dk.bat(); }
    else if (a === 'hoso') { G.ui.moTamDung(false); G.ui.moHoSo(); }
    else if (a === 'am') { G.audio.datBat(!G.audio.bat); G.ui.moTamDung(true); }
    else if (a === 'luu') { G.save.luu(); G.ui.nhacNgan(G.save.coLuuDuoc ? 'Đã lưu.' : 'Trình duyệt chặn lưu.'); }
    else if (a === 'xoa') { G.save.xoa(); location.reload(); }
  });

  // khởi đầu HUD
  G.ui.capNhatSao(0);
  G.ui.capNhatGhiSo(G.wanted.ghiSo);
  G.ui.capNhatHoa(0);
  G.inv._dongBo();
  G.ui.capNhatGio(G.gameTime.chuoi(), G.gameTime.tenKhung);
  G.ui.nhacNgan('Nói chuyện với Tí Sún để bắt đầu. Bấm E khi đứng gần.');
  G.ui.batThanhTrangNghiem(false);
  G.ui.batThanhDem(false);
  if (G.gameTime.banDem) G.hieuUng.datBanDem(true);

  last = performance.now();
  raf = requestAnimationFrame(vong);

  // cho kiểm thử tự động
  window.__game = {
    G, player, npc, cam, renderer, scene,
    diToi: (x, z) => player.datViTri(x, z, player.yaw),
    nhiemVu: (id) => G.quest.batDau(id),
    sao: (n) => { G.wanted.sao = n; G.ui.capNhatSao(n); npc.capNhatBaoDong(n); },
    phieu: (n) => G.inv.themPhieu(n),
    tien: (n) => G.inv.themTien(n),
    mon: (ma, n) => G.inv.them(ma, n || 1),
    thongKe: () => ({
      calls: renderer.info.render.calls,
      tris: renderer.info.render.triangles,
      campusTris: campus.tris, extTris: ext.tris,
      npc: npc.ds.length,
    }),
  };
}
