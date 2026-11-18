import { SEED } from '../data/seed';

export const STORAGE_KEY = 'control-de-stock:v1';
export const MAX_QTY = 99999;

export const STATUS = {
  ok: 'En stock',
  low: 'Stock bajo',
  out: 'Sin stock',
};

export const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});

export const num = new Intl.NumberFormat('es-AR');

export const clamp = (n) => Math.max(0, Math.min(MAX_QTY, n));

export const statusOf = (item) =>
  item.qty === 0 ? 'out' : item.qty <= item.min ? 'low' : 'ok';

export const nextSku = (items) => {
  const top = items.reduce(
    (m, i) => Math.max(m, parseInt(String(i.sku).replace(/\D/g, ''), 10) || 0),
    0
  );
  return 'ART-' + String(top + 1).padStart(3, '0');
};

export function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data)) return data;
    }
  } catch (e) {
    // Sin almacenamiento disponible: se usan los datos de ejemplo
  }
  return SEED.map((i) => ({ ...i }));
}