// ============================================================================
//  CAMERA GÓC NHÌN THỨ 3 — bám sau lưng nhân vật
// ============================================================================
//  Camera treo sau lưng khoảng 4 m. Khi có tường chen vào giữa, camera tự kéo
//  lại gần để người chơi không bị mất hình.
//
//  Không dùng Raycaster vào hình học (mô hình đã gộp thành vài mesh lớn, bắn
//  tia vào đó mỗi khung hình rất tốn). Thay vào đó rà vài điểm trên đoạn
//  thẳng head → camera và kiểm tra với chính dữ liệu va chạm 2D của thế giới.
// ============================================================================

import * as THREE from 'three';
import { clamp, lerp } from '../church3d/util.js';

export class CameraRig {
  constructor(camera, theGioi) {
    this.cam = camera;
    this.tg = theGioi;                 // { colliders: {rects, circles}, caoSan(x,z,y) }
    this.yaw = 0;
    this.pitch = 0.28;
    this.xa = 4.2;                     // khoảng cách mong muốn
    this.xaHienTai = 4.2;              // khoảng cách thực (đã tránh tường)
    this.caoMat = 1.25;                // cao độ điểm ngắm so với chân nhân vật (ngang đầu)
    this.lech = 0.0;                   // lệch sang phải (vai)
    this.rung = 0;                     // rung màn hình (khi bị tóm, khi ngã)
    this._p = new THREE.Vector3();
    this._d = new THREE.Vector3();
    this._ngam = new THREE.Vector3();
    this.khoaYaw = false;              // cắt cảnh khoá camera
  }

  // Xoay camera theo input (gọi trước update)
  xoay(dx, dy) {
    if (this.khoaYaw) return;
    this.yaw += dx;
    this.pitch = clamp(this.pitch + dy, -0.35, 1.15);
  }
  phongTo(dz) { this.xa = clamp(this.xa + dz * 0.45, 1.6, 9); }

  // Đặt ngay lập tức (khi hồi sinh, khi đổi cảnh)
  datNgay(yaw, pitch) {
    if (yaw !== undefined) this.yaw = yaw;
    if (pitch !== undefined) this.pitch = pitch;
    this.xaHienTai = this.xa;
  }

  // Hướng nhìn ngang của camera — nhân vật đi theo hướng này
  get huongNhin() { return this.yaw; }

  // Có vật cản giữa hai điểm? Rà 10 điểm trên đoạn thẳng.
  _biChe(ax, ay, az, bx, by, bz) {
    const col = this.tg.colliders;
    if (!col) return 0;
    const N = 10;
    for (let i = 2; i <= N; i++) {
      const t = i / N;
      const x = lerp(ax, bx, t), y = lerp(ay, by, t), z = lerp(az, bz, t);
      for (const r of col.rects) {
        const yTran = r[4] === undefined ? 99 : r[4];
        if (y >= yTran) continue;
        if (x > r[0] - 0.2 && x < r[2] + 0.2 && z > r[1] - 0.2 && z < r[3] + 0.2) return t;
      }
      for (const c of col.circles) {
        const yTran = c[3] === undefined ? 99 : c[3];
        if (y >= yTran) continue;
        const dx = x - c[0], dz = z - c[1], rr = c[2] + 0.2;
        if (dx * dx + dz * dz < rr * rr) return t;
      }
      // không chui xuống dưới mặt sàn mà nhân vật đang đứng
      if (this.tg.caoSan && y < this.tg.caoSan(x, z, this._yNguoi + 0.6) - 0.1) return t;
    }
    return 0;
  }

  // viTri = Vector3 chân nhân vật; dt giây
  update(dt, viTri) {
    // Mọi phép tra cao độ sàn đều lấy chân nhân vật làm mốc, không lấy camera.
    // Nếu lấy camera, lúc đứng dưới mái hiên camera sẽ bị đẩy lên trên mái.
    this._yNguoi = viTri.y;
    const dau = this._ngam.set(viTri.x, viTri.y + this.caoMat, viTri.z);

    // hướng từ nhân vật ra camera (ngược hướng nhìn)
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const dx = Math.sin(this.yaw) * cp, dz = Math.cos(this.yaw) * cp;
    this._d.set(dx, sp, dz);

    // kéo lại gần nếu bị che
    const dich = dau.clone().addScaledVector(this._d, this.xa);
    const t = this._biChe(dau.x, dau.y, dau.z, dich.x, dich.y, dich.z);
    const xaMuon = t > 0 ? Math.max(0.85, this.xa * t - 0.25) : this.xa;
    // kéo vào thì nhanh, nhả ra thì chậm cho đỡ giật
    const k = xaMuon < this.xaHienTai ? 1 - Math.exp(-26 * dt) : 1 - Math.exp(-6 * dt);
    this.xaHienTai += (xaMuon - this.xaHienTai) * k;

    const p = this._p.copy(dau).addScaledVector(this._d, this.xaHienTai);
    // không cho camera lún xuống sàn nhân vật đang đứng
    if (this.tg.caoSan) {
      const san = this.tg.caoSan(p.x, p.z, viTri.y + 0.6);
      if (p.y < san + 0.45) p.y = san + 0.45;
    }
    // lệch vai nhẹ cho thấy phía trước rõ hơn
    if (this.lech) {
      const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
      p.x += rx * this.lech; p.z += rz * this.lech;
    }

    // rung màn hình
    if (this.rung > 0.001) {
      const r = this.rung;
      p.x += (Math.random() - 0.5) * r; p.y += (Math.random() - 0.5) * r; p.z += (Math.random() - 0.5) * r;
      this.rung = Math.max(0, this.rung - dt * 1.6);
    }

    this.cam.position.lerp(p, 1 - Math.exp(-16 * dt));
    this.cam.lookAt(dau);
  }

  // Dùng cho cắt cảnh: đặt camera ở một chỗ cụ thể ngắm vào một điểm
  datCatCanh(pos, ngam) {
    this.cam.position.set(pos[0], pos[1], pos[2]);
    this.cam.lookAt(ngam[0], ngam[1], ngam[2]);
  }
}
