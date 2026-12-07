from fastapi import APIRouter, HTTPException
from app.schemas.contracts import PredictionRequest
router = APIRouter()


@router.post('/detections/predict', status_code=501, tags=['Reserved prediction'])
def predict(payload: PredictionRequest):
    # TODO(MEMBER-3): Implement the prediction service and integrate it manually.
    raise HTTPException(501, 'Machine learning prediction service has not been integrated.')
