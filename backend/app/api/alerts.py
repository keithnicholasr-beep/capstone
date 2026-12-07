from fastapi import APIRouter
from app.schemas.contracts import Envelope, Alert
from app.services.fixtures import records, find_record, envelope
router = APIRouter()


@router.get('/alerts', response_model=Envelope[list[Alert]], tags=['Alerts'])
def list_alerts():
    return records('alerts')


@router.get('/alerts/{alert_id}', response_model=Envelope[Alert], tags=['Alerts'], responses={404: {'description': 'Unknown fixture ID'}})
def alert_detail(alert_id: str):
    return envelope(find_record('alerts', alert_id))
