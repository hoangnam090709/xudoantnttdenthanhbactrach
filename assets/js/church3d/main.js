// Khởi động mô hình 3D: kiểm tra WebGL rồi mới nạp three.js (nếu lỗi thì hiện ảnh thay thế)
const root = document.getElementById('c3d');

function fail(why) {
  if (!root) return;
  root.dataset.state = 'error';
  const fb = document.getElementById('c3d-fallback');
  if (fb) { fb.hidden = false; const w = document.getElementById('c3d-fallback-why'); if (w && why) w.textContent = why; }
}
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

if (root) {
  if (!hasWebGL()) fail('Trình duyệt hoặc máy của bạn chưa hỗ trợ WebGL.');
  else {
    const timer = setTimeout(() => { if (root.dataset.state === 'loading') { const t = document.getElementById('c3d-load-text'); if (t) t.textContent = 'Mạng chậm, vẫn đang tải thư viện 3D…'; } }, 12000);
    import('./app3d.js')
      .then((m) => m.start(root))
      .catch((err) => { console.warn('[3D]', err); fail('Không tải được thư viện 3D (cần kết nối mạng) hoặc máy không đủ bộ nhớ.'); })
      .finally(() => clearTimeout(timer));
  }
}
