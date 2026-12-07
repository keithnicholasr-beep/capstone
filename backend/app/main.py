from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api import health, dashboard, alerts, network, hosts, telemetry, detections
import logging

app = FastAPI(title='SentinelAI Development API', version='0.1.0', description='Synthetic GET fixtures. Telemetry and prediction are unimplemented.')
app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_credentials=False,
                   allow_methods=['GET', 'POST'], allow_headers=['Content-Type'])
for module in [health, dashboard, alerts, network, hosts, telemetry, detections]:
    app.include_router(module.router, prefix='/api')


@app.exception_handler(Exception)
async def unexpected_error(request: Request, exc: Exception):
    logging.getLogger('sentinelai').error('Unhandled request error', exc_info=exc)
    return JSONResponse(status_code=500, content={'detail': 'Internal server error. Review local server logs.'})
