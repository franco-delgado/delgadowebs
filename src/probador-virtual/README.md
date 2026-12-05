# Probador virtual

Prototipo React + Vite para probarse ropa sin usarla: fotos del usuario y la prenda, medidas estimadas, veredicto de talle, superposición y vista 3D tipo prisma.

## Uso
```
npm install
npm run dev
```
Build: `npm run build` (genera `dist/`, listo para GitHub Pages).

## Estructura
- `src/styles.css`: todos los estilos
- `src/App.jsx`: estado y pestañas
- `src/components/`: PhotosStep, MeasureStep, ResultStep, Viewer3D
- `src/lib/measure.js`: cálculo de medidas y talle
- `src/lib/garment.js`: quitar fondo de la prenda

## Límites
Medidas aproximadas (marcado manual, proporciones promedio). Para algo real: MediaPipe Pose, SMPL y modelos de virtual try-on (IDM-VTON, CatVTON) en un backend con GPU.
