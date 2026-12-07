# Technology stack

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
