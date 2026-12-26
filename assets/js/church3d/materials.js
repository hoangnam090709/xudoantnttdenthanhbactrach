// Vật liệu dùng chung
import * as THREE from 'three';
import * as T from './textures.js';

// Atlas kính màu: 8 cửa nhọn (128x320) | 4 quạt (256x128) | 4 hoa hồng (256x256)
let _atlas = null;
export const ATLAS = {
  lancet: (i) => [((i % 8) * 128) / 1024, 0, 128 / 1024, 320 / 1024],
  fan: (i) => [((i % 4) * 256) / 1024, 320 / 1024, 256 / 1024, 128 / 1024],
  rose: (i) => [((i % 4) * 256) / 1024, 448 / 1024, 256 / 1024, 256 / 1024],
  white: () => [0.02, 720 / 1024, 0.2, 0.25],
};
export function glassAtlas() {
  if (_atlas) return _atlas;
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#e8f1f8'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 8; i++) g.drawImage(T.glassLancet(i).image, i * 128, 0);
  for (let i = 0; i < 4; i++) g.drawImage(T.glassFan(i).image, i * 256, 320);
  for (let i = 0; i < 4; i++) g.drawImage(T.glassRose(i).image, i * 256, 448);
  const gr = g.createLinearGradient(0, 704, 0, 1024); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#d5e6f3');
  g.fillStyle = gr; g.fillRect(0, 704, 1024, 320);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4;
  _atlas = t; return t;
}
// Ánh xạ UV (0..1) của hình vào ô atlas r=[u,v,w,h] (v tính từ trên xuống vì flipY=false)
export function toAtlas(geo, r) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, r[0] + uv.getX(i) * r[2], r[1] + (1 - uv.getY(i)) * r[3]);
  }
  uv.needsUpdate = true; return geo;
}

// Không dùng PBR (máy yếu biên dịch shader PBR rất lâu): bề mặt bóng/kim loại → Phong, còn lại → Lambert
function std(o) {
  const l = Object.assign({}, o); const rough = l.roughness, metal = l.metalness || 0;
  delete l.roughness; delete l.metalness; delete l.envMapIntensity;
  if (metal > 0.1 || (rough !== undefined && rough < 0.45)) {
    l.shininess = metal > 0.5 ? 70 : Math.round((1 - (rough || 0.5)) * 90);
    if (metal > 0.5) { const c = new THREE.Color(l.color !== undefined ? l.color : 0xd9ae48); l.specular = c.clone().multiplyScalar(0.9); l.color = c.clone().multiplyScalar(0.62); l.emissive = c.clone().multiplyScalar(0.14); }
    else l.specular = new THREE.Color(0x555555).multiplyScalar(metal > 0.1 ? 1.4 : 1);
    return new THREE.MeshPhongMaterial(l);
  }
  return new THREE.MeshLambertMaterial(l);
}

export function makeMaterials(quality) {
  const M = {};
  const rep = (t, x, y) => { const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };
  // --- ngoại thất ---
  M.wall = std({ map: T.stucco('#7389a0', 'wall'), roughness: 0.93 });
  M.trim = std({ map: T.stucco('#9aaec1', 'trim'), roughness: 0.88 });
  M.trimL = std({ map: T.stucco('#cdd8e2', 'triml'), roughness: 0.85 });
  M.white = std({ color: 0xf2f0ea, roughness: 0.55 });
  M.dark = std({ color: 0x252d38, roughness: 1 });
  M.louver = std({ map: T.louver(), roughness: 0.8 });
  M.roof = std({ map: T.roofTiles(), roughness: 0.85 });
  M.gold = std({ color: 0xd9ae48, metalness: 0.85, roughness: 0.32, envMapIntensity: 1.2 });
  M.goldRel0 = std({ map: T.goldRelief(0), metalness: 0.65, roughness: 0.38, envMapIntensity: 1.2 });
  M.goldRel1 = std({ map: T.goldRelief(1), metalness: 0.65, roughness: 0.38, envMapIntensity: 1.2 });
  M.door = std({ map: T.doorTex(), roughness: 0.65 });
  M.shutter = std({ map: T.shutterTex(), roughness: 0.75 });
  M.glassX = std({ map: glassAtlas(), color: 0x7b8798, roughness: 0.18, metalness: 0.2, envMapIntensity: 1.4 });
  M.clock = std({ map: T.clockFace(), roughness: 0.5 });
  M.steps = std({ map: T.stucco('#c7c9c8', 'steps', 256, 4), roughness: 0.7 });
  M.stone = std({ map: T.stucco('#8e9397', 'stone'), roughness: 0.6 });
  M.red = std({ color: 0xa3282a, roughness: 0.6 });
  M.mosaic = std({ map: T.mosaicMary(), roughness: 0.5, emissive: 0x222222, emissiveMap: T.mosaicMary() });
  M.relief = std({ map: T.frontRelief(), roughness: 0.6, metalness: 0.2 });
  // --- khuôn viên ---
  M.plaza = std({ map: rep(T.plazaStone(), 1, 1), roughness: 0.92 });
  M.grass = std({ map: T.grass(), roughness: 1 });
  M.parterre = std({ map: T.parterre(), roughness: 1 });
  M.leaf = new THREE.MeshLambertMaterial({ color: 0x4f7d34 });
  M.palm = new THREE.MeshLambertMaterial({ map: T.palmLeaf(), alphaTest: 0.5, side: THREE.DoubleSide });
  M.trunk = new THREE.MeshLambertMaterial({ color: 0x8a7a62 });
  M.bark = std({ map: T.barkTex(), roughness: 0.95 });
  M.lamp = new THREE.MeshBasicMaterial({ color: 0xfff6e0 });
  M.lampPost = std({ color: 0x3a3f45, roughness: 0.5, metalness: 0.4 });
  M.house = new THREE.MeshLambertMaterial({ color: 0xe9e4da });
  M.houseRoof = new THREE.MeshLambertMaterial({ color: 0xb4532f });
  M.houseRoof2 = new THREE.MeshLambertMaterial({ color: 0x4f6f9a });
  M.vase = std({ map: T.vaseTex(), roughness: 0.25 });
  M.maryBlue = std({ color: 0x2f62b5, roughness: 0.5 });
  M.skin = std({ color: 0xf0d0b0, roughness: 0.6 });
  M.pink = std({ color: 0xd9888f, roughness: 0.6 });
  M.plaqueAve = std({ map: T.plaque('Ave Maria', 256, 64, '#55595e', '#f1efe8'), roughness: 0.4 });
  M.plaqueQT = std({ map: T.plaque('QUẢNG TRƯỜNG GIOAN PHAOLÔ II', 512, 64, '#d9c3b6', '#b8862a'), roughness: 0.5 });
  M.rock = std({ color: 0xd9c4b8, roughness: 0.45 });
  M.tile = std({ map: T.stucco('#8a8580', 'tile', 256, 4), roughness: 0.45 });
  M.brick = std({ color: 0x9c4a32, roughness: 0.7 });
  // --- nội thất ---
  M.iwall = std({ map: T.wallInt(), roughness: 0.9 });
  M.vault = std({ map: T.vaultCell(), roughness: 0.95 });
  M.marble = std({ map: T.marble('m'), roughness: 0.32, envMapIntensity: 0.7 });
  M.cream = std({ color: 0xf2e9d4, roughness: 0.65 });
  M.floor = std({ map: T.floorTiles(), roughness: 0.2, envMapIntensity: 1.0 });
  M.pew = std({ map: T.wood('p', '#6a2f22'), roughness: 0.42 });
  M.redGold = std({ map: T.redGold(), roughness: 0.42, envMapIntensity: 0.8 });
  M.redL = std({ color: 0x9b1317, roughness: 0.4 });
  M.niche = new THREE.MeshBasicMaterial({ map: T.nicheBlue(), color: 0xdddddd });
  M.glassI = new THREE.MeshBasicMaterial({ map: glassAtlas(), toneMapped: false });
  M.carpet = std({ color: 0xa3161d, roughness: 0.95 });
  M.frieze = std({ map: T.trefoilFrieze(), roughness: 0.8 });
  M.trif = std({ map: T.triforium(), roughness: 0.8 });
  M.fresco = std({ map: T.frescoAngels(), roughness: 0.9 });
  M.dove = std({ map: T.doveTex(), roughness: 0.6, emissive: 0x332a18 });
  M.cloth = std({ color: 0xf7f5ef, roughness: 0.8 });
  M.flame = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  M.bulb = new THREE.MeshBasicMaterial({ color: 0xfff1cf });
  M.lampRed = new THREE.MeshBasicMaterial({ color: 0xff2a1a });
  M.statue = std({ color: 0xf4f1ea, roughness: 0.5 });
  M.robeBlue = std({ color: 0x3a6fc4, roughness: 0.5 });
  M.robeRed = std({ color: 0xb3262b, roughness: 0.5 });
  M.robeBrown = std({ color: 0x6b4a32, roughness: 0.6 });
  M.rays = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
  M.raysRed = new THREE.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
  M.raysR = M.raysRed; M.raysW = M.rays;
  M.stepsI = std({ map: T.stucco('#b69f84', 'stepsI', 256, 2), roughness: 0.35 });
  M.creamDS = std({ color: 0xf2e9d4, roughness: 0.65, side: THREE.DoubleSide });
  M.fresco.side = THREE.DoubleSide;
  M.green = std({ color: 0x2f5a3a, roughness: 0.6 });
  M.leafI = new THREE.MeshLambertMaterial({ color: 0x3f7a2c });
  M.domeIn = std({ color: 0xf3e1b2, roughness: 0.85 });
  M.fan = std({ color: 0xe9e9e4, roughness: 0.6 });
  for (let i = 0; i < 4; i++) M['sta' + i] = std({ map: T.stations(i), roughness: 0.6 });
  for (let i = 0; i < 4; i++) M['med' + i] = std({ map: T.medallion(i), roughness: 0.6 });
  M.photo = std({ color: 0xffffff, roughness: 0.6 });
  M.default = M.wall;
  return M;
}
