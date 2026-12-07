# Backend walkthrough

From backend, Uvicorn imports app.main:app. main.py constructs FastAPI, adds explicit-origin CORS and registers health/dashboard/alerts/network/hosts/telemetry/detections routers under /api. Settings reads optional environment values. No database connection is opened by app startup.

Trace GET /api/alerts/ALT-0001: routing binds alert_id; api/alerts.py alert_detail calls services/fixtures.py find_record; the service scans the local alert collection and raises HTTPException(404) when absent; envelope attaches synthetic metadata; Pydantic validates Envelope[Alert] and FastAPI serializes JSON. This is a fixture read, not a DB query.

Trace POST /api/detections/predict: request JSON is parsed and validated as PredictionRequest; empty/malformed features or unknown fields produce 422 before predict executes; valid input reaches predict and receives the specified 501 detail. Nothing is classified, loaded or saved. Telemetry routes follow the same validate-then-501 boundary.

Unexpected exceptions are logged locally and return a generic 500. Future logging should avoid sensitive telemetry and redact secrets. CORS is a browser origin policy, not protection against arbitrary HTTP clients. The server is deliberately bound to 127.0.0.1.

Database.make_engine requires an explicitly configured PostgreSQL URL, and make_session_factory constructs sessions for future services. init_db creates missing tables only when deliberately invoked. SQLAlchemy relationships do not perform correlation. The real telemetry-to-detection-to-alert persistence flow is a manual future task.
