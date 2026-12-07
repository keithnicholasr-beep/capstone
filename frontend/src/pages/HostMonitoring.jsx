import { useState } from "react";
import { hosts, processes, flows } from "../data/mock";
import { PageHeader, Badge, FieldList } from "../components/ui/Common";
import DataTable from "../components/tables/DataTable";
import { utc } from "../utils/format";
export default function HostMonitoring() {
  const [selected, setSelected] = useState(hosts[0].id);
  const host = hosts.find((h) => h.id === selected);
  const rows = processes.filter((p) => p.host_id === selected);
  return (
    <>
      <PageHeader
        title="Host monitoring"
        description="Explore fictional hosts and their explicitly assigned process context."
      />
      <div className="host-grid">
        <div className="host-list" aria-label="Select host">
          {hosts.map((h) => (
            <button
              className={h.id === selected ? "selected" : ""}
              key={h.id}
              aria-pressed={h.id === selected}
              onClick={() => setSelected(h.id)}
            >
              <span>
                <strong>{h.hostname}</strong>
                <small className="mono">
                  {h.id} · {h.ip}
                </small>
              </span>
              <Badge value={h.status} />
            </button>
          ))}
        </div>
        <section className="panel" key={selected}>
          <h2>{host.hostname}</h2>
          <FieldList
            fields={[
              ["Operating system", host.os],
              ["CPU (synthetic)", `${host.cpu_percent}%`],
              ["Memory (synthetic)", `${host.memory_percent}%`],
              ["Last observed", utc(host.last_observed)],
            ]}
          />
        </section>
      </div>
      <div className="section-heading lower-heading">
        <div>
          <h2>Process context</h2>
          <p>Fixture associations only. No process collector is connected.</p>
        </div>
      </div>
      <DataTable
        rows={rows}
        label="Host processes"
        columns={[
          { key: "name", label: "Process" },
          { key: "pid", label: "PID", mono: true },
          { key: "executable_path", label: "Executable path", mono: true },
          {
            key: "started_at",
            label: "Started",
            render: (r) => utc(r.started_at),
          },
          {
            key: "id",
            label: "Associated flows",
            render: (r) => (
              <details>
                <summary>
                  {flows.filter((f) => f.process_id === r.id).length}{" "}
                  connections
                </summary>
                <ul>
                  {flows
                    .filter((f) => f.process_id === r.id)
                    .map((f) => (
                      <li className="mono" key={f.id}>
                        {f.id}: {f.destination_ip}:{f.destination_port}
                      </li>
                    ))}
                </ul>
              </details>
            ),
          },
        ]}
      />
    </>
  );
}
