import { Link } from "react-router-dom";
import { system } from "../data/mock";
import { PageHeader } from "../components/ui/Common";
export default function SystemStatus({
  theme,
  setTheme,
  reducedPreference,
  setReducedPreference,
  osReduced,
}) {
  return (
    <>
      <PageHeader
        title="Settings & system status"
        description="Local preferences and integration readiness. No remote health checks are performed."
      />
      <div className="bottom-grid">
        <section>
          <h2>Appearance</h2>
          <div className="setting">
            <label htmlFor="theme">Color theme</label>
            <select
              id="theme"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="dark">Obsidian</option>
              <option value="light">Porcelain</option>
            </select>
          </div>
          <div className="setting">
            <label htmlFor="reduced">Reduce motion</label>
            <input
              id="reduced"
              type="checkbox"
              checked={reducedPreference}
              onChange={(e) => setReducedPreference(e.target.checked)}
            />
          </div>
          <p className="muted">
            Preferences are saved in this browser. Your operating system also
            requests reduced motion: {osReduced ? "Yes" : "No"}. An OS request
            always takes precedence.
          </p>
          <h2 className="lower-heading">Application</h2>
          <p>SentinelAI 0.1.0 · Development scaffold</p>
          <p className="muted">
            Specification 4.1 · Unauthenticated local demonstration
          </p>
          <div className="legal-links">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms & conditions</Link>
          </div>
        </section>
        <section className="panel">
          <h2>Integration status</h2>
          {system.map(([name, status]) => (
            <div className="readiness" key={name}>
              <span>{name}</span>
              <span className="muted">{status}</span>
            </div>
          ))}
          <p className="footnote">
            Backend availability and database connectivity are unknown to this
            disconnected frontend.
          </p>
        </section>
      </div>
    </>
  );
}
