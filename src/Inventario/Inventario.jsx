import { useState, useEffect, useMemo } from 'react';
import { SEED } from './data/seed';
import {
  STORAGE_KEY,
  money,
  num,
  statusOf,
  nextSku,
  loadItems,
} from './utils/Inventory';
import { Stat } from './components/Stat';
import { Row } from './components/Row';
import { AddForm } from './components/AddForm';
import { Toast } from './components/Toast';
import './Inventario.css';

export default function App() {
  const [items, setItems] = useState(loadItems);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [st, setSt] = useState('all');
  const [adding, setAdding] = useState(false);
  const [undo, setUndo] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Almacenamiento no disponible
    }
  }, [items]);

  useEffect(() => {
    if (!undo) return undefined;
    const t = setTimeout(() => setUndo(null), 7000);
    return () => clearTimeout(t);
  }, [undo]);

  const cats = useMemo(
    () =>
      Array.from(new Set(items.map((i) => i.cat))).sort((a, b) =>
        a.localeCompare(b, 'es')
      ),
    [items]
  );

  useEffect(() => {
    if (cat !== 'all' && !cats.includes(cat)) setCat('all');
  }, [cats, cat]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((i) => {
      if (
        needle &&
        !(
          i.name.toLowerCase().includes(needle) ||
          i.sku.toLowerCase().includes(needle)
        )
      ) {
        return false;
      }
      if (cat !== 'all' && i.cat !== cat) return false;
      if (st !== 'all' && statusOf(i) !== st) return false;
      return true;
    });
  }, [items, q, cat, st]);

  const units = items.reduce((s, i) => s + i.qty, 0);
  const value = items.reduce((s, i) => s + i.qty * i.price, 0);
  const restock = items.filter((i) => statusOf(i) !== 'ok').length;

  const setQty = (id, qty) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, qty } : i)));

  const remove = (id) => {
    const idx = items.findIndex((i) => i.id === id);
    if (idx < 0) return;
    setUndo({ item: items[idx], idx });
    setItems((list) => list.filter((i) => i.id !== id));
  };

  const restore = () => {
    if (!undo) return;
    const { item, idx } = undo;
    setItems((list) => {
      const copy = list.slice();
      copy.splice(Math.min(idx, copy.length), 0, item);
      return copy;
    });
    setUndo(null);
  };

  const add = (data) => {
    setItems((list) => [
      { id: 'n' + Date.now(), sku: nextSku(list), ...data },
      ...list,
    ]);
    setQ('');
    setCat('all');
    setSt('all');
    setAdding(false);
  };

  const reset = () => {
    setItems(SEED.map((i) => ({ ...i })));
    setQ('');
    setCat('all');
    setSt('all');
    setUndo(null);
  };

  const today = new Date().toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <>
      <div className="wrap">
        <header className="top">
          <div>
            <p className="eyebrow">Tienda de ejemplo · Sucursal Centro</p>
            <h1>Control de Stock</h1>
          </div>
          <p className="asof">Inventario al {today}</p>
        </header>

        <section className="stats" aria-label="Resumen del inventario">
          <Stat label="Artículos" value={num.format(items.length)} />
          <Stat label="Unidades en stock" value={num.format(units)} />
          <Stat label="Valor del stock" value={money.format(value)} />
          <Stat
            label="Para reponer"
            value={num.format(restock)}
            attn={restock > 0}
          />
        </section>

        <div className="toolbar">
          <input
            className="search"
            type="search"
            aria-label="Buscar artículos"
            placeholder="Buscar por nombre o código"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select
            aria-label="Filtrar por categoría"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          >
            <option value="all">Todas las categorías</option>
            {cats.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            aria-label="Filtrar por estado"
            value={st}
            onChange={(e) => setSt(e.target.value)}
          >
            <option value="all">Todos los estados</option>
            <option value="low">Stock bajo</option>
            <option value="out">Sin stock</option>
          </select>
          <button
            type="button"
            className="btn"
            aria-expanded={adding}
            onClick={() => setAdding(!adding)}
          >
            {adding ? 'Cerrar' : '+ Agregar artículo'}
          </button>
        </div>

        {adding && (
          <AddForm
            cats={cats}
            onAdd={add}
            onCancel={() => setAdding(false)}
          />
        )}

        <section className="list" aria-label="Artículos">
          <div className="head" aria-hidden="true">
            <div>Código</div>
            <div>Artículo</div>
            <div className="r">Precio</div>
            <div>Cantidad</div>
            <div>Estado</div>
            <div></div>
          </div>

          {shown.length > 0 ? (
            <div role="list">
              {shown.map((i) => (
                <Row
                  key={i.id}
                  item={i}
                  onQty={setQty}
                  onRemove={remove}
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="empty">
              <strong>El inventario está vacío</strong>
              Agregá tu primer artículo o restaurá los datos de ejemplo.
            </div>
          ) : (
            <div className="empty">
              <strong>Ningún artículo coincide</strong>
              Probá con otra búsqueda o cambiá los filtros.
            </div>
          )}

          <div className="list-foot">
            <span>
              Mostrando {shown.length} de {items.length} artículos
            </span>
            <span>Precios en pesos argentinos</span>
          </div>
        </section>

        <footer className="foot">
          <span>
            Datos de ejemplo. Los cambios se guardan solo en este navegador.
          </span>
          <button type="button" className="link" onClick={reset}>
            Restaurar ejemplo
          </button>
        </footer>
      </div>

      {undo && <Toast itemName={undo.item.name} onRestore={restore} />}
    </>
  );
}