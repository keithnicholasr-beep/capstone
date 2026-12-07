from fastapi import APIRouter
from app.schemas.contracts import Envelope, Flow
from app.services.fixtures import records
router = APIRouter()


@router.get('/network/flows', response_model=Envelope[list[Flow]], tags=['Network'])
def network_flows():
    return records('flows')
