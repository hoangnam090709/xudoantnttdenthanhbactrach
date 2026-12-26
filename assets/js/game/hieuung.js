// ============================================================================
//  HIỆU ỨNG — đội kèn trống, đàn chó, ban đêm, đèn pin, bóng trắng, đồ nhỏ
// ============================================================================
//  Những thứ chỉ xuất hiện trong một nhiệm vụ nhất định thì dựng ở đây rồi
//  dọn đi khi nhiệm vụ kết thúc, để cảnh chính luôn nhẹ.
// ============================================================================

import * as THREE from 'three';
import { taoDoanSinh, taoCho, taoBongBay, taoKhanRoi, MAU } from './nhanvat.js';
import { NGANH } from './noidung/cauhinh.js';

export class HieuUng {
  constructor(G) {
    this.G = G;
    this.nhom = new THREE.Group();
    this.nhom.name = 'hieuung';
    this.denPin = null;
    this.banDem = false;
    this.vungNuocs = [];
    this.bongBays = [];
    this.doAn = null;
  }

  // =========================================================================
  //  BAN ĐÊM / ÁNH SÁNG
  // =========================================================================
  datBanDem(on) {
    const G = this.G;
    this.banDem = on;
    const L = G.lights;
    if (!L) return;
    if (on) {
      L.hemi.color.setHex(0x2a3550);
      L.hemi.groundColor.setHex(0x14161c);
      L.hemi.intensity = 0.34;
      L.sun.color.setHex(0x9fb4d8);
      L.sun.intensity = 0.18;
      L.sun.position.set(40, 70, -60);
      G.scene.background = new THREE.Color(0x0a0e18);
      G.scene.fog.color.setHex(0x0a0e18);
      G.scene.fog.near = 20; G.scene.fog.far = 150;
      G.renderer.toneMappingExposure = 1.15;
      // ánh lửa trại ở xa
      if (!this.denLua) {
        const m = G.theGioi.moc.LUA_TRAI;
        this.denLua = new THREE.PointLight(0xff8a3a, 2.4, 42, 1.6);
        this.denLua.position.set(m[0], 1.6, m[1]);
        this.nhom.add(this.denLua);
      }
      this.denLua.visible = true;
    } else {
      L.hemi.color.setHex(0xd6e4f5);
      L.hemi.groundColor.setHex(0x7d7262);
      L.hemi.intensity = 1.1;
      L.sun.color.setHex(0xfff0dc);
      L.sun.intensity = 2.4;
      L.sun.position.set(-70, 95, 85);
      G.scene.background = G.skyTex;
      G.scene.fog.color.setHex(0xc9d8e2);
      G.scene.fog.near = 150; G.scene.fog.far = 620;
      G.renderer.toneMappingExposure = 0.9;
      if (this.denLua) this.denLua.visible = false;
    }
    G.renderer.shadowMap.needsUpdate = true;
  }

  // Đèn sân khấu bật lại sau khi gạt cầu dao
  batDen(on) {
    const G = this.G;
    if (!this.denSanKhau) {
      const m = G.theGioi.moc.Z10_SAN_KHAU;
      this.denSanKhau = new THREE.PointLight(0xfff0d0, 0, 60, 1.5);
      this.denSanKhau.position.set(m[0] + 3, 7, m[1]);
      this.nhom.add(this.denSanKhau);
    }
    this.denSanKhau.intensity = on ? 3.2 : 0;
    if (on && G.lights) { G.lights.hemi.intensity = 0.6; G.lights.hemi.color.setHex(0x3a4a68); }
  }

  // Đèn pin gắn vào nhân vật
  batDenPin(on) {
    const G = this.G;
    if (on && !this.denPin) {
      this.denPin = new THREE.SpotLight(0xfff4d8, 6, 34, 0.45, 0.45, 1.2);
      this.denPin.position.set(0, 1.4, 0);
      this.denPin.target = new THREE.Object3D();
      this.nhom.add(this.denPin);
      this.nhom.add(this.denPin.target);
      // thân đèn pin trong tay
      this.thanDen = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.045, 0.2, 8),
        new THREE.MeshLambertMaterial({ color: 0x2b2e33 }));
      this.thanDen.rotation.x = Math.PI / 2;
      this.thanDen.position.set(0.22, 1.0, 0.18);
      G.player.g.add(this.thanDen);
    }
    if (this.denPin) this.denPin.visible = on;
    if (this.thanDen) this.thanDen.visible = on;
    if (!on && this.thanDen) { G.player.g.remove(this.thanDen); this.thanDen = null; }
  }

  datSangDenPin(ti) {
    if (!this.denPin) return;
    this.denPin.intensity = 1.2 + ti * 5.4;
    this.denPin.distance = 10 + ti * 26;
    // pin yếu thì nhấp nháy
    if (ti < 0.25) this.denPin.intensity *= 0.72 + Math.random() * 0.4;
  }

  _capNhatDenPin() {
    const G = this.G;
    if (!this.denPin || !this.denPin.visible) return;
    const p = G.player;
    this.denPin.position.set(p.x, p.y + 1.35, p.z);
    const yaw = G.cam ? G.cam.yaw : p.yaw;
    const pit = G.cam ? G.cam.pitch : 0;
    this.denPin.target.position.set(
      p.x - Math.sin(yaw) * 12,
      p.y + 1.35 - Math.sin(pit) * 10 - 1.4,
      p.z - Math.cos(yaw) * 12,
    );
    this.denPin.target.updateMatrixWorld();
  }

  // =========================================================================
  //  ĐỘI KÈN TRỐNG (Nhiệm vụ 3)
  // =========================================================================
  taoDoanKen() {
    const G = this.G;
    const doan = { ds: [], hangDau: { x: 0, z: 0 }, nhom: new THREE.Group() };
    const m = G.theGioi.moc.XE_LOA;
    for (let i = 0; i < 10; i++) {
      const cot = i % 2 === 0 ? -1 : 1;
      const hang = Math.floor(i / 2);
      const ng = i < 4 ? 'NGHIA_SI' : 'THIEU_NHI';
      const r = taoDoanSinh(G.kho, {
        cao: NGANH[ng].cao, mauKhan: NGANH[ng].mau_khan,
        mauDa: MAU.da[i % MAU.da.length], mu: true,
      });
      // nhạc cụ: kèn (ống vàng) hoặc trống (hộp trước bụng)
      const laTrong = i >= 6;
      const nc = laTrong
        ? new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 12), G.kho.lay(0xf2efe6))
        : new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.08, 0.42, 8), G.kho.lay(0xd9ae48, true));
      if (laTrong) { nc.rotation.x = Math.PI / 2; nc.position.set(0, 0.95, 0.24); }
      else { nc.rotation.x = -1.35; nc.position.set(0.04, 1.3, 0.2); }
      r.g.add(nc);
      const o = {
        rig: r, g: r.g, cot, hang,
        x: m[0] + 3 - hang * 1.8, z: m[1] + cot * 1.1, y: 0, yaw: 0, tocDoThat: 0,
      };
      doan.nhom.add(r.g);
      doan.ds.push(o);
    }
    doan.hangDau = doan.ds[0];
    this.nhom.add(doan.nhom);
    return doan;
  }

  capNhatDoanKen(doan, dt, nguoiChoi, dich) {
    if (!doan) return;
    const G = this.G;
    // hàng đầu bám theo người chơi, cách 7 m
    const dx = nguoiChoi.x - doan.hangDau.x, dz = nguoiChoi.z - doan.hangDau.z;
    const d = Math.hypot(dx, dz);
    const muon = 7;
    const v = d > muon ? Math.min(2.6, (d - muon) * 0.8) : 0;
    const huongX = d > 0.01 ? dx / d : 0, huongZ = d > 0.01 ? dz / d : 0;
    const yaw = Math.atan2(huongX, huongZ);

    doan.ds.forEach((o, i) => {
      const hang = o.hang;
      // vị trí đích trong đội hình: lùi theo hướng đi, lệch sang hai bên
      const tx = doan.hangDau.x - huongX * hang * 1.9 + Math.cos(yaw) * o.cot * 1.1;
      const tz = doan.hangDau.z - huongZ * hang * 1.9 - Math.sin(yaw) * o.cot * 1.1;
      if (i === 0) {
        const nx = o.x + huongX * v * dt, nz = o.z + huongZ * v * dt;
        const [ax, az] = G.theGioi.giaiVaCham(nx, nz, 0, 0.34);
        o.tocDoThat = dt > 0 ? Math.hypot(ax - o.x, az - o.z) / dt : 0;
        o.x = ax; o.z = az;
      } else {
        const k = Math.min(1, dt * 3.4);
        const px = o.x, pz = o.z;
        o.x += (tx - o.x) * k; o.z += (tz - o.z) * k;
        o.tocDoThat = dt > 0 ? Math.hypot(o.x - px, o.z - pz) / dt : 0;
      }
      let dy = yaw - o.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      o.yaw += dy * Math.min(1, dt * 6);
      o.y = G.theGioi.sanCaoNhat(o.x, o.z);
      o.g.position.set(o.x, o.y, o.z);
      o.g.rotation.y = o.yaw;
      o.rig.capNhat(dt, { tocDo: o.tocDoThat });
    });
    // tiếng kèn trống nhịp 2/4
    this._nhipKen = (this._nhipKen || 0) + dt;
    if (this._nhipKen > 0.55) {
      this._nhipKen = 0;
      if (G.audio) { G.audio.trong(); if (Math.random() < 0.6) G.audio.conKen(392 + Math.floor(Math.random() * 3) * 70); }
    }
  }

  donDoanKen(doan) {
    if (!doan) return;
    this.nhom.remove(doan.nhom);
    doan.nhom.traverse((o) => { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); });
    doan.ds.length = 0;
  }

  // =========================================================================
  //  ĐÀN CHÓ CHẠY RÔNG (Nhiệm vụ 3)
  // =========================================================================
  thaDanCho(n) {
    const G = this.G;
    const ds = [];
    const m = G.theGioi.moc.Z04_SAN_CHINH;
    for (let i = 0; i < n; i++) {
      const laVang = i === 0;
      const r = taoCho(G.kho, { mau: laVang ? 0xd9a24a : [0x8c7a62, 0x4a4036][i % 2], cao: laVang ? 1 : 0.9 });
      const o = {
        rig: r, g: r.g, laVang, daRa: false,
        x: m[0] + (i - 1) * 3, z: m[1] + 8 + i * 2, y: 0, yaw: 0, tocDoThat: 0,
        dich: null, raDich: null,
      };
      this.nhom.add(r.g);
      ds.push(o);
    }
    this._chos = ds;
    return ds;
  }

  choChayRa(c) {
    // chạy ra ngoài cổng chính rồi biến mất
    const m = this.G.theGioi.moc.Z01_CONG_CHINH;
    c.raDich = [m[0] + (Math.random() - 0.5) * 6, m[1] + 14];
  }

  _capNhatChos(dt) {
    const G = this.G;
    if (!this._chos) return;
    for (const c of this._chos) {
      const dich = c.raDich || c.dich;
      if (!dich) {
        const m = G.theGioi.moc.Z04_SAN_CHINH;
        c.dich = [m[0] + (Math.random() - 0.5) * 26, m[1] + 6 + Math.random() * 30];
        continue;
      }
      const dx = dich[0] - c.x, dz = dich[1] - c.z;
      const d = Math.hypot(dx, dz);
      if (d < 1.2) {
        if (c.raDich) { c.g.visible = false; c.raDich = null; c.xong = true; }
        else c.dich = null;
        continue;
      }
      const v = c.raDich ? 6 : 3.4;
      const nx = c.x + (dx / d) * v * dt, nz = c.z + (dz / d) * v * dt;
      const [ax, az] = G.theGioi.giaiVaCham(nx, nz, 0, 0.3);
      c.tocDoThat = dt > 0 ? Math.hypot(ax - c.x, az - c.z) / dt : 0;
      c.x = ax; c.z = az;
      let dy = Math.atan2(dx, dz) - c.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      c.yaw += dy * Math.min(1, dt * 7);
      c.y = G.theGioi.sanCaoNhat(c.x, c.z);
      c.g.position.set(c.x, c.y, c.z);
      c.g.rotation.y = c.yaw;
      c.rig.capNhat(dt, { tocDo: c.tocDoThat, vuiVe: !!c.raDich });
    }
  }

  donDanCho(ds) {
    if (!ds) return;
    for (const c of ds) {
      this.nhom.remove(c.g);
      c.g.traverse((o) => { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); });
    }
    this._chos = null;
  }

  // =========================================================================
  //  NHÓM TRẺ HÀNG XÓM (Nhiệm vụ 3)
  // =========================================================================
  taoThangCo() {
    const G = this.G;
    const m = G.theGioi.moc.Z08_DAI_DUC_ME;
    const nhom = new THREE.Group();
    const ds = [];
    for (let i = 0; i < 4; i++) {
      const r = taoDoanSinh(G.kho, {
        cao: 0.88 + i * 0.03, mauKhan: 0,
        mauAo: [0xe8c22a, 0x4f9c3f, 0xd94f5c, 0x5a7fa8][i],
        mauQuan: MAU.quanNau, mauDa: MAU.da[i % 4],
      });
      r.g.position.set(m[0] + 10 + i * 1.3, 0, m[1] + 16 + (i % 2) * 1.6);
      nhom.add(r.g);
      ds.push({ rig: r, g: r.g, x: r.g.position.x, z: r.g.position.z, yaw: Math.PI });
    }
    // quả bóng nhựa
    const bong = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), G.kho.lay(0xf2efe6, true));
    bong.position.set(m[0] + 12, 0.16, m[1] + 18);
    nhom.add(bong);
    this.nhom.add(nhom);
    const co = { nhom, ds, bong, x: m[0] + 11, z: m[1] + 17, trangThai: 'chan' };
    this._co = co;
    return co;
  }

  treThanhKhanGia(co) {
    if (!co) return;
    co.trangThai = 'khanGia';
    const m = this.G.theGioi.moc.Z10_SAN_KHAU;
    co.ds.forEach((o, i) => { o.dich = [m[0] + 9 + (i % 2) * 1.4, m[1] - 3 + i * 1.6]; });
  }

  treTranhDuong(co) {
    if (!co) return;
    co.trangThai = 'tranh';
    co.ds.forEach((o, i) => { o.dich = [co.x + 14 + i * 1.2, co.z + 8]; });
  }

  _capNhatCo(dt) {
    const co = this._co;
    if (!co) return;
    const G = this.G;
    let sx = 0, sz = 0;
    for (const o of co.ds) {
      if (o.dich) {
        const dx = o.dich[0] - o.x, dz = o.dich[1] - o.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.8) {
          const v = 3.0;
          o.x += (dx / d) * v * dt; o.z += (dz / d) * v * dt;
          o.yaw = Math.atan2(dx, dz);
          o.rig.capNhat(dt, { tocDo: v });
        } else { o.dich = null; o.rig.capNhat(dt, { tocDo: 0 }); }
      } else o.rig.capNhat(dt, { tocDo: 0 });
      o.g.position.set(o.x, G.theGioi.sanCaoNhat(o.x, o.z), o.z);
      o.g.rotation.y = o.yaw;
      sx += o.x; sz += o.z;
    }
    co.x = sx / co.ds.length; co.z = sz / co.ds.length;
    if (co.bong) co.bong.position.set(co.x + 1, 0.16, co.z + 1);
  }

  donThangCo(co) {
    if (!co) return;
    this.nhom.remove(co.nhom);
    this._co = null;
  }

  // =========================================================================
  //  BÓNG TRẮNG (ba pha giật mình, Nhiệm vụ 4)
  // =========================================================================
  hienBongTrang(loai, x, z) {
    const G = this.G;
    if (!this._bongTrang) this._bongTrang = {};
    if (this._bongTrang[loai]) { this._bongTrang[loai].visible = true; return; }
    let o;
    if (loai === 0) {
      // con Vàng trong bụi cây — hai đốm sáng xanh lè
      o = new THREE.Group();
      for (const s of [-1, 1]) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), new THREE.MeshBasicMaterial({ color: 0x8cf05a }));
        m.position.set(s * 0.06, 0.52, 0.1); o.add(m);
      }
      o.position.set(x, 0, z);
    } else if (loai === 1) {
      // bạn cùng lớp trùm ga giường
      const r = taoDoanSinh(G.kho, { cao: 0.92, mauKhan: 0, mauAo: 0xf6f5f0 });
      const ga = new THREE.Mesh(
        new THREE.ConeGeometry(0.52, 1.7, 10, 1, true),
        new THREE.MeshLambertMaterial({ color: 0xf6f5f0, side: THREE.DoubleSide }));
      ga.position.y = 0.95; r.g.add(ga);
      o = r.g; o.position.set(x, 0, z);
      this._bongTrangRig1 = r;
    } else {
      // bác bảo vệ áo mưa trắng, cầm chổi
      const r = taoDoanSinh(G.kho, { cao: 1.0, mauKhan: 0, aoMua: true, mauToc: 0xb9b4ad });
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.5, 6), G.kho.lay(0x8a5a33));
      can.position.set(0.3, 0.8, 0.1); can.rotation.z = 0.18; r.g.add(can);
      const bo = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.06), G.kho.lay(0xc9a86a));
      bo.position.set(0.38, 0.1, 0.1); r.g.add(bo);
      o = r.g; o.position.set(x, 0, z);
      this._bongTrangRig2 = r;
    }
    o.position.y = G.theGioi.sanCaoNhat(x, z);
    this._bongTrang[loai] = o;
    this.nhom.add(o);
  }

  anBongTrang(loai) {
    if (!this._bongTrang) return;
    if (loai < 0) {
      for (const k of Object.keys(this._bongTrang)) this.nhom.remove(this._bongTrang[k]);
      this._bongTrang = {};
      return;
    }
    const o = this._bongTrang[loai];
    if (!o) return;
    // bóng trắng ở hành lang thì ngã lăn quay, bác bảo vệ thì đi tiếp
    if (loai === 1) o.rotation.z = 1.4;
    setTimeout(() => { this.nhom.remove(o); delete this._bongTrang[loai]; }, 2200);
  }

  // Chiếc khăn của Tí Sún phất phơ trên tháp chuông (cảnh kết Nhiệm vụ 4)
  khanTrenThapChuong(on) {
    const G = this.G;
    if (on && !this._khanThap) {
      const k = taoKhanRoi(G.kho, NGANH.THIEU_NHI.mau_khan);
      k.position.set(-10.7, 34, 6);
      k.userData.vai.rotation.x = -0.4;
      this._khanThap = k;
      this.nhom.add(k);
    }
    if (this._khanThap) this._khanThap.visible = on;
  }

  // =========================================================================
  //  PIN DỰ PHÒNG
  // =========================================================================
  raiPinDuPhong(ds) {
    const G = this.G;
    const out = [];
    for (const [x, z] of ds) {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 8), G.kho.lay(0xd94f5c));
      m.rotation.z = Math.PI / 2; g.add(m);
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.02, 6), G.kho.lay(0xd9ae48, true));
      t.rotation.z = Math.PI / 2; t.position.x = 0.08; g.add(t);
      g.position.set(x, G.theGioi.sanCaoNhat(x, z) + 0.2, z);
      this.nhom.add(g);
      out.push({ x, z, g, daLay: false });
    }
    return out;
  }
  anPin(pin) { if (pin && pin.g) pin.g.visible = false; }
  donPin(ds) { if (ds) for (const p of ds) this.nhom.remove(p.g); }

  // =========================================================================
  //  BÓNG BAY MẮC TRÊN CÂY / THẢ BÓNG BAY
  // =========================================================================
  bongMacCay(x, z) {
    const G = this.G;
    const b = taoBongBay(G.kho, 0xd94f5c);
    b.position.set(x, 3.4, z);
    this.nhom.add(b);
    return b;
  }
  donBongMacCay(b) { if (b) this.nhom.remove(b); }

  thaBongBay(x, y, z) {
    const G = this.G;
    const b = taoBongBay(G.kho, [0xd94f5c, 0x4f9c3f, 0x2f62b5, 0xe8c22a][Math.floor(Math.random() * 4)]);
    b.position.set(x, y + 1.2, z);
    this.nhom.add(b);
    this.bongBays.push({ g: b, con: 9, vx: (Math.random() - 0.5) * 0.4, vz: (Math.random() - 0.5) * 0.4 });
  }

  // =========================================================================
  //  VŨNG NƯỚC (súng bắn nước)
  // =========================================================================
  vungNuoc(x, z, r, giay) {
    const G = this.G;
    const g = new THREE.Mesh(
      new THREE.CircleGeometry(r, 18),
      new THREE.MeshLambertMaterial({ color: 0x6fa8c8, transparent: true, opacity: 0.55 }));
    g.rotation.x = -Math.PI / 2;
    g.position.set(x, G.theGioi.sanCaoNhat(x, z) + 0.03, z);
    this.nhom.add(g);
    this.vungNuocs.push({ g, con: giay });
  }

  // =========================================================================
  //  DẤU CHÂN CHÓ (nhiệm vụ phụ chùm chìa khoá)
  // =========================================================================
  veDauChanCho(ds) {
    const G = this.G;
    const nhom = new THREE.Group();
    const mt = new THREE.MeshLambertMaterial({ color: 0x6a5a44, transparent: true, opacity: 0.7 });
    for (let i = 0; i < ds.length - 1; i++) {
      const [x0, z0] = ds[i], [x1, z1] = ds[i + 1];
      const n = 7;
      for (let k = 0; k < n; k++) {
        const t = k / n;
        const x = x0 + (x1 - x0) * t + (k % 2 ? 0.3 : -0.3);
        const z = z0 + (z1 - z0) * t;
        const m = new THREE.Mesh(new THREE.CircleGeometry(0.08, 6), mt);
        m.rotation.x = -Math.PI / 2;
        m.position.set(x, G.theGioi.sanCaoNhat(x, z) + 0.02, z);
        nhom.add(m);
      }
    }
    this.nhom.add(nhom);
    return nhom;
  }
  donDauChan(n) { if (n) this.nhom.remove(n); }

  // =========================================================================
  //  MANG ĐỒ ĂN (Nhiệm vụ 2) — khay xiên và cốc trên tay
  // =========================================================================
  mangDoAn(on) {
    const G = this.G;
    if (on && !this.doAn) {
      const g = new THREE.Group();
      const khay = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.24), G.kho.lay(0xdfe6e8));
      g.add(khay);
      for (let i = 0; i < 5; i++) {
        const x = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.26, 4), G.kho.lay(0xd8c49a));
        x.rotation.z = 1.2; x.position.set(-0.1 + i * 0.05, 0.1, -0.06); g.add(x);
      }
      for (let i = 0; i < 3; i++) {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.12, 8), G.kho.lay(0xc9d94f));
        c.position.set(-0.09 + i * 0.09, 0.08, 0.07); g.add(c);
      }
      g.position.set(0, 1.0, 0.28);
      G.player.g.add(g);
      this.doAn = g;
    } else if (!on && this.doAn) {
      G.player.g.remove(this.doAn);
      this.doAn = null;
    }
  }

  // =========================================================================
  //  MỖI KHUNG HÌNH
  // =========================================================================
  capNhat(dt) {
    this._capNhatDenPin();
    this._capNhatChos(dt);
    this._capNhatCo(dt);

    // lá cờ phất phơ
    const co = this.G.campus && this.G.campus.co;
    if (co) co.rotation.y = Math.sin(performance.now() / 900) * 0.25;

    // ngọn lửa trại nhảy
    const lua = this.G.campus && this.G.campus.lua;
    if (lua && lua.visible) {
      const t = performance.now() / 180;
      lua.children.forEach((c, i) => {
        c.scale.y = 0.82 + Math.sin(t + i) * 0.22;
        c.rotation.z = Math.sin(t * 0.7 + i) * 0.1;
      });
      if (this.denLua) this.denLua.intensity = 2.1 + Math.sin(t * 1.3) * 0.5;
    }

    // vũng nước tan dần
    for (let i = this.vungNuocs.length - 1; i >= 0; i--) {
      const v = this.vungNuocs[i];
      v.con -= dt;
      v.g.material.opacity = Math.max(0, Math.min(0.55, v.con / 3 * 0.55));
      if (v.con <= 0) { this.nhom.remove(v.g); v.g.geometry.dispose(); this.vungNuocs.splice(i, 1); }
    }

    // bóng bay bay lên
    for (let i = this.bongBays.length - 1; i >= 0; i--) {
      const b = this.bongBays[i];
      b.con -= dt;
      b.g.position.y += dt * 1.1;
      b.g.position.x += b.vx * dt;
      b.g.position.z += b.vz * dt;
      b.g.rotation.z = Math.sin(performance.now() / 600) * 0.12;
      if (b.con <= 0) { this.nhom.remove(b.g); this.bongBays.splice(i, 1); }
    }
  }
}
