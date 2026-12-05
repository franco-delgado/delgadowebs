import { useEffect, useRef } from 'react'
import { LABELS, bodyMeasures, fitVerdict } from '../lib/measure.js'

export default function MeasureStep({ front, points, setPoints, height, garment, next }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, k = Math.min(1, 900 / front.width)
    c.width = front.width * k; c.height = front.height * k
    const x = c.getContext('2d'); x.drawImage(front, 0, 0, c.width, c.height)
    points.forEach((p, i) => {
      x.fillStyle = '#c2410c'; x.beginPath(); x.arc(p[0], p[1], 7, 0, 7); x.fill()
      x.fillStyle = '#fff'; x.font = 'bold 12px sans-serif'; x.fillText(i + 1, p[0] - 3, p[1] + 4)
    })
  }, [front, points])
  const onClick = e => {
    if (points.length >= 6) return
    const c = ref.current, r = c.getBoundingClientRect()
    setPoints([...points, [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]])
  }
  const done = points.length === 6
  const m = done ? bodyMeasures(points, height) : null
  const v = m ? fitVerdict(m, garment) : null
  const rows = m ? [['Ancho de hombros', m.sh], ['Contorno de pecho (est.)', m.chest], ['Ancho de cadera', m.hip], ['Contorno de cadera (est.)', m.hipC], ['Hombro a cadera', m.torso]] : []
  return (<>
    <div className="card"><h2>Marcá tu cuerpo en la foto</h2>
      <p className="hint">{done ? 'Listo, revisá las medidas abajo.' : `Tocá: ${points.length + 1}. ${LABELS[points.length]}`}</p>
      <canvas ref={ref} onClick={onClick} />
      <div className="grid">
        <button className="btn s" onClick={() => setPoints(points.slice(0, -1))}>Deshacer</button>
        <button className="btn s" onClick={() => setPoints([])}>Reiniciar</button>
      </div>
    </div>
    {done && <div className="card"><h2>Tus medidas estimadas</h2>
      {rows.map(([t, n]) => <div className="m" key={t}><span>{t}</span><b>{n.toFixed(0)} cm</b></div>)}
      <div className={`v ${v.cls}`}>{v.text}</div>
      <p className="hint">Estimación aproximada: el contorno se calcula con proporciones promedio de profundidad.</p>
      <button className="btn" onClick={next}>Ver cómo me queda</button>
    </div>}
  </>)
}
