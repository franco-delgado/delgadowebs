import './Stat.css';

export function Stat({ label, value, attn }) {
  return (
    <div className="stat">
      <div className="label">{label}</div>
      <div className={`value${attn ? ' attn' : ''}`}>{value}</div>
    </div>
  );
}