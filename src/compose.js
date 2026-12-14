const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src })
const F = (px) => `${px}px DotGothic16, monospace`

// 背景 + ぬいぐるみ + 枠 を1枚のJPEGにする
export async function compose({ bg, plushSrc, p, frame, info }) {
  try { await document.fonts.load(F(28)) } catch {}
  const plush = await loadImg(plushSrc)
  const W = 800, H = 500
  const photo = document.createElement('canvas'); photo.width = W; photo.height = H
  const g = photo.getContext('2d')
  g.drawImage(bg, 0, 0, W, H)
  const w = W * 0.25 * p.scale, h = (w * plush.naturalHeight) / plush.naturalWidth
  g.save(); g.translate(p.x * W, p.y * H); g.rotate((p.rot * Math.PI) / 180); g.scale(p.flip ? -1 : 1, 1)
  g.drawImage(plush, -w / 2, -h / 2, w, h); g.restore()

  const out = document.createElement('canvas'), c = out.getContext('2d')
  c.imageSmoothingEnabled = false
  if (frame === 'polaroid') {
    out.width = 880; out.height = 700
    c.fillStyle = '#f8f6ef'; c.fillRect(0, 0, 880, 700)
    c.fillStyle = '#d9d5c8'; c.fillRect(36, 36, 808, 508)
    c.drawImage(photo, 40, 40)
    c.fillStyle = '#333'; c.textAlign = 'center'
    c.font = F(34); c.fillText(`${info.name} in ${info.spot}`, 440, 610)
    c.font = F(22); c.fillStyle = '#777'; c.fillText(`${info.date}  ぬい旅クエスト`, 440, 655)
  } else {
    out.width = 832; out.height = 756
    c.fillStyle = '#000'; c.fillRect(0, 0, 832, 756)
    c.strokeStyle = '#fff'; c.lineWidth = 4
    c.strokeRect(14, 14, 804, 504); c.drawImage(photo, 16, 16, 800, 500)
    c.strokeRect(14, 540, 804, 202); c.lineWidth = 2; c.strokeRect(22, 548, 788, 186)
    c.drawImage(plush, 40, 560, 110, (110 * plush.naturalHeight) / plush.naturalWidth)
    c.fillStyle = '#fff'; c.textAlign = 'left'
    c.font = F(34); c.fillText(info.name, 180, 598)
    c.font = F(26); c.fillText(`Lv.${info.lv}  ${info.title}`, 180, 636)
    c.fillText('EXP', 180, 678)
    c.strokeRect(246, 658, 320, 22); c.fillRect(248, 660, Math.round((316 * info.exp) / 100), 18)
    c.font = F(22); c.fillText(`いまいるところ：${info.spot}`, 180, 716)
    c.textAlign = 'right'; c.fillText(info.date, 800, 598); c.fillText('NUI QUEST', 800, 716)
  }
  return out.toDataURL('image/jpeg', 0.85)
}
