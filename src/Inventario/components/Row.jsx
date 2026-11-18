import { Qty } from './Qty';
import { STATUS, money, statusOf } from '../utils/Inventory';
import './Row.css';

export function Row({ item, onQty, onRemove }) {
  const s = statusOf(item);

  return (
    <div className="row" role="listitem">
      <div className="sku c-sku">{item.sku}</div>
      <div className="name c-name">
        {item.name}
        <small>{item.cat}</small>
      </div>
      <div className="price c-price">{money.format(item.price)}</div>
      <div className="c-qty">
        <Qty value={item.qty} name={item.name} onChange={(n) => onQty(item.id, n)} />
      </div>
      <div className="c-status">
        <span className={`pill ${s}`}>{STATUS[s]}</span>
        <span className="min">Mínimo: {item.min}</span>
      </div>
      <div className="c-del">
        <button
          type="button"
          className="icon-btn"
          aria-label={`Eliminar ${item.name}`}
          title="Eliminar"
          onClick={() => onRemove(item.id)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>
    </div>
  );
}