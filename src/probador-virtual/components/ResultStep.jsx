import { useEffect, useState } from 'react'
import { dist } from '../lib/measure.js'

export default function ResultStep({ front, cut, busy, points, garment, canvasRef }) {
  const [sc, setSc] = useState(100), [ox, setOx] = useState(0), [oy, setOy] = useState(0)
  useEffect(() => {
    const c = canvasRef.current, k = Math.min(1, 900 / front.width)
    c.width = front.width * k; c.height = front.height * k
    const x = c.getContext('2d'); x.drawImage(front, 0, 0, c.width, c.height)
    if (!cut || points.length < 6) return
    const P = points, top = garment.type === 'top', sh = dist(P[2], P[3]), hp = dist(P[4], P[5]), s = sc / 100
    const w = (top ? sh * 1.45 : hp * 1.35) * s, h = w * cut.height / cut.width
    const cxm = (top ? (P[2][0] + P[3][0]) / 2 : (P[4][0] + P[5][0]) / 2) + ox / 100 * sh
    const yb = top ? (P[2][1] + P[3][1]) / 2 - h * 0.06 : (P[4][1] + P[5][1]) / 2 - h * 0.04
    x.globalAlpha = 0.95; x.drawImage(cut, cxm - w / 2, yb + oy / 100 * sh, w, h)
  }, [front, cut, points, garment.type, sc, ox, oy, canvasRef])
  const slider = (t, v, set, min, max) => (<><label>{t}</label><input type="range" min={min} max={max} value={v} onChange={e => set(+e.target.value)} /></>)
  return (
    <div className="card">
      <canvas ref={canvasRef} />
      {busy && <p className="hint">Reconociendo la prenda…</p>}
      {!cut && !busy && <p className="hint">Subí o sacá la foto de la prenda en el paso 1.</p>}
      {slider('Tamaño', sc, setSc, 60, 160)}
      {slider('Posición horizontal', ox, setOx, -100, 100)}
      {slider('Posición vertical', oy, setOy, -150, 150)}
      <p className="hint">Mantené apretada la imagen para guardarla desde el celular.</p>
    </div>
  )
}
