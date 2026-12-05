export const PRESETS = {
  top: { S: [48, 66], M: [51, 69], L: [54, 72], XL: [57, 74], XXL: [60, 76] },
  bot: { S: [45, 98], M: [48, 100], L: [51, 102], XL: [54, 104], XXL: [57, 106] },
}
export const LABELS = ['Coronilla (arriba de la cabeza)', 'Pies (suelo)', 'Hombro izquierdo', 'Hombro derecho', 'Cadera izquierda (parte más ancha)', 'Cadera derecha']
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const ellipse = (w, d) => { const a = w / 2, b = d / 2; return Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b))) }

export function bodyMeasures(P, heightCm) {
  const s = heightCm / Math.abs(P[1][1] - P[0][1])
  const sh = dist(P[2], P[3]) * s, hip = dist(P[4], P[5]) * s, chW = sh * 0.82
  const torso = Math.abs((P[4][1] + P[5][1]) / 2 - (P[2][1] + P[3][1]) / 2) * s
  return { sh, hip, torso, chest: ellipse(chW, chW * 0.62), hipC: ellipse(hip, hip * 0.65) }
}

export function fitVerdict(m, g) {
  const isTop = g.type === 'top', body = isTop ? m.chest : m.hipC, ease = g.w * 2 - body
  let cls, text
  if (ease < 0) { cls = 'er'; text = `Te quedaría chica: la prenda mide ${(g.w * 2).toFixed(0)} cm de contorno y vos ${body.toFixed(0)} cm. Probá un talle más.` }
  else if (ease < 6) { cls = 'wa'; text = `Ajustada (holgura ${ease.toFixed(0)} cm). Va bien si es elastizada o te gusta pegada.` }
  else if (ease <= 18) { cls = 'ok'; text = `Talle compatible (holgura ${ease.toFixed(0)} cm).` }
  else { cls = 'wa'; text = `Te quedaría holgada (holgura ${ease.toFixed(0)} cm). Probá un talle menos si la querés más justa.` }
  if (isTop) {
    const ideal = m.torso * 1.15
    text += g.l < ideal - 6 ? ' Largo: corta para tu torso.' : g.l > ideal + 14 ? ' Largo: larga, tapa la cadera.' : ' Largo: adecuado.'
  }
  return { cls, text }
}
