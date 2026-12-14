import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { getPano, PW, PH } from './scenes'

/**
 * 背景ビューア（モック実装）。
 * ★ mapillary-js へ差し替えるときのI/F：
 *   - props: spot（{id,name,...}）。Mapillary なら spot に imageId / 座標を持たせる
 *   - ref.snapshot(): 現在の視点を描画した HTMLCanvasElement を返す（撮影合成で使用）
 *   Mapillary の WebGL は preserveDrawingBuffer や viewer の canvas 取得に注意。
 *   画像は CORS 設定が必要なので、取得できない場合は fetch→ImageBitmap で描画してください。
 */
const VW = 800, VH = 500

const WorldViewer = forwardRef(function WorldViewer({ spot }, ref) {
  const cv = useRef(null)
  const yaw = useRef(0)
  const drag = useRef(null)

  const draw = () => {
    const c = cv.current.getContext('2d')
    c.imageSmoothingEnabled = false
    const s = VH / PH, pw = PW * s
    const x0 = -(((yaw.current % pw) + pw) % pw)
    c.drawImage(getPano(spot.id), x0, 0, pw, VH)
    c.drawImage(getPano(spot.id), x0 + pw, 0, pw, VH)
  }

  useEffect(() => { yaw.current = Math.random() * 600; draw() }, [spot.id])
  useImperativeHandle(ref, () => ({ snapshot: () => cv.current, look: (d) => { yaw.current += d; draw() } }))

  return (
    <canvas
      ref={cv} width={VW} height={VH}
      className="block w-full h-full cursor-grab active:cursor-grabbing"
      style={{ imageRendering: 'pixelated', touchAction: 'none' }}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, yaw: yaw.current } }}
      onPointerMove={(e) => {
        if (!drag.current) return
        const k = VW / e.currentTarget.getBoundingClientRect().width
        yaw.current = drag.current.yaw - (e.clientX - drag.current.x) * k
        draw()
      }}
      onPointerUp={() => { drag.current = null }}
    />
  )
})
export default WorldViewer
