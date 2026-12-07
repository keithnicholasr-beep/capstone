from fastapi import APIRouter
from app.schemas.contracts import Envelope, Host, Process
from app.services.fixtures import FIXTURES, records, find_record, envelope
router = APIRouter()


@router.get('/hosts', response_model=Envelope[list[Host]], tags=['Hosts'])
def list_hosts():
    return records('hosts')


@router.get('/hosts/{host_id}/processes', response_model=Envelope[list[Process]], tags=['Hosts'], responses={404: {'description': 'Unknown fixture ID'}})
def host_processes(host_id: str):
    find_record('hosts', host_id)
    return envelope([process for process in FIXTURES['processes'] if process['host_id'] == host_id])
