# SentinelAI technical handbook

Specification 4.1 | Application 0.1.0 | 30 November 2026

Educational development foundation. Synthetic data only.


# Chapter 1. Introduction

SentinelAI is an explainable network and host monitoring capstone for three AI and Data Science Engineering students over 12 weeks. This delivery is a frontend/backend foundation. Member 3 owns the ML, backend, database, frontend and integration learning work. The UI demonstrates intended investigation structure using labelled fixtures, without operational detection.

The scope deliberately separates implemented presentation/contracts from future technical work. Read architecture first, run each service independently, then follow the integration tutorials in order. Do not confuse a private source repository, a local demonstration and a deployed security product.

# Chapter 2. Technology stack

Node.js 24.21.0 runs npm/Vite; npm 11.19.0 generated the lockfile. Python 3.12.14 runs FastAPI/tests. PostgreSQL is intended storage, not installed or tested here. Git is the existing local version-control system; GitHub is the intended private remote, not connected. Browser platform APIs supply localStorage, matchMedia and IntersectionObserver. JavaScript, HTML and CSS are source languages/standards, not separately installed libraries.

### React 19.3.1

Component rendering and local state; communicates via props. Alternatives Vue/Svelte; React was required. Official documentation: https://react.dev/learn

### React DOM 19.3.1

Mounts React in the browser DOM; paired with React. No server rendering required. Official documentation: https://react.dev/reference/react-dom

### React Router 7.18.7

Client-side URLs and history; declarative Routes/Link. Alternative manual history is unnecessary. Official documentation: https://reactrouter.com/start/declarative/installation

### Vite 8.4.0

Dev server and production bundler; compiles browser assets. Alternative webpack adds configuration. Official documentation: https://vite.dev/guide/

### Tailwind CSS 4.3.5

CSS tooling with theme-variable integration. Ordinary CSS holds readable component layout. Alternative Sass unnecessary. Official documentation: https://tailwindcss.com/docs/installation/using-vite

### Tailwind Vite plugin 4.3.5

Compiles Tailwind through Vite. Alternative PostCSS route not needed. Official documentation: https://tailwindcss.com/docs/installation/using-vite

### React Vite plugin 6.3.0

JSX/build integration and development updates. Alternative custom transform unnecessary. Official documentation: https://vite.dev/plugins/

### Lucide React 1.84.0

Consistent SVG interface icons. Only interface icon library used. Official documentation: https://lucide.dev/guide/react

### Recharts 3.11.3

React/SVG traffic visualization with deterministic inputs. Alternative custom SVG would need more chart logic. Official documentation: https://recharts.github.io/

### IBM Plex Sans 5.3.0

Local UI font assets; no external font request. Alternative Inter acceptable but not used. Official documentation: https://www.ibm.com/plex/

### IBM Plex Mono 5.3.0

Local technical identifiers; used selectively. Alternative JetBrains Mono not required. Official documentation: https://www.ibm.com/plex/

### fastapi 0.165.0

HTTP routing and OpenAPI, calling Pydantic and fixture services. Flask is an alternative but FastAPI was specified. Official documentation: https://fastapi.tiangolo.com/

### pydantic 2.14.4

Input/output validation and JSON schemas. Manual dict validation would duplicate constraints. Official documentation: https://docs.pydantic.dev/latest/

### pydantic-settings 2.16.3

Environment and .env parsing; avoids hardcoded credentials. Official documentation: https://docs.pydantic.dev/latest/

### sqlalchemy 2.1.9

ORM metadata and optional PostgreSQL engine/session setup. Raw SQL is an alternative, but typed models document relationships. Official documentation: https://docs.sqlalchemy.org/en/21/tutorial/

### psycopg 3.3.9

PostgreSQL driver used by SQLAlchemy; binary wheel supplies local native dependencies. Async drivers are unnecessary for this scaffold. Official documentation: https://www.psycopg.org/psycopg3/docs/

### uvicorn 0.55.0

Local ASGI server serving FastAPI. Alternative production servers are outside current scope. Official documentation: https://www.uvicorn.org/

### pytest 9.2.0

Lightweight executable contract checks. Python unittest is an alternative. Official documentation: https://docs.pytest.org/

### httpx 0.29.0

HTTP adapter used by TestClient. Installed adapter works but emits a Starlette deprecation warning; review an httpx2 migration in a later dependency update. Official documentation: https://www.python-httpx.org/

Transitive Python packages and exact versions are in backend/requirements.txt; npm transitive resolutions and licenses are in package-lock.json and THIRD_PARTY_NOTICES.md. ReportLab is documentation-generation tooling, not a runtime application dependency. No ML, SHAP, Axios, animation framework or telemetry library is installed. The Uvicorn documentation fetch timed out; its link is supplied as the known official entry point, not recorded as successfully verified.

# Chapter 3. System architecture

Current implemented paths are independent:
```text
Browser -> React Router -> Page components -> local fixture JSON
Swagger / HTTP client -> FastAPI -> Pydantic -> fixture service -> fixture JSON
POST telemetry / prediction -> Pydantic validation -> HTTP 501
SQLAlchemy metadata -> explicit init_db command -> PostgreSQL (not verified)
```
There is no browser-to-FastAPI connection, no ingestion, and no model. Solid arrows in the current diagram mean implemented calls, not measured service availability.

Planned paths, all reserved for manual implementation:
```text
Authorized collectors ..> telemetry validation ..> database records
Dataset ..> preprocessing ..> training ..> evaluation ..> artifact
Artifact + ordered features ..> inference ..> detection ..> explanation
Network and host records ..> uncertain correlation ..> contextual alert
Database alert ..> API serialization ..> frontend API client ..> dashboard
```
Dotted arrows indicate future work. Routes handle HTTP and validation. Services will hold understandable application operations. Database models describe persistence. Keep model loading out of requests and keep collectors separate from UI rendering. The future prediction response, feature schema and correlation policy must be agreed before implementing them.

# Chapter 4. Installation and environment setup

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

# Chapter 5. Complete directory walkthrough

```text
capstone/
+-- .github/
|   +-- pull_request_template.md
+-- backend/
|   +-- app/
|   |   +-- api/
|   |   |   +-- __init__.py
|   |   |   +-- alerts.py
|   |   |   +-- dashboard.py
|   |   |   +-- detections.py
|   |   |   +-- health.py
|   |   |   +-- hosts.py
|   |   |   +-- network.py
|   |   |   +-- telemetry.py
|   |   +-- data/
|   |   |   +-- mock/
|   |   |       +-- fixtures.json
|   |   +-- models/
|   |   |   +-- __init__.py
|   |   |   +-- entities.py
|   |   +-- schemas/
|   |   |   +-- __init__.py
|   |   |   +-- contracts.py
|   |   +-- services/
|   |   |   +-- __init__.py
|   |   |   +-- fixtures.py
|   |   +-- __init__.py
|   |   +-- config.py
|   |   +-- database.py
|   |   +-- init_db.py
|   |   +-- main.py
|   +-- tests/
|   |   +-- test_contracts.py
|   +-- .env.example
|   +-- requirements.txt
+-- docs/
|   +-- licenses/
|   |   (83 preserved license texts)
|   +-- screenshots/
|   |   (19 actual browser captures)
|   +-- SentinelAI-Technical-Handbook.pdf
|   +-- api-reference.md
|   +-- architecture.md
|   +-- backend-walkthrough.md
|   +-- build_handbook.py
|   +-- contrast-report.md
|   +-- database-schema.md
|   +-- design-system.md
|   +-- extending.md
|   +-- file-inventory.md
|   +-- file-walkthrough.md
|   +-- frontend-walkthrough.md
|   +-- git-workflow.md
|   +-- handover.md
|   +-- integration-guide.md
|   +-- launch-checklist.md
|   +-- learning-roadmap.md
|   +-- motion-system.md
|   +-- openapi.json
|   +-- project-handbook.md
|   +-- requirements.txt
|   +-- responsive-checks.json
|   +-- security-limitations.md
|   +-- setup.md
|   +-- team-interfaces.md
|   +-- technology-stack.md
|   +-- troubleshooting.md
|   +-- verification-report.md
+-- frontend/
|   +-- public/
|   |   +-- favicon.svg
|   +-- src/
|   |   +-- assets/
|   |   |   +-- logo-dark.svg
|   |   |   +-- logo-light.svg
|   |   +-- components/
|   |   |   +-- charts/
|   |   |   |   +-- TrafficChart.jsx
|   |   |   +-- motion/
|   |   |   |   +-- Reveal.jsx
|   |   |   +-- tables/
|   |   |   |   +-- DataTable.jsx
|   |   |   +-- ui/
|   |   |       +-- Common.jsx
|   |   +-- data/
|   |   |   +-- mock/
|   |   |       +-- fixtures.json
|   |   |       +-- index.js
|   |   +-- pages/
|   |   |   +-- AlertInvestigation.jsx
|   |   |   +-- HostMonitoring.jsx
|   |   |   +-- ModelPerformance.jsx
|   |   |   +-- NetworkActivity.jsx
|   |   |   +-- Overview.jsx
|   |   |   +-- PrivacyPolicy.jsx
|   |   |   +-- SecurityAlerts.jsx
|   |   |   +-- SystemStatus.jsx
|   |   |   +-- TermsAndConditions.jsx
|   |   +-- styles/
|   |   |   +-- motion.css
|   |   |   +-- tokens.css
|   |   +-- utils/
|   |   |   +-- format.js
|   |   +-- App.jsx
|   |   +-- index.css
|   |   +-- main.jsx
|   +-- index.html
|   +-- package-lock.json
|   +-- package.json
|   +-- vite.config.js
+-- ml/
|   +-- artifacts/
|   |   +-- .gitkeep
|   |   +-- README.md
|   +-- datasets/
|   |   +-- .gitkeep
|   |   +-- README.md
|   +-- notebooks/
|   |   +-- .gitkeep
|   |   +-- README.md
|   +-- README.md
+-- .gitignore
+-- CONTRIBUTING.md
+-- README.md
+-- THIRD_PARTY_NOTICES.md
```

Paths are relative to capstone. Generated dependencies, caches and build output are excluded. License texts and screenshots are assets rather than application modules.

## .gitignore

Configuration or asset supporting the application. Preserve references and format when editing.

Protects environments, builds, secrets, large artifacts and telemetry. It does not remove previously tracked content or history.

## backend/.env.example

Configuration or asset supporting the application. Preserve references and format when editing.

Placeholder-only optional DATABASE_URL and local CORS allowlist. Copy to untracked .env only when absent; never commit real credentials.

## backend/app/__init__.py

Configuration or asset supporting the application. Preserve references and format when editing.

## backend/app/api/__init__.py

Configuration or asset supporting the application. Preserve references and format when editing.

## backend/app/api/alerts.py

list_alerts and alert_detail call fixture service and serialize Envelope responses; detail may raise 404.

Important symbols: list_alerts, alert_detail.

Imports/dependencies: from fastapi import APIRouter; from app.schemas.contracts import Envelope, Alert; from app.services.fixtures import records, find_record, envelope.

## backend/app/api/dashboard.py

dashboard_summary returns typed fixture totals from the service.

Important symbols: dashboard_summary.

Imports/dependencies: from fastapi import APIRouter; from app.schemas.contracts import Envelope, Summary; from app.services.fixtures import summary.

## backend/app/api/detections.py

predict receives PredictionRequest and raises the required 501 message. It does not load or invoke a model.

Important symbols: predict.

Imports/dependencies: from fastapi import APIRouter, HTTPException; from app.schemas.contracts import PredictionRequest.

## backend/app/api/health.py

HealthResponse and health only report HTTP-handler reachability. Never imply database/model checks occurred.

Important symbols: HealthResponse, health.

Imports/dependencies: from fastapi import APIRouter; from pydantic import BaseModel; from typing import Literal.

## backend/app/api/hosts.py

list_hosts returns host fixtures; host_processes checks host existence then filters processes.

Important symbols: list_hosts, host_processes.

Imports/dependencies: from fastapi import APIRouter; from app.schemas.contracts import Envelope, Host, Process; from app.services.fixtures import FIXTURES, records, find_record, envelope.

## backend/app/api/network.py

network_flows returns typed flow fixtures. No telemetry capture or prediction occurs.

Important symbols: network_flows.

Imports/dependencies: from fastapi import APIRouter; from app.schemas.contracts import Envelope, Flow; from app.services.fixtures import records.

## backend/app/api/telemetry.py

submit_network and submit_host receive validated models and always raise 501. These are exact future ingestion integration points.

Important symbols: submit_network, submit_host.

Imports/dependencies: from fastapi import APIRouter, HTTPException; from app.schemas.contracts import NetworkTelemetry, HostTelemetry.

## backend/app/config.py

Reads DATABASE_URL and JSON CORS_ORIGINS through Pydantic Settings. Imports are side-effect free with respect to database connections.

Important symbols: Settings.

Imports/dependencies: from pydantic_settings import BaseSettings, SettingsConfigDict.

## backend/app/data/mock/fixtures.json

Deterministic synthetic hosts, processes, flows, alerts and metadata. Frontend and backend copies must stay equal and preserve referential integrity.

## backend/app/database.py

make_engine validates optional PostgreSQL configuration and returns an engine; make_session_factory returns a session factory. No current route calls either.

Important symbols: make_engine, make_session_factory.

Imports/dependencies: from sqlalchemy import create_engine; from sqlalchemy.orm import sessionmaker; from app.config import settings.

## backend/app/init_db.py

Explicit --confirm-development command creates missing tables from Base metadata and disposes the engine. It is not a migration tool.

Important symbols: main.

Imports/dependencies: import argparse; from app.database import make_engine; from app.models.entities import Base.

## backend/app/main.py

Creates FastAPI, configures CORS, registers seven routers under /api and handles unexpected exceptions with generic responses and local logs.

Important symbols: unexpected_error.

Imports/dependencies: from fastapi import FastAPI, Request; from fastapi.responses import JSONResponse; from fastapi.middleware.cors import CORSMiddleware; from app.config import settings; from app.api import health, dashboard, alerts, network, hosts, telemetry, detections; import logging.

## backend/app/models/__init__.py

Configuration or asset supporting the application. Preserve references and format when editing.

## backend/app/models/entities.py

Defines Base and six SQLAlchemy entities with foreign keys, nullable context, constraints and indexes. Schema changes need a migration for existing DBs.

Important symbols: Base, Host, Process, NetworkFlow, Detection, Correlation, Alert.

Imports/dependencies: from datetime import datetime; from sqlalchemy import String, Integer, Float, BigInteger, DateTime, ForeignKey, CheckConstraint, Index, JSON; from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship.

## backend/app/schemas/__init__.py

Configuration or asset supporting the application. Preserve references and format when editing.

## backend/app/schemas/contracts.py

Defines public Pydantic request/response contracts and finite-feature/process-host validation. It validates shape only, not ML or ingestion.

Important symbols: Contract, Metadata, Envelope, Host, Process, Flow, TimelineEvent, Contribution, Alert, Summary, NetworkTelemetry, HostTelemetry, PredictionRequest, validate_process_hosts, finite_features.

Imports/dependencies: from typing import Generic, Literal, TypeVar; from pydantic import BaseModel, ConfigDict, Field, AwareDatetime, IPvAnyAddress, field_validator, model_validator.

## backend/app/services/__init__.py

Configuration or asset supporting the application. Preserve references and format when editing.

## backend/app/services/fixtures.py

Loads packaged JSON once. envelope supplies source metadata, records returns a collection, find_record raises 404, summary derives counts.

Important symbols: envelope, records, find_record, summary.

Imports/dependencies: import json; from pathlib import Path; from fastapi import HTTPException.

## backend/requirements.txt

Configuration or asset supporting the application. Preserve references and format when editing.

Generated from the verified isolated Python environment with pip freeze. Includes runtime and lightweight test dependencies; install into a fresh virtual environment.

## backend/tests/test_contracts.py

Pytest tests HTTP contracts, validation, CORS, fixture integrity and PostgreSQL DDL compilation. No DB connection or model is required.

Important symbols: test_get_contracts, test_missing_entity, test_invalid_submission, test_valid_submissions_remain_unimplemented, test_validation_edges, test_cors_and_openapi, test_fixture_integrity, test_models_compile_for_postgresql.

Imports/dependencies: import json; from pathlib import Path; import pytest; from fastapi.testclient import TestClient; from sqlalchemy.orm import configure_mappers; from sqlalchemy.schema import CreateTable; from sqlalchemy.dialects import postgresql; from app.main import app; from app.services.fixtures import FIXTURES; from app.models.entities import Base.

## frontend/index.html

Configuration or asset supporting the application. Preserve references and format when editing.

Defines root, language, viewport, description, theme-color, title, favicon and main.jsx script. App updates the title by route.

## frontend/package-lock.json

Configuration or asset supporting the application. Preserve references and format when editing.

Generated by npm, never hand-authored. npm ci uses exact resolutions; update it with package tooling alongside package.json.

## frontend/package.json

Configuration or asset supporting the application. Preserve references and format when editing.

Scripts: dev starts Vite loopback; build emits dist; preview serves a built bundle. Dependencies are imported by src modules, devDependencies by tooling.

## frontend/public/favicon.svg

Configuration or asset supporting the application. Preserve references and format when editing.

Vector brand asset. Preserve viewBox and contrast. favicon.svg is linked from index.html; logo variants are available for documentation/export.

## frontend/src/App.jsx

Owns routes, navigation groups, page titles, focus and theme/motion preferences. Its ordinary state flows down as props; changing paths requires updating links and direct-route checks.

Important symbols: navigation, readPreference, App, location, reduced, query, update, current.

Imports/dependencies: react; react-router-dom; lucide-react; ./pages/Overview; ./pages/NetworkActivity; ./pages/HostMonitoring; ./pages/SecurityAlerts; ./pages/AlertInvestigation; ./pages/ModelPerformance; ./pages/SystemStatus; ./pages/PrivacyPolicy; ./pages/TermsAndConditions; ./components/ui/Common.

## frontend/src/assets/logo-dark.svg

Configuration or asset supporting the application. Preserve references and format when editing.

Vector brand asset. Preserve viewBox and contrast. favicon.svg is linked from index.html; logo variants are available for documentation/export.

## frontend/src/assets/logo-light.svg

Configuration or asset supporting the application. Preserve references and format when editing.

Vector brand asset. Preserve viewBox and contrast. favicon.svg is linked from index.html; logo variants are available for documentation/export.

## frontend/src/components/charts/TrafficChart.jsx

Consumes deterministic traffic bins and reduced prop. Renders themed Recharts area plot with bytes units. It must never invent changing measurements.

Important symbols: TrafficChart.

Imports/dependencies: recharts; ../../data/mock.

## frontend/src/components/motion/Reveal.jsx

Uses useRef, useState and IntersectionObserver; adds a class once when visible and disconnects. Content remains visible without animation.

Important symbols: Reveal, ref, observer.

Imports/dependencies: react.

## frontend/src/components/tables/DataTable.jsx

Receives rows, columns, label and pageSize. Copies and sorts rows, clamps page and renders accessible headers and pagination. Empty input returns EmptyState.

Important symbols: DataTable, sorted, av, pages, current, changeSort.

Imports/dependencies: react; lucide-react; ../ui/Common.

## frontend/src/components/ui/Common.jsx

Exports PageHeader, Badge, EmptyState, DataState, SearchBox, Metric and FieldList. Inputs are props; outputs are accessible JSX. Keep status semantics and null rendering consistent.

Important symbols: PageHeader, Badge, EmptyState, DataState, SearchBox, Metric, FieldList.

Imports/dependencies: lucide-react.

## frontend/src/data/mock/fixtures.json

Deterministic synthetic hosts, processes, flows, alerts and metadata. Frontend and backend copies must stay equal and preserve referential integrity.

## frontend/src/data/mock/index.js

Fixture entry point; exports arrays, derived summary and traffic bins, null evaluation, and static system readiness. Future API integration replaces consumers manually.

Important symbols: summary, traffic, rows, evaluation, system.

Imports/dependencies: ./fixtures.json.

## frontend/src/index.css

Owns layout, table overflow, typography, component styling and responsive breakpoints. Change with screenshots at all five widths.

## frontend/src/main.jsx

Mounts React in the root element, wraps BrowserRouter and imports local font/CSS assets. A missing root or import stops the application.

Imports/dependencies: react; react-dom/client; react-router-dom; ./App.

## frontend/src/pages/AlertInvestigation.jsx

Reads alertId from router parameters; joins local flow/host/process references; renders null-aware evidence and authored timeline. Unknown IDs show a recoverable state.

Important symbols: AlertInvestigation, alert, flow.

Imports/dependencies: react-router-dom; ../data/mock; ../components/ui/Common; ../components/motion/Reveal; ../utils/format.

## frontend/src/pages/HostMonitoring.jsx

Stores selected host ID and derives its processes and associated flow disclosures. Changing IDs can break selection and joins.

Important symbols: HostMonitoring, host, rows.

Imports/dependencies: react; ../data/mock; ../components/ui/Common; ../components/tables/DataTable; ../utils/format.

## frontend/src/pages/ModelPerformance.jsx

Consumes the all-null evaluation contract. Shows unavailable metrics, provenance and matrix state until genuine results are integrated.

Important symbols: ModelPerformance.

Imports/dependencies: ../data/mock; ../components/ui/Common.

## frontend/src/pages/NetworkActivity.jsx

Filters flow fixtures by search, protocol and status before passing rows and columns to DataTable. Preserve numeric fields for sorting.

Important symbols: NetworkActivity, rows, columns.

Imports/dependencies: react; ../data/mock; ../components/ui/Common; ../components/tables/DataTable; ../utils/format.

## frontend/src/pages/Overview.jsx

Consumes summary, traffic, alerts and hosts. Composes metrics, lazy chart, severity counts and recent alert links; counts must stay derived from records.

Important symbols: TrafficChart, Overview, count.

Imports/dependencies: react-router-dom; ../data/mock; ../components/ui/Common; react; ../components/motion/Reveal; ../utils/format.

## frontend/src/pages/PrivacyPolicy.jsx

Draft current/planned processing disclosure. Modify only to match actual behavior and reviewed legal decisions.

Important symbols: PrivacyPolicy.

Imports/dependencies: ../components/ui/Common.

## frontend/src/pages/SecurityAlerts.jsx

Filters alert fixtures and resolves host display names. Links IDs into investigation routes. Null predicted classes remain unavailable.

Important symbols: SecurityAlerts, rows, columns.

Imports/dependencies: react; react-router-dom; ../data/mock; ../components/ui/Common; ../components/tables/DataTable; ../utils/format.

## frontend/src/pages/SystemStatus.jsx

Receives preference state/setters from App and renders static integration readiness. It performs no health requests.

Important symbols: SystemStatus.

Imports/dependencies: react-router-dom; ../data/mock; ../components/ui/Common.

## frontend/src/pages/TermsAndConditions.jsx

Draft authorized-use and experimental limitations. Operator/legal decisions remain unresolved.

Important symbols: TermsAndConditions.

Imports/dependencies: ../components/ui/Common.

## frontend/src/styles/motion.css

Central durations, easing, page/reveal/timeline/keyframes and reduced-motion overrides. It must remain independent of business logic.

## frontend/src/styles/tokens.css

Single source for both theme palettes, type families, radius and spacing base. Recheck contrast after edits.

## frontend/src/utils/format.js

Exports utc, number and severities. utc expects a valid timestamp; changes affect table presentation and distribution labels.

Important symbols: utc, number, severities.

## frontend/vite.config.js

Configuration or asset supporting the application. Preserve references and format when editing.

Imports/dependencies: vite; @vitejs/plugin-react; @tailwindcss/vite.

React and Tailwind Vite plugins compile JSX and CSS. strictPort avoids silently changing the origin. No proxy or backend integration is configured.

## Documentation and collaboration files

- .github/pull_request_template.md: Summary; keep synchronized with the implementation and verification evidence.
- CONTRIBUTING.md: Contributing to capstone; keep synchronized with the implementation and verification evidence.
- docs/api-reference.md: API reference; keep synchronized with the implementation and verification evidence.
- docs/architecture.md: Architecture; keep synchronized with the implementation and verification evidence.
- docs/contrast-report.md: Token contrast measurements; keep synchronized with the implementation and verification evidence.
- docs/database-schema.md: Database schema; keep synchronized with the implementation and verification evidence.
- docs/design-system.md: Design system; keep synchronized with the implementation and verification evidence.
- docs/extending.md: Extending SentinelAI; keep synchronized with the implementation and verification evidence.
- docs/git-workflow.md: Git and GitHub workflow; keep synchronized with the implementation and verification evidence.
- docs/integration-guide.md: Manual integration guide; keep synchronized with the implementation and verification evidence.
- docs/launch-checklist.md: Public launch gate; keep synchronized with the implementation and verification evidence.
- docs/motion-system.md: Motion system; keep synchronized with the implementation and verification evidence.
- docs/setup.md: Installation and startup; keep synchronized with the implementation and verification evidence.
- docs/team-interfaces.md: Proposed team interfaces; keep synchronized with the implementation and verification evidence.
- docs/troubleshooting.md: Testing and troubleshooting; keep synchronized with the implementation and verification evidence.
- ml/artifacts/README.md: Artifacts; keep synchronized with the implementation and verification evidence.
- ml/datasets/README.md: Datasets; keep synchronized with the implementation and verification evidence.
- ml/notebooks/README.md: Notebooks; keep synchronized with the implementation and verification evidence.
- ml/README.md: Manual ML workspace; keep synchronized with the implementation and verification evidence.
- THIRD_PARTY_NOTICES.md: Third-party notices; keep synchronized with the implementation and verification evidence.

All __init__.py files mark Python packages and contain no business logic. ml/.gitkeep files preserve intentionally empty learning directories. docs/licenses preserves dependency legal text. docs/screenshots contains actual local browser captures. docs/openapi.json is generated from app.openapi, and docs/responsive-checks.json records observed browser widths and route headings.

## Documentation build and evidence

- docs/build_handbook.py: main reads project-handbook.md and writes the PDF beside it. parse_markdown translates headings, paragraphs, code, tables and image references into ReportLab flowables. Handbook.afterFlowable registers chapter bookmarks/TOC entries; page_chrome draws headers and page numbers; architecture_drawing creates the current-architecture diagram. Inputs are Markdown and relative screenshot paths, output is a PDF. Change styles to adjust typography and rerender all pages; malformed table rows or missing screenshots can stop generation.
- docs/requirements.txt: pins ReportLab for a separate documentation environment. It is not an application dependency and contains no ML package.
- docs/file-inventory.md: complete source and asset listing, excluding generated environments/builds. Update after adding/removing files.
- docs/pdf-verification.md: final page-count, extraction and visual QA evidence. Do not claim checks without rerendering after edits.
- docs/technology-stack.md: installed direct dependency versions, purpose, alternatives and official links. Update from actual manifests/environment.
- docs/contrast-report.md: computed text/background ratios for both themes, with explicit scope limitations.
- docs/responsive-checks.json: 90 observed route/width/theme cases. It records DOM overflow and heading presence, not screenshots or full accessibility certification.
- docs/screenshots: actual synthetic UI captures. Do not substitute generated mockups for verification evidence.

# Chapter 6. Frontend walkthrough

React components are functions returning JSX. Props pass data from parents; state stores local interaction choices. main.jsx mounts App inside BrowserRouter. App retains the shell while Routes selects a page. The pathname keys only the content region, so navigation does not replay the shell. Each route updates document.title and focuses main content.

NetworkActivity keeps search, protocol and status in useState. It filters the imported flows array and supplies columns and rows to DataTable. DataTable sorts a copied array, clamps page state and slices six records. Search/filter changes remount the table via its key so pagination resets. SecurityAlerts follows the same pattern; links use /alerts/:alertId. HostMonitoring stores one host ID and derives its process list. AlertInvestigation handles missing IDs and nullable references explicitly.

The mock entry module computes summary counts from records and sums byte_count into six ten-minute UTC bins. The chart uses a zero-based bytes axis and linear connections between bins; its displayed data is a fixed fixture window. ModelPerformance reads null evaluation values and does not fabricate scores. SystemStatus renders readiness, not health measurements. All nine pages retain the global Demo data label.

Theme and reduced-motion preferences are read/written in App, with an honest session-only notice if storage fails. The effective reduced flag is local preference OR OS preference. CSS variables control both themes. Sidebar width changes at desktop and becomes an icon rail on smaller screens; table containers scroll horizontally without expanding the page.

DataState provides future loading/error/empty UI. It does not initiate requests. The chart's lazy loading has a real Suspense loading state. No frontend API client exists. Member 3 replaces imports and manages asynchronous state later, following the integration map.

Actual local screenshots:

![Desktop Overview, Obsidian, synthetic fixtures](screenshots/overview-dark.jpg)

![Alert investigation, synthetic evidence and unavailable model output](screenshots/investigation-dark.jpg)

# Chapter 7. Graphic design handbook

SentinelAI uses editorial alignment, restrained contrast and a consistent four-point spacing base. The observation mark consists of two offset corner frames and a diagonal sight line. It is original and does not use shields or AI motifs. The favicon has a dark backing for browser-tab contrast; the two logo SVG variants support neutral light and dark contexts.

Color provenance: IBM Design Language directly lists Gray 100 #161616, Gray 90 #262626, Gray 80 #393939, Gray 70 #525252, Gray 10 #F4F4F4, Gray 30 #C6C6C6, Gray 40 #A8A8A8, Blue 30 #A6C8FF and Blue 20 #D0E2FF. Those values form the Obsidian canvas, surfaces, boundaries, text and sparse interaction accent. IBM's source is https://www.ibm.com/design/language/color/. This is a palette adaptation, not IBM branding or endorsement.

Porcelain values come from the project brief: #F7F3F2 canvas, #FFFFFF surface, #E5E0DF raised surface, #171414 text, #565151 supporting text and #002D9C accent. The border is darkened from #CAC5C4 to #8E8988 and muted text from #726E6E to #666262 for clearer controls and small metadata. Semantic values in tokens.css are SentinelAI adaptations. Critical is red, High copper, Medium amber, Low blue, Healthy green and Unknown neutral. Every severity also has a textual name. Color never establishes that an attack occurred.

Read colors in context, consistent with Albers's emphasis on relationships: https://www.albersfoundation.org/alberses/teaching/interaction-of-color. Grid alignment draws conceptual inspiration from Josef Muller-Brockmann's book, verified through its publisher: https://niggli.ch/en/products/rastersysteme-fur-die-visuelle-gestaltung. Neither book is the source of custom hex values. Pentagram's portfolio at https://www.pentagram.com/ informed attention to identity and composition, not copied assets.

IBM Plex Sans 400/500/600 supports UI hierarchy; IBM Plex Mono 400 is reserved for identifiers. Fontsource packages bundle fonts locally. Font licenses are preserved in THIRD_PARTY_NOTICES.md and docs/licenses. Use 4, 8, 12, 16, 24, 32 and 48px spacing; 4-6px radii; thin dividers; minimal shadow. The overview's large plot and narrow severity distribution create intentional asymmetry. Investigation separates evidence from chronology.

Change themes in frontend/src/styles/tokens.css, not individual components. Tailwind maps canvas, surface, content and accent to the same variables. index.css owns responsive layout and component classes. Chart strokes and tooltip surfaces read CSS variables. To add a semantic category, update token values, Badge mapping, fixture enums, API schemas and DB constraints together. Verify text contrast against every actual surface and test keyboard focus. The contrast report records measured token pairs; it is not a complete WCAG conformance audit.

Avoid promotional copy, real-world detection claims, default framework logos, gradients, glowing decoration and fabricated metrics. All monitoring fixtures have a persistent Demo data label. Privacy and Terms are draft pages, not claims of legal compliance.

# Chapter 8. Motion design handbook

Carbon distinguishes productive feedback from expressive moments: https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview. SentinelAI adapts that principle with its own timings. W3C reduced-motion guidance is https://www.w3.org/WAI/WCAG22/Techniques/css/C39.

The implementation uses no additional animation library. motion.css defines 180ms control feedback, 280ms sidebar resizing, 260ms page entrance and 480ms section entrance with cubic-bezier(.2,.8,.2,1). These are project choices, not quoted Carbon presets. Page content moves 4px and fades from 0.8 opacity; the shell does not remount. The page key in App.jsx changes with the pathname.

Reveal.jsx observes each section at a 0.1 visibility threshold. It adds is-visible once, then disconnects its IntersectionObserver. Content is never hidden before observation. The cleanup disconnects on unmount. Its 8px entrance is appropriate for lower Overview sections and investigation evidence. Timeline items use the same entrance with 45ms stagger based on --order. Critical values are present immediately.

TrafficChart.jsx uses Recharts' 600ms initial area animation when reduced is false. Values come from ten-minute sums of byte_count, never random data or live polling. No count-up numbers are used. The scroll-rule below recent alerts uses CSS view-timeline when supported, scaling a nonessential divider from 0.7 to 1. Unsupported browsers display the static rule. No scroll listener, pinning or scroll hijacking is involved.

App.jsx reads matchMedia and combines the OS preference with the stored local preference using logical OR. HTML data-reduced disables CSS animation and transitions; the effective value also disables Recharts animation. An OS request cannot be overridden to allow more movement. Preference write failures produce a visible session-only notice.

To extend motion: add the page normally first; import Reveal around one noncritical section; verify it remains visible with CSS animation disabled; reuse --motion-reveal rather than introducing another duration; test keyboard navigation and reduced motion; avoid wrapping tables row by row. To disable one effect, remove its Reveal wrapper or animation class. To globally shorten feedback, edit the token once. Check actual laptop performance before adding effects.

# Chapter 9. Backend walkthrough

From backend, Uvicorn imports app.main:app. main.py constructs FastAPI, adds explicit-origin CORS and registers health/dashboard/alerts/network/hosts/telemetry/detections routers under /api. Settings reads optional environment values. No database connection is opened by app startup.

Trace GET /api/alerts/ALT-0001: routing binds alert_id; api/alerts.py alert_detail calls services/fixtures.py find_record; the service scans the local alert collection and raises HTTPException(404) when absent; envelope attaches synthetic metadata; Pydantic validates Envelope[Alert] and FastAPI serializes JSON. This is a fixture read, not a DB query.

Trace POST /api/detections/predict: request JSON is parsed and validated as PredictionRequest; empty/malformed features or unknown fields produce 422 before predict executes; valid input reaches predict and receives the specified 501 detail. Nothing is classified, loaded or saved. Telemetry routes follow the same validate-then-501 boundary.

Unexpected exceptions are logged locally and return a generic 500. Future logging should avoid sensitive telemetry and redact secrets. CORS is a browser origin policy, not protection against arbitrary HTTP clients. The server is deliberately bound to 127.0.0.1.

Database.make_engine requires an explicitly configured PostgreSQL URL, and make_session_factory constructs sessions for future services. init_db creates missing tables only when deliberately invoked. SQLAlchemy relationships do not perform correlation. The real telemetry-to-detection-to-alert persistence flow is a manual future task.

# Chapter 10. Complete API reference

Base URL: http://127.0.0.1:8000. Swagger: /docs. Machine-readable contract: /openapi.json and docs/openapi.json. All GET fixture responses except health use {metadata,data}; metadata.source is synthetic-development-fixtures, live is false, and snapshot_at is an aware UTC timestamp. There is no authentication, server pagination, filter query support or data mutation. Keep the API local.

HTTP GET reads data; POST submits a contract. JSON objects use named fields and arrays use ordered elements. 200 means successful response, 404 unknown entity/path, 422 validation failure, 500 unexpected internal error, and 501 intentionally unimplemented behavior. A 501 response means no telemetry was stored or processed. CORS permits only configured local browser origins and is not an authentication mechanism.

## GET /api/health

Purpose: Health. Function: health.

Parameters: none. No supported query parameters.

Documented response codes: 200. Unexpected server exceptions return 500 with a generic detail and local logging.

Example response:
```json
{
  "status": "ok",
  "checked": "http-handler",
  "database": "not-checked",
  "model": "not-integrated"
}
```

Current: HTTP handler only for health, otherwise local fixture service. Future: replace fixture services with reviewed database-backed serialization, retaining explicit provenance and nullability. Test in Swagger with the example ID, then an unknown ID for detail/process routes.

## GET /api/dashboard/summary

Purpose: Dashboard Summary. Function: dashboard_summary.

Parameters: none. No supported query parameters.

Documented response codes: 200. Unexpected server exceptions return 500 with a generic detail and local logging.

Example response:
```json
{
  "metadata": {
    "source": "synthetic-development-fixtures",
    "snapshot_at": "2026-11-30T09:55:00Z",
    "live": false
  },
  "data": {
    "hosts": 4,
    "flows": 24,
    "alerts": 8,
    "severity_counts": {
      "Critical": 1,
      "High": 2,
      "Medium": 3,
      "Low": 2
    }
  }
}
```

Current: HTTP handler only for health, otherwise local fixture service. Future: replace fixture services with reviewed database-backed serialization, retaining explicit provenance and nullability. Test in Swagger with the example ID, then an unknown ID for detail/process routes.

## GET /api/alerts

Purpose: List Alerts. Function: list_alerts.

Parameters: none. No supported query parameters.

Documented response codes: 200. Unexpected server exceptions return 500 with a generic detail and local logging.

The following example contains the first record only; the real list includes all fixture records.

Example response:
```json
{
  "metadata": {
    "source": "synthetic-development-fixtures",
    "snapshot_at": "2026-11-30T09:55:00Z",
    "live": false
  },
  "data": [
    {
      "id": "ALT-0001",
      "title": "Unusual outbound session",
      "severity": "Critical",
      "flow_id": "flow-024",
      "host_id": "host-04",
      "process_id": "proc-04",
      "source_ip": "10.20.0.14",
      "detected_at": "2026-11-30T09:49:00Z",
      "created_at": "2026-11-30T09:49:05Z",
      "predicted_class": null,
      "model_confidence": null,
      "correlation_confidence": null,
      "status": "Open",
      "explanation": null,
      "timeline": [
        {
          "label": "Network observation fixture",
          "timestamp": "2026-11-30T09:49:00Z"
        },
        {
          "label": "Alert fixture created",
          "timestamp": "2026-11-30T09:49:05Z"
        }
      ]
    }
  ]
}
```

Current: HTTP handler only for health, otherwise local fixture service. Future: replace fixture services with reviewed database-backed serialization, retaining explicit provenance and nullability. Test in Swagger with the example ID, then an unknown ID for detail/process routes.

## GET /api/alerts/{alert_id}

Purpose: Alert Detail. Function: alert_detail.

Parameters: alert_id (path, required=True). No supported query parameters.

Documented response codes: 200, 404, 422. Unexpected server exceptions return 500 with a generic detail and local logging.

Example response:
```json
{
  "metadata": {
    "source": "synthetic-development-fixtures",
    "snapshot_at": "2026-11-30T09:55:00Z",
    "live": false
  },
  "data": {
    "id": "ALT-0001",
    "title": "Unusual outbound session",
    "severity": "Critical",
    "flow_id": "flow-024",
    "host_id": "host-04",
    "process_id": "proc-04",
    "source_ip": "10.20.0.14",
    "detected_at": "2026-11-30T09:49:00Z",
    "created_at": "2026-11-30T09:49:05Z",
    "predicted_class": null,
    "model_confidence": null,
    "correlation_confidence": null,
    "status": "Open",
    "explanation": null,
    "timeline": [
      {
        "label": "Network observation fixture",
        "timestamp": "2026-11-30T09:49:00Z"
      },
      {
        "label": "Alert fixture created",
        "timestamp": "2026-11-30T09:49:05Z"
      }
    ]
  }
}
```

Current: HTTP handler only for health, otherwise local fixture service. Future: replace fixture services with reviewed database-backed serialization, retaining explicit provenance and nullability. Test in Swagger with the example ID, then an unknown ID for detail/process routes.

## GET /api/network/flows

Purpose: Network Flows. Function: network_flows.

Parameters: none. No supported query parameters.

Documented response codes: 200. Unexpected server exceptions return 500 with a generic detail and local logging.

The following example contains the first record only; the real list includes all fixture records.

Example response:
```json
{
  "metadata": {
    "source": "synthetic-development-fixtures",
    "snapshot_at": "2026-11-30T09:55:00Z",
    "live": false
  },
  "data": [
    {
      "id": "flow-001",
      "host_id": "host-01",
      "process_id": "proc-01",
      "source_ip": "10.20.0.11",
      "destination_ip": "192.0.2.21",
      "source_port": 51001,
      "destination_port": 53,
      "protocol": "UDP",
      "duration_ms": 157.0,
      "packet_count": 24,
      "byte_count": 15360,
      "status": "Unreviewed",
      "observed_at": "2026-11-30T09:03:00Z"
    }
  ]
}
```

Current: HTTP handler only for health, otherwise local fixture service. Future: replace fixture services with reviewed database-backed serialization, retaining explicit provenance and nullability. Test in Swagger with the example ID, then an unknown ID for detail/process routes.

## GET /api/hosts

Purpose: List Hosts. Function: list_hosts.

Parameters: none. No supported query parameters.

Documented response codes: 200. Unexpected server exceptions return 500 with a generic detail and local logging.

The following example contains the first record only; the real list includes all fixture records.

Example response:
```json
{
  "metadata": {
    "source": "synthetic-development-fixtures",
    "snapshot_at": "2026-11-30T09:55:00Z",
    "live": false
  },
  "data": [
    {
      "id": "host-01",
      "hostname": "atlas-workstation",
      "os": "Windows 11",
      "ip": "10.20.0.11",
      "cpu_percent": 24.0,
      "memory_percent": 48.0,
      "status": "Demo",
      "last_observed": "2026-11-30T09:55:00Z"
    }
  ]
}
```

Current: HTTP handler only for health, otherwise local fixture service. Future: replace fixture services with reviewed database-backed serialization, retaining explicit provenance and nullability. Test in Swagger with the example ID, then an unknown ID for detail/process routes.

## GET /api/hosts/{host_id}/processes

Purpose: Host Processes. Function: host_processes.

Parameters: host_id (path, required=True). No supported query parameters.

Documented response codes: 200, 404, 422. Unexpected server exceptions return 500 with a generic detail and local logging.

The following example contains the first record only; the real list includes all fixture records.

Example response:
```json
{
  "metadata": {
    "source": "synthetic-development-fixtures",
    "snapshot_at": "2026-11-30T09:55:00Z",
    "live": false
  },
  "data": [
    {
      "id": "proc-01",
      "host_id": "host-01",
      "name": "browser.exe",
      "pid": 1201,
      "executable_path": "C:/Program Files/Demo/browser.exe",
      "started_at": "2026-11-30T08:00:00Z"
    }
  ]
}
```

Current: HTTP handler only for health, otherwise local fixture service. Future: replace fixture services with reviewed database-backed serialization, retaining explicit provenance and nullability. Test in Swagger with the example ID, then an unknown ID for detail/process routes.

## POST /api/telemetry/network

Purpose: Submit Network. Function: submit_network.

Parameters: none. No supported query parameters.

Documented response codes: 501, 422. Unexpected server exceptions return 500 with a generic detail and local logging.

Valid request example:
```json
{
  "host_id": "host-01",
  "process_id": "proc-01",
  "source_ip": "10.20.0.11",
  "destination_ip": "192.0.2.21",
  "source_port": 51001,
  "destination_port": 53,
  "protocol": "UDP",
  "duration_ms": 157,
  "packet_count": 24,
  "byte_count": 15360,
  "observed_at": "2026-11-30T09:03:00Z",
  "collector_id": "collector-demo"
}
```

Actual response:
```json
{
  "detail": "Network telemetry ingestion has not been integrated. Nothing was stored."
}
```

Current: validation then 501. Future: Member 3 implements the reserved service; see integration-guide.md. Test this body in Swagger for 501, then {} for 422. No example is a prediction algorithm or a feature-engineering implementation.

## POST /api/telemetry/host

Purpose: Submit Host. Function: submit_host.

Parameters: none. No supported query parameters.

Documented response codes: 501, 422. Unexpected server exceptions return 500 with a generic detail and local logging.

Valid request example:
```json
{
  "collector_id": "collector-demo",
  "observed_at": "2026-11-30T09:55:00Z",
  "host": {
    "id": "host-01",
    "hostname": "atlas-workstation",
    "os": "Windows 11",
    "cpu_percent": 24,
    "memory_percent": 48,
    "status": "Demo",
    "last_observed": "2026-11-30T09:55:00Z",
    "ip": "10.20.0.11"
  },
  "processes": [
    {
      "id": "proc-01",
      "host_id": "host-01",
      "name": "browser.exe",
      "pid": 1201,
      "executable_path": "C:/Program Files/Demo/browser.exe",
      "started_at": "2026-11-30T08:00:00Z"
    }
  ]
}
```

Actual response:
```json
{
  "detail": "Host telemetry ingestion has not been integrated. Nothing was stored."
}
```

Current: validation then 501. Future: Member 3 implements the reserved service; see integration-guide.md. Test this body in Swagger for 501, then {} for 422. No example is a prediction algorithm or a feature-engineering implementation.

## POST /api/detections/predict

Purpose: Predict. Function: predict.

Parameters: none. No supported query parameters.

Documented response codes: 501, 422. Unexpected server exceptions return 500 with a generic detail and local logging.

Valid request example:
```json
{
  "feature_schema_version": "contract-proposal-1",
  "features": {
    "packet_count": 24
  }
}
```

Actual response:
```json
{
  "detail": "Machine learning prediction service has not been integrated."
}
```

Current: validation then 501. Future: Member 3 implements the reserved service; see integration-guide.md. Test this body in Swagger for 501, then {} for 422. No example is a prediction algorithm or a feature-engineering implementation.

## Schema field reference

Full constraints and nested $ref definitions are in docs/openapi.json. Pydantic rejects extra fields on Contract-derived models. AwareDatetime requires a timezone; fixture timestamps use Z. IP fields support IPv4 and IPv6.

### Alert

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| id | string | True | See schema |
| title | string | True | See schema |
| severity | string | True | {"enum": ["Critical", "High", "Medium", "Low"]} |
| flow_id | string | True | See schema |
| host_id | [{"type": "string"}, {"type": "null"}] | True | See schema |
| process_id | [{"type": "string"}, {"type": "null"}] | True | See schema |
| source_ip | string | True | {"format": "ipvanyaddress"} |
| detected_at | string | True | {"format": "date-time"} |
| created_at | string | True | {"format": "date-time"} |
| predicted_class | [{"type": "string"}, {"type": "null"}] | True | See schema |
| model_confidence | [{"type": "number", "maximum": 1.0, "minimum": 0.0}, {"type": "null"}] | True | See schema |
| correlation_confidence | [{"type": "number", "maximum": 1.0, "minimum": 0.0}, {"type": "null"}] | True | See schema |
| status | string | True | {"enum": ["Open", "Investigating", "Resolved"]} |
| explanation | [{"items": {"$ref": "#/components/schemas/Contribution"}, "type": "array"}, {"type": "null"}] | True | See schema |
| timeline | array of {"$ref": "#/components/schemas/TimelineEvent"} | True | See schema |

### Contribution

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| feature | string | True | See schema |
| value | number | True | See schema |
| contribution | number | True | See schema |

### Envelope_Alert_

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| metadata | #/components/schemas/Metadata | True | See schema |
| data | #/components/schemas/Alert | True | See schema |

### Envelope_Summary_

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| metadata | #/components/schemas/Metadata | True | See schema |
| data | #/components/schemas/Summary | True | See schema |

### Envelope_list_Alert__

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| metadata | #/components/schemas/Metadata | True | See schema |
| data | array of {"$ref": "#/components/schemas/Alert"} | True | See schema |

### Envelope_list_Flow__

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| metadata | #/components/schemas/Metadata | True | See schema |
| data | array of {"$ref": "#/components/schemas/Flow"} | True | See schema |

### Envelope_list_Host__

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| metadata | #/components/schemas/Metadata | True | See schema |
| data | array of {"$ref": "#/components/schemas/Host"} | True | See schema |

### Envelope_list_Process__

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| metadata | #/components/schemas/Metadata | True | See schema |
| data | array of {"$ref": "#/components/schemas/Process"} | True | See schema |

### Flow

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| id | string | True | See schema |
| host_id | [{"type": "string"}, {"type": "null"}] | False | See schema |
| process_id | [{"type": "string"}, {"type": "null"}] | False | See schema |
| source_ip | string | True | {"format": "ipvanyaddress"} |
| destination_ip | string | True | {"format": "ipvanyaddress"} |
| source_port | integer | True | {"maximum": 65535.0, "minimum": 0.0} |
| destination_port | integer | True | {"maximum": 65535.0, "minimum": 0.0} |
| protocol | string | True | {"enum": ["TCP", "UDP", "ICMP"]} |
| duration_ms | number | True | {"minimum": 0.0} |
| packet_count | integer | True | {"minimum": 0.0} |
| byte_count | integer | True | {"minimum": 0.0} |
| status | string | True | See schema |
| observed_at | string | True | {"format": "date-time"} |

### HTTPValidationError

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| detail | array of {"$ref": "#/components/schemas/ValidationError"} | False | See schema |

### HealthResponse

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| status | string | False | {"const": "ok"} |
| checked | string | False | {"const": "http-handler"} |
| database | string | False | {"const": "not-checked"} |
| model | string | False | {"const": "not-integrated"} |

### Host

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| id | string | True | See schema |
| hostname | string | True | See schema |
| os | string | True | See schema |
| ip | string | True | {"format": "ipvanyaddress"} |
| cpu_percent | number | True | {"maximum": 100.0, "minimum": 0.0} |
| memory_percent | number | True | {"maximum": 100.0, "minimum": 0.0} |
| status | string | True | See schema |
| last_observed | string | True | {"format": "date-time"} |

### HostTelemetry

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| collector_id | string | True | {"maxLength": 100, "minLength": 1} |
| observed_at | string | True | {"format": "date-time"} |
| host | #/components/schemas/Host | True | See schema |
| processes | array of {"$ref": "#/components/schemas/Process"} | True | {"maxItems": 1000} |

### Metadata

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| source | string | True | {"const": "synthetic-development-fixtures"} |
| snapshot_at | string | True | {"format": "date-time"} |
| live | boolean | False | {"const": false} |

### NetworkTelemetry

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| collector_id | string | True | {"maxLength": 100, "minLength": 1} |
| observed_at | string | True | {"format": "date-time"} |
| source_ip | string | True | {"format": "ipvanyaddress"} |
| destination_ip | string | True | {"format": "ipvanyaddress"} |
| source_port | integer | True | {"maximum": 65535.0, "minimum": 0.0} |
| destination_port | integer | True | {"maximum": 65535.0, "minimum": 0.0} |
| protocol | string | True | {"enum": ["TCP", "UDP", "ICMP"]} |
| duration_ms | number | True | {"minimum": 0.0} |
| packet_count | integer | True | {"minimum": 0.0} |
| byte_count | integer | True | {"minimum": 0.0} |
| host_id | [{"type": "string"}, {"type": "null"}] | False | See schema |
| process_id | [{"type": "string"}, {"type": "null"}] | False | See schema |

### PredictionRequest

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| feature_schema_version | string | True | {"maxLength": 50, "minLength": 1} |
| features | object | True | See schema |

### Process

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| id | string | True | See schema |
| host_id | string | True | See schema |
| name | string | True | See schema |
| pid | integer | True | {"minimum": 0.0} |
| executable_path | string | True | See schema |
| started_at | string | True | {"format": "date-time"} |

### Summary

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| hosts | integer | True | See schema |
| flows | integer | True | See schema |
| alerts | integer | True | See schema |
| severity_counts | object | True | See schema |

### TimelineEvent

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| label | string | True | See schema |
| timestamp | string | True | {"format": "date-time"} |

### ValidationError

| Field | JSON type or reference | Required | Validation |
| --- | --- | --- | --- |
| loc | array of {"anyOf": [{"type": "string"}, {"type": "integer"}]} | True | See schema |
| msg | string | True | See schema |
| type | string | True | See schema |
| input | [] | False | See schema |
| ctx | object | False | See schema |

## Future routes

Model evaluation and measured integration status need separate agreed response contracts. They are not implemented. Health only checks that its handler executed and explicitly reports database not-checked and model not-integrated.

# Chapter 11. Database documentation

SQLAlchemy definitions live in backend/app/models/entities.py. PostgreSQL connectivity uses database.make_engine; no engine is created at API startup. Mock services never open a DB session. Tables are initialized explicitly using app.init_db --confirm-development. PostgreSQL connectivity and initialization were not tested because no server/credentials were configured.

```text
hosts 1 ---- * processes
hosts 0..1 ---- * network_flows
processes 0..1 ---- * network_flows
network_flows 1 ---- * detections
network_flows 1 ---- * correlations
hosts/processes 0..1 ---- * correlations
detections 1 ---- * alerts
correlations 0..1 ---- * alerts
```

These relationships describe storage, not a correlation algorithm. Nullable references permit unknown context. A process's PID is not globally unique: the composite host_id/pid/started_at index distinguishes lifetimes. UUID-like strings may be adopted later, but the scaffold uses explicit string IDs. Foreign keys use conservative default behavior; deletion cascades are not configured. Services must enforce cross-reference coherence when both a host and process are supplied.

Timestamps use DateTime(timezone=True), which compiles to PostgreSQL timezone-aware columns. Future application writes must normalize aware timestamps to UTC. JSON explanation storage is a nullable proposed document; its detailed schema/version must be agreed before real SHAP integration.

## hosts

| Column | SQL type | Nullable | Key/reference |
| --- | --- | --- | --- |
| id | VARCHAR(100) | False | Primary key |
| hostname | VARCHAR(255) | False | None |
| os | VARCHAR(100) | False | None |
| ip | VARCHAR(45) | True | None |
| cpu_percent | FLOAT | True | None |
| memory_percent | FLOAT | True | None |
| status | VARCHAR(30) | False | None |
| last_observed | DATETIME | False | None |

Constraints: memory_percent BETWEEN 0 AND 100; cpu_percent BETWEEN 0 AND 100.

Indexes: ix_hosts_last_observed (last_observed); ix_hosts_hostname (hostname).

## processes

| Column | SQL type | Nullable | Key/reference |
| --- | --- | --- | --- |
| id | VARCHAR(100) | False | Primary key |
| host_id | VARCHAR(100) | False | hosts.id |
| name | VARCHAR(255) | False | None |
| pid | INTEGER | False | None |
| executable_path | VARCHAR(2048) | True | None |
| started_at | DATETIME | False | None |

Constraints: pid >= 0.

Indexes: ix_processes_host_id (host_id); ix_process_identity (host_id, pid, started_at).

## network_flows

| Column | SQL type | Nullable | Key/reference |
| --- | --- | --- | --- |
| id | VARCHAR(100) | False | Primary key |
| host_id | VARCHAR(100) | True | hosts.id |
| process_id | VARCHAR(100) | True | processes.id |
| source_ip | VARCHAR(45) | False | None |
| destination_ip | VARCHAR(45) | False | None |
| source_port | INTEGER | False | None |
| destination_port | INTEGER | False | None |
| protocol | VARCHAR(10) | False | None |
| duration_ms | FLOAT | False | None |
| packet_count | BIGINT | False | None |
| byte_count | BIGINT | False | None |
| observed_at | DATETIME | False | None |

Constraints: destination_port BETWEEN 0 AND 65535; duration_ms >= 0 AND packet_count >= 0 AND byte_count >= 0; source_port BETWEEN 0 AND 65535; protocol IN ('TCP','UDP','ICMP').

Indexes: ix_network_flows_observed_at (observed_at); ix_network_flows_host_id (host_id); ix_network_flows_process_id (process_id).

## correlations

| Column | SQL type | Nullable | Key/reference |
| --- | --- | --- | --- |
| id | VARCHAR(100) | False | Primary key |
| flow_id | VARCHAR(100) | False | network_flows.id |
| host_id | VARCHAR(100) | True | hosts.id |
| process_id | VARCHAR(100) | True | processes.id |
| confidence | FLOAT | True | None |
| method | VARCHAR(255) | True | None |
| correlated_at | DATETIME | False | None |

Constraints: confidence BETWEEN 0 AND 1.

Indexes: ix_correlations_flow_id (flow_id); ix_correlations_host_id (host_id); ix_correlations_process_id (process_id).

## detections

| Column | SQL type | Nullable | Key/reference |
| --- | --- | --- | --- |
| id | VARCHAR(100) | False | Primary key |
| flow_id | VARCHAR(100) | False | network_flows.id |
| model_version | VARCHAR(100) | False | None |
| predicted_class | VARCHAR(100) | False | None |
| model_confidence | FLOAT | True | None |
| explanation | JSON | True | None |
| detected_at | DATETIME | False | None |

Constraints: model_confidence BETWEEN 0 AND 1.

Indexes: ix_detections_flow_id (flow_id); ix_detections_detected_at (detected_at).

## alerts

| Column | SQL type | Nullable | Key/reference |
| --- | --- | --- | --- |
| id | VARCHAR(100) | False | Primary key |
| detection_id | VARCHAR(100) | False | detections.id |
| correlation_id | VARCHAR(100) | True | correlations.id |
| title | VARCHAR(255) | False | None |
| severity | VARCHAR(10) | False | None |
| status | VARCHAR(20) | False | None |
| created_at | DATETIME | False | None |

Constraints: severity IN ('Critical','High','Medium','Low'); status IN ('Open','Investigating','Resolved').

Indexes: ix_alerts_created_at (created_at); ix_alerts_severity (severity); ix_alerts_status (status); ix_alerts_detection_id (detection_id); ix_alerts_correlation_id (correlation_id).

## Field meaning and examples

Host resource fields are percentages, flow duration is milliseconds, packet_count counts packets, and byte_count counts bytes. Confidence fields use 0..1 but are nullable and are not guaranteed probabilities. Model version belongs to a detection, while correlation method/confidence belongs to an association. Alert severity and workflow status are administrator-facing context, separate from predicted class.

Fictional example: host-01 owns proc-01 with PID 1201 and start time 2026-11-30T08:00:00Z; flow-001 references those fixture IDs. These examples are not inserted by initialization. Detection and correlation examples cannot be treated as measured outputs: no actual detection rows exist. A future real Alert requires a Detection foreign key. Current UI alert fixtures are presentation contracts and are deliberately not database seed records.

See setup.md for development role/database creation and environment configuration. After a schema change, use a reviewed migration or explicit safe development update; create_all does not alter existing tables. Never use drop_all as an automatic startup shortcut. Maintain a migration history once persistent data is introduced.

# Chapter 12. ML integration blueprint

The planned chain is dataset -> preprocessing -> feature engineering -> training -> evaluation -> persistence -> inference -> explanation -> detection -> correlation -> alert. None of these processing stages is implemented in this scaffold.

Dataset and ML work belongs in ml; future prediction/explanation/correlation services belong in backend/app/services. Keep feature schema and model version explicit across boundaries. Detection records represent a model output, correlations represent uncertain associations, and alerts are contextual records for investigation. The current fixture API and UI are not a seed pipeline.

Before implementing, agree collector capabilities and the exact feature contract. Use genuine held-out evaluation to justify a model. Preserve preprocessing and class order with trusted artifacts. Establish failure behavior before replacing 501. Separate inference from alert policy and persistence. Explanations must refer to the same model/input/class. The eight tutorials below define exact integration locations and acceptance checks without providing reserved implementations.

# Chapter 13. Complete manual integration guide

All eight tutorials describe future work. They do not supply completed reserved implementations. Begin with agreed contracts and isolated development data.

## 1. Dataset preprocessing

Status: intentionally unimplemented for Member 3.

Prerequisites: Python, tabular data, missing values and train/test separation.

Future files to create: ml/preprocessing.py (future).

Existing files to modify: ml/datasets/README.md and docs/team-interfaces.md.

Expected input/output: Licensed dataset rows -> documented feature matrix and labels.

1. Inspect the dataset license, labels, columns, units and collection conditions. Keep raw authorized data in ignored ml/datasets and record a checksum in a separate safe manifest.
2. Write a feature-schema proposal before code: ordered names, numeric types, units and missing-value policy. Compare every proposed feature with what the collectors can actually provide.
3. Choose the evaluation split before fitting any transform. Keep related sessions or hosts together where needed to avoid leakage. Fit transforms only on training data.
4. Create preprocessing.py yourself, with explicit input and output validation. Preserve feature order and transform metadata for later inference. Do not derive labels from information unavailable at prediction time.

Acceptance checks: Verify a held-out example uses training-fitted transforms, output columns stay in the agreed order, missing/invalid values fail clearly, and rerunning with the same data/settings is reproducible.

Common mistakes: Fitting scaling on the full dataset leaks test information. Dropping columns without updating schema metadata breaks inference. Training on fields that collectors cannot supply prevents deployment.

Official resource: https://scikit-learn.org/stable/common_pitfalls.html

## 2. Training and evaluation

Status: intentionally unimplemented for Member 3.

Prerequisites: Preprocessing tutorial, class imbalance, precision, recall and train/test methodology.

Future files to create: ml/notebooks/training.ipynb (future).

Existing files to modify: frontend/src/data/mock/index.js evaluation export and frontend/src/pages/ModelPerformance.jsx (later).

Expected input/output: Training features and labels -> evaluated candidate plus genuine metric/provenance record.

1. Keep training experiments separate from the untouched final test set. Record split strategy, seed, feature schema and dependency versions.
2. Select and compare candidate approaches yourself. Explain the tradeoffs and false-positive cost rather than optimizing a single headline score.
3. Calculate precision, recall, F1, false-positive rate and confusion counts on appropriate held-out data. Record class order and threshold. A score without dataset/version provenance is incomplete.
4. Design a future evaluation response contract before adding an endpoint. Replace unavailable frontend fields only with reviewed genuine results. Keep the current page unavailable until that integration is complete.

Acceptance checks: Check confusion-matrix totals against evaluated rows, verify per-class definitions, reproduce the experiment and have a teammate inspect leakage risks.

Common mistakes: Treating accuracy as sufficient for rare attacks, tuning on the final test set, confusing false-positive rate with one minus precision, and inventing UI values.

Official resource: https://scikit-learn.org/stable/modules/model_evaluation.html

## 3. Model persistence

Status: intentionally unimplemented for Member 3.

Prerequisites: Training tutorial, file formats, trusted inputs and dependency compatibility.

Future files to create: ml/artifacts/model metadata and artifact (future).

Existing files to modify: ml/artifacts/README.md and .gitignore.

Expected input/output: Reviewed model/preprocessor -> versioned trusted artifact bundle.

1. Choose a persistence format only after understanding compatibility and code-execution risks. No artifact format or loader has been implemented for you.
2. Record model version, feature-schema version, ordered features, class labels, preprocessing metadata, training-data provenance, evaluation record and package versions.
3. Implement saving and loading yourself in future ML code. Keep artifacts under ignored ml/artifacts and distribute only through an authorized trusted channel with checksums.
4. Verify that the chosen format preserves the complete transform-plus-model behavior. Do not silently retrain or fall back to synthetic predictions when loading fails.

Acceptance checks: Compare predictions before and after your own persistence round trip using fixed approved examples; test missing files, incompatible versions and checksum mismatch.

Common mistakes: Loading an untrusted pickle can execute code. Saving only the estimator while losing preprocessing makes future inputs inconsistent.

Official resource: https://scikit-learn.org/stable/model_persistence.html

## 4. Prediction service

Status: intentionally unimplemented for Member 3.

Prerequisites: Validated feature schema, trusted persisted artifact and Python error handling.

Future files to create: backend/app/services/prediction.py (future).

Existing files to modify: backend/app/schemas/contracts.py PredictionRequest; app/config.py (future model configuration).

Expected input/output: Versioned ordered features -> proposed class, score semantics and model version.

1. Agree the output schema first, including what score means and whether it is calibrated. The current finite-number features map is only a generic request boundary.
2. Create the future service yourself. Plan model initialization at application lifecycle startup, not once per HTTP request. Define a clear failure mode if an artifact is missing.
3. Validate names, order, types, units and schema version before any model call. Apply the same preprocessing used in training.
4. Keep prediction separate from persistence and alert creation. Specify errors that distinguish invalid input, unavailable model and unexpected failures. Do not invent a heuristic fallback.

Acceptance checks: Test fixed approved inputs, unknown/missing features, schema mismatch and model-unavailable paths. Ensure no request can trigger training.

Common mistakes: Sorting feature names alphabetically instead of using the training order, treating scores as guaranteed probabilities, and hiding artifact errors.

Official resource: https://scikit-learn.org/stable/user_guide.html

## 5. ML-to-FastAPI integration

Status: intentionally unimplemented for Member 3.

Prerequisites: Prediction service tutorial, HTTP errors, Pydantic response models.

Future files to create: backend/app/services/prediction.py and future response schema.

Existing files to modify: backend/app/api/detections.py predict; app/main.py lifecycle; schemas/contracts.py.

Expected input/output: POST /api/detections/predict -> validated request -> future service -> validated response.

1. Trace today: FastAPI parses JSON into PredictionRequest before predict runs. Invalid payloads return 422; valid ones return 501. The route does not access a model.
2. After your service works independently, introduce a response model with explicit version and score fields. Document every change in api-reference and tests.
3. Replace the 501 inside predict yourself with a service call and intentional error translation. Keep internal file paths and credentials out of responses.
4. Decide separately whether and how a prediction becomes a Detection record. Inference, storage and alert generation are distinct operations and should not be silently coupled.

Acceptance checks: Use Swagger with a valid request, a missing feature, an unavailable model and an internal failure. Replace the current 501 test only after genuine behavior is independently verified.

Common mistakes: Returning HTTP 200 with an error string, swallowing exceptions, and adding invented confidence to satisfy the UI.

Official resource: https://fastapi.tiangolo.com/tutorial/response-model/

## 6. Frontend-to-backend integration

Status: intentionally unimplemented for Member 3.

Prerequisites: JavaScript promises, React state/effects, HTTP methods/status codes and CORS.

Future files to create: frontend/src/services/api.js (future, intentionally absent).

Existing files to modify: App.jsx; pages/*.jsx; data/mock/index.js; components/ui/Common.jsx DataState.

Expected input/output: HTTP JSON envelope -> explicit page state -> table/chart props.

1. First test /api/health outside React and inspect the HTTP status and JSON. Decide a VITE_API_BASE_URL value in a future frontend environment file; browser variables are public and must never contain secrets.
2. Write the API client yourself. No fetch, Axios, polling or WebSocket implementation is supplied. Plan cancellation, non-2xx errors and JSON validation. Never silently replace a failed real request with fixtures.
3. Integrate one page at a time: health/status, hosts, flows, alerts list, alert detail, then summary. Replace the relevant mock import with explicit loading/error/data state. Unwrap response.data and preserve response.metadata for the visible data-source label.
4. Use DataState for loading/error/empty presentation. Keep hooks unconditional and clean up effects. Keep sorting/pagination local only while the API returns the complete set; agree server pagination before data grows.
5. Use browser Network tools to distinguish connection refused, wrong base URL, CORS, 404, 422 and 500. The frontend origin must exactly match CORS_ORIGINS, including scheme and port.

Acceptance checks: Stop the backend and verify an honest error; test empty responses, direct navigation, cancellation on route change, missing IDs and no duplicate requests caused by effects. Confirm the demo label changes only when the source actually changes.

Common mistakes: Calling the backend inside render, putting secrets in VITE variables, assuming localhost and 127.0.0.1 are the same origin, and retaining synthetic fallback.

Official resource: https://react.dev/learn/synchronizing-with-effects

## 7. SHAP integration

Status: intentionally unimplemented for Member 3.

Prerequisites: Trusted model, feature order, prediction service and explanation semantics.

Future files to create: backend/app/services/explanations.py (future).

Existing files to modify: schemas/contracts.py Contribution and Alert.explanation; models/entities.py Detection.explanation; pages/AlertInvestigation.jsx.

Expected input/output: Same model/input/background context -> class-specific feature contributions with units.

1. Study the explainer appropriate to your trained model and choose an authorized background dataset. SHAP explains a model output relative to a reference, not causality or proof of an incident.
2. Define schema extensions for base value, output scale, target class, model version and feature-schema version before calculating anything. Current Contribution is a minimal proposed item shape.
3. Implement the explanation service yourself using exactly the model and transformed input used for prediction. Serialize finite ordinary JSON numbers and preserve positive/negative signs.
4. Integrate the service and database record manually. Only then replace the unavailable panel with a contribution chart that labels target class, units, baseline and provenance. Handle explanation failure separately from prediction failure.

Acceptance checks: Check feature names/order, shape for multiclass outputs, signed values, additivity where applicable and model-version agreement. Keep unknown explanations null.

Common mistakes: Presenting SHAP as causal evidence, mixing classes or scales, using a different preprocessing transform, and normalizing away negative contributions.

Official resource: https://shap.readthedocs.io/en/latest/

## 8. Telemetry, storage and correlation

Status: intentionally unimplemented for Member 3.

Prerequisites: Team contracts, networking, process identity, UTC timestamps and SQL transactions.

Future files to create: backend/app/services/telemetry.py and correlation.py (future); collector modules (future).

Existing files to modify: api/telemetry.py submit_network/submit_host; models/entities.py; schemas/contracts.py; fixture services and UI pages later.

Expected input/output: Authorized observations -> raw records -> uncertain association -> contextual alert.

1. Agree collector ownership and exact payload examples with teammates. Resolve flow windows, UTC clock synchronization, ID generation, PID reuse, permission requirements and privacy minimization.
2. Implement database writes yourself after initializing an isolated development database. Validate and commit a coherent transaction; handle duplicates and retries explicitly. Replace 501 only when actual ingestion works.
3. Keep raw flows/process observations separate from model detections, correlation evidence and administrator-facing alerts. Database foreign keys do not prove that a flow belongs to a process.
4. Implement correlation yourself with a documented method and uncertainty policy. Unknown host/process and confidence remain null when evidence is insufficient. Enforce consistency when a process and host are both referenced.
5. Build alert serialization from real joined records only after inference/correlation are ready. Preserve source and model provenance and chronological evidence. Then replace mock GET services and manually integrate the UI.

Acceptance checks: Test unauthorized scope outside the app as part of deployment planning; within local tests check invalid references, duplicate observations, out-of-order timestamps, PID reuse, unknown associations and rollback on failure. Verify no records are claimed stored after a failed transaction.

Common mistakes: Using PID alone as identity, mixing local and UTC time, confusing correlation with certainty, and creating alerts directly from every raw event.

Official resource: https://docs.sqlalchemy.org/en/21/tutorial/

## Page-by-page replacement map

| Page | Current fixture input | Consumer | Future endpoint |
| --- | --- | --- | --- |
| Overview | summary, traffic, alerts, hosts | Metric, TrafficChart, recent rows | /api/dashboard/summary plus flows/alerts/hosts; current summary does not include chart bins |
| NetworkActivity | flows | filtered rows -> DataTable | /api/network/flows |
| HostMonitoring | hosts, processes, flows | selected host, process table, connections | /api/hosts, /api/hosts/{host_id}/processes, /api/network/flows |
| SecurityAlerts | alerts, hosts | filter/sort/pagination | /api/alerts and hosts |
| AlertInvestigation | alerts, flows, hosts, processes | field lists, evidence, timeline | /api/alerts/{alert_id} plus related records; agree enriched detail contract |
| ModelPerformance | evaluation, all null | metric and matrix unavailable states | Future evaluation endpoint, not implemented |
| SystemStatus | system | readiness rows | /api/health plus future measured status contract |

All imports resolve through frontend/src/data/mock/index.js. Future collection responses currently have no server pagination parameters. Health is not an envelope. Alert detail contains IDs rather than embedded flow/process objects; do not assume a complete investigation can be built from one existing response.

Recommended order: agree collector/feature contracts; learn Git and HTTP; implement preprocessing and evaluation; implement persistence; build inference independently; initialize and test DB; integrate telemetry and uncertain correlation; integrate inference/explanations and real GET serialization; connect frontend one page at a time. Some telemetry work can proceed alongside ML once contracts are agreed. End with cross-layer tests and privacy review, not a public launch.

# Chapter 14. Extending SentinelAI

Make one change at a time, run the relevant checks, and update its contract and documentation together. Future integrations remain your implementation work.

## Add a page and navigation item

Create frontend/src/pages/YourPage.jsx as a simple function component. Import PageHeader and existing UI helpers. Add its import and Route in App.jsx, then add one navigation tuple [path, label, LucideIcon] in the appropriate navigation group. Keep contextual pages out of primary navigation. Check direct URL loading, document title, active link, keyboard focus and browser back. A production host must rewrite non-asset routes to index.html; Vite already supports this during development. No hosting was configured.

## Add a reusable component

Start with ordinary JSX in the consuming page. Extract it only if another page needs the same behavior. Place general controls in components/ui, tabular behavior in components/tables, and chart-specific presentation in components/charts. Define explicit props and keep data loading outside presentation. Reuse CSS variables, focus outlines and meaningful HTML labels. Test empty and long values, not only the happy path.

## Add a chart or metric

Choose a known quantity and unit. Derive fixture values deterministically in data/mock/index.js from records rather than inventing totals. Add a chart component with Recharts, labelled axes, textual values and a reduced prop; reuse TrafficChart's theme and tooltip pattern. For metrics, reuse Metric and pass null as unavailable until genuine data exists. Add precision/recall fields only with real evaluation provenance. Never turn a fixture chart into a continuously changing live display.

## Add a table column or filter

In the relevant page's columns array, add a stable key, label and optional render function. Ensure the row has a value that can be sorted coherently. Numeric fields should remain numbers. DataTable sorts a copy, then paginates it. Derived display names need a comparable underlying value if their ordering matters. Update search/filter conditions and reset pagination when filter inputs change. Verify sorting in both directions and empty results.

## Add a severity or alert category

Update utils/format.js severities, theme tokens and Badge styles; extend Pydantic Literal values and SQLAlchemy CheckConstraint; update matching frontend/backend fixtures and distribution logic. Existing PostgreSQL constraints do not change automatically: plan a migration. Add a category field separately from severity when the concept is different. Do not use a new color as the only explanation.

## Add a backend endpoint

Choose an existing api module or create a narrowly named one. Define request/response Pydantic models in schemas/contracts.py; register a new router in main.py if needed. Keep HTTP work in the route and straightforward application operations in a service. Add tests for valid, invalid and missing records; update docs/api-reference.md and regenerate OpenAPI. Do not add an endpoint that claims reserved functionality has been implemented. Future model-evaluation and measured status endpoints need agreed contracts first.

## Change a Pydantic field or database table

Specify type, units, bounds, nullability and meaning before coding. Update contracts.py and consuming pages/services/tests/fixtures. A nullable field means unknown or absent; it should not automatically become zero. For persistence, update entities.py, identify affected indexes/foreign keys/constraints, back up useful data and make an explicit migration. init_db only creates missing tables and cannot upgrade old ones. Do not delete records to make an incompatible schema look successful.

## Add fixture records

Edit both data/mock/fixtures.json copies together and run test_fixture_integrity. Use documentation/private IP ranges, unique IDs, valid references, finite values and aware UTC timestamps. Extend summaries from records. Keep predictions and explanations null until genuine integration; a UI fixture status is not a model result. New timeline events must describe authored evidence honestly and remain chronological.

## Extend investigation

AlertInvestigation.jsx finds an alert by route parameter and joins local fixture IDs. Add a section using FieldList or a useful chart, preserve missing-context states and provide provenance. Add required response contracts before replacing imports with real responses. A SHAP chart requires signed contributions, class, scale, baseline and matching model version; the current unavailable state is intentional.

## Change themes, motion or scroll sections

Change tokens.css once and rerun contrast measurements for text/semantic colors against canvas, surface and elevated backgrounds. Keep light and dark variants coherent. For motion, follow docs/motion-system.md: reuse Reveal for a noncritical section, keep content visible, use the central durations and test effective reduced motion. The CSS view-timeline divider is optional decoration; unsupported browsers must still have a complete usable page. Do not animate every row or delay alert counts.

# Chapter 15. Testing and troubleshooting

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

# Chapter 16. Security considerations and limitations

No authentication, authorization, collectors, inference, correlation or operational explanation is implemented. Keep both services bound to loopback and use synthetic data for demonstrations. Do not describe this foundation as production-ready or as protecting a network.

Credentials belong in ignored environment files or future secret management. VITE-prefixed browser variables are public. CORS does not authenticate requests. Validate inputs at boundaries and enforce referential and authorization rules in future services. Do not expose stack traces or sensitive telemetry in HTTP errors.

Network and process data can identify users and reveal private behavior. Agree authorized scope, minimization, access controls, retention and deletion before collection. Keep packet captures, database backups, notebook outputs and screenshots containing real data out of Git. .gitignore cannot undo a leak; rotate exposed secrets and plan remediation.

Future model artifacts must come from trusted sources. Unsafe deserialization may execute code. Evaluation must account for false positives, false negatives and distribution shift. Confidence is not guaranteed probability. Correlation is uncertain association; SHAP is model explanation, not causal evidence. Automated blocking and process termination remain outside scope.

Dependency checks and passing tests reduce known defects but do not prove security. Before any operational or public launch require a dedicated review, authenticated access, restricted DB networking, HTTPS, production secrets/CORS, reviewed legal pages and explicit owner authorization.

# Chapter 17. Learning roadmap

Work through the sequence with small experiments you can explain. These are official learning entry points, not a claim that every linked course is designed for absolute beginners. Links were checked where noted during this build; Uvicorn and RFC Editor sites timed out in the browsing tool and should be rechecked locally.

1. Python values, functions, modules, environments and exceptions: https://docs.python.org/3/tutorial/. First write a small local data validator without any ML.
2. HTML semantics, CSS layout and JavaScript arrays/events/promises: https://developer.mozilla.org/en-US/docs/Learn_web_development. Rebuild a small table and explain its state.
3. React components, props, state and effects: https://react.dev/learn. Trace NetworkActivity search into DataTable. Router: https://reactrouter.com/start/declarative/installation.
4. Tailwind and CSS tokens: https://tailwindcss.com/docs/installation/using-vite. Change one theme token and inspect all pages. Motion: Carbon and W3C references in motion-system.md.
5. HTTP, JSON, REST and FastAPI validation: https://fastapi.tiangolo.com/tutorial/. Use Swagger to distinguish 422 from 501. Pydantic: https://docs.pydantic.dev/latest/.
6. Relational data, SQL and transactions: https://www.postgresql.org/docs/current/tutorial.html and https://docs.sqlalchemy.org/en/21/tutorial/. Explain primary keys, foreign keys and nulls before writing ingestion.
7. Networking fundamentals: learn IP addresses, TCP/UDP ports, flow duration, packets, bytes and timestamps before choosing features. Host fundamentals: process lifetimes, PID reuse, permissions and resource sampling. Official platform references: https://learn.microsoft.com/en-us/windows/win32/procthread/processes-and-threads and https://www.rfc-editor.org/rfc/rfc9293.
8. ML leakage, splitting, model evaluation and persistence: https://scikit-learn.org/stable/user_guide.html. Follow integration tutorials 1-4. ML libraries are not installed in this scaffold.
9. SHAP interpretation and limitations: https://shap.readthedocs.io/en/latest/. Understand baseline and output scale before charting contributions.
10. Git and team review: https://git-scm.com/book/en/v2 and docs/git-workflow.md. Practice a small branch/PR with a teammate before parallel integration.
11. Docker later: https://docs.docker.com/learn/. First make local startup reproducible; containerization is not an excuse to skip understanding ports, environments and database storage.

Proposed 12-week sequence: week 1 explain scaffold and agree contracts; week 2 inspect authorized datasets and collector feasibility; week 3 initial telemetry contracts/collectors; week 4 preprocessing; week 5 model evaluation; week 6 trusted persistence and independent inference; week 7 database/backend integration; week 8 uncertain correlation; week 9 SHAP and provenance; week 10 frontend API integration; week 11 end-to-end candidate/testing; week 12 documentation, demonstration and limitations review. Dates and team assignments remain to be agreed. Public deployment is not an automatic milestone.

# Chapter 18. Complete Git and GitHub handbook

Verified starting state, 30 November 2026: C:\Users\Keith\capstone is the Git root; main is an unborn branch with no commits; git status was clean before generated files; git remote -v returned no remotes. A .git directory already existed and was preserved. No commits, staging, pushes, remote edits or visibility changes were performed. The existing GitHub capstone repository's owner and Private visibility remain unverified. Do not create another repository.

Git tracks local versions. GitHub hosts a remote copy and review workflow. The working directory contains current files; staging selects the next snapshot; a commit is a local recorded snapshot. A branch names a line of commits. A remote is a named URL; origin is conventional. A pull request proposes merging a branch and is reviewed on GitHub. A private repository is source hosting, not a running application.

First inspect:
```powershell
Set-Location "C:\Users\Keith\capstone"
git --version
git rev-parse --show-toplevel
git status
git branch --show-current
git remote -v
```
Do not run git init here: the repository already exists. For a different genuinely uninitialized directory, only after checking no parent repository contains it, `git init -b main` is a conditional manual setup command. Do not rename existing branches or rewrite history casually.

Configure your own identity if missing, using your real preferred Git name and GitHub-provided private commit email if desired:
```powershell
git config user.name "YOUR_CHOSEN_NAME"
git config user.email "YOUR_VERIFIED_COMMIT_EMAIL"
```
These placeholders are yours to supply, not inferred from Windows. Use Git for Windows and Git Credential Manager or an approved SSH setup. Never paste an access token into source, documentation or a remote URL.

Before a first commit, inspect all generated files and verify secrets and raw telemetry are absent:
```powershell
git status
git diff
git add frontend backend ml docs .github .gitignore README.md CONTRIBUTING.md THIRD_PARTY_NOTICES.md
git diff --cached --stat
git diff --cached
git commit -m "chore: initialize SentinelAI project scaffold"
```
These are manual commands, not actions performed by the assistant. Stage only reviewed files. `git add .` is broader and should be used only after checking every untracked path. .gitignore does not untrack existing files or remove exposed secrets from history. Rotate any exposed credential first, then plan history remediation explicitly.

Find the existing capstone repository in your GitHub account and copy its verified HTTPS or SSH URL. Confirm the owner and Private badge. If origin is still absent, connect that existing remote manually:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/capstone.git
git remote -v
git fetch origin
git log --all --oneline --graph --decorate
```
YOUR_USERNAME means the verified repository owner, not necessarily your Windows name. If origin exists, do not add it again. `git remote set-url origin VERIFIED_URL` changes its destination and requires a deliberate manual decision. Inspect fetched history before pushing. If the remote contains commits and local history is unrelated, preserve both and reconcile deliberately, often by copying reviewed scaffold files into a separate clone of the existing history. Never force-push or blindly merge unrelated histories.

Only when main and the remote history are compatible, use `git push -u origin main`. This sends commits to the existing remote and configures upstream tracking. No push is authorized as part of scaffold generation.

Invite teammates through the existing capstone repository's Settings, Collaborators, Add people, after confirming their GitHub identities. They must accept invitations. Personal repositories offer owner and collaborator roles; organization controls differ. Give only appropriate access and never share passwords. Official verified instructions: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository.

Each collaborator chooses their own local parent directory:
```powershell
git clone https://github.com/YOUR_USERNAME/capstone.git
Set-Location capstone
```
Then follow the installation chapter. Do not copy node_modules, virtual environments, credentials or sensitive telemetry between machines. Start with independent development databases and distribute authorized datasets/artifacts separately with version, license and checksum metadata. Git LFS can be considered later for permitted large files; it does not make sensitive content safe.

Daily workflow, starting from a clean working tree:
```powershell
git switch main
git pull --ff-only origin main
git switch -c feat/example-feature
# Make and test a bounded change.
git status
git diff
git add path/to/relevant-file
git diff --cached
git commit -m "feat: describe the implemented feature"
git push -u origin feat/example-feature
```
Replace path/to/relevant-file and feat/example-feature. Open a pull request with main as base, state the behavior change and actual tests, request one teammate review, resolve comments and merge only after review. Conventional prefixes include feat, fix, docs, test, refactor and chore. Suggested branches include feat/network-collector, feat/host-monitoring, feat/ml-preprocessing, feat/model-training, feat/database-integration, feat/ml-inference, feat/frontend-api-integration and feat/shap-integration.

Protect main with required PRs, one approval, resolved conversations and checks, and prevent force pushes/deletion where your plan supports private-repository rules. If enforcement is unavailable, use a documented team agreement. Do not claim rules are configured. Squash merging combines a PR into one commit. Afterwards switch to main and pull --ff-only. A local feature branch may not appear merged after squash; compare changes before deleting it. Avoid blindly forcing branch deletion.

Useful commands and effects: git log reads history; git diff compares changes; git fetch updates remote references without merging; git merge combines histories and can conflict; git stash temporarily stores tracked changes; git stash push -u also includes untracked files; git stash pop reapplies and can conflict. Inspect a stash before dropping it. git restore FILE discards unstaged edits to that file, so first save a copy or stash. git restore --staged FILE unstages while retaining working edits. git revert COMMIT creates a compensating commit and is safer for shared history than rewriting it. git merge --abort attempts to return to the pre-merge state; start merges clean so recovery is reliable.

Conflict example: two branches change the same response field. Git inserts <<<<<<<, ======= and >>>>>>> markers. Read both intentions, choose a coherent schema, update clients and tests, remove markers, stage only resolved files, run checks, then finish the merge. Do not choose one side blindly. If blocked, abort and discuss the contract.

Troubleshooting: 'origin already exists' means inspect instead of adding; authentication failures require account/access and credential checks; non-fast-forward means fetch and inspect new remote commits; divergent history requires a reviewed merge or rebase strategy, never blind force-push; uncommitted changes blocking switch should be committed on the correct branch or safely stashed; merge conflicts require semantic review. No data recovery is guaranteed after destructive commands.

Use Issues for bounded tasks with acceptance criteria and Projects columns To do, In progress, In review, Done. Proposed milestones: week 1 v0.1.0, week 3 v0.2.0 telemetry, week 5 v0.3.0 model, week 7 v0.4.0 database, week 9 v0.5.0 correlation/SHAP, week 11 v0.9.0 candidate, week 12 v1.0.0 capstone. These are targets, not results. A reviewed release may be tagged manually with `git tag -a v0.1.0 -m "Scaffold"`; pushing a tag is a separate action. Retrieve one with git fetch --tags then inspect with git show v0.1.0. To work from it, create a new branch rather than editing detached HEAD accidentally. GitHub Actions and Docker are future options, not configured now.

Resources: https://git-scm.com/book/en/v2 and https://docs.github.com/en/get-started/using-github/github-flow.

# Chapter 19. Legal pages and public launch

No deployment was performed. Private GitHub source hosting does not satisfy launch requirements.

| Requirement | Status | Verification and owner action |
| --- | --- | --- |
| Original favicon and branding | Implemented but unverified | Owner checks small browser-tab rendering; SVG and references exist |
| Nine local pages | Completed and verified | Local browser route checks; see verification report |
| Domain ownership | Requires user action | Owner supplies or approves domain; no purchase performed |
| DNS and HTTPS | Not implemented | Owner authorizes setup, then verify resolution and certificate |
| Privacy and Terms | Requires legal review | Owner/reviewer resolves identity, contact, jurisdiction, retention and rights |
| Authentication and authorization | Not implemented | Team designs and tests before real telemetry exposure |
| Production CORS and secrets | Not implemented | Team configures approved origins and secret storage |
| Telemetry privacy and access | Requires user action | Confirm authorization, minimization, retention and restricted DB access |
| Real ML and integrations | Not implemented | Member 3 completes learning tasks and evaluates genuine results |
| Production security review | Not implemented | Team reviews operational risks and incident procedures |
| GitHub owner and Private visibility | Requires user action | Verify existing capstone repository and remote URL |
| Public deployment authorization | Requires user action | Explicit owner decision after mandatory checks |

A synthetic-only portfolio demonstration is a separate future decision. Do not expose this unauthenticated scaffold or real telemetry publicly. No automatic launch is permitted by this checklist.

PrivacyPolicy.jsx and TermsAndConditions.jsx are deliberately marked drafts. They distinguish current local browser preferences and fixtures from planned sensitive telemetry. Operator, contact, jurisdiction, retention, user rights and liability decisions require human review. No company identity or legal compliance is invented.

# Chapter 20. Final handover and 12-week roadmap

Primary destination is C:\Users\Keith\capstone. Access was granted after initial sandbox denial. The root contains the frontend, backend, ML learning directories, documentation and PDF source. No nested SentinelAI folder or nested Git repository was created. Existing .git was preserved; no unrelated files existed at initial inspection.

Implemented: nine React pages, local fixture interactions, custom brand, themes, motion/reduced motion, chart, FastAPI contracts/mock GETs/501 stubs, six SQLAlchemy models, setup and collaboration documentation. Synthetic: four hosts, four processes, 24 flows and eight authored alerts. Unimplemented: all dataset preparation, training/evaluation, persistence/loading, inference, SHAP, telemetry collection/storage, correlation, real DB-backed monitoring and frontend API integration. No real model/security results exist.

Start with docs/setup.md, then trace one frontend page and one backend request before following docs/integration-guide.md. Actual file and function references are in file-walkthrough.md. The complete inventory is in file-inventory.md. Application version is 0.1.0; 4.1 is the specification version.

Git remains main with no commits and no configured remote. All new project files remain untracked. Verify the existing GitHub capstone owner and Private visibility manually before connecting origin. Recommended first commit, only after review: chore: initialize SentinelAI project scaffold. Conditional staging/remote/push steps are in git-workflow.md. No deployment, DNS change, domain purchase or public launch occurred.

Acceptance requires you to reproduce startup, inspect real screenshots and test records, understand the 501 boundary, confirm database setup in your own environment, and review the remaining limitations. Follow the proposed 12-week learning roadmap and team dependencies. Public launch remains blocked by launch-checklist.md.


These contracts are proposals, not agreements already made by the three students. Member 3 owns ML, backend, database, dashboard and integration. Confirm how Members 1 and 2 split network collection, flow extraction, host collection and correlation before starting.

Network collector -> NetworkTelemetry: collector_id, aware observed_at, source/destination IP and ports, protocol, duration_ms, packet_count, byte_count, optional host_id/process_id. Current route validates and returns 501. Decide flow time window, aggregation rules, ICMP port conventions, clock synchronization, identifier generation and retry/idempotency policy.

Host collector -> HostTelemetry: collector_id, observed_at, Host and Process list. Process IDs must be unique identities, not PID alone because PIDs are reused. Decide stable host identity, process start-time precision, executable-path handling, permissions and sampling interval. The contract checks each process belongs to the submitted host.

ML -> future prediction service: agree ordered feature names, units, types, missing-value policy, schema version, class names, model version and score semantics. Current generic features map only validates finite numbers; it does not establish a usable model feature schema. No collector output is automatically a model feature vector.

Correlation -> future service: flow ID, optional host/process identity, method, aware correlated_at, nullable confidence. Missing evidence stays unknown. Model confidence and correlation confidence have different meanings. Do not use confidence as an attack probability without justified calibration.

Backend -> future browser client: GET responses use {metadata,data}; metadata identifies synthetic fixtures. Future real response source metadata must explicitly distinguish origin and collection time. Avoid silently returning fixtures on failures. Agree pagination and error shape before replacing local tables.

Review one example payload together before implementation. Record accepted changes in this file and update schemas, tests, fixtures and UI consumers in the same PR. Acceptance requires reproducible inputs, clear units, no invalid references and errors that do not falsely claim storage or prediction.
