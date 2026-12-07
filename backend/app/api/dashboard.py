from fastapi import APIRouter
from app.schemas.contracts import Envelope, Summary
from app.services.fixtures import summary
router = APIRouter()


@router.get('/dashboard/summary', response_model=Envelope[Summary], tags=['Dashboard'])
def dashboard_summary():
    return summary()
