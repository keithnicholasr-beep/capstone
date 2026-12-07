import { useState } from "react";
import { Link } from "react-router-dom";
import { alerts, hosts } from "../data/mock";
import { PageHeader, SearchBox, Badge } from "../components/ui/Common";
import DataTable from "../components/tables/DataTable";
import { severities, utc } from "../utils/format";
export default function SecurityAlerts() {
  const [search, setSearch] = useState(""),
    [severity, setSeverity] = useState("All"),
    [status, setStatus] = useState("All");
  const rows = alerts.filter(
    (a) =>
      JSON.stringify(a).toLowerCase().includes(search.toLowerCase()) &&
      (severity === "All" || a.severity === severity) &&
      (status === "All" || a.status === status),
  );
  const columns = [
    {
      key: "id",
      label: "Alert",
      render: (r) => (
        <Link className="mono" to={`/alerts/${r.id}`}>
          {r.id}
        </Link>
      ),
    },
    {
      key: "title",
      label: "Title",
      render: (r) => <Link to={`/alerts/${r.id}`}>{r.title}</Link>,
    },
    {
      key: "severity",
      label: "Severity",
      render: (r) => <Badge value={r.severity} />,
    },
    {
      key: "detected_at",
      label: "Fixture time",
      render: (r) => utc(r.detected_at),
    },
    { key: "source_ip", label: "Source IP", mono: true },
    {
      key: "host_id",
      label: "Host",
      render: (r) =>
        hosts.find((h) => h.id === r.host_id)?.hostname || "Unknown",
    },
    {
      key: "predicted_class",
      label: "Predicted class",
      render: () => "Unavailable",
    },
    { key: "status", label: "Status" },
  ];
  return (
    <>
      <PageHeader
        title="Security alerts"
        description="Review synthetic alert records and follow their evidence."
      />
      <div className="toolbar">
        <SearchBox value={search} onChange={setSearch} label="Search alerts" />
        <label>
          Severity
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            {["All", ...severities].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {["All", "Open", "Investigating", "Resolved"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <DataTable
        key={`${search}-${severity}-${status}`}
        rows={rows}
        columns={columns}
        label="Security alerts"
      />
      <p className="footnote">
        Severity and workflow statuses are fixture labels. No model has
        classified these records.
      </p>
    </>
  );
}
