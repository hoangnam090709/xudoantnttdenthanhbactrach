// ============================================================================
//  ĐIỀU KHIỂN — bàn phím, chuột, và cảm ứng cho điện thoại
// ============================================================================
//  Máy tính:  W A S D di chuyển · chuột xoay camera · Shift chạy · C ngồi thụp
//             E tương tác · 1–4 vật phẩm nhanh · Q mở cặp · M bản đồ · Esc tạm dừng
//  Điện thoại: cần ảo nửa trái · vuốt nửa phải để xoay · các nút bấm ở viền
//
//  Quy ước: cờ "bấm một lần" (tuongTac, vatPham…) được xoá sau mỗi khung hình,
//  nên hệ thống nào đọc cũng phải đọc trong cùng khung hình đó.
// ============================================================================

import { clamp } from '../church3d/util.js';

const PHIM_DI = {
  KeyW: [0, 1], KeyS: [0, -1], KeyA: [-1, 0], KeyD: [1, 0],
  ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
};

export class DieuKhien {
  constructor(dom, els = {}) {
    this.dom = dom;
    this.els = els;                    // { joy, joyKnob, nutChay, nutNgoi, nutE, ... }
    this.phim = new Set();
    this.huong = { x: 0, y: 0 };       // x = ngang, y = tiến/lùi, đã chuẩn hoá
    this.joy = { x: 0, y: 0, id: null };
    this.nhinX = 0; this.nhinY = 0;    // delta xoay trong khung hình này
    this.zoom = 0;
    this.chay = false; this.ngoi = false;
    this.tuongTac = false;             // bấm một lần
    this.oVatPham = 0;                 // 1..4, 0 = không bấm
    this.moCap = false; this.banDo = false; this.tamDung = false;
    this.nhay = false;
    this.batDauBan = false;            // bắn súng nước
    this.bam = {};                     // cờ phụ cho nút cảm ứng
    this.enabled = false;
    this._look = null;                 // con trỏ đang xoay camera
    this._nutGiu = { chay: false, ngoi: false };
    this._bind();
  }

  _bind() {
    this._onKeyDown = (e) => {
      if (!this.enabled) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const code = e.code;
      if (code === 'Escape') { this.tamDung = true; e.preventDefault(); return; }
      if (PHIM_DI[code]) { this.phim.add(code); e.preventDefault(); return; }
      if (code === 'ShiftLeft' || code === 'ShiftRight') { this.phim.add('Shift'); e.preventDefault(); return; }
      if (code === 'KeyC' || code === 'ControlLeft') { this.phim.add('Ngoi'); e.preventDefault(); return; }
      // H: ngân nga cho đỡ sợ (Nhiệm vụ 4) · R: bấm còi ngân xe đạp điện
      if (code === 'KeyH' || code === 'KeyR') { this.phim.add(code); e.preventDefault(); return; }
      if (code === 'KeyE' || code === 'Space') { this.tuongTac = true; e.preventDefault(); return; }
      if (code === 'KeyQ') { this.moCap = true; e.preventDefault(); return; }
      if (code === 'KeyM' || code === 'Tab') { this.banDo = true; e.preventDefault(); return; }
      if (code === 'KeyF') { this.batDauBan = true; e.preventDefault(); return; }
      const n = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(code);
      if (n >= 0) { this.oVatPham = n + 1; e.preventDefault(); }
    };
    this._onKeyUp = (e) => {
      const code = e.code;
      if (PHIM_DI[code]) this.phim.delete(code);
      if (code === 'ShiftLeft' || code === 'ShiftRight') this.phim.delete('Shift');
      if (code === 'KeyC' || code === 'ControlLeft') this.phim.delete('Ngoi');
      if (code === 'KeyH' || code === 'KeyR') this.phim.delete(code);
    };
    this._onBlur = () => { this.phim.clear(); this.joy.x = this.joy.y = 0; this._look = null; };

    // --- xoay camera bằng chuột / vuốt ---
    this._onDown = (e) => {
      if (!this.enabled) return;
      if (e.button !== undefined && e.button > 0) return;
      if (this.els.joy && this.els.joy.contains(e.target)) return;
      if (e.target.closest && e.target.closest('.g-nut, .g-hud-bam')) return;
      this._look = { id: e.pointerId, x: e.clientX, y: e.clientY };
      try { this.dom.setPointerCapture(e.pointerId); } catch (_) { /* bỏ qua */ }
    };
    this._onMove = (e) => {
      const d = this._look; if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      d.x = e.clientX; d.y = e.clientY;
      const k = e.pointerType === 'touch' ? 0.0062 : 0.0034;
      this.nhinX -= dx * k; this.nhinY -= dy * k * 0.85;
    };
    this._onUp = (e) => { if (this._look && this._look.id === e.pointerId) this._look = null; };
    this._onWheel = (e) => { if (!this.enabled) return; e.preventDefault(); this.zoom += Math.sign(e.deltaY) * 0.5; };

    this._setupJoy();
    this._setupNut();
  }

  _setupJoy() {
    const el = this.els.joy; if (!el) return;
    const knob = this.els.joyKnob || el.querySelector('.g-joy-knob');
    const R = 48;
    const upd = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const L = Math.hypot(dx, dy);
      if (L > R) { dx *= R / L; dy *= R / L; }
      this.joy.x = dx / R; this.joy.y = dy / R;
      if (knob) knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    };
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      this.joy.id = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* bỏ qua */ }
      upd(e);
    });
    el.addEventListener('pointermove', (e) => { if (this.joy.id === e.pointerId) { e.stopPropagation(); upd(e); } });
    const het = (e) => {
      if (this.joy.id !== e.pointerId) return;
      this.joy.id = null; this.joy.x = this.joy.y = 0;
      if (knob) knob.style.transform = '';
    };
    el.addEventListener('pointerup', het); el.addEventListener('pointercancel', het);
  }

  // Các nút cảm ứng: data-g="chay|ngoi|e|cap|bando|ban|vp1..vp4"
  _setupNut() {
    const nuts = document.querySelectorAll('[data-g]');
    for (const b of nuts) {
      const ma = b.dataset.g;
      const giu = ma === 'chay' || ma === 'ngoi';
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        if (giu) { this._nutGiu[ma] = true; b.classList.add('on'); return; }
        if (ma === 'e') this.tuongTac = true;
        else if (ma === 'cap') this.moCap = true;
        else if (ma === 'bando') this.banDo = true;
        else if (ma === 'ban') this.batDauBan = true;
        else if (ma === 'tamdung') this.tamDung = true;
        else if (ma.startsWith('vp')) this.oVatPham = parseInt(ma.slice(2), 10);
      });
      if (giu) {
        const nha = () => { this._nutGiu[ma] = false; b.classList.remove('on'); };
        b.addEventListener('pointerup', nha);
        b.addEventListener('pointercancel', nha);
        b.addEventListener('pointerleave', nha);
      }
    }
  }

  bat() {
    if (this.enabled) return; this.enabled = true;
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    this.dom.addEventListener('pointerdown', this._onDown);
    window.addEventListener('pointermove', this._onMove);
    window.addEventListener('pointerup', this._onUp);
    window.addEventListener('pointercancel', this._onUp);
    this.dom.addEventListener('wheel', this._onWheel, { passive: false });
  }

  tat() {
    if (!this.enabled) return; this.enabled = false;
    this.phim.clear(); this.joy.x = this.joy.y = 0; this._look = null;
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    this.dom.removeEventListener('pointerdown', this._onDown);
    window.removeEventListener('pointermove', this._onMove);
    window.removeEventListener('pointerup', this._onUp);
    window.removeEventListener('pointercancel', this._onUp);
    this.dom.removeEventListener('wheel', this._onWheel);
  }

  // Gọi ĐẦU mỗi khung hình: tổng hợp hướng đi.
  capNhat() {
    let x = 0, y = 0;
    for (const code of this.phim) {
      const v = PHIM_DI[code];
      if (v) { x += v[0]; y += v[1]; }
    }
    x += this.joy.x; y += -this.joy.y;
    const L = Math.hypot(x, y);
    if (L > 1) { x /= L; y /= L; }
    this.huong.x = x; this.huong.y = y;
    this.chay = this.phim.has('Shift') || this._nutGiu.chay;
    this.ngoi = this.phim.has('Ngoi') || this._nutGiu.ngoi;
    this.zoom = clamp(this.zoom, -6, 6);
  }

  // Gọi CUỐI mỗi khung hình: xoá các cờ bấm một lần và delta xoay.
  xoaCo() {
    this.nhinX = 0; this.nhinY = 0; this.zoom = 0;
    this.tuongTac = false; this.oVatPham = 0;
    this.moCap = false; this.banDo = false; this.tamDung = false;
    this.batDauBan = false;
  }

  get coHuong() { return Math.hypot(this.huong.x, this.huong.y) > 0.04; }
}
