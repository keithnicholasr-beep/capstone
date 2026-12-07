from datetime import datetime
from sqlalchemy import String, Integer, Float, BigInteger, DateTime, ForeignKey, CheckConstraint, Index, JSON
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Host(Base):
    __tablename__ = 'hosts'
    id: Mapped[str] = mapped_column(String(100), primary_key=True)
    hostname: Mapped[str] = mapped_column(String(255), index=True)
    os: Mapped[str] = mapped_column(String(100))
    ip: Mapped[str | None] = mapped_column(String(45))
    cpu_percent: Mapped[float | None] = mapped_column(Float)
    memory_percent: Mapped[float | None] = mapped_column(Float)
    status: Mapped[str] = mapped_column(String(30), default='Unknown')
    last_observed: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    processes: Mapped[list['Process']] = relationship(back_populates='host')
    __table_args__ = (CheckConstraint('cpu_percent BETWEEN 0 AND 100'), CheckConstraint('memory_percent BETWEEN 0 AND 100'))


class Process(Base):
    __tablename__ = 'processes'
    id: Mapped[str] = mapped_column(String(100), primary_key=True)
    host_id: Mapped[str] = mapped_column(ForeignKey('hosts.id'), index=True)
    name: Mapped[str] = mapped_column(String(255))
    pid: Mapped[int] = mapped_column(Integer)
    executable_path: Mapped[str | None] = mapped_column(String(2048))
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    host: Mapped[Host] = relationship(back_populates='processes')
    __table_args__ = (CheckConstraint('pid >= 0'), Index('ix_process_identity', 'host_id', 'pid', 'started_at', unique=True))


class NetworkFlow(Base):
    __tablename__ = 'network_flows'
    id: Mapped[str] = mapped_column(String(100), primary_key=True)
    host_id: Mapped[str | None] = mapped_column(ForeignKey('hosts.id'), index=True)
    process_id: Mapped[str | None] = mapped_column(ForeignKey('processes.id'), index=True)
    source_ip: Mapped[str] = mapped_column(String(45))
    destination_ip: Mapped[str] = mapped_column(String(45))
    source_port: Mapped[int] = mapped_column(Integer)
    destination_port: Mapped[int] = mapped_column(Integer)
    protocol: Mapped[str] = mapped_column(String(10))
    duration_ms: Mapped[float] = mapped_column(Float)
    packet_count: Mapped[int] = mapped_column(BigInteger)
    byte_count: Mapped[int] = mapped_column(BigInteger)
    observed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    host: Mapped[Host | None] = relationship()
    process: Mapped[Process | None] = relationship()
    detections: Mapped[list['Detection']] = relationship(back_populates='flow')
    __table_args__ = (CheckConstraint('source_port BETWEEN 0 AND 65535'), CheckConstraint('destination_port BETWEEN 0 AND 65535'), CheckConstraint('duration_ms >= 0 AND packet_count >= 0 AND byte_count >= 0'), CheckConstraint("protocol IN ('TCP','UDP','ICMP')"))


class Detection(Base):
    __tablename__ = 'detections'
    id: Mapped[str] = mapped_column(String(100), primary_key=True)
    flow_id: Mapped[str] = mapped_column(ForeignKey('network_flows.id'), index=True)
    model_version: Mapped[str] = mapped_column(String(100))
    predicted_class: Mapped[str] = mapped_column(String(100))
    model_confidence: Mapped[float | None] = mapped_column(Float)
    explanation: Mapped[dict | None] = mapped_column(JSON)
    detected_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    flow: Mapped[NetworkFlow] = relationship(back_populates='detections')
    __table_args__ = (CheckConstraint('model_confidence BETWEEN 0 AND 1'),)


class Correlation(Base):
    __tablename__ = 'correlations'
    id: Mapped[str] = mapped_column(String(100), primary_key=True)
    flow_id: Mapped[str] = mapped_column(ForeignKey('network_flows.id'), index=True)
    host_id: Mapped[str | None] = mapped_column(ForeignKey('hosts.id'), index=True)
    process_id: Mapped[str | None] = mapped_column(ForeignKey('processes.id'), index=True)
    confidence: Mapped[float | None] = mapped_column(Float)
    method: Mapped[str | None] = mapped_column(String(255))
    correlated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    flow: Mapped[NetworkFlow] = relationship()
    host: Mapped[Host | None] = relationship()
    process: Mapped[Process | None] = relationship()
    __table_args__ = (CheckConstraint('confidence BETWEEN 0 AND 1'),)


class Alert(Base):
    __tablename__ = 'alerts'
    id: Mapped[str] = mapped_column(String(100), primary_key=True)
    detection_id: Mapped[str] = mapped_column(ForeignKey('detections.id'), index=True)
    correlation_id: Mapped[str | None] = mapped_column(ForeignKey('correlations.id'), index=True)
    title: Mapped[str] = mapped_column(String(255))
    severity: Mapped[str] = mapped_column(String(10), index=True)
    status: Mapped[str] = mapped_column(String(20), default='Open', index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    detection: Mapped[Detection] = relationship()
    correlation: Mapped[Correlation | None] = relationship()
    __table_args__ = (CheckConstraint("severity IN ('Critical','High','Medium','Low')"), CheckConstraint("status IN ('Open','Investigating','Resolved')"))
