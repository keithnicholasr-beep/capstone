from fastapi import APIRouter
from pydantic import BaseModel
from typing import Literal

router = APIRouter()


class HealthResponse(BaseModel):
    status: Literal['ok'] = 'ok'
    checked: Literal['http-handler'] = 'http-handler'
    database: Literal['not-checked'] = 'not-checked'
    model: Literal['not-integrated'] = 'not-integrated'


@router.get('/health', response_model=HealthResponse, tags=['Health'])
def health():
    return HealthResponse()
