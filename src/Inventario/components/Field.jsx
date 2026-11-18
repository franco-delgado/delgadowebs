export function Field({ id, label, error, className, children }) {
  return (
    <div className={className || ''}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <div className="err" id={`${id}-err`}>
          {error}
        </div>
      )}
    </div>
  );
}