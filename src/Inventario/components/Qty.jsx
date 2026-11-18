import { useState, useEffect } from 'react';
import { clamp, MAX_QTY } from '../utils/Inventory';
import './Qty.css';

export function Qty({ value, name, onChange }) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const commit = () => {
    const n = parseInt(draft, 10);
    if (Number.isNaN(n)) {
      setDraft(String(value));
      return;
    }
    const c = clamp(n);
    setDraft(String(c));
    if (c !== value) onChange(c);
  };

  return (
    <div className="stepper">
      <button
        type="button"
        aria-label={`Quitar una unidad de ${name}`}
        disabled={value <= 0}
        onClick={() => onChange(clamp(value - 1))}
      >
        −
      </button>
      <input
        inputMode="numeric"
        aria-label={`Cantidad de ${name}`}
        value={draft}
        onChange={(e) => setDraft(e.target.value.replace(/[^0-9]/g, ''))}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.target.blur();
        }}
      />
      <button
        type="button"
        aria-label={`Agregar una unidad de ${name}`}
        disabled={value >= MAX_QTY}
        onClick={() => onChange(clamp(value + 1))}
      >
        +
      </button>
    </div>
  );
}