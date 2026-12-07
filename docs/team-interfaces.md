# Proposed team interfaces

These contracts are proposals, not agreements already made by the three students. Member 3 owns ML, backend, database, dashboard and integration. Confirm how Members 1 and 2 split network collection, flow extraction, host collection and correlation before starting.

Network collector -> NetworkTelemetry: collector_id, aware observed_at, source/destination IP and ports, protocol, duration_ms, packet_count, byte_count, optional host_id/process_id. Current route validates and returns 501. Decide flow time window, aggregation rules, ICMP port conventions, clock synchronization, identifier generation and retry/idempotency policy.

Host collector -> HostTelemetry: collector_id, observed_at, Host and Process list. Process IDs must be unique identities, not PID alone because PIDs are reused. Decide stable host identity, process start-time precision, executable-path handling, permissions and sampling interval. The contract checks each process belongs to the submitted host.

ML -> future prediction service: agree ordered feature names, units, types, missing-value policy, schema version, class names, model version and score semantics. Current generic features map only validates finite numbers; it does not establish a usable model feature schema. No collector output is automatically a model feature vector.

Correlation -> future service: flow ID, optional host/process identity, method, aware correlated_at, nullable confidence. Missing evidence stays unknown. Model confidence and correlation confidence have different meanings. Do not use confidence as an attack probability without justified calibration.

Backend -> future browser client: GET responses use {metadata,data}; metadata identifies synthetic fixtures. Future real response source metadata must explicitly distinguish origin and collection time. Avoid silently returning fixtures on failures. Agree pagination and error shape before replacing local tables.

Review one example payload together before implementation. Record accepted changes in this file and update schemas, tests, fixtures and UI consumers in the same PR. Acceptance requires reproducible inputs, clear units, no invalid references and errors that do not falsely claim storage or prediction.
