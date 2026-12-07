# Database schema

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
