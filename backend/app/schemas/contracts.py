from typing import Generic, Literal, TypeVar
from pydantic import BaseModel, ConfigDict, Field, AwareDatetime, IPvAnyAddress, field_validator, model_validator


class Contract(BaseModel):
    model_config = ConfigDict(extra='forbid')


class Metadata(Contract):
    source: Literal['synthetic-development-fixtures']
    snapshot_at: AwareDatetime
    live: Literal[False] = False


T = TypeVar('T')


class Envelope(Contract, Generic[T]):
    metadata: Metadata
    data: T


class Host(Contract):
    id: str
    hostname: str
    os: str
    ip: IPvAnyAddress
    cpu_percent: float = Field(ge=0, le=100)
    memory_percent: float = Field(ge=0, le=100)
    status: str
    last_observed: AwareDatetime


class Process(Contract):
    id: str
    host_id: str
    name: str
    pid: int = Field(ge=0)
    executable_path: str
    started_at: AwareDatetime


class Flow(Contract):
    id: str
    host_id: str | None = None
    process_id: str | None = None
    source_ip: IPvAnyAddress
    destination_ip: IPvAnyAddress
    source_port: int = Field(ge=0, le=65535)
    destination_port: int = Field(ge=0, le=65535)
    protocol: Literal['TCP', 'UDP', 'ICMP']
    duration_ms: float = Field(ge=0, allow_inf_nan=False)
    packet_count: int = Field(ge=0)
    byte_count: int = Field(ge=0)
    status: str
    observed_at: AwareDatetime


class TimelineEvent(Contract):
    label: str
    timestamp: AwareDatetime


class Contribution(Contract):
    feature: str
    value: float = Field(allow_inf_nan=False)
    contribution: float = Field(allow_inf_nan=False)


class Alert(Contract):
    id: str
    title: str
    severity: Literal['Critical', 'High', 'Medium', 'Low']
    flow_id: str
    host_id: str | None
    process_id: str | None
    source_ip: IPvAnyAddress
    detected_at: AwareDatetime
    created_at: AwareDatetime
    predicted_class: str | None
    model_confidence: float | None = Field(ge=0, le=1)
    correlation_confidence: float | None = Field(ge=0, le=1)
    status: Literal['Open', 'Investigating', 'Resolved']
    explanation: list[Contribution] | None
    timeline: list[TimelineEvent]


class Summary(Contract):
    hosts: int
    flows: int
    alerts: int
    severity_counts: dict[str, int]


class NetworkTelemetry(Contract):
    collector_id: str = Field(min_length=1, max_length=100)
    observed_at: AwareDatetime
    source_ip: IPvAnyAddress
    destination_ip: IPvAnyAddress
    source_port: int = Field(ge=0, le=65535)
    destination_port: int = Field(ge=0, le=65535)
    protocol: Literal['TCP', 'UDP', 'ICMP']
    duration_ms: float = Field(ge=0, allow_inf_nan=False)
    packet_count: int = Field(ge=0)
    byte_count: int = Field(ge=0)
    host_id: str | None = None
    process_id: str | None = None


class HostTelemetry(Contract):
    collector_id: str = Field(min_length=1, max_length=100)
    observed_at: AwareDatetime
    host: Host
    processes: list[Process] = Field(max_length=1000)

    @model_validator(mode='after')
    def validate_process_hosts(self):
        if any(process.host_id != self.host.id for process in self.processes):
            raise ValueError('Every process must reference the submitted host.')
        return self


class PredictionRequest(Contract):
    feature_schema_version: str = Field(min_length=1, max_length=50)
    features: dict[str, float] = Field(min_length=1, max_length=256)

    @field_validator('features')
    @classmethod
    def finite_features(cls, values):
        import math
        if any(not key.strip() or not math.isfinite(value) for key, value in values.items()):
            raise ValueError('Feature names must be nonempty and values must be finite.')
        return values
