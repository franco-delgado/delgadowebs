import { useState, useEffect, useRef } from 'react';
import { Field } from './Field';
import { clamp } from '../utils/Inventory';
import './AddForm.css';

export function AddForm({ cats, onAdd, onCancel }) {
  const [f, setF] = useState({ name: '', cat: '', price: '', qty: '0', min: '5' });
  const [err, setErr] = useState({});
  const nameRef = useRef(null);

  useEffect(() => {
    if (nameRef.current) nameRef.current.focus();
  }, []);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const bad = (k) => (err[k] ? 'true' : 'false');
  const desc = (id, k) => (err[k] ? `${id}-err` : undefined);

  const submit = (e) => {
    e.preventDefault();
    const errors = {};
    const name = f.name.trim();
    const price = Number(String(f.price).trim().replace(',', '.'));
    const qty = Number(f.qty);
    const min = Number(f.min);

    if (!name) errors.name = 'Escribí el nombre del artículo.';
    if (String(f.price).trim() === '' || !isFinite(price) || price < 0)
      errors.price = 'Ingresá un precio válido.';
    if (!Number.isInteger(qty) || qty < 0)
      errors.qty = 'Usá un número entero, 0 o más.';
    if (!Number.isInteger(min) || min < 0)
      errors.min = 'Usá un número entero, 0 o más.';

    setErr(errors);
    if (Object.keys(errors).length) return;

    onAdd({
      name,
      cat: f.cat.trim() || 'General',
      price,
      qty: clamp(qty),
      min,
    });
  };

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <h2>Nuevo artículo</h2>
      <div className="form-grid">
        <Field id="f-name" label="Nombre" error={err.name} className="span2">
          <input
            id="f-name"
            ref={nameRef}
            value={f.name}
            onChange={set('name')}
            placeholder="Ej.: Harina 000 1 kg"
            aria-invalid={bad('name')}
            aria-describedby={desc('f-name', 'name')}
          />
        </Field>

        <Field id="f-cat" label="Categoría" className="span2">
          <input
            id="f-cat"
            list="f-cats"
            value={f.cat}
            onChange={set('cat')}
            placeholder="Ej.: Almacén"
          />
          <datalist id="f-cats">
            {cats.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Field>

        <Field id="f-price" label="Precio (ARS)" error={err.price}>
          <input
            id="f-price"
            inputMode="decimal"
            value={f.price}
            onChange={set('price')}
            placeholder="2500"
            aria-invalid={bad('price')}
            aria-describedby={desc('f-price', 'price')}
          />
        </Field>

        <Field id="f-qty" label="Cantidad inicial" error={err.qty}>
          <input
            id="f-qty"
            inputMode="numeric"
            value={f.qty}
            onChange={set('qty')}
            aria-invalid={bad('qty')}
            aria-describedby={desc('f-qty', 'qty')}
          />
        </Field>

        <Field id="f-min" label="Stock mínimo" error={err.min}>
          <input
            id="f-min"
            inputMode="numeric"
            value={f.min}
            onChange={set('min')}
            aria-invalid={bad('min')}
            aria-describedby={desc('f-min', 'min')}
          />
        </Field>

        <div className="actions">
          <button type="submit" className="btn">
            Guardar
          </button>
          <button type="button" className="btn ghost" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </div>
    </form>
  );
}