// Đi bộ góc nhìn thứ nhất: phím WASD/mũi tên + kéo chuột để nhìn; cần điều khiển ảo trên điện thoại; va chạm 2D
import { clamp } from './util.js';

export class Walker {
  constructor(camera, dom, joyEl) {
    this.cam = camera; this.dom = dom; this.joyEl = joyEl;
    this.x = 0; this.z = -4; this.y = 2.8; this.yaw = 0; this.pitch = 0;
    this.eye = 1.62; this.r = 0.38; this.speed = 2.4;
    this.keys = new Set(); this.joy = { x: 0, y: 0, id: null };
    this.col = { rects: [], circles: [], floor: () => 1.2 };
    this.enabled = false; this.wheel = 0; this.vy = null;
    this._drag = null;
    this._onKey = (e) => this.key(e);
    this._onKeyUp = (e) => { this.keys.delete(e.code); };
    this._onDown = (e) => this.down(e);
    this._onMove = (e) => this.move(e);
    this._onUp = (e) => this.up(e);
    this._onWheel = (e) => { if (!this.enabled) return; e.preventDefault(); this.wheel += Math.sign(e.deltaY) * -0.6; this.onChange && this.onChange(); };
    this._blur = () => this.keys.clear();
    this.setupJoy();
  }
  enable() {
    if (this.enabled) return; this.enabled = true;
    window.addEventListener('keydown', this._onKey); window.addEventListener('keyup', this._onKeyUp); window.addEventListener('blur', this._blur);
    this.dom.addEventListener('pointerdown', this._onDown); window.addEventListener('pointermove', this._onMove); window.addEventListener('pointerup', this._onUp); window.addEventListener('pointercancel', this._onUp);
    this.dom.addEventListener('wheel', this._onWheel, { passive: false });
    if (this.joyEl) this.joyEl.hidden = false;
  }
  disable() {
    if (!this.enabled) return; this.enabled = false; this.keys.clear();
    window.removeEventListener('keydown', this._onKey); window.removeEventListener('keyup', this._onKeyUp); window.removeEventListener('blur', this._blur);
    this.dom.removeEventListener('pointerdown', this._onDown); window.removeEventListener('pointermove', this._onMove); window.removeEventListener('pointerup', this._onUp); window.removeEventListener('pointercancel', this._onUp);
    this.dom.removeEventListener('wheel', this._onWheel);
    if (this.joyEl) this.joyEl.hidden = true;
    this.joy.x = this.joy.y = 0; this._drag = null;
  }
  key(e) {
    const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    const codes = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'KeyQ', 'KeyE'];
    if (!codes.includes(e.code)) return;
    // chỉ chặn cuộn trang khi khung 3D đang được dùng
    const active = document.activeElement;
    if (e.code.startsWith('Arrow') && active && active !== document.body && !this.dom.parentElement.contains(active)) return;
    e.preventDefault(); this.keys.add(e.code); this.onChange && this.onChange();
  }
  down(e) {
    if (e.button !== undefined && e.button > 0) return;
    this._drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
    try { this.dom.setPointerCapture(e.pointerId); } catch (_) {}
  }
  move(e) {
    const d = this._drag; if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; d.moved += Math.abs(dx) + Math.abs(dy);
    const k = e.pointerType === 'touch' ? 0.0055 : 0.0038;
    this.yaw -= dx * k; this.pitch = clamp(this.pitch + dy * k * 0.9, -1.25, 1.25);
    this.onChange && this.onChange();
  }
  up(e) { if (this._drag && this._drag.id === e.pointerId) this._drag = null; }
  setupJoy() {
    const el = this.joyEl; if (!el) return;
    const knob = el.querySelector('.c3d-joy-knob');
    const R = 46;
    const upd = (e) => {
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy; const L = Math.hypot(dx, dy);
      if (L > R) { dx *= R / L; dy *= R / L; }
      this.joy.x = dx / R; this.joy.y = dy / R;
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.onChange && this.onChange();
    };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.joy.id = e.pointerId; try { el.setPointerCapture(e.pointerId); } catch (_) {} upd(e); });
    el.addEventListener('pointermove', (e) => { if (this.joy.id === e.pointerId) { e.stopPropagation(); upd(e); } });
    const end = (e) => { if (this.joy.id !== e.pointerId) return; this.joy.id = null; this.joy.x = this.joy.y = 0; knob.style.transform = ''; };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  setPose(x, z, yaw, pitch) { this.x = x; this.z = z; this.yaw = yaw; this.pitch = pitch || 0; this.vy = null; this.apply(); }
  // đẩy vị trí ra khỏi vật cản
  resolve(x, z) {
    const r = this.r;
    for (let it = 0; it < 3; it++) {
      for (const b of this.col.rects) {
        const nx = clamp(x, b[0], b[2]), nz = clamp(z, b[1], b[3]);
        const dx = x - nx, dz = z - nz, d2 = dx * dx + dz * dz;
        if (d2 < r * r) {
          if (d2 > 1e-8) { const d = Math.sqrt(d2), p = (r - d) / d; x += dx * p; z += dz * p; }
          else { // tâm nằm trong hộp: đẩy ra mép gần nhất
            const l = x - b[0], rr = b[2] - x, t = z - b[1], bb = b[3] - z, m = Math.min(l, rr, t, bb);
            if (m === l) x = b[0] - r; else if (m === rr) x = b[2] + r; else if (m === t) z = b[1] - r; else z = b[3] + r;
          }
        }
      }
      for (const c of this.col.circles) {
        const dx = x - c[0], dz = z - c[1], d = Math.hypot(dx, dz), m = c[2] + r;
        if (d < m && d > 1e-6) { x = c[0] + (dx / d) * m; z = c[1] + (dz / d) * m; }
      }
      if (this.col.bound) { const p = this.col.bound(x, z, r); x = p[0]; z = p[1]; }
    }
    return [x, z];
  }
  update(dt) {
    if (!this.enabled) return false;
    let f = 0, sd = 0, turn = 0;
    const K = this.keys;
    if (K.has('KeyW') || K.has('ArrowUp')) f += 1;
    if (K.has('KeyS') || K.has('ArrowDown')) f -= 1;
    if (K.has('KeyA')) sd -= 1;
    if (K.has('KeyD')) sd += 1;
    if (K.has('ArrowLeft') || K.has('KeyQ')) turn -= 1;
    if (K.has('ArrowRight') || K.has('KeyE')) turn += 1;
    f += -this.joy.y; sd += this.joy.x;
    const run = K.has('ShiftLeft') || K.has('ShiftRight') ? 2 : 1;
    let moved = false;
    if (turn) { this.yaw += turn * dt * 1.6; moved = true; }
    let step = 0;
    if (this.wheel) { step = this.wheel; this.wheel = 0; }
    const L = Math.hypot(f, sd);
    if (L > 0.02 || step) {
      if (L > 1) { f /= L; sd /= L; }
      const v = this.speed * run * dt;
      const fx = Math.sin(this.yaw), fz = -Math.cos(this.yaw); // hướng nhìn (yaw=0 → -z)
      const rx = Math.cos(this.yaw), rz = Math.sin(this.yaw);
      let nx = this.x + (fx * f + rx * sd) * v + fx * step, nz = this.z + (fz * f + rz * sd) * v + fz * step;
      [nx, nz] = this.resolve(nx, nz);
      if (Math.abs(nx - this.x) + Math.abs(nz - this.z) > 1e-5) moved = true;
      this.x = nx; this.z = nz;
    }
    const target = this.col.floor(this.x, this.z) + this.eye;
    if (this.vy === null) this.vy = target;
    const ny = this.vy + (target - this.vy) * Math.min(1, dt * 10);
    if (Math.abs(ny - this.vy) > 1e-4) moved = true;
    this.vy = ny;
    this.apply();
    return moved;
  }
  apply() {
    const c = this.cam; c.position.set(this.x, this.vy === null ? this.col.floor(this.x, this.z) + this.eye : this.vy, this.z);
    c.rotation.order = 'YXZ'; c.rotation.set(this.pitch, -this.yaw, 0);
  }
  get active() { return this.keys.size > 0 || Math.abs(this.joy.x) + Math.abs(this.joy.y) > 0.02 || this.wheel !== 0; }
}
