import { useParams, Link } from "react-router-dom";
import { alerts, flows, hosts, processes } from "../data/mock";
import {
  PageHeader,
  Badge,
  EmptyState,
  FieldList,
} from "../components/ui/Common";
import Reveal from "../components/motion/Reveal";
import { utc } from "../utils/format";
export default function AlertInvestigation() {
  const { alertId } = useParams();
  const alert = alerts.find((a) => a.id === alertId);
  if (!alert)
    return (
      <EmptyState title="Alert not found">
        <Link to="/alerts">Return to security alerts</Link>
      </EmptyState>
    );
  const flow = flows.find((f) => f.id === alert.flow_id),
    host = hosts.find((h) => h.id === alert.host_id),
    process = processes.find((p) => p.id === alert.process_id);
  return (
    <>
      <Link className="text-link" to="/alerts">
        Security alerts
      </Link>
      <PageHeader
        title={alert.title}
        description={`${alert.id} · Synthetic investigation record`}
      >
        <Badge value={alert.severity} />
      </PageHeader>
      <div className="investigation-grid">
        <div>
          <section className="panel">
            <h2>Alert summary</h2>
            <FieldList
              fields={[
                ["Status", alert.status],
                ["Fixture time", utc(alert.detected_at)],
                ["Predicted class", null],
                ["Model confidence", null],
              ]}
            />
          </section>
          <Reveal>
            <section className="panel evidence">
              <h2>Network evidence</h2>
              <FieldList
                fields={[
                  ["Flow ID", flow.id],
                  ["Source", `${flow.source_ip}:${flow.source_port}`],
                  [
                    "Destination",
                    `${flow.destination_ip}:${flow.destination_port}`,
                  ],
                  ["Protocol", flow.protocol],
                  ["Duration", `${flow.duration_ms} ms`],
                  ["Packets", flow.packet_count],
                ]}
              />
              <details>
                <summary>Inspect raw flow fixture</summary>
                <pre>{JSON.stringify(flow, null, 2)}</pre>
              </details>
            </section>
          </Reveal>
          <Reveal>
            <section className="panel evidence">
              <h2>Host and process context</h2>
              <p className="muted">
                References were manually assigned for interface testing.
              </p>
              <FieldList
                fields={[
                  ["Host", host?.hostname],
                  ["Host ID", host?.id],
                  ["Process", process?.name],
                  ["PID", process?.pid],
                  ["Executable path", process?.executable_path],
                  ["Correlation confidence", null],
                ]}
              />
            </section>
          </Reveal>
          <section className="panel evidence">
            <h2>Feature contributions</h2>
            <EmptyState title="Explanation unavailable">
              SHAP has not been integrated. No contributions or model outputs
              have been calculated.
            </EmptyState>
          </section>
        </div>
        <aside className="timeline-panel">
          <h2>Evidence timeline</h2>
          <p className="muted">Authored fixture events in UTC</p>
          <ol className="timeline">
            {alert.timeline.map((event, i) => (
              <li key={event.label} style={{ "--order": i }}>
                <span>{event.label}</span>
                <time className="mono">{utc(event.timestamp)}</time>
              </li>
            ))}
          </ol>
          <div className="notice">
            Detection, host observation and correlation events are unavailable.
            No event was inferred.
          </div>
          <h3 className="lower-heading">Record relationships</h3>
          <svg
            viewBox="0 0 240 170"
            role="img"
            aria-label="The fixture alert references one flow and optional host and process. These are authored links."
          >
            <g fill="none" stroke="var(--border)">
              <path d="M120 40V70M60 70H180M60 70V105M180 70V105" />
              <rect x="65" y="8" width="110" height="32" rx="4" />
              <rect x="5" y="105" width="110" height="50" rx="4" />
              <rect x="130" y="105" width="105" height="50" rx="4" />
            </g>
            <g fill="var(--secondary)" fontSize="12" textAnchor="middle">
              <text x="120" y="29">
                {alert.id}
              </text>
              <text x="60" y="134">
                {flow.id}
              </text>
              <text x="183" y="127">
                {host?.id || "Unknown host"}
              </text>
              <text x="183" y="144">
                {process?.id || "Unknown process"}
              </text>
            </g>
          </svg>
        </aside>
      </div>
    </>
  );
}
