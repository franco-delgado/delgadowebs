import { useMemo } from 'react'
import { PRESETS } from '../lib/measure.js'

const SLOTS = [['front', 'Frente (obligatoria)'], ['side', 'Costado (opcional)'], ['back', 'Espalda (opcional)'], ['garm', 'Prenda']]

export default function PhotosStep({ imgs, setImg, garmCut, busy, height, setHeight, garment, setGarment, next }) {
  const onFile = (k, e) => {
    const file = e.target.files[0]; e.target.value = ''
    if (!file) return
    const im = new Image(); im.onload = () => setImg(k, im, file); im.src = URL.createObjectURL(file)
  }
  const cutUrl = useMemo(() => garmCut?.toDataURL(), [garmCut])
  const setPreset = (type, size) => { const [w, l] = PRESETS[type][size]; setGarment({ type, size, w, l }) }
  return (<>
    <div className="card"><h2>Tus fotos (de cuerpo entero, de pie)</h2>
      <div className="grid">{SLOTS.map(([k, t]) => (
        <div className="slot" key={k}>
          <div className="up">{t}
            {k === 'garm' && cutUrl ? <img className="cutout" src={cutUrl} alt="Prenda recortada" /> : imgs[k] && <img src={imgs[k].src} alt="" />}
            {k === 'garm' && busy && <div className="busy">Reconociendo prenda…</div>}
          </div>
          <div className="slot-actions">
            <label className="chip">📷 Cámara<input type="file" accept="image/*" capture={k === 'garm' ? 'environment' : 'user'} onChange={e => onFile(k, e)} /></label>
            <label className="chip">🖼 Galería<input type="file" accept="image/*" onChange={e => onFile(k, e)} /></label>
          </div>
        </div>))}
      </div>
      <p className="hint">Para la prenda: extendela sobre un fondo liso y que se vea completa. La app detecta sola la prenda y descarta el resto.</p>
      <label>Tu altura (cm)</label>
      <input type="number" value={height} min="100" max="230" onChange={e => setHeight(+e.target.value)} />
    </div>
    <div className="card"><h2>Prenda</h2>
      <label>Tipo</label>
      <select value={garment.type} onChange={e => setPreset(e.target.value, garment.size)}>
        <option value="top">Parte de arriba (remera, camisa, buzo)</option>
        <option value="bot">Parte de abajo (pantalón, falda)</option>
      </select>
      <label>Talle (completa las medidas)</label>
      <select value={garment.size} onChange={e => setPreset(garment.type, e.target.value)}>
        {Object.keys(PRESETS.top).map(s => <option key={s}>{s}</option>)}
      </select>
      <div className="grid">
        <div><label>Ancho plano pecho/cadera (cm)</label><input type="number" value={garment.w} onChange={e => setGarment({ ...garment, w: +e.target.value })} /></div>
        <div><label>Largo (cm)</label><input type="number" value={garment.l} onChange={e => setGarment({ ...garment, l: +e.target.value })} /></div>
      </div>
      <p className="hint">Las medidas están en la etiqueta o tabla de talles de la tienda. Podés editarlas.</p>
    </div>
    <button className="btn" onClick={next}>Continuar a medidas</button>
  </>)
}
