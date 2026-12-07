import { Info, Search } from "lucide-react";
export function PageHeader({ title, description, children }) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">SentinelAI / Development workspace</p>
        <h1>{title}</h1>
        <p className="muted">{description}</p>
      </div>
      {children}
    </header>
  );
}
export function Badge({ value }) {
  return (
    <span
      className={`badge ${String(value).toLowerCase().replaceAll(" ", "-")}`}
    >
      <span className="status-dot" />
      {value}
    </span>
  );
}
export function EmptyState({ title = "No matching records", children }) {
  return (
    <div className="empty">
      <Info size={24} />
      <h3>{title}</h3>
      <p>
        {children || "Adjust the search or filters to see synthetic records."}
      </p>
    </div>
  );
}
export function DataState({ state, children }) {
  if (state === "loading")
    return (
      <div className="empty" role="status">
        Loading records…
      </div>
    );
  if (state === "error")
    return (
      <div className="empty" role="alert">
        Records could not be loaded. Check the data source before retrying.
      </div>
    );
  if (state === "empty") return <EmptyState />;
  return children;
}
export function SearchBox({ value, onChange, label = "Search records" }) {
  return (
    <label className="search">
      <Search size={16} />
      <input
        aria-label={label}
        value={value}
        placeholder={label}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
export function Metric({ label, value, note }) {
  return (
    <div className="metric">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{note}</span>
    </div>
  );
}
export function FieldList({ fields }) {
  return (
    <dl className="fields">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value ?? "Unavailable"}</dd>
        </div>
      ))}
    </dl>
  );
}
