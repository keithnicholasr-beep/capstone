import { useEffect, useState } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Network,
  Monitor,
  TriangleAlert,
  ChartNoAxesCombined,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
} from "lucide-react";
import Overview from "./pages/Overview";
import NetworkActivity from "./pages/NetworkActivity";
import HostMonitoring from "./pages/HostMonitoring";
import SecurityAlerts from "./pages/SecurityAlerts";
import AlertInvestigation from "./pages/AlertInvestigation";
import ModelPerformance from "./pages/ModelPerformance";
import SystemStatus from "./pages/SystemStatus";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import { EmptyState } from "./components/ui/Common";
const navigation = [
  [
    "Monitoring",
    [
      ["/", "Overview", LayoutDashboard],
      ["/network", "Network activity", Network],
      ["/hosts", "Host monitoring", Monitor],
    ],
  ],
  ["Security", [["/alerts", "Security alerts", TriangleAlert]]],
  ["Analytics", [["/models", "Model performance", ChartNoAxesCombined]]],
  ["Administration", [["/settings", "Settings & status", Settings]]],
];
function readPreference(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}
export default function App() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState(() =>
    readPreference("sentinel-theme", "dark") === "light" ? "light" : "dark",
  );
  const [reducedPreference, setReducedPreference] = useState(
    () => readPreference("sentinel-reduced", "false") === "true",
  );
  const [osReduced, setOsReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [storageError, setStorageError] = useState(false);
  const reduced = reducedPreference || osReduced;
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setOsReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.reduced = String(reduced);
    try {
      localStorage.setItem("sentinel-theme", theme);
      localStorage.setItem("sentinel-reduced", String(reducedPreference));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [theme, reduced, reducedPreference]);
  const current =
    navigation
      .flatMap(([, items]) => items)
      .find(([path]) => path === location.pathname)?.[1] ||
    (location.pathname.startsWith("/alerts/")
      ? "Alert investigation"
      : location.pathname === "/privacy"
        ? "Privacy policy"
        : location.pathname === "/terms"
          ? "Terms & conditions"
          : "Page not found");
  useEffect(() => {
    document.title = `${current} | SentinelAI`;
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [location.pathname, current]);
  return (
    <div className={`app-shell ${collapsed ? "collapsed" : ""}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <aside className="sidebar">
        <Link className="brand" to="/" aria-label="SentinelAI overview">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <path
              d="M7 20V8h12M25 12v12H13m-2-3 10-10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <span>SentinelAI</span>
        </Link>
        <nav aria-label="Primary">
          {navigation.map(([group, items]) => (
            <div className="nav-group" key={group}>
              <p>{group}</p>
              {items.map(([path, label, Icon]) => (
                <NavLink
                  title={label}
                  aria-label={label}
                  end={path === "/"}
                  to={path}
                  key={path}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="sidebar-caption">
            CAPSTONE / 0.1.0
            <br />
            Local development
          </span>
          <button
            className="collapse-button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
            <span>Collapse sidebar</span>
          </button>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <span className="breadcrumb">
            Workspace <span>/</span> <strong>{current}</strong>
          </span>
          <div>
            <span className="demo-label">Demo data</span>
            <button
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title="Switch color theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          {storageError && (
            <p role="status" className="notice">
              Browser storage is unavailable. Preferences apply for this session
              only.
            </p>
          )}
          <div className="page" key={location.pathname}>
            <Routes>
              <Route path="/" element={<Overview reduced={reduced} />} />
              <Route path="/network" element={<NetworkActivity />} />
              <Route path="/hosts" element={<HostMonitoring />} />
              <Route path="/alerts" element={<SecurityAlerts />} />
              <Route path="/alerts/:alertId" element={<AlertInvestigation />} />
              <Route path="/models" element={<ModelPerformance />} />
              <Route
                path="/settings"
                element={
                  <SystemStatus
                    {...{
                      theme,
                      setTheme,
                      reducedPreference,
                      setReducedPreference,
                      osReduced,
                    }}
                  />
                }
              />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route
                path="*"
                element={
                  <EmptyState title="Page not found">
                    <Link to="/">Return to overview</Link>
                  </EmptyState>
                }
              />
            </Routes>
          </div>
          <footer>
            <span>SentinelAI · Synthetic development workspace</span>
            <div>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
