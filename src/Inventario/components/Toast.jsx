import './Toast.css';

export function Toast({ itemName, onRestore }) {
  return (
    <div className="toast-wrap">
      <div className="toast" role="status">
        <span>Se eliminó «{itemName}»</span>
        <button type="button" onClick={onRestore}>
          Deshacer
        </button>
      </div>
    </div>
  );
}