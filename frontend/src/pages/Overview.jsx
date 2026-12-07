import { Link } from "react-router-dom";
import { hosts, flows, alerts, traffic, summary } from "../data/mock";
import { PageHeader, Badge, Metric } from "../components/ui/Common";
import { lazy, Suspense } from "react";
const TrafficChart = lazy(() => import("../components/charts/TrafficChart"));
import Reveal from "../components/motion/Reveal";
import { severities, number } from "../utils/format";
export default function Overview({ reduced }) {
  return (
    <>
      <PageHeader
        title="Security overview"
        description="Inspect network activity, host context and security alert fixtures."
      >
        <span className="snapshot mono">
          30 NOV 2026
          <br />
          09:55 UTC snapshot
        </span>
      </PageHeader>
      <div className="notice">
        Synthetic development data. Collectors, prediction and correlation are
        not integrated.
      </div>
      <div className="metrics">
        <Metric
          label="Observed hosts"
          value={summary.hosts}
          note="Fictional development hosts"
        />
        <Metric
          label="Network flows"
          value={summary.flows}
          note="Fixed observation window"
        />
        <Metric
          label="Security alerts"
          value={summary.alerts}
          note="Manually authored fixtures"
        />
        <Metric
          label="Model evaluation"
          value="Unavailable"
          note="No trained model connected"
        />
      </div>
      <div className="overview-grid">
        <section className="panel traffic-panel">
          <div className="section-heading">
            <div>
              <h2>Network traffic</h2>
              <p>Transfer volume · bytes / 10 minutes</p>
            </div>
            <span className="subtle-label">09:00–10:00 UTC</span>
          </div>
          <Suspense
            fallback={
              <div className="chart" role="status">
                Loading chart…
              </div>
            }
          >
            <TrafficChart reduced={reduced} />
          </Suspense>
          <details className="chart-values">
            <summary>View exact chart values</summary>
            <ul>
              {traffic.map((point) => (
                <li key={point.time}>
                  {point.time} UTC: {number(point.bytes)} bytes, {point.flows}{" "}
                  flows
                </li>
              ))}
            </ul>
          </details>
        </section>
        <section className="severity-panel">
          <h2>Alert distribution</h2>
          <p className="muted">Synthetic severity assignments</p>
          <div className="severity-total">
            {alerts.length}
            <span>total alerts</span>
          </div>
          {severities.map((severity) => {
            const count = alerts.filter(
              (alert) => alert.severity === severity,
            ).length;
            return (
              <div className="distribution" key={severity}>
                <div>
                  <Badge value={severity} />
                  <span>{count}</span>
                </div>
                <div className="bar-track">
                  <span
                    style={{
                      width: `${(count / alerts.length) * 100}%`,
                      background: `var(--${severity.toLowerCase()})`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </section>
      </div>
      <Reveal>
        <div className="section-heading lower-heading">
          <div>
            <h2>Recent alerts</h2>
            <p>Prioritize an alert, then inspect its evidence.</p>
          </div>
          <Link className="text-link" to="/alerts">
            View all alerts
          </Link>
        </div>
        <div className="recent-alerts">
          {alerts.slice(0, 4).map((alert) => (
            <Link
              className="alert-row"
              key={alert.id}
              to={`/alerts/${alert.id}`}
            >
              <span className="mono muted">{alert.id}</span>
              <strong>{alert.title}</strong>
              <Badge value={alert.severity} />
              <span className="muted">{alert.status}</span>
            </Link>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div className="scroll-rule" />
        <div className="bottom-grid">
          <section>
            <h2>Flagged hosts</h2>
            <p className="muted">Counts refer to alert fixture associations.</p>
            {hosts.map((host) => (
              <div className="host-summary" key={host.id}>
                <Link to="/hosts">{host.hostname}</Link>
                <span>
                  {alerts.filter((alert) => alert.host_id === host.id).length}{" "}
                  alerts
                </span>
              </div>
            ))}
          </section>
          <section>
            <h2>Integration readiness</h2>
            <p className="muted">
              This interface is ready for manual integration. It is not
              observing your computer or network.
            </p>
            <div className="readiness">
              <span>Local interface</span>
              <Badge value="Demo" />
            </div>
            <div className="readiness">
              <span>Collectors and model</span>
              <span className="muted">Not integrated</span>
            </div>
            <Link className="text-link" to="/settings">
              Review system status
            </Link>
          </section>
        </div>
      </Reveal>
    </>
  );
}
