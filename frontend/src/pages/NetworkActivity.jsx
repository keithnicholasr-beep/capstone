import { useState } from "react";
import { flows } from "../data/mock";
import { PageHeader, SearchBox, Badge } from "../components/ui/Common";
import DataTable from "../components/tables/DataTable";
import { utc } from "../utils/format";
export default function NetworkActivity() {
  const [search, setSearch] = useState(""),
    [protocol, setProtocol] = useState("All"),
    [status, setStatus] = useState("All");
  const rows = flows.filter(
    (flow) =>
      JSON.stringify(flow).toLowerCase().includes(search.toLowerCase()) &&
      (protocol === "All" || flow.protocol === protocol) &&
      (status === "All" || flow.status === status),
  );
  const columns = [
    { key: "id", label: "Flow ID", mono: true },
    {
      key: "source_ip",
      label: "Source",
      render: (r) => (
        <span className="mono">
          {r.source_ip}:{r.source_port}
        </span>
      ),
    },
    {
      key: "destination_ip",
      label: "Destination",
      render: (r) => (
        <span className="mono">
          {r.destination_ip}:{r.destination_port}
        </span>
      ),
    },
    { key: "protocol", label: "Protocol" },
    { key: "duration_ms", label: "Duration (ms)" },
    { key: "packet_count", label: "Packets" },
    {
      key: "status",
      label: "Detection status",
      render: (r) => <Badge value={r.status} />,
    },
    {
      key: "observed_at",
      label: "Observed (UTC)",
      render: (r) => utc(r.observed_at),
    },
  ];
  return (
    <>
      <PageHeader
        title="Network activity"
        description="Inspect deterministic flow records. No traffic is being captured."
      />
      <div className="toolbar">
        <SearchBox
          value={search}
          onChange={setSearch}
          label="Search flows or IP addresses"
        />
        <label>
          Protocol
          <select
            value={protocol}
            onChange={(e) => setProtocol(e.target.value)}
          >
            {["All", "TCP", "UDP"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Detection status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {["All", "Flagged fixture", "Unreviewed"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <DataTable
        key={`${search}-${protocol}-${status}`}
        rows={rows}
        columns={columns}
        label="Network flows"
      />
      <p className="footnote">
        Flagged fixture is an authored UI state, not a prediction or a confirmed
        threat.
      </p>
    </>
  );
}
