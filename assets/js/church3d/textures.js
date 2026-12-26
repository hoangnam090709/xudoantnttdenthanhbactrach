// Texture vẽ bằng canvas (không dùng ảnh báo chí)
import * as THREE from 'three';
import { rnd, srand, rr } from './util.js';

let MAXANISO = 4;
export function setAniso(n) { MAXANISO = n; }

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, o = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = o.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.anisotropy = o.aniso === false ? 1 : MAXANISO;
  if (o.repeat) t.repeat.set(o.repeat[0], o.repeat[1]);
  t.needsUpdate = true;
  return t;
}
function noise(g, w, h, n, a, cols, rmin = 1, rmax = 4) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = a * rnd();
    g.fillStyle = cols[(rnd() * cols.length) | 0];
    const r = rr(rmin, rmax);
    g.fillRect(rnd() * w, rnd() * h, r, r);
  }
  g.globalAlpha = 1;
}
function blotch(g, w, h, n, a, col, rmin, rmax) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = rr(rmin, rmax);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = a * (0.4 + 0.6 * rnd()); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    // lặp mép để liền khối
    for (const [dx, dy] of [[w, 0], [-w, 0], [0, h], [0, -h]]) { if (x + dx - r < w && x + dx + r > 0 && y + dy - r < h && y + dy + r > 0) { g.save(); g.translate(dx, dy); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); } }
  }
  g.globalAlpha = 1;
}

const cache = {};
function memo(k, f) { return cache[k] || (cache[k] = f()); }

// Vữa sơn ngoài trời
export function stucco(base, key, size = 256, jointEvery = 0) {
  return memo('st' + key, () => {
    srand(11 + key.length * 7);
    const c = cv(size, size), g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, size, size);
    blotch(g, size, size, 30, 0.10, 'rgba(255,255,255,0.5)', 10, 50);
    blotch(g, size, size, 40, 0.14, 'rgba(20,30,50,0.5)', 10, 60);
    noise(g, size, size, 2500, 0.08, ['#ffffff', '#30384a'], 1, 2);
    if (jointEvery) {
      g.strokeStyle = 'rgba(30,40,60,0.10)'; g.lineWidth = 1.2;
      for (let y = 0; y < size; y += size / jointEvery) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(size, y + 0.5); g.stroke(); }
    }
    return tex(c);
  });
}

export function louver() {
  return memo('louver', () => {
    const c = cv(64, 256), g = c.getContext('2d');
    g.fillStyle = '#2b3442'; g.fillRect(0, 0, 64, 256);
    for (let y = 6; y < 256; y += 12) {
      const gr = g.createLinearGradient(0, y, 0, y + 9); gr.addColorStop(0, '#e9eef2'); gr.addColorStop(1, '#8d99a6');
      g.fillStyle = gr; g.fillRect(4, y, 56, 8);
    }
    g.fillStyle = '#58687a'; g.fillRect(30, 0, 4, 256);
    return tex(c, { clamp: true });
  });
}

export function roofTiles() {
  return memo('roof', () => {
    srand(5); const s = 256, c = cv(s, s), g = c.getContext('2d');
    g.fillStyle = '#8e4a33'; g.fillRect(0, 0, s, s);
    const rows = 8, cols = 8;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const x = k * (s / cols) + (r % 2) * (s / cols / 2), y = r * (s / rows);
      const l = 36 + rnd() * 10;
      const gr = g.createLinearGradient(0, y, 0, y + s / rows);
      gr.addColorStop(0, `hsl(15,45%,${l + 6}%)`); gr.addColorStop(1, `hsl(13,42%,${l - 10}%)`);
      g.fillStyle = gr;
      for (const dx of [0, -s]) { g.beginPath(); if (g.roundRect) g.roundRect(x + dx + 1, y + 1, s / cols - 2, s / rows - 1, 5); else g.rect(x + dx + 1, y + 1, s / cols - 2, s / rows - 1); g.fill(); }
    }
    noise(g, s, s, 1500, 0.12, ['#000', '#fff'], 1, 2);
    return tex(c);
  });
}

export function plazaStone() {
  return memo('plaza', () => {
    srand(9); const s = 512, c = cv(s, s), g = c.getContext('2d');
    g.fillStyle = '#7b8086'; g.fillRect(0, 0, s, s);
    const n = 8, cw = s / n;
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) {
      const l = 44 + rnd() * 14, x = k * cw + (r % 2) * cw * 0.5;
      g.fillStyle = `hsl(210,${5 + rnd() * 6}%,${l}%)`;
      for (const dx of [0, -s]) g.fillRect(x + dx + 2, r * cw + 2, cw - 4, cw - 4);
    }
    noise(g, s, s, 6000, 0.12, ['#000', '#fff', '#556'], 1, 3);
    return tex(c);
  });
}

export function grass() {
  return memo('grass', () => {
    srand(3); const s = 256, c = cv(s, s), g = c.getContext('2d');
    g.fillStyle = '#5b7038'; g.fillRect(0, 0, s, s);
    blotch(g, s, s, 30, 0.25, 'rgba(140,150,80,0.6)', 10, 40);
    blotch(g, s, s, 30, 0.25, 'rgba(50,70,30,0.6)', 10, 40);
    noise(g, s, s, 5000, 0.25, ['#43562a', '#8a9a55', '#667a3c'], 1, 2);
    return tex(c);
  });
}

// Giả đá cẩm thạch hồng cam có vân (cột, vòm)
export function marble(key = 'm', base = '#dca38c', vein = 'rgba(165,85,62,0.45)', size = 512) {
  return memo('marble' + key, () => {
    srand(21 + key.charCodeAt(0)); const s = size, c = cv(s, s), g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, s, s);
    blotch(g, s, s, 50, 0.35, 'rgba(240,200,170,0.7)', 20, 70);
    blotch(g, s, s, 40, 0.25, 'rgba(170,90,60,0.6)', 15, 60);
    g.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      let x = rnd() * s, y = rnd() * s; const ang = -1.2 + rnd() * 0.5;
      g.strokeStyle = i % 3 ? vein : 'rgba(250,235,220,0.6)'; g.lineWidth = rr(0.6, 2.6);
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 30; k++) { x += Math.cos(ang) * 14 + rr(-7, 7); y += Math.sin(ang) * 14 + rr(-7, 7); g.lineTo(x, y); }
      g.stroke();
      g.save(); g.translate(0, s); g.stroke(); g.restore(); g.save(); g.translate(0, -s); g.stroke(); g.restore();
    }
    noise(g, s, s, 3000, 0.08, ['#fff', '#7a3a20'], 1, 2);
    return tex(c);
  });
}

// Sàn đá bóng trong nhà thờ (ô lớn be–nâu)
export function floorTiles() {
  return memo('floor', () => {
    srand(31); const s = 512, c = cv(s, s), g = c.getContext('2d');
    const n = 4, cw = s / n;
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) {
      const dark = (r + k) % 2 === 0;
      g.fillStyle = dark ? '#c7b092' : '#ddcdb3'; g.fillRect(k * cw, r * cw, cw, cw);
      g.save(); g.beginPath(); g.rect(k * cw, r * cw, cw, cw); g.clip();
      blotch(g, s, s, 12, 0.25, dark ? 'rgba(120,90,60,0.7)' : 'rgba(250,240,220,0.7)', 10, 40);
      g.restore();
    }
    g.strokeStyle = 'rgba(70,50,35,0.55)'; g.lineWidth = 2;
    for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * cw, 0); g.lineTo(i * cw, s); g.stroke(); g.beginPath(); g.moveTo(0, i * cw); g.lineTo(s, i * cw); g.stroke(); }
    noise(g, s, s, 4000, 0.10, ['#fff', '#4a3524'], 1, 2);
    return tex(c);
  });
}

const SAINT_COLS = [['#c62828', '#1e4fa8'], ['#1e4fa8', '#e0b030'], ['#7b1fa2', '#2e7d32'], ['#2e7d32', '#c62828'], ['#e65100', '#1565c0'], ['#1565c0', '#ad1457']];
// Kính màu cửa sổ nhọn/cao, có hình một vị thánh giản lược
export function glassLancet(i = 0, round = false) {
  return memo('gl' + i + round, () => {
    srand(100 + i * 13); const w = 128, h = 320, c = cv(w, h), g = c.getContext('2d');
    // nền mosaic
    const cell = 16;
    for (let y = 0; y < h; y += cell) for (let x = 0; x < w; x += cell) {
      const hue = [210, 220, 200, 45, 0, 280][(rnd() * 6) | 0];
      g.fillStyle = `hsl(${hue},${60 + rnd() * 30}%,${35 + rnd() * 25}%)`; g.fillRect(x, y, cell, cell);
    }
    // viền
    g.fillStyle = '#d8a930'; g.fillRect(0, 0, w, 8); g.fillRect(0, 0, 8, h); g.fillRect(w - 8, 0, 8, h); g.fillRect(0, h - 8, w, 8);
    // vị thánh: áo choàng + đầu + hào quang
    const [c1, c2] = SAINT_COLS[i % SAINT_COLS.length];
    const cx = w / 2;
    g.fillStyle = '#f3d36b'; g.beginPath(); g.arc(cx, 88, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f2c9a0'; g.beginPath(); g.arc(cx, 90, 13, 0, Math.PI * 2); g.fill();
    g.fillStyle = c1; g.beginPath(); g.moveTo(cx - 16, 108); g.lineTo(cx + 16, 108); g.lineTo(cx + 30, 262); g.lineTo(cx - 30, 262); g.closePath(); g.fill();
    g.fillStyle = c2; g.beginPath(); g.moveTo(cx - 18, 110); g.lineTo(cx - 4, 112); g.lineTo(cx - 14, 262); g.lineTo(cx - 30, 262); g.closePath(); g.fill();
    g.fillStyle = '#5a3a1a'; g.fillRect(cx - 34, 262, 68, 14);
    // chì
    g.strokeStyle = 'rgba(20,20,25,0.85)'; g.lineWidth = 2;
    for (let y = 0; y < h; y += cell) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let x = 0; x < w; x += cell * 2) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 60); g.stroke(); g.beginPath(); g.moveTo(x, 280); g.lineTo(x, h); g.stroke(); }
    return tex(c, { clamp: true });
  });
}

// Ô kính quạt (lunette) – tia màu
export function glassFan(i = 0) {
  return memo('fan' + i, () => {
    srand(200 + i); const w = 256, h = 128, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#20406a'; g.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h, n = 9;
    const hues = [0, 45, 120, 210, 280, 30, 190];
    for (let k = 0; k < n; k++) {
      const a0 = Math.PI + (k / n) * Math.PI, a1 = Math.PI + ((k + 1) / n) * Math.PI;
      g.fillStyle = `hsl(${hues[(k + i) % hues.length]},75%,${45 + (k % 2) * 12}%)`;
      g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 128, a0, a1); g.closePath(); g.fill();
    }
    g.fillStyle = '#f4c542'; g.beginPath(); g.arc(cx, cy, 38, Math.PI, 0); g.fill();
    g.fillStyle = '#e04030'; g.beginPath(); g.arc(cx, cy, 18, Math.PI, 0); g.fill();
    g.strokeStyle = '#1a1a1a'; g.lineWidth = 3;
    for (let k = 0; k <= n; k++) { const a = Math.PI + (k / n) * Math.PI; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 130, cy + Math.sin(a) * 130); g.stroke(); }
    g.beginPath(); g.arc(cx, cy, 76, Math.PI, 0); g.stroke();
    return tex(c, { clamp: true });
  });
}

// Ô tròn kính màu (oculus / hoa hồng)
export function glassRose(i = 0) {
  return memo('rose' + i, () => {
    srand(300 + i); const s = 256, c = cv(s, s), g = c.getContext('2d'), cx = s / 2;
    g.fillStyle = '#1b2f63'; g.fillRect(0, 0, s, s);
    const n = 12;
    for (let ring = 3; ring >= 1; ring--) {
      for (let k = 0; k < n; k++) {
        const a0 = (k / n) * Math.PI * 2, a1 = ((k + 1) / n) * Math.PI * 2;
        g.fillStyle = `hsl(${(k * 30 + ring * 70 + i * 40) % 360},70%,${40 + ring * 6}%)`;
        g.beginPath(); g.moveTo(cx, cx); g.arc(cx, cx, ring * 40, a0, a1); g.closePath(); g.fill();
      }
    }
    g.fillStyle = '#f2c94c'; g.beginPath(); g.arc(cx, cx, 22, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#141414'; g.lineWidth = 3;
    for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2; g.beginPath(); g.moveTo(cx, cx); g.lineTo(cx + Math.cos(a) * 124, cx + Math.sin(a) * 124); g.stroke(); }
    for (const r of [40, 80, 122]) { g.beginPath(); g.arc(cx, cx, r, 0, Math.PI * 2); g.stroke(); }
    return tex(c, { clamp: true });
  });
}

export function clockFace() {
  return memo('clock', () => {
    const s = 512, c = cv(s, s), g = c.getContext('2d'), cx = s / 2;
    g.fillStyle = '#f7f5ee'; g.beginPath(); g.arc(cx, cx, 250, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#2a2a2a'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cx, 236, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(cx, cx, 170, 0, Math.PI * 2); g.stroke();
    const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    g.fillStyle = '#1d1d1d'; g.font = 'bold 44px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      g.save(); g.translate(cx + Math.cos(a) * 203, cx + Math.sin(a) * 203); g.rotate(a + Math.PI / 2); g.fillText(R[i], 0, 0); g.restore();
      for (let k = 0; k < 5; k++) { const b = a + (k / 60) * Math.PI * 2; g.fillRect(cx + Math.cos(b) * 232 - 2, cx + Math.sin(b) * 232 - 2, 4, 4); }
    }
    // kim: 10 giờ 10
    g.lineCap = 'round'; g.strokeStyle = '#1a1a1a';
    const hand = (ang, len, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(cx, cx); g.lineTo(cx + Math.cos(ang) * len, cx + Math.sin(ang) * len); g.stroke(); };
    hand((10 / 12) * Math.PI * 2 - Math.PI / 2 + 0.09, 120, 14); hand((2 / 12) * Math.PI * 2 - Math.PI / 2, 175, 9);
    g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(cx, cx, 14, 0, Math.PI * 2); g.fill();
    return tex(c, { clamp: true });
  });
}

// Phù điêu vàng (tympanum): nền tia sáng + hình
export function goldRelief(kind = 0) {
  return memo('gold' + kind, () => {
    srand(400 + kind); const s = 256, c = cv(s, s), g = c.getContext('2d'), cx = s / 2, cy = s * 0.98;
    g.fillStyle = '#b8892e'; g.fillRect(0, 0, s, s);
    for (let k = 0; k < 40; k++) {
      const a0 = Math.PI + (k / 40) * Math.PI, a1 = a0 + Math.PI / 40;
      g.fillStyle = k % 2 ? '#e6c35c' : '#a8782a';
      g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 300, a0, a1); g.closePath(); g.fill();
    }
    g.fillStyle = '#f5dc84';
    if (kind === 0) { // Chúa giang tay
      g.beginPath(); g.arc(cx, 92, 16, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(cx - 18, 110); g.lineTo(cx + 18, 110); g.lineTo(cx + 34, 240); g.lineTo(cx - 34, 240); g.fill();
      g.fillRect(cx - 62, 116, 124, 12);
      g.strokeStyle = '#8a6420'; g.lineWidth = 3; g.beginPath(); g.arc(cx, 92, 26, 0, Math.PI * 2); g.stroke();
    } else { // huy hiệu tròn + vương miện + 2 thiên thần
      g.beginPath(); g.arc(cx, 150, 44, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c99a3a'; g.beginPath(); g.arc(cx, 150, 32, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f5dc84'; g.fillRect(cx - 24, 70, 48, 26); g.beginPath(); g.moveTo(cx - 24, 70); g.lineTo(cx - 14, 54); g.lineTo(cx, 68); g.lineTo(cx + 14, 54); g.lineTo(cx + 24, 70); g.fill();
      for (const sg of [-1, 1]) { g.beginPath(); g.ellipse(cx + sg * 80, 170, 26, 44, sg * 0.4, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(cx + sg * 72, 118, 13, 0, Math.PI * 2); g.fill(); }
    }
    noise(g, s, s, 1500, 0.15, ['#5a4010', '#fff3c0'], 1, 2);
    return tex(c, { clamp: true });
  });
}

export function sky() {
  return memo('sky', () => {
    srand(77); const w = 1024, h = 512, c = cv(w, h), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#2f6fb5'); gr.addColorStop(0.32, '#5d97d0'); gr.addColorStop(0.49, '#b8d4ea'); gr.addColorStop(0.5, '#cfdde6'); gr.addColorStop(1, '#8d9a7a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // mây
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w, y = h * (0.18 + rnd() * 0.28), rw = rr(30, 120), rh = rw * rr(0.25, 0.45);
      for (let k = 0; k < 8; k++) {
        const px = x + rr(-rw, rw), py = y + rr(-rh, rh) * 0.6, r = rr(rh * 0.6, rh * 1.4);
        const cg = g.createRadialGradient(px, py, 0, px, py, r);
        cg.addColorStop(0, 'rgba(255,255,255,0.55)'); cg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = cg; g.fillRect(px - r, py - r, r * 2, r * 2);
        if (px - r < 0) { g.save(); g.translate(w, 0); g.fillRect(px - r, py - r, r * 2, r * 2); g.restore(); }
        if (px + r > w) { g.save(); g.translate(-w, 0); g.fillRect(px - r, py - r, r * 2, r * 2); g.restore(); }
      }
    }
    const t = tex(c, { aniso: false }); t.wrapT = THREE.ClampToEdgeWrapping; t.mapping = THREE.EquirectangularReflectionMapping;
    return t;
  });
}

// Tường trong (xanh nhạt) + diềm vàng
export function wallInt() {
  return memo('wallInt', () => {
    srand(41); const s = 256, c = cv(s, s), g = c.getContext('2d');
    g.fillStyle = '#bfd3e8'; g.fillRect(0, 0, s, s);
    blotch(g, s, s, 30, 0.12, 'rgba(255,255,255,0.6)', 20, 60);
    noise(g, s, s, 1500, 0.06, ['#fff', '#7a8aa0'], 1, 2);
    return tex(c);
  });
}
export function vaultCell() {
  return memo('vault', () => {
    srand(42); const s = 256, c = cv(s, s), g = c.getContext('2d');
    g.fillStyle = '#bdd5ea'; g.fillRect(0, 0, s, s);
    blotch(g, s, s, 30, 0.12, 'rgba(255,255,255,0.7)', 20, 70);
    noise(g, s, s, 1200, 0.05, ['#fff', '#8899aa'], 1, 2);
    return tex(c);
  });
}
// Diềm vòm trefoil vàng trên nền xanh (lòng bên)
export function trefoilFrieze() {
  return memo('trefoil', () => {
    const w = 256, h = 128, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#c9d9e8'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c99a2e'; g.fillStyle = '#d8b04a'; g.lineWidth = 7;
    const n = 4, cw = w / n;
    for (let k = 0; k < n; k++) {
      const x = k * cw + cw / 2;
      g.beginPath(); g.moveTo(x - cw / 2, 0); g.lineTo(x - cw / 2, 34);
      g.quadraticCurveTo(x - cw / 2, 70, x - 14, 76); g.arc(x, 80, 14, Math.PI, 0); g.quadraticCurveTo(x + cw / 2, 70, x + cw / 2, 34); g.stroke();
      g.beginPath(); g.arc(x, 104, 6, 0, Math.PI * 2); g.fill();
    }
    g.fillRect(0, 0, w, 8);
    return tex(c);
  });
}
// Tầng hành lang (triforium) + cửa sổ cao – một nhịp
export function triforium() {
  return memo('trif', () => {
    const w = 512, h = 512, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h);
    // dải dưới: hành lang 6 vòm nhỏ (0..200)
    const n = 6, cw = w / n;
    for (let k = 0; k < n; k++) {
      const x = k * cw;
      g.fillStyle = '#5c4a3a'; g.beginPath(); g.moveTo(x + 12, 200); g.lineTo(x + 12, 110); g.arc(x + cw / 2, 110, cw / 2 - 12, Math.PI, 0); g.lineTo(x + cw - 12, 200); g.fill();
      g.strokeStyle = '#d4a640'; g.lineWidth = 6; g.beginPath(); g.arc(x + cw / 2, 110, cw / 2 - 9, Math.PI, 0); g.stroke();
      const mg = g.createLinearGradient(x, 0, x + 14, 0); mg.addColorStop(0, '#c97e62'); mg.addColorStop(1, '#e8b39a');
      g.fillStyle = mg; g.fillRect(x - 6, 100, 14, 100);
      g.fillStyle = '#d8b04a'; g.fillRect(x - 10, 92, 22, 12);
    }
    g.fillStyle = '#d8b04a'; g.fillRect(0, 200, w, 14); g.fillRect(0, 60, w, 10);
    g.fillStyle = '#f6efdf'; g.fillRect(0, 214, w, 30);
    // trên: 2 cửa sổ cao (kính trắng sáng)
    for (const x of [w * 0.27, w * 0.73]) {
      g.fillStyle = '#d4a640'; g.beginPath(); g.moveTo(x - 62, 500); g.lineTo(x - 62, 330); g.arc(x, 330, 62, Math.PI, 0); g.lineTo(x + 62, 500); g.fill();
      const gg = g.createLinearGradient(0, 270, 0, 500); gg.addColorStop(0, '#fbfdff'); gg.addColorStop(1, '#cfe4f5');
      g.fillStyle = gg; g.beginPath(); g.moveTo(x - 50, 496); g.lineTo(x - 50, 330); g.arc(x, 330, 50, Math.PI, 0); g.lineTo(x + 50, 496); g.fill();
      g.strokeStyle = '#8a9bb0'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 280); g.lineTo(x, 496); g.stroke();
    }
    // trụ giả đá giữa và hai bên
    for (const x of [0, w / 2, w]) { g.fillStyle = '#d99a7e'; g.fillRect(x - 16, 244, 32, 268); g.fillStyle = '#d8b04a'; g.fillRect(x - 22, 244, 44, 14); }
    return tex(c);
  });
}
// Mặt tường vòm cuốn (dải giả đá quanh vòm, vàng viền) – vẽ theo hình học thật trong interior.js
export function stations(i) {
  return memo('sta' + (i % 4), () => {
    srand(500 + i); const w = 128, h = 160, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#c99a2e'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#3d4f3a'; g.fillRect(10, 10, w - 20, h - 20);
    const gr = g.createLinearGradient(0, 10, 0, h - 10); gr.addColorStop(0, '#9cb3c6'); gr.addColorStop(0.6, '#c7b08a'); gr.addColorStop(1, '#6d5a3c');
    g.fillStyle = gr; g.fillRect(12, 12, w - 24, h - 24);
    g.fillStyle = '#5a3a20'; g.fillRect(56 + (i % 3) * 8, 30, 8, 90); g.fillRect(40 + (i % 3) * 8, 50, 40, 7);
    for (let k = 0; k < 4; k++) { g.fillStyle = ['#b23a3a', '#2f5e9e', '#e0c070', '#7a4a8a'][k]; g.fillRect(24 + k * 22, 96 - (k % 2) * 8, 14, 40); g.fillStyle = '#e8c9a6'; g.beginPath(); g.arc(31 + k * 22, 90 - (k % 2) * 8, 6, 0, Math.PI * 2); g.fill(); }
    return tex(c, { clamp: true });
  });
}
export function wood(key = 'w', base = '#4a1f17') {
  return memo('wood' + key, () => {
    srand(61); const w = 256, h = 256, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      g.strokeStyle = `rgba(${rnd() < 0.5 ? '20,5,0' : '140,70,40'},${0.12 + rnd() * 0.2})`; g.lineWidth = rr(0.5, 2.5);
      let y = rnd() * h; g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= w; x += 16) { y += rr(-1.5, 1.5); g.lineTo(x, y); }
      g.stroke();
    }
    return tex(c);
  });
}
// Cửa gỗ có ô pano
export function doorTex() {
  return memo('door', () => {
    const w = 256, h = 512, c = cv(w, h), g = c.getContext('2d');
    g.drawImage(wood('d', '#5b2a1c').image, 0, 0, w, h);
    for (const [x0, x1] of [[16, 120], [136, 240]]) {
      for (let r = 0; r < 4; r++) {
        const y0 = 20 + r * 122, y1 = y0 + 106;
        g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(x0, y0, x1 - x0, 6); g.fillRect(x0, y0, 6, y1 - y0);
        g.fillStyle = 'rgba(255,200,150,0.18)'; g.fillRect(x0, y1 - 6, x1 - x0, 6); g.fillRect(x1 - 6, y0, 6, y1 - y0);
        g.fillStyle = 'rgba(210,170,80,0.35)'; g.beginPath(); g.ellipse((x0 + x1) / 2, (y0 + y1) / 2, 22, 34, 0, 0, Math.PI * 2); g.fill();
      }
    }
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(126, 0, 4, h);
    return tex(c, { clamp: true });
  });
}
export function shutterTex() {
  return memo('shutter', () => {
    const w = 64, h = 256, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#4b2219'; g.fillRect(0, 0, w, h);
    for (let y = 10; y < h - 10; y += 8) { g.fillStyle = '#6a3326'; g.fillRect(6, y, w - 12, 5); g.fillStyle = '#2d120c'; g.fillRect(6, y + 5, w - 12, 2); }
    g.fillStyle = '#3a1810'; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h); g.fillRect(0, h / 2 - 4, w, 8);
    return tex(c, { clamp: true });
  });
}
// Đỏ son thếp vàng (retable) – ô pano Gothic
export function redGold() {
  return memo('redgold', () => {
    const w = 256, h = 256, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#9d1418'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#e2b34a'; g.lineWidth = 6;
    for (const x of [0, 128]) {
      g.strokeRect(x + 10, 10, 108, 236);
      g.beginPath(); g.moveTo(x + 24, 120); g.lineTo(x + 24, 60); g.quadraticCurveTo(x + 64, 10, x + 104, 60); g.lineTo(x + 104, 120); g.stroke();
      g.beginPath(); g.arc(x + 64, 180, 22, 0, Math.PI * 2); g.stroke();
    }
    g.fillStyle = '#e2b34a'; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5);
    return tex(c);
  });
}
export function nicheBlue() {
  return memo('niche', () => {
    const w = 64, h = 128, c = cv(w, h), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fd0ef'); gr.addColorStop(1, '#3d7fbf');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 25; i++) g.fillRect(rnd() * w, rnd() * h, 2, 2);
    return tex(c, { clamp: true });
  });
}
// Tranh khảm Đức Mẹ với thiên thần (mặt hậu)
export function mosaicMary() {
  return memo('mary', () => {
    const w = 256, h = 384, c = cv(w, h), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f4d36a'); gr.addColorStop(0.5, '#86c4e6'); gr.addColorStop(1, '#5a8fc0');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(40 + (i % 2) * 176, 110 + i * 40, 26, 34, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#e8b0a0'; g.beginPath(); g.arc(40 + (i % 2) * 176, 80 + i * 40, 10, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = '#f6d24a'; g.beginPath(); g.arc(128, 100, 34, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#efc9a8'; g.beginPath(); g.arc(128, 102, 18, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1f4fa0'; g.beginPath(); g.moveTo(104, 120); g.lineTo(152, 120); g.lineTo(176, 330); g.lineTo(80, 330); g.fill();
    g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(116, 124); g.lineTo(140, 124); g.lineTo(146, 300); g.lineTo(110, 300); g.fill();
    g.fillStyle = '#f6f2ea'; g.beginPath(); g.ellipse(128, 175, 16, 22, 0, 0, Math.PI * 2); g.fill();
    noise(g, w, h, 4000, 0.2, ['#000', '#fff'], 2, 3);
    return tex(c, { clamp: true });
  });
}
export function vaseTex() {
  return memo('vase', () => {
    const w = 128, h = 128, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#f2f4f8'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#1d4f9a'; g.lineWidth = 3;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 14 + i * 32); g.bezierCurveTo(40, 4 + i * 32, 80, 30 + i * 32, 128, 14 + i * 32); g.stroke(); }
    g.fillStyle = '#2a5ea8'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(rnd() * w, rnd() * h, 5, 0, Math.PI * 2); g.fill(); }
    g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8);
    return tex(c);
  });
}
export function plaque(text, w = 256, h = 64, bg = '#2b2b2e', fg = '#e8d39a') {
  return memo('pl' + text, () => {
    const c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let fs = Math.floor(h * 0.5);
    g.font = `italic bold ${fs}px Georgia, serif`;
    while (fs > 10 && g.measureText(text).width > w * 0.92) { fs -= 1; g.font = `italic bold ${fs}px Georgia, serif`; }
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2);
    return tex(c, { clamp: true });
  });
}
// Hào quang vàng + chim bồ câu (đỉnh vòm)
export function doveTex() {
  return memo('dove', () => {
    const s = 512, c = cv(s, s), g = c.getContext('2d'), cx = s / 2;
    const gr = g.createRadialGradient(cx, cx, 0, cx, cx, cx); gr.addColorStop(0, '#fff6dc'); gr.addColorStop(0.6, '#f3dfae'); gr.addColorStop(1, '#e2c58a');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    g.fillStyle = '#d9a632';
    for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a - 0.12) * 40, cx + Math.sin(a - 0.12) * 40); g.lineTo(cx + Math.cos(a) * (k % 2 ? 95 : 125), cx + Math.sin(a) * (k % 2 ? 95 : 125)); g.lineTo(cx + Math.cos(a + 0.12) * 40, cx + Math.sin(a + 0.12) * 40); g.fill(); }
    g.fillStyle = '#e8bd48'; g.beginPath(); g.arc(cx, cx, 48, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx, cx, 12, 26, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(cx, cx - 4); g.quadraticCurveTo(cx - 30, cx - 26, cx - 42, cx - 6); g.quadraticCurveTo(cx - 22, cx + 2, cx, cx + 4); g.fill();
    g.beginPath(); g.moveTo(cx, cx - 4); g.quadraticCurveTo(cx + 30, cx - 26, cx + 42, cx - 6); g.quadraticCurveTo(cx + 22, cx + 2, cx, cx + 4); g.fill();
    return tex(c, { clamp: true });
  });
}
// Tranh tròn trên lá vòm (4 thánh sử) – hình giản lược
export function medallion(i) {
  return memo('med' + i, () => {
    srand(600 + i); const s = 128, c = cv(s, s), g = c.getContext('2d'), cx = s / 2;
    g.fillStyle = '#d8b04a'; g.beginPath(); g.arc(cx, cx, 64, 0, Math.PI * 2); g.fill();
    const gr = g.createLinearGradient(0, 0, 0, s); gr.addColorStop(0, '#6f8fb0'); gr.addColorStop(1, '#3b3a52');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cx, 54, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f3d36b'; g.beginPath(); g.arc(cx, 46, 13, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#e8c4a0'; g.beginPath(); g.arc(cx, 47, 8, 0, Math.PI * 2); g.fill();
    g.fillStyle = ['#a33', '#36a', '#3a6', '#a63'][i % 4]; g.beginPath(); g.moveTo(cx - 12, 56); g.lineTo(cx + 12, 56); g.lineTo(cx + 22, 104); g.lineTo(cx - 22, 104); g.fill();
    g.fillStyle = '#f2efe6'; g.fillRect(cx + 6, 66, 18, 14);
    return tex(c, { clamp: true });
  });
}
// Bích hoạ thiên thần trên mây (vòm ngang trước cung thánh)
export function frescoAngels() {
  return memo('fresco', () => {
    srand(700); const w = 512, h = 128, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#d7e3ee'; g.fillRect(0, 0, w, h);
    blotch(g, w, h, 30, 0.6, 'rgba(255,255,255,0.9)', 15, 40);
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 85, y = 60 + (i % 2) * 14;
      g.fillStyle = '#f0c9a8'; g.beginPath(); g.arc(x, y - 18, 9, 0, Math.PI * 2); g.fill();
      g.fillStyle = ['#e9a6b8', '#f3e2a2', '#a9c8ec'][i % 3]; g.beginPath(); g.ellipse(x, y + 6, 13, 20, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(x - 16, y - 4, 7, 15, -0.6, 0, Math.PI * 2); g.ellipse(x + 16, y - 4, 7, 15, 0.6, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#d8b04a'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
    return tex(c);
  });
}
// Vườn hoa tròn trên quảng trường
export function parterre() {
  return memo('parterre', () => {
    srand(800); const s = 512, c = cv(s, s), g = c.getContext('2d'), cx = s / 2;
    g.drawImage(grass().image, 0, 0, s, s);
    g.strokeStyle = '#2f5a24'; g.lineWidth = 14;
    for (const r of [70, 140, 210]) { g.beginPath(); g.arc(cx, cx, r, 0, Math.PI * 2); g.stroke(); }
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * 70, cx + Math.sin(a) * 70); g.lineTo(cx + Math.cos(a) * 210, cx + Math.sin(a) * 210); g.stroke(); }
    g.fillStyle = '#c8b9a0'; g.beginPath(); g.arc(cx, cx, 34, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 160; i++) { const a = rnd() * Math.PI * 2, r = 100 + rnd() * 30; g.fillStyle = ['#e04060', '#f0c040', '#ffffff', '#d050a0'][i % 4]; g.fillRect(cx + Math.cos(a) * r, cx + Math.sin(a) * r, 5, 5); }
    g.strokeStyle = '#b9ad98'; g.lineWidth = 10; g.strokeRect(5, 5, s - 10, s - 10);
    return tex(c, { clamp: true });
  });
}
// Vỏ cây đắp vữa (đài Đức Mẹ La Vang)
export function barkTex() {
  return memo('bark', () => {
    srand(900); const s = 128, c = cv(s, s), g = c.getContext('2d');
    g.fillStyle = '#b9ab95'; g.fillRect(0, 0, s, s);
    noise(g, s, s, 3000, 0.3, ['#8d7f6a', '#d6cab4', '#9e917b'], 1, 3);
    return tex(c);
  });
}
// Lá cây cọ (alpha)
export function palmLeaf() {
  return memo('palm', () => {
    const w = 64, h = 256, c = cv(w, h), g = c.getContext('2d');
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#3d6b2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(32, 0); g.lineTo(32, h); g.stroke();
    for (let y = 8; y < h; y += 7) {
      const l = 30 * Math.sin((y / h) * Math.PI) + 2;
      g.strokeStyle = y % 14 ? '#4f8a33' : '#3f7428'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(32, y); g.lineTo(32 - l, y + 10); g.moveTo(32, y); g.lineTo(32 + l, y + 10); g.stroke();
    }
    const t = tex(c, { clamp: true }); return t;
  });
}
export function frontRelief() { // phù điêu trắng trên nền trán tường
  return memo('pedrel', () => {
    srand(950); const w = 256, h = 96, c = cv(w, h), g = c.getContext('2d');
    g.fillStyle = '#9aaebf'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#d9a83a';
    for (let k = 0; k < 24; k++) { const a = Math.PI + (k / 24) * Math.PI; g.beginPath(); g.moveTo(128, 96); g.lineTo(128 + Math.cos(a) * 120, 96 + Math.sin(a) * 120); g.lineTo(128 + Math.cos(a + 0.06) * 120, 96 + Math.sin(a + 0.06) * 120); g.fill(); }
    g.fillStyle = '#f2d374'; g.beginPath(); g.arc(128, 70, 22, 0, Math.PI * 2); g.fill();
    return tex(c, { clamp: true });
  });
}
