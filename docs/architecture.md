# Architecture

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
