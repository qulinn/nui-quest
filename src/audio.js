// Web Audio API だけで作った効果音（音声ファイル不要）
let ctx, muted = false
const ac = () => {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}
export const setMuted = (m) => { muted = m }

function tone(freq, t0, dur, type = 'square', vol = 0.07) {
  const c = ac(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0
  o.type = type; o.frequency.value = freq
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(c.destination)
  o.start(t); o.stop(t + dur + 0.02)
}
export const beep = () => { if (muted) return; tone(880, 0, 0.07); tone(1320, 0.05, 0.09) }
export const blip = () => { if (!muted) tone(660, 0, 0.03, 'square', 0.03) }
export const shutter = () => {
  if (muted) return
  const c = ac(), n = Math.floor(c.sampleRate * 0.12)
  const b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0)
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n)
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain()
  s.buffer = b; f.type = 'highpass'; f.frequency.value = 1500; g.gain.value = 0.25
  s.connect(f).connect(g).connect(c.destination); s.start()
  tone(200, 0, 0.05, 'square', 0.1); tone(140, 0.08, 0.07, 'square', 0.1)
}
export const fanfare = () => {
  if (muted) return
  let t = 0
  ;[[523, .1], [523, .1], [523, .1], [523, .3], [415, .3], [466, .3], [523, .15], [466, .1], [523, .5]]
    .forEach(([f, d]) => { tone(f, t, d, 'square', 0.08); tone(f / 2, t, d, 'triangle', 0.08); t += d })
}
