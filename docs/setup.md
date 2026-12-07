# Installation and startup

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
