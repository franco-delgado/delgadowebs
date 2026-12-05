import { removeBackground as segment } from '@imgly/background-removal'

const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src })

function toCanvas(img, max) {
  const k = Math.min(1, max / Math.max(img.width, img.height))
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c
}

// Recorta al rectángulo que contiene la prenda (descarta el fondo transparente).
function cropToContent(c) {
  const { width: w, height: h } = c, D = c.getContext('2d').getImageData(0, 0, w, h).data
  let x0 = w, y0 = h, x1 = 0, y1 = 0
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (D[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
  if (x1 <= x0 || y1 <= y0) return c
  const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1
  o.getContext('2d').drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height); return o
}

// Plan B si falla el modelo: quita el color de fondo por relleno desde los bordes.
function keyOut(img, tol = 45) {
  const c = toCanvas(img, 500), w = c.width, h = c.height, x = c.getContext('2d')
  const im = x.getImageData(0, 0, w, h), D = im.data
  const cs = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].map(([X, Y]) => { const i = (Y * w + X) * 4; return [D[i], D[i + 1], D[i + 2]] })
  const bg = [0, 1, 2].map(j => cs.reduce((a, c) => a + c[j], 0) / 4)
  const ok = i => { const q = i * 4; return Math.hypot(D[q] - bg[0], D[q + 1] - bg[1], D[q + 2] - bg[2]) < tol }
  const seen = new Uint8Array(w * h), st = []
  for (let X = 0; X < w; X++) st.push(X, (h - 1) * w + X)
  for (let Y = 0; Y < h; Y++) st.push(Y * w, Y * w + w - 1)
  while (st.length) {
    const i = st.pop(); if (seen[i] || !ok(i)) continue
    seen[i] = 1; D[i * 4 + 3] = 0
    const X = i % w, Y = (i / w) | 0
    if (X > 0) st.push(i - 1); if (X < w - 1) st.push(i + 1); if (Y > 0) st.push(i - w); if (Y < h - 1) st.push(i + w)
  }
  x.putImageData(im, 0, 0); return c
}

// Reconoce la prenda con un modelo de segmentación (corre en el navegador).
// La primera vez descarga el modelo (varios MB); después queda en caché.
export async function extractGarment(file, img) {
  try {
    const blob = await segment(file, { output: { format: 'image/png' } })
    const im = await loadImg(URL.createObjectURL(blob))
    return cropToContent(toCanvas(im, 900))
  } catch (e) {
    console.warn('Segmentación falló, uso recorte simple', e)
    return cropToContent(keyOut(img))
  }
}
