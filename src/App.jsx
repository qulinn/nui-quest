import { useEffect, useRef, useState } from 'react'
import WorldViewer from './WorldViewer'
import { SPOTS, QUESTS, LINES, SHOT_EXP, EXP_PER_LV, lvOf, titleOf, pick } from './data'
import { BEAR } from './bear'
import { compose } from './compose'
import * as sfx from './audio'

const KEY = 'nuiQuest.v1'
const init = { char: null, exp: 0, photos: [], quests: {}, muted: false }
const load = () => { try { return { ...init, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return init } }
const today = () => new Date().toLocaleDateString('ja-JP')

const fileToDataURL = (f) => new Promise((res) => {
  const fr = new FileReader()
  fr.onload = () => {
    const i = new Image()
    i.onload = () => {
      const s = Math.min(1, 480 / Math.max(i.width, i.height)), c = document.createElement('canvas')
      c.width = i.width * s; c.height = i.height * s
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); res(c.toDataURL('image/png'))
    }
    i.src = fr.result
  }
  fr.readAsDataURL(f)
})

function useTypewriter(msg) {
  const [n, setN] = useState(0)
  const text = msg?.text || ''
  useEffect(() => {
    setN(0); let i = 0
    const t = setInterval(() => { i++; setN(i); if (i % 2 === 0) sfx.blip(); if (i >= text.length) clearInterval(t) }, 45)
    return () => clearInterval(t)
  }, [msg])
  return [text.slice(0, n), n >= text.length]
}

export default function App() {
  const [save, setSave] = useState(load)
  const [screen, setScreen] = useState(save.char ? 'explore' : 'setup')

  useEffect(() => { sfx.setMuted(save.muted) }, [save.muted])
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(save)) }
    catch { try { localStorage.setItem(KEY, JSON.stringify({ ...save, photos: save.photos.slice(0, 5) })) } catch {} }
  }, [save])

  const addPhoto = (ph) => {
    const exp = save.exp + SHOT_EXP, quests = { ...save.quests }
    QUESTS.forEach((q) => {
      const s = quests[q.id], it = s?.status === 'active' && q.pick(ph)
      if (it && !s.prog.includes(it)) quests[q.id] = { ...s, prog: [...s.prog, it] }
    })
    setSave({ ...save, exp, quests, photos: [ph, ...save.photos].slice(0, 20) })
    return { exp, lv: lvOf(exp), leveled: lvOf(exp) > lvOf(save.exp) }
  }
  const questAct = (q) => {
    const s = save.quests[q.id]
    if (!s) { sfx.beep(); setSave({ ...save, quests: { ...save.quests, [q.id]: { status: 'active', prog: [] } } }); return }
    const exp = save.exp + q.reward
    lvOf(exp) > lvOf(save.exp) ? sfx.fanfare() : sfx.beep()
    setSave({ ...save, exp, quests: { ...save.quests, [q.id]: { ...s, status: 'done' } } })
    // 自分以外が全クリア済みなら エンディングへ
    if (QUESTS.every((x) => x.id === q.id || save.quests[x.id]?.status === 'done')) { setTimeout(sfx.fanfare, 300); setScreen('ending') }
  }

  const lv = lvOf(save.exp), readyN = QUESTS.filter((q) => { const s = save.quests[q.id]; return s?.status === 'active' && s.prog.length >= q.goal }).length

  return (
    <div className="min-h-screen flex justify-center p-3">
      <div className="w-full max-w-3xl flex flex-col gap-3">
        {save.char && (
          <div className="win flex items-center gap-3">
            <img src={save.char.img} alt="" className="w-10 h-10 object-contain" />
            <div className="flex-1 min-w-0">
              <div className="truncate">{save.char.name}　Lv.{lv}　{titleOf(lv)}</div>
              <div className="h-3 border-2 border-white mt-1"><div className="h-full bg-white" style={{ width: `${(save.exp % EXP_PER_LV)}%` }} /></div>
            </div>
            <button className="btn" onClick={() => setSave({ ...save, muted: !save.muted })} aria-label="ミュート切り替え">{save.muted ? '♪ OFF' : '♪ ON'}</button>
          </div>
        )}
        {screen === 'setup' && <Setup onStart={(char) => { sfx.fanfare(); setSave({ ...save, char }); setScreen('explore') }} />}
        {screen === 'edit' && <Setup init={save.char} label="これでいく！" onCancel={() => setScreen('explore')} onStart={(char) => { sfx.beep(); setSave({ ...save, char }); setScreen('explore') }} />}
        {screen === 'explore' && <Explore save={save} addPhoto={addPhoto} go={setScreen} readyN={readyN} />}
        {screen === 'quests' && <Quests save={save} go={setScreen} act={questAct} back={() => setScreen('explore')} />}
        {screen === 'ending' && <Ending save={save} back={() => setScreen('explore')} />}
        {screen === 'album' && <Album photos={save.photos} del={(id) => setSave({ ...save, photos: save.photos.filter((p) => p.id !== id) })} back={() => setScreen('explore')} />}
      </div>
    </div>
  )
}

function Setup({ onStart, init, label = 'ぼうけんのはじまり！', onCancel }) {
  const [name, setName] = useState(init?.name || '')
  const [img, setImg] = useState(init && init.img !== BEAR ? init.img : null)
  return (
    <div className="win flex flex-col gap-4 items-center text-center">
      <h1 className="text-3xl mt-2">{init ? 'ぬいぐるみをかえる' : 'ぬい旅クエスト'}</h1>
      <p>{init ? 'レベルやアルバムは そのままだよ' : <>おきにいりの ぬいぐるみと<br />せかいじゅうを たびしよう！</>}</p>
      <img src={img || BEAR} alt="ぬいぐるみ" className="w-40 h-44 object-contain" />
      <label className="btn">がぞうをえらぶ（透過PNG推奨）
        <input type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files[0]; if (f) { sfx.beep(); setImg(await fileToDataURL(f)) } }} />
      </label>
      {img && <button className="btn" onClick={() => setImg(null)}>クマにもどす</button>}
      <input className="txt max-w-xs text-center" placeholder="なまえ（例：くまきち）" maxLength={10} value={name} onChange={(e) => setName(e.target.value)} />
      <button className="btn" onClick={() => onStart({ name: name.trim() || 'くまきち', img: img || BEAR })}>{label}</button>
      {onCancel && <button className="btn" onClick={() => { sfx.beep(); onCancel() }}>やめる</button>}
    </div>
  )
}

function Explore({ save, addPhoto, go, readyN }) {
  const { char } = save
  const [si, setSi] = useState(0)
  const [p, setP] = useState({ x: 0.5, y: 0.68, scale: 1, rot: 0, flip: false })
  const [frame, setFrame] = useState('rpg')
  const [msg, setMsg] = useState(null)
  const [flash, setFlash] = useState(false)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const box = useRef(null), viewer = useRef(null), dragging = useRef(false)
  const spot = SPOTS[si]
  const say = (text) => setMsg({ text, k: Math.random() })
  const [shown, done] = useTypewriter(msg)
  const set = (patch) => setP((o) => ({ ...o, ...patch }))

  const clamp = (v) => Math.min(1, Math.max(0, v))
  const nudge = (dx, dy) => setP((o) => ({ ...o, x: clamp(o.x + dx), y: clamp(o.y + dy) }))
  const idle = useRef(null)
  const moved = () => { clearTimeout(idle.current); idle.current = setTimeout(() => { sfx.beep(); say(pick(LINES.move)) }, 600) }

  // カーソルキー: ぬいを移動 / Shift+←→: 背景を見回す
  useEffect(() => {
    const h = (e) => {
      if (result || ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
      if (!d) return
      e.preventDefault()
      if (e.shiftKey) { if (d[0]) viewer.current.look(d[0] * 40) } else { nudge(d[0] * 0.02, d[1] * 0.02); moved() }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [result])

  useEffect(() => { say(`${char.name}「ここは${spot.name}！ ${spot.line}」`) }, [si])

  const move = (e) => {
    if (!dragging.current) return
    const r = box.current.getBoundingClientRect()
    set({ x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) })
  }

  const shoot = async () => {
    if (busy) return
    setBusy(true); sfx.shutter(); setFlash(true); setTimeout(() => setFlash(false), 180)
    const exp = save.exp + SHOT_EXP, l = lvOf(exp)
    try {
      const img = await compose({
        bg: viewer.current.snapshot(), plushSrc: char.img, p, frame,
        info: { name: char.name, lv: l, title: titleOf(l), exp: exp % EXP_PER_LV, spot: spot.name, date: today() },
      })
      const r = addPhoto({ id: Date.now(), img, spot: spot.name, spotId: spot.id, date: today(), flip: p.flip, rot: p.rot, frame, scale: p.scale })
      setResult({ img, id: Date.now() })
      if (r.leveled) { setTimeout(sfx.fanfare, 400); say(`レベルアップ！ Lv.${r.lv}「${titleOf(r.lv)}」になった！`) }
      else say(`パシャッ！ EXP+${SHOT_EXP}！ アルバムにほぞんしたよ！`)
    } catch (e) { say('あれれ… さつえいにしっぱいしちゃった') }
    setBusy(false)
  }

  return (
    <>
      <div ref={box} className="win relative overflow-hidden select-none" style={{ padding: 0, aspectRatio: '8/5' }}>
        <WorldViewer ref={viewer} spot={spot} />
        <img src={char.img} alt={char.name} draggable={false}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); dragging.current = true }}
          onPointerMove={move}
          onPointerUp={() => { dragging.current = false; sfx.beep(); say(pick(LINES.move)) }}
          style={{ position: 'absolute', left: `${p.x * 100}%`, top: `${p.y * 100}%`, width: `${25 * p.scale}%`, touchAction: 'none', cursor: 'grab',
            transform: `translate(-50%,-50%) rotate(${p.rot}deg) scaleX(${p.flip ? -1 : 1})` }} />
        <div className={`absolute inset-0 bg-white pointer-events-none transition-opacity duration-200 ${flash ? 'opacity-100' : 'opacity-0'}`} />
        <div className="absolute left-2 top-2 bg-black/70 px-2 text-sm pointer-events-none">{spot.name}　ドラッグでみまわす</div>
      </div>

      <div className="win flex flex-col gap-3">
        <div className="flex flex-wrap gap-2 items-center">
          <span>ワープ：</span>
          {SPOTS.map((s, i) => <button key={s.id} className={`btn ${i === si ? 'on' : ''}`} onClick={() => { sfx.beep(); setSi(i) }}>{s.name}</button>)}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label>おおきさ ×{p.scale.toFixed(2)}
            <input type="range" min=".4" max="2.5" step=".05" value={p.scale} onChange={(e) => set({ scale: +e.target.value })} onPointerUp={() => { sfx.beep(); say(pick(LINES.scale)) }} />
          </label>
          <label>かいてん {p.rot}°
            <input type="range" min="-180" max="180" step="5" value={p.rot} onChange={(e) => set({ rot: +e.target.value })} onPointerUp={() => { sfx.beep(); say(pick(LINES.rot)) }} />
          </label>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <button className="btn" onClick={() => { sfx.beep(); set({ flip: !p.flip }); say(pick(LINES.flip)) }}>はんてん</button>
          <Pad onStep={(dx, dy) => { nudge(dx * 0.015, dy * 0.015); moved() }} />
          <span className="ml-2">わく：</span>
          <button className={`btn ${frame === 'rpg' ? 'on' : ''}`} onClick={() => { sfx.beep(); setFrame('rpg') }}>ステータス</button>
          <button className={`btn ${frame === 'polaroid' ? 'on' : ''}`} onClick={() => { sfx.beep(); setFrame('polaroid') }}>ポラロイド</button>
        </div>
      </div>

      <div className="win min-h-44 flex flex-col justify-between gap-3">
        <p className="text-lg leading-relaxed min-h-14">{shown}{done && <span className="blink"> ▼</span>}</p>
        <div className="flex flex-wrap gap-2">
          <button className="btn" disabled={busy} onClick={shoot}>さつえい</button>
          <button className="btn" onClick={() => { sfx.beep(); go('quests') }}>クエスト{readyN > 0 && ' (!)'}</button>
          <button className="btn" onClick={() => { sfx.beep(); go('album') }}>アルバム({save.photos.length})</button>
          <button className="btn" onClick={() => { sfx.beep(); go('edit') }}>ぬいをかえる</button>
        </div>
      </div>

      {result && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3" onClick={() => setResult(null)}>
          <div className="win max-w-xl w-full flex flex-col gap-3 items-center" onClick={(e) => e.stopPropagation()}>
            <img src={result.img} alt="さつえいした写真" className="max-h-[60vh] max-w-full" />
            <div className="flex gap-2">
              <a className="btn" href={result.img} download={`nui-quest-${result.id}.jpg`} onClick={sfx.beep}>ダウンロード</a>
              <button className="btn" onClick={() => { sfx.beep(); setResult(null) }}>とじる</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// 十字キー（押しっぱなしで連続移動）。キーボードの矢印キーでも同じ操作ができる
function Pad({ onStep }) {
  const t = useRef(null)
  const stop = () => clearInterval(t.current)
  useEffect(() => stop, [])
  const B = ({ dx, dy, c, label }) => (
    <button className="btn !p-0 w-9 h-9 text-center" style={{ gridColumn: c[0], gridRow: c[1], touchAction: 'none' }} aria-label={label}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); onStep(dx, dy); sfx.blip(); t.current = setInterval(() => onStep(dx, dy), 50) }}
      onPointerUp={stop} onPointerCancel={stop}>{label === '上' ? '▲' : label === '下' ? '▼' : label === '左' ? '◀' : '▶'}</button>
  )
  return (
    <div className="grid grid-cols-3 gap-1 ml-auto" title="矢印キー: いどう / Shift+←→: みまわす">
      <B dx={0} dy={-1} c={[2, 1]} label="上" /><B dx={-1} dy={0} c={[1, 2]} label="左" />
      <B dx={1} dy={0} c={[3, 2]} label="右" /><B dx={0} dy={1} c={[2, 3]} label="下" />
    </div>
  )
}

function Quests({ save, act, back, go }) {
  return (
    <div className="win flex flex-col gap-3">
      <h2 className="text-xl">クエストいちらん</h2>
      {QUESTS.map((q) => {
        const s = save.quests[q.id], n = Math.min(s?.prog.length || 0, q.goal), ready = s?.status === 'active' && n >= q.goal
        return (
          <div key={q.id} className="border-2 border-white p-3 flex flex-wrap items-center gap-2 justify-between">
            <div>
              <div>{s?.status === 'done' ? '★ ' : ''}{q.name}</div>
              <div className="text-sm opacity-80">{q.desc}　ほうしゅう EXP+{q.reward}</div>
              {s?.status === 'active' && <div className="text-sm">しんこう {n}/{q.goal}</div>}
            </div>
            {!s && <button className="btn" onClick={() => act(q)}>うける</button>}
            {s?.status === 'active' && !ready && <span>ちゅう…</span>}
            {ready && <button className="btn" onClick={() => act(q)}>ほうしゅうをうけとる</button>}
            {s?.status === 'done' && <span>クリア！</span>}
          </div>
        )
      })}
      {QUESTS.every((q) => save.quests[q.id]?.status === 'done') && <button className="btn self-start" onClick={() => { sfx.beep(); go('ending') }}>エンディングをみる</button>}
      <button className="btn self-start" onClick={() => { sfx.beep(); back() }}>もどる</button>
    </div>
  )
}

function Album({ photos, del, back }) {
  const [sel, setSel] = useState(null)
  return (
    <div className="win flex flex-col gap-3">
      <h2 className="text-xl">冒険のアルバム</h2>
      {photos.length === 0 && <p>まだ写真がないよ。さつえいしにいこう！</p>}
      {sel ? (
        <div className="flex flex-col gap-2 items-center">
          <img src={sel.img} alt={sel.spot} className="max-h-[65vh] max-w-full" />
          <div>{sel.spot}　{sel.date}</div>
          <div className="flex gap-2 flex-wrap">
            <a className="btn" href={sel.img} download={`nui-quest-${sel.id}.jpg`} onClick={sfx.beep}>ダウンロード</a>
            <button className="btn" onClick={() => { del(sel.id); setSel(null) }}>けす</button>
            <button className="btn" onClick={() => { sfx.beep(); setSel(null) }}>いちらんへ</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {photos.map((ph) => <button key={ph.id} onClick={() => { sfx.beep(); setSel(ph) }} className="border-2 border-white p-1 cursor-pointer bg-black"><img src={ph.img} alt={ph.spot} className="w-full" /></button>)}
        </div>
      )}
      {!sel && <button className="btn self-start" onClick={() => { sfx.beep(); back() }}>もどる</button>}
    </div>
  )
}

function Ending({ save, back }) {
  const lv = lvOf(save.exp)
  return (
    <div className="win flex flex-col items-center gap-4 text-center py-6">
      <h2 className="text-3xl">CONGRATULATIONS!</h2>
      <img src={save.char.img} alt="" className="w-32 h-36 object-contain" />
      <p className="text-lg leading-relaxed">
        {save.char.name}は {SPOTS.length}の街をめぐり、<br />ぜんぶのクエストをクリアした！<br />
        せかいじゅうの たびは まだまだつづく…
      </p>
      <div>Lv.{lv}　{titleOf(lv)}　　しゃしん {save.photos.length}まい</div>
      <button className="btn" onClick={() => { sfx.beep(); back() }}>たびをつづける</button>
    </div>
  )
}
