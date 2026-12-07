from fastapi import APIRouter, HTTPException
from app.schemas.contracts import NetworkTelemetry, HostTelemetry
router = APIRouter()


@router.post('/telemetry/network', status_code=501, tags=['Reserved telemetry'])
def submit_network(payload: NetworkTelemetry):
    # TODO(MEMBER-3): Implement authorized telemetry storage after agreeing collector contracts.
    raise HTTPException(501, 'Network telemetry ingestion has not been integrated. Nothing was stored.')


@router.post('/telemetry/host', status_code=501, tags=['Reserved telemetry'])
def submit_host(payload: HostTelemetry):
    # TODO(MEMBER-3): Implement host telemetry storage manually.
    raise HTTPException(501, 'Host telemetry ingestion has not been integrated. Nothing was stored.')
