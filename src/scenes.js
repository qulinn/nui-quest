// ドット絵風パノラマをコードで生成するモック背景。
// 本番は mapillary-js に差し替える（WorldViewer.jsx 参照）。
export const PW = 720, PH = 200
const R = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)) }
const sky = (c, cols, gy) => cols.forEach((col, i) => R(c, col, 0, (i * gy) / cols.length, PW, gy / cols.length + 1))
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647)
const cloud = (c, x, y, col = '#fff') => { R(c, col, x, y, 24, 5); R(c, col, x + 5, y - 4, 14, 5) }
const disc = (c, col, cx, cy, r) => { for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); R(c, col, cx - w, cy + y, w * 2, 1) } }
const tri = (c, light, dark, cx, top, base, h) => { for (let i = 0; i < h; i++) { const w = (base * i) / h; R(c, light, cx - w / 2, top + i, w / 2, 1); R(c, dark, cx, top + i, w / 2, 1) } }

const SCENES = {
  paris(c) {
    sky(c, ['#7ec8f2', '#9ad6f5', '#b8e3f7', '#d6f0fa', '#ffe9d6', '#ffd9c0'], 150)
    ;[40, 230, 420, 600].forEach((x, i) => cloud(c, x, 25 + (i % 2) * 18))
    const r = rng(7)
    for (let x = 0; x < PW; x += 34) { const h = 28 + r() * 22; R(c, '#efe3c8', x, 150 - h, 32, h); R(c, '#8a7a66', x, 150 - h, 32, 4)
      for (let wy = 150 - h + 9; wy < 144; wy += 9) for (let wx = x + 4; wx < x + 28; wx += 9) R(c, '#5b6b8c', wx, wy, 4, 5) }
    R(c, '#6b8f5a', 0, 150, PW, 50); R(c, '#8d8d8d', 0, 168, PW, 14)
    const cx = 360
    for (let i = 0; i < 112; i++) { const y = 38 + i, w = 3 + Math.pow(i / 112, 1.8) * 50
      R(c, '#3b3b4f', cx - w / 2, y, 3, 1); R(c, '#3b3b4f', cx + w / 2 - 3, y, 3, 1)
      if (i % 20 === 0) R(c, '#6a6a86', cx - w / 2, y, w, 2) }
    R(c, '#3b3b4f', cx - 1, 26, 2, 14)
  },
  kyoto(c) {
    sky(c, ['#2b1b4d', '#6a2c70', '#b83b5e', '#f08a5d', '#f9b36a', '#ffd8a8'], 150)
    disc(c, '#fff0b8', 360, 118, 24)
    tri(c, '#3a2a5a', '#2c1f48', 140, 70, 190, 80); tri(c, '#3a2a5a', '#2c1f48', 590, 85, 230, 65)
    R(c, '#2f4f3a', 0, 150, PW, 50); R(c, '#b9a98a', 340, 150, 40, 50)
    ;[70, 190, 520, 640].forEach((x) => { R(c, '#5a3820', x - 2, 120, 4, 32); disc(c, '#ffb7c5', x, 112, 16); disc(c, '#ff8fab', x + 6, 118, 9) })
    const cx = 360
    R(c, '#d7301f', cx - 34, 72, 7, 80); R(c, '#d7301f', cx + 27, 72, 7, 80)
    R(c, '#d7301f', cx - 40, 82, 80, 5); R(c, '#d7301f', cx - 44, 66, 88, 7); R(c, '#1a1a1a', cx - 47, 62, 94, 4)
  },
  egypt(c) {
    sky(c, ['#6ec6ff', '#9ad8ff', '#c8ecff', '#fff1b8', '#ffe08a'], 150)
    disc(c, '#fff6a0', 600, 40, 14); cloud(c, 120, 30)
    tri(c, '#f0cf80', '#c9a24a', 250, 55, 170, 95); tri(c, '#f0cf80', '#c9a24a', 450, 90, 110, 60); tri(c, '#f0cf80', '#c9a24a', 80, 105, 80, 45)
    R(c, '#e9c46a', 0, 150, PW, 50)
    for (let i = 0; i < 12; i++) R(c, '#d4a94f', (i * 61) % PW, 158 + (i % 4) * 9, 34, 2)
    R(c, '#6b4a2b', 618, 112, 4, 40); R(c, '#2f8f4a', 600, 108, 40, 5); R(c, '#2f8f4a', 606, 102, 28, 5); R(c, '#2f8f4a', 612, 116, 18, 4)
  },
  newyork(c) {
    sky(c, ['#0b1030', '#141b4d', '#1f2a6b', '#2e3b87', '#4a4f9c'], 150)
    const r = rng(3)
    for (let i = 0; i < 70; i++) R(c, '#fff', r() * PW, r() * 90, 1, 1)
    disc(c, '#fff8d6', 600, 36, 12)
    let x = 0
    while (x < PW) { const w = 14 + r() * 18, h = 40 + r() * 85
      R(c, r() > 0.5 ? '#1a1a2e' : '#232347', x, 160 - h, w, h)
      if (r() > 0.6) R(c, '#232347', x + w / 2 - 1, 160 - h - 10, 2, 10)
      for (let wy = 160 - h + 5; wy < 154; wy += 7) for (let wx = x + 3; wx < x + w - 3; wx += 6) if (r() > 0.45) R(c, '#ffd75e', wx, wy, 2, 3)
      x += w + 2 }
    R(c, '#222', 0, 160, PW, 40); R(c, '#555', 0, 176, PW, 2)
    for (let i = 0; i < PW; i += 40) R(c, '#cc0', i, 186, 20, 2)
  },
  sf(c) {
    sky(c, ['#8fb8d8', '#a9c8e0', '#c4d8e8', '#dfe8ee', '#f2eee8'], 125)
    cloud(c, 60, 28); cloud(c, 330, 20); cloud(c, 560, 34)
    tri(c, '#6f8a5a', '#5a7348', 90, 90, 230, 36); tri(c, '#6f8a5a', '#5a7348', 640, 96, 200, 30)
    R(c, '#3f6f9a', 0, 125, PW, 75)
    for (let i = 0; i < 22; i++) R(c, '#6c9bc4', (i * 37) % PW, 132 + (i % 5) * 12, 26, 2)
    for (let x = 0; x < PW; x += 48) R(c, '#e9eef2', x, 104 + (x / 48 % 3) * 2, 56, 8)
    const O = '#c0362c'
    const cable = (x1, y1, x2, y2, sag) => {
      for (let x = x1; x <= x2; x++) {
        const t = (x - x1) / (x2 - x1), y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t)
        R(c, O, x, y, 1, 2)
        if (x % 8 === 0 && y < 117) R(c, O, x, y, 1, 118 - y)
      }
    }
    cable(0, 98, 200, 42, 6); cable(200, 42, 520, 42, 56); cable(520, 42, PW, 98, 6)
    ;[200, 520].forEach((tx) => {
      R(c, '#7a7a7a', tx - 9, 122, 20, 10)
      R(c, O, tx - 6, 40, 5, 84); R(c, O, tx + 2, 40, 5, 84)
      ;[52, 70, 88].forEach((y) => R(c, O, tx - 6, y, 13, 3)); R(c, O, tx - 7, 38, 15, 3)
    })
    R(c, O, 0, 118, PW, 4); R(c, '#2f5a82', 0, 126, PW, 2)
    R(c, '#fff', 400, 150, 14, 3); R(c, '#fff', 404, 146, 3, 4)
  },
  london(c) {
    sky(c, ['#9fb4c4', '#b4c4d0', '#c8d3dc', '#dbe2e8', '#e9ecee'], 150)
    cloud(c, 70, 30, '#e4e8ec'); cloud(c, 300, 22, '#e4e8ec'); cloud(c, 560, 36, '#e4e8ec')
    R(c, '#8c7a5c', 90, 108, 190, 42); R(c, '#a69270', 90, 104, 190, 5)
    for (let x = 96; x < 276; x += 10) { R(c, '#4a4a3a', x, 116, 4, 8); R(c, '#4a4a3a', x, 132, 4, 8) }
    R(c, '#c9b27c', 350, 70, 20, 80); R(c, '#b09a68', 350, 70, 3, 80); R(c, '#c9b27c', 346, 50, 28, 20)
    disc(c, '#fff', 360, 61, 6); R(c, '#333', 360, 57, 1, 5); R(c, '#333', 360, 61, 4, 1)
    tri(c, '#4b5a50', '#3a463e', 360, 28, 28, 22); R(c, '#333', 359, 18, 2, 10)
    R(c, '#555', 0, 150, PW, 14); R(c, '#5d7f98', 0, 164, PW, 36)
    R(c, '#d7301f', 500, 140, 36, 12); R(c, '#a02015', 500, 148, 36, 2)
    ;[504, 514, 524].forEach((x) => R(c, '#cfe8ff', x, 143, 6, 4))
  },
  rome(c) {
    sky(c, ['#6fb0e8', '#8fc4ee', '#b5d8f2', '#f6dcb0', '#f9c98c'], 150)
    disc(c, '#fff0b0', 90, 50, 12); cloud(c, 330, 28); cloud(c, 580, 40)
    R(c, '#d8b98a', 230, 86, 260, 64); R(c, '#b8995e', 230, 82, 260, 5)
    for (let r = 0; r < 3; r++) for (let x = 238; x < 484; x += 16) R(c, '#6a4c2e', x, 94 + r * 18, 8, 12)
    R(c, '#c8b07a', 0, 150, PW, 50); R(c, '#a8925e', 0, 172, PW, 3)
    ;[60, 160, 590, 670].forEach((x) => { R(c, '#5a3820', x - 1, 124, 3, 28); disc(c, '#3f7a3a', x, 116, 10) })
  },
  sydney(c) {
    sky(c, ['#5fb8f0', '#86cbf4', '#b0def7', '#d8eefa'], 120)
    cloud(c, 80, 26); cloud(c, 380, 20); cloud(c, 600, 34)
    R(c, '#2f86b8', 0, 120, PW, 80)
    for (let i = 0; i < 22; i++) R(c, '#5fb0dc', (i * 41) % PW, 128 + (i % 5) * 13, 26, 2)
    R(c, '#d8d0c0', 200, 112, 160, 10)
    ;[[225, 86, 44, 26], [262, 74, 60, 38], [305, 84, 44, 28], [335, 78, 52, 34]].forEach(([x, t, b, h]) => tri(c, '#fff', '#dcdcec', x, t, b, h))
    for (let x = 450; x <= 700; x++) { const t = (x - 575) / 125, y = 64 + 46 * t * t; R(c, '#454545', x, y, 1, 3); if (x % 10 === 0) R(c, '#454545', x, y, 1, 110 - y) }
    R(c, '#454545', 450, 108, 251, 4); R(c, '#8a7a6a', 452, 108, 6, 20); R(c, '#8a7a6a', 692, 108, 6, 20)
  },
  hawaii(c) {
    sky(c, ['#3fb8e8', '#6ccdf0', '#9fdff5', '#d4f1f2', '#ffe9b0'], 118)
    disc(c, '#ffe27a', 560, 40, 14); cloud(c, 100, 28); cloud(c, 380, 22)
    tri(c, '#7a6a58', '#5e4f40', 170, 66, 230, 54); R(c, '#4f8f3a', 100, 112, 140, 8)
    R(c, '#1f9ec8', 0, 118, PW, 34)
    for (let i = 0; i < 16; i++) R(c, '#8fdcf0', (i * 53) % PW, 124 + (i % 3) * 10, 22, 2)
    R(c, '#fff', 0, 148, PW, 3); R(c, '#f3dc9a', 0, 151, PW, 49)
    ;[330, 440, 610].forEach((x) => { R(c, '#7a5a3a', x, 98, 4, 54); R(c, '#2f9f4a', x - 18, 94, 40, 5); R(c, '#2f9f4a', x - 12, 88, 28, 5); R(c, '#2f9f4a', x - 14, 100, 32, 4) })
  },
  swiss(c) {
    sky(c, ['#5aa8ee', '#7ebcf2', '#a4d0f5', '#cfe6f8'], 110)
    cloud(c, 70, 30); cloud(c, 520, 24)
    tri(c, '#aab4c6', '#7f8aa0', 130, 70, 220, 80); tri(c, '#aab4c6', '#7f8aa0', 610, 76, 200, 74)
    tri(c, '#c3cad8', '#8d97ad', 360, 22, 170, 118); tri(c, '#fff', '#dde6f2', 360, 22, 54, 38)
    R(c, '#5fa04a', 0, 140, PW, 60); R(c, '#4c8a3c', 0, 170, PW, 30)
    R(c, '#8a5a3a', 470, 132, 30, 22); tri(c, '#b5482e', '#8f3820', 485, 116, 44, 17); R(c, '#4a2c1a', 482, 142, 6, 12)
    ;[60, 220, 640, 690].forEach((x) => { tri(c, '#2f7a3a', '#235c2c', x, 118, 22, 34); R(c, '#5a3820', x - 1, 152, 3, 5) })
  },
}

const cache = {}
export function getPano(id) {
  if (!cache[id]) {
    const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH
    SCENES[id](cv.getContext('2d')); cache[id] = cv
  }
  return cache[id]
}
