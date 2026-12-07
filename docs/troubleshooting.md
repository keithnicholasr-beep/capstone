# Testing and troubleshooting

Run frontend production build with npm run build. Run backend tests with the environment interpreter and -m pytest -q from backend. Test startup independently, not only together. Use /docs for Swagger, /openapi.json for exact schemas and /api/health for handler reachability. No route health result implies database or collector health.

| Symptom | Diagnosis | Resolution |
| --- | --- | --- |
| Python Store alias fails | python.exe points at WindowsApps alias | Install Python 3.12 from official installer; use py -3.12 or the actual interpreter path |
| Missing module | Wrong interpreter or incomplete install | Use .venv interpreter and install requirements; npm ci from frontend |
| Dependency incompatibility | Compare actual versions with lock/manifests | Restore reviewed manifests and reinstall locally; do not upgrade globally to guess a fix |
| Download timeout | Registry transfer stalled | Retry pip with --timeout 120; preserve the environment and inspect final exit code |
| Port conflict | Vite strictPort error or Uvicorn bind failure | Stop only your known prior server or choose/document another port and update CORS |
| PostgreSQL refused | Server absent/stopped or wrong host/port | Check PostgreSQL service and development connection details; mocks need no DB |
| Invalid environment | CORS JSON malformed or URL scheme incorrect | Use .env.example syntax; database requires postgresql+psycopg:// |
| Invalid JSON / 422 | Swagger validation details identify field | Correct types, ranges, required fields and aware timestamps; unknown extra fields are rejected |
| HTTP 404 | Unknown path or fixture identifier | Check route spelling, ALT-0001 casing and valid host IDs |
| HTTP 500 | Unhandled server error | Review local logs, preserve traceback for debugging without exposing telemetry/credentials |
| HTTP 501 | Valid reserved route was reached | Expected scaffold behavior; follow manual tutorials, do not fake a result |
| CORS failure | Browser origin differs from allowlist | Match scheme, hostname and port exactly; do not use wildcard as a workaround |
| React rendering error | Read console and component stack | Check null values, imports and unconditional hook order; do not hide failures with fixtures |
| Blank deployed direct route | Static host lacks SPA fallback | Configure index.html rewrite after deployment authorization |

Manual UI checks: all nine routes; missing alert route; sidebar collapse; back/forward; local search; protocol/severity/status filters; both sort directions; page reset; host selection; process connections; raw evidence disclosure; theme persistence; reduced motion; keyboard Tab/Enter and visible focus; readable chart values; controlled table scrolling. Use 375, 768, 1024, 1440 and 1920 widths. Distinguish DOM overflow checks from actual visual review.

A DataState component exists for future loading/error/empty rendering. Current synchronous fixture pages do not perform requests and do not simulate network loading/failure. Exercise those components when implementing the API integration and never mislabel an unperformed test.

Database verification remains separate: SQLAlchemy mapper/DDL compilation checks schema structure without a server. Real connectivity, initialization and transactions require your configured isolated PostgreSQL instance and must be recorded separately. Future ML tests require genuine trained artifacts and do not belong to scaffold verification.
