// Khởi động game: kiểm tra WebGL rồi mới nạp three.js (lỗi thì hiện ảnh thay thế)
const root = document.getElementById('g-root');

function loi(vi) {
  if (!root) return;
  root.dataset.state = 'error';
  const fb = document.getElementById('g-fallback');
  if (fb) {
    fb.hidden = false;
    const w = document.getElementById('g-fallback-why');
    if (w && vi) w.textContent = vi;
  }
  const tai = document.getElementById('g-loading');
  if (tai) tai.hidden = true;
  const bd = document.getElementById('g-batdau');
  if (bd) bd.hidden = true;
}

function coWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

if (root) {
  if (!coWebGL()) loi('Trình duyệt hoặc máy của bạn chưa hỗ trợ WebGL.');
  else {
    const hen = setTimeout(() => {
      const t = document.getElementById('g-load-text');
      if (t && root.dataset.state !== 'ready') t.textContent = 'Mạng chậm, vẫn đang tải thư viện 3D…';
    }, 12000);
    import('./app.js')
      .then((m) => m.start(root))
      .catch((err) => {
        console.warn('[game]', err);
        loi('Không tải được thư viện 3D (cần kết nối mạng) hoặc máy không đủ bộ nhớ.');
      })
      .finally(() => clearTimeout(hen));
  }
}
