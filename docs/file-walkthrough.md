# Complete file walkthrough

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
