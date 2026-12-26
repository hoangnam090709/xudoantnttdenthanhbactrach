// ============================================================================
//  ÂM THANH — tổng hợp bằng Web Audio, không cần tải file
// ============================================================================
//  Tài liệu mục 10: tiếng dép lẹp xẹp theo tốc độ, còi "tuýt tuýt" theo vị trí,
//  nhạc rượt đuổi bằng kèn đồng nhanh dần theo số sao, chuông Đền Thánh.
//
//  Mọi tiếng đều dựng bằng oscillator + envelope nên không tốn dung lượng tải.
//  AudioContext chỉ khởi động sau cử chỉ đầu tiên của người chơi (luật trình duyệt).
// ============================================================================

export class AmThanh {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.bat = true;
    this.amLuong = 0.5;
    this.nhacRuot = null;
    this.chanDep = 0;
    this._sanSang = false;
  }

  khoiDong() {
    if (this._sanSang) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.bat ? this.amLuong : 0;
      this.master.connect(this.ctx.destination);
      this._sanSang = true;
    } catch (e) { /* không có Web Audio thì chơi im lặng */ }
  }

  tiepTuc() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }
  datBat(on) {
    this.bat = on;
    if (this.master) this.master.gain.value = on ? this.amLuong : 0;
    if (!on) this.tatNhacRuot();
  }

  // -----------------------------------------------------------------------
  //  TIỆN ÍCH
  // -----------------------------------------------------------------------
  _t() { return this.ctx ? this.ctx.currentTime : 0; }

  // Một nốt đơn
  _not(tanSo, dai, dang = 'sine', to = 0.2, treo = 0, cuoiTanSo = null) {
    if (!this._sanSang || !this.bat) return;
    const c = this.ctx, t = this._t() + treo;
    const o = c.createOscillator(), g = c.createGain();
    o.type = dang;
    o.frequency.setValueAtTime(tanSo, t);
    if (cuoiTanSo) o.frequency.exponentialRampToValueAtTime(Math.max(20, cuoiTanSo), t + dai);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(to, t + Math.min(0.02, dai * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0008, t + dai);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + dai + 0.02);
  }

  // Tiếng nhiễu ngắn (bước chân, lá cây, nước)
  _nhieu(dai, to = 0.12, locTanSo = 1200, treo = 0) {
    if (!this._sanSang || !this.bat) return;
    const c = this.ctx, t = this._t() + treo;
    const n = Math.floor(c.sampleRate * dai);
    const buf = c.createBuffer(1, Math.max(1, n), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = c.createBufferSource(); s.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = locTanSo; f.Q.value = 0.9;
    const g = c.createGain(); g.gain.value = to;
    s.connect(f); f.connect(g); g.connect(this.master);
    s.start(t);
  }

  // -----------------------------------------------------------------------
  //  TIẾNG TRONG GAME
  // -----------------------------------------------------------------------
  // Còi Huynh trưởng: "tuýt tuýt!"
  coi() {
    this._not(2100, 0.13, 'square', 0.1);
    this._not(2400, 0.13, 'square', 0.1, 0.17);
  }

  // Tiếng dép lẹp xẹp — gọi mỗi khung hình với tốc độ hiện tại
  depBuoc(dt, tocDo, dep = false) {
    if (tocDo < 0.4) { this.chanDep = 0; return; }
    const nhip = 0.52 - Math.min(0.3, tocDo * 0.045);
    this.chanDep += dt;
    if (this.chanDep < nhip) return;
    this.chanDep = 0;
    this._nhieu(0.07, dep ? 0.1 : 0.055, dep ? 900 : 1500);
  }

  // Chuông Đền Thánh
  chuong(lan = 1) {
    for (let i = 0; i < lan; i++) {
      const t = i * 1.15;
      this._not(523.25, 2.6, 'sine', 0.16, t);
      this._not(784, 2.2, 'sine', 0.07, t);
      this._not(1046.5, 1.6, 'sine', 0.04, t);
    }
  }

  // Bác Trùm hắng giọng
  hangGiong() {
    this._not(150, 0.11, 'sawtooth', 0.13, 0, 110);
    this._not(130, 0.15, 'sawtooth', 0.1, 0.16, 95);
  }

  treKhoc() {
    for (let i = 0; i < 3; i++) this._not(620 + i * 40, 0.3, 'triangle', 0.1, i * 0.33, 420);
  }

  banNuoc() { this._nhieu(0.3, 0.11, 2600); }
  nga() { this._nhieu(0.35, 0.16, 500); this._not(110, 0.22, 'sine', 0.12, 0.02, 60); }
  mua() { this._not(880, 0.08, 'triangle', 0.12); this._not(1320, 0.12, 'triangle', 0.1, 0.08); }
  thoai() { this._not(440, 0.03, 'square', 0.03); }
  viecTot() {
    this._not(659.25, 0.12, 'triangle', 0.12);
    this._not(880, 0.16, 'triangle', 0.11, 0.1);
  }
  thuong() {
    const n = [523.25, 659.25, 783.99, 1046.5];
    n.forEach((f, i) => this._not(f, 0.26, 'triangle', 0.13, i * 0.1));
  }
  biTom() {
    this._not(220, 0.5, 'sawtooth', 0.14, 0, 90);
    this._not(165, 0.7, 'sawtooth', 0.1, 0.12, 70);
  }
  giatMinh() { this._not(1400, 0.1, 'square', 0.1, 0, 300); this._nhieu(0.2, 0.1, 400); }
  congKeuCotKet() { this._not(380, 0.5, 'sawtooth', 0.05, 0, 520); }
  conKen(tanSo = 466) { this._not(tanSo, 0.3, 'sawtooth', 0.09); }
  trong() { this._not(90, 0.16, 'sine', 0.2, 0, 55); this._nhieu(0.07, 0.08, 220); }
  loaNhacNham() {
    [523, 587, 659, 523].forEach((f, i) => this._not(f, 0.14, 'square', 0.07, i * 0.14));
  }
  cauDaoGat() { this._not(900, 0.05, 'square', 0.1); this._nhieu(0.06, 0.08, 1800); }
  denBatSang() { [392, 523, 659, 784].forEach((f, i) => this._not(f, 0.4, 'triangle', 0.12, i * 0.07)); }

  // -----------------------------------------------------------------------
  //  NHẠC RƯỢT ĐUỔI — kèn đồng, nhanh dần theo số sao
  // -----------------------------------------------------------------------
  batNhacRuot(sao) {
    if (!this._sanSang || !this.bat) return;
    const toDo = Math.max(1, Math.min(5, sao));
    if (this.nhacRuot) {
      if (this.nhacRuot.sao === toDo) return;
      this.tatNhacRuot();
    }
    // mô-típ kèn đồng 2/4
    const motip = [0, 3, 5, 3, 7, 5, 3, 0];
    const goc = 196;               // G3
    const nhip = 0.3 - toDo * 0.022;
    let b = 0;
    const id = setInterval(() => {
      if (!this.bat) return;
      const n = motip[b % motip.length];
      const f = goc * Math.pow(2, n / 12);
      this._not(f, nhip * 0.9, 'sawtooth', 0.055);
      this._not(f * 2, nhip * 0.7, 'square', 0.022);
      if (b % 2 === 0) this.trong();
      b++;
    }, nhip * 1000);
    this.nhacRuot = { id, sao: toDo };
  }

  tatNhacRuot() {
    if (!this.nhacRuot) return;
    clearInterval(this.nhacRuot.id);
    this.nhacRuot = null;
  }

  // Tiếng nền: sân chơi ồn ào / ca đoàn tập hát vọng ra
  nenSanChoi(dt, dong) {
    this._nen = (this._nen || 0) + dt;
    if (this._nen < (dong ? 1.6 : 4.5)) return;
    this._nen = 0;
    if (Math.random() < 0.5) this._nhieu(0.35, 0.025, 700 + Math.random() * 900);
    else this._not(300 + Math.random() * 500, 0.3, 'triangle', 0.015);
  }

  huy() {
    this.tatNhacRuot();
    try { if (this.ctx) this.ctx.close(); } catch (e) { /* bỏ qua */ }
    this._sanSang = false;
  }
}
