# Verification report

Date: 30 November 2026. Application 0.1.0, brief 4.1. Tests below distinguish actual results from unperformed checks. This is a development foundation, not a security product validation.

| Check | Expected | Actual result | Status |
| --- | --- | --- | --- |
| Workspace and Git | Correct root, preserve existing work | C:/Users/Keith/capstone; main; initially empty with .git, no commits/remotes | Passed |
| npm installation and lock | Real dependency resolution | npm generated package-lock.json; initial audit reported zero vulnerabilities | Passed at install time |
| Frontend build | Production bundle succeeds | Vite build succeeded; chart split removed initial >500kB warning | Passed |
| Backend installation | Isolated environment resolves | Initial registry read timeout; retry with 120-second timeout succeeded | Passed after retry |
| Python dependency consistency | No broken requirements | pip check returned no broken requirements | Passed |
| Backend tests | GET, 404, 422, 501, CORS, fixtures, DDL | 17 tests passed | Passed |
| Dependency warning | Record warnings honestly | Starlette TestClient warns httpx adapter is deprecated in favor of httpx2 | Known warning |
| Independent backend startup | Uvicorn starts without database | Loopback server started; /api/health and /docs returned 200 | Passed |
| Health semantics | No invented checks | http-handler ok; database not-checked; model not-integrated | Passed |
| Frontend direct route | Local host serves investigation URL | /alerts/ALT-0001 HTTP 200 and correct rendered page | Passed on Vite |
| Routes and breakpoints | Nine pages in two themes at five widths | 90 DOM checks; headings present; document width never exceeded viewport | Passed |
| Visual inspection | Readable operational layouts | All nine page types inspected; representative 375/768/1024/1440/1920 screenshots reviewed | Passed for sampled views |
| Network controls | Filter/sort/page/search work | UDP 8 rows, second page 2; unmatched search empty; packets descending begins flow-024 | Passed |
| Alert controls | Severity filtering and links | High filter gives 2; ALT-0002 opens investigation | Passed |
| Host context | Selected host controls process view | cedar-server selected; demo-agent PID1202 and 6 connections shown | Passed |
| Missing context | Do not invent association | ALT-0008 shows unknown host/process | Passed |
| Navigation | Browser history works | Back to list, forward to investigation | Passed |
| Preferences | Theme/reduced preference survives reload | light theme and reduced=true persisted | Passed |
| Keyboard and sidebar | Enter/Tab with visible focus | Sidebar collapsed/expanded via Enter; Tab moved to Host monitoring with solid outline | Passed for sampled controls |
| Browser console | No avoidable errors | Captured error/warn log query returned [] | Passed for inspected session |
| Text contrast | >=4.5 across tested token pairs | 60 text/background combinations pass; light muted token corrected | Passed |
| Fixture integrity | Same contracts, unique IDs, valid links | Backend tests compare copies and foreign references; totals and chronological events checked | Passed |
| SQLAlchemy | Valid mappings and PostgreSQL DDL | Six tables configure and compile | Passed without DB |
| PostgreSQL connection/init | Real server and credentials | No configured server/credentials; psql not found on PATH | Not tested |
| OS reduced-motion override | OS preference wins | Logical OR and CSS media override inspected; OS setting not changed | Code reviewed, not end-to-end tested |
| Full WCAG/screen reader | Formal accessibility evaluation | Semantic controls and focus styles implemented; no full assistive-technology audit | Not tested |
| Error/loading data states | Future API states work | DataState exists; no request-driven frontend workflow yet | Not end-to-end tested |
| GitHub owner/private visibility | Existing remote verified | No origin configured; owner/visibility unknown | Requires user action |
| Production routing/hosting | Authorized deployment | No deployment or hosting configuration performed | Not tested |
| Security/ML accuracy | Genuine operational results | Intentionally no model, collector, SHAP or inference | Not implemented |

The responsive JSON is evidence of viewport/heading/overflow checks, not screenshots of every combination. Screenshots show actual synthetic records. All nine pages were captured in both themes at 1440px in docs/screenshots. Browser screenshots may include the browser's scrollbar cropping; table overflow is intentionally confined to focusable scroll regions. Motion timing was visually sampled, not benchmarked on a hardware matrix.

Corrections: split chart bundle, limit bundled fonts to Latin for this English UI, darken light muted text, retry interrupted Python download, preserve unavailable model fields and missing correlation context. No unauthorized Git or deployment actions occurred.

Remaining launch blockers: verified GitHub remote/private visibility, domain and HTTPS decisions, reviewed legal details, authentication/authorization, privacy controls, production configuration and all reserved integrations. See launch-checklist.md. PDF checks are recorded in pdf-verification.md after generation.
