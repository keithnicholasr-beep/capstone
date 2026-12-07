# SentinelAI

SentinelAI is an educational network and host security monitoring foundation. Product brief 4.1; scaffold 0.1.0. The existing monorepo is named capstone.

**Synthetic data only. No collectors, model, SHAP, correlation, ingestion or frontend API integration is implemented.** Valid prediction and telemetry submissions return HTTP 501; invalid bodies return 422. No authentication or production deployment is included.

## Start locally


Use Node.js 24 LTS, npm, Git for Windows and Python 3.12. The local build used Node 24.21.0 and npm 11.19.0. A normal Python installation is recommended: the Windows Store alias on this machine did not launch, so verification used the bundled Python runtime. Install tools from their official sites, then reopen PowerShell and check their versions. Do not install project packages globally.

Frontend, in PowerShell:
```powershell
Set-Location "C:\Users\Keith\capstone\frontend"
node --version
npm --version
npm ci
npm run dev
```
Open http://127.0.0.1:5173. Keep this terminal open. Vite binds only to loopback and fails clearly if port 5173 is occupied. Stop an owned development server with Ctrl+C. Use a second terminal for the backend:
```powershell
Set-Location "C:\Users\Keith\capstone\backend"
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
Create the virtual environment only if it does not already exist. Copy the environment template only when .env does not exist; preserve your existing values. Activation is optional because these commands call the environment's interpreter directly. There is no need to weaken PowerShell execution policy.

Backend URLs: http://127.0.0.1:8000/api/health, http://127.0.0.1:8000/docs and http://127.0.0.1:8000/openapi.json. Swagger can test contracts while the frontend remains disconnected. A running frontend does not imply a running backend.

Linux/macOS: choose your own clone directory, use `python3 -m venv .venv`, then `.venv/bin/python -m pip install -r requirements.txt` and `.venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000`. Use `cp .env.example .env` only if the destination does not exist. Frontend npm commands are identical.

PostgreSQL is optional for current mock routes. Install a supported PostgreSQL release from https://www.postgresql.org/download/ when ready. PostgreSQL was not available for connectivity testing in this environment. In an administrative psql session, create an independent development role and database:
```sql
CREATE ROLE sentinelai_dev LOGIN;
\password sentinelai_dev
CREATE DATABASE sentinelai_dev OWNER sentinelai_dev;
```
The password prompt avoids putting a password in SQL history. Set DATABASE_URL in backend/.env to `postgresql+psycopg://sentinelai_dev:YOUR_URL_ENCODED_PASSWORD@localhost:5432/sentinelai_dev`. Percent-encode special characters in the password. Do not print or commit this value. CORS_ORIGINS is a JSON array, not a comma-separated string.

After verifying you selected the intended development database:
```powershell
Set-Location "C:\Users\Keith\capstone\backend"
.\.venv\Scripts\python.exe -m app.init_db --confirm-development
```
This creates missing tables only. It does not insert fixtures, drop tables or migrate existing columns. Inspect tables with psql `\dt` and `\d hosts`. Future schema changes need a reviewed migration or explicit development schema update. Never delete a database containing useful work to bypass a migration error.

## Explore and learn

- frontend/src/App.jsx: routes, shell and preferences.
- frontend/src/pages: seven operational pages and two legal drafts.
- frontend/src/data/mock: deterministic fixture entry point and JSON.
- backend/app/main.py: independent FastAPI application.
- backend/app/api: mock GET routes and validated 501 stubs.
- backend/app/models/entities.py: six PostgreSQL model definitions.
- docs/project-handbook.md and docs/SentinelAI-Technical-Handbook.pdf: 20-chapter handover.
- docs/integration-guide.md: eight manual implementation tutorials.
- docs/verification-report.md: actual checks and remaining limitations.
- docs/file-inventory.md: complete created-file listing.

## Verification

Frontend: npm run build from frontend. Backend: .venv/Scripts/python.exe -m pytest -q from backend (Linux/macOS uses .venv/bin/python). 17 backend tests passed; 90 browser route/width/theme checks passed. PostgreSQL connectivity/init and full assistive-technology testing remain unperformed. See the verification report for precise scope and dependency warning.

## Repository and collaboration

Verified root: C:\Users\Keith\capstone. Branch main has no commits; no origin is configured. Existing GitHub owner/private visibility could not be verified. No commits, pushes, remote changes or deployment were performed. Do not create another repository. Read CONTRIBUTING.md and docs/git-workflow.md for reviewed manual commands and collaborator setup.

## Documentation build

The editable Markdown is the source for the PDF. Install docs/requirements.txt into a separate documentation environment, then run python docs/build_handbook.py from the repository root. The generator uses paths relative to its own file. Inspect rendered pages after any edit. No ML implementation is included in documentation tooling.
