import { useRef, useState } from 'react'
import PhotosStep from './components/PhotosStep.jsx'
import MeasureStep from './components/MeasureStep.jsx'
import ResultStep from './components/ResultStep.jsx'
import Viewer3D from './components/Viewer3D.jsx'
import { PRESETS } from './lib/measure.js'
import { extractGarment } from './lib/garment.js'

const TABS = ['1 Fotos', '2 Medidas', '3 Resultado', '4 Vista 3D']

export default function App() {
  const [tab, setTab] = useState(0)
  const [imgs, setImgs] = useState({})
  const [points, setPoints] = useState([])
  const [height, setHeight] = useState(170)
  const [garment, setGarment] = useState({ type: 'top', size: 'M', w: PRESETS.top.M[0], l: PRESETS.top.M[1] })
  const [garmCut, setGarmCut] = useState(null), [busy, setBusy] = useState(false)
  const resultRef = useRef(null)
  const setImg = async (k, im, file) => {
    setImgs(p => ({ ...p, [k]: im })); if (k === 'front') setPoints([])
    if (k === 'garm') { setGarmCut(null); setBusy(true); try { setGarmCut(await extractGarment(file, im)) } finally { setBusy(false) } }
  }
  const go = n => { if (n > 0 && !imgs.front) return alert('Subí primero la foto de frente'); setTab(n) }
  return (<>
    <h1>👗 Probador virtual</h1>
    <nav>{TABS.map((t, i) => <button key={t} className={tab === i ? 'on' : ''} onClick={() => go(i)}>{t}</button>)}</nav>
    {tab === 0 && <PhotosStep imgs={imgs} setImg={setImg} garmCut={garmCut} busy={busy} height={height} setHeight={setHeight} garment={garment} setGarment={setGarment} next={() => go(1)} />}
    {tab === 1 && <MeasureStep front={imgs.front} points={points} setPoints={setPoints} height={height} garment={garment} next={() => go(2)} />}
    {tab === 2 && <ResultStep front={imgs.front} cut={garmCut} busy={busy} points={points} garment={garment} canvasRef={resultRef} />}
    {tab === 3 && <Viewer3D resultUrl={resultRef.current?.toDataURL('image/jpeg', 0.85)} side={imgs.side} back={imgs.back} />}
  </>)
}
