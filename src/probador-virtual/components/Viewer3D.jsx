import { useRef, useState } from 'react'

export default function Viewer3D({ resultUrl, side, back }) {
  const [ang, setAng] = useState(0), drag = useRef(null)
  const faces = [[0, resultUrl, 'frente'], [90, side?.src, 'costado'], [180, back?.src, 'espalda'], [270, side?.src, 'costado', true]]
  return (
    <div className="card"><h2>Vista 3D (beta)</h2>
      <div className="stage"
        onPointerDown={e => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerUp={() => { drag.current = null }}
        onPointerMove={e => { if (drag.current !== null) { setAng(a => a + (e.clientX - drag.current) * 0.6); drag.current = e.clientX } }}>
        <div className="ring" style={{ transform: `rotateY(${ang}deg)` }}>
          {faces.map(([deg, src, name, flip]) => (
            <div className="face" key={deg} style={{ transform: `rotateY(${deg}deg) translateZ(100px)` }}>
              {src ? <img className={flip ? 'flip' : ''} src={src} alt={name} /> : `Sin foto de ${name}`}
            </div>))}
        </div>
      </div>
      <p className="hint">Arrastrá para girar. Es un prisma de fotos, no una malla 3D real.</p>
    </div>
  )
}
