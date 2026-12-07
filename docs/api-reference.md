# API reference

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
