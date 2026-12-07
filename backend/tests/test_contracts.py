import json
from pathlib import Path
import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import configure_mappers
from sqlalchemy.schema import CreateTable
from sqlalchemy.dialects import postgresql
from app.main import app
from app.services.fixtures import FIXTURES
from app.models.entities import Base

client = TestClient(app)


@pytest.mark.parametrize('path', ['/health', '/dashboard/summary', '/alerts', '/alerts/ALT-0001', '/network/flows', '/hosts', '/hosts/host-01/processes'])
def test_get_contracts(path):
    response = client.get('/api' + path)
    assert response.status_code == 200
    if path != '/health':
        assert response.json()['metadata']['live'] is False
        assert response.json()['metadata']['source'] == 'synthetic-development-fixtures'


@pytest.mark.parametrize('path', ['/alerts/missing', '/hosts/missing/processes'])
def test_missing_entity(path):
    assert client.get('/api' + path).status_code == 404


@pytest.mark.parametrize('path', ['/telemetry/network', '/telemetry/host', '/detections/predict'])
def test_invalid_submission(path):
    assert client.post('/api' + path, json={}).status_code == 422


def test_valid_submissions_remain_unimplemented():
    flow = FIXTURES['flows'][0]
    payload = {key: value for key, value in flow.items() if key not in ['id', 'status']}
    payload['collector_id'] = 'collector-demo'
    assert client.post('/api/telemetry/network', json=payload).status_code == 501
    host_payload = {'collector_id': 'collector-demo', 'observed_at': flow['observed_at'], 'host': FIXTURES['hosts'][0], 'processes': [FIXTURES['processes'][0]]}
    assert client.post('/api/telemetry/host', json=host_payload).status_code == 501
    result = client.post('/api/detections/predict', json={'feature_schema_version': 'contract-proposal-1', 'features': {'packet_count': 24}})
    assert result.status_code == 501
    assert result.json() == {'detail': 'Machine learning prediction service has not been integrated.'}


def test_validation_edges():
    payload = {key: value for key, value in FIXTURES['flows'][0].items() if key not in ['id', 'status']}
    payload['collector_id'] = 'demo'
    for field, value in [('source_port', 70000), ('packet_count', -1), ('source_ip', 'invalid'), ('observed_at', '2026-11-30T09:00:00'), ('protocol', 'INVALID')]:
        assert client.post('/api/telemetry/network', json={**payload, field: value}).status_code == 422
    assert client.post('/api/detections/predict', json={'feature_schema_version': 'v1', 'features': {}, 'extra': 1}).status_code == 422


def test_cors_and_openapi():
    headers = {'Origin': 'http://localhost:5173', 'Access-Control-Request-Method': 'POST'}
    result = client.options('/api/detections/predict', headers=headers)
    assert result.headers['access-control-allow-origin'] == 'http://localhost:5173'
    headers['Origin'] = 'https://untrusted.example'
    assert 'access-control-allow-origin' not in client.options('/api/detections/predict', headers=headers).headers
    assert len(client.get('/openapi.json').json()['paths']) == 10
    assert client.get('/docs').status_code == 200


def test_fixture_integrity():
    frontend = Path(__file__).parents[2] / 'frontend/src/data/mock/fixtures.json'
    assert json.loads(frontend.read_text()) == FIXTURES
    for key in ['hosts', 'processes', 'flows', 'alerts']:
        assert len({row['id'] for row in FIXTURES[key]}) == len(FIXTURES[key])
    host_ids = {host['id'] for host in FIXTURES['hosts']}
    process_map = {process['id']: process for process in FIXTURES['processes']}
    flow_map = {flow['id']: flow for flow in FIXTURES['flows']}
    for process in process_map.values():
        assert process['host_id'] in host_ids
    for flow in flow_map.values():
        assert flow['host_id'] in host_ids
        assert process_map[flow['process_id']]['host_id'] == flow['host_id']
    for alert in FIXTURES['alerts']:
        assert alert['flow_id'] in flow_map
        assert alert['host_id'] is None or alert['host_id'] in host_ids
        assert alert['model_confidence'] is None and alert['explanation'] is None
        timestamps = [event['timestamp'] for event in alert['timeline']]
        assert timestamps == sorted(timestamps)
    data = client.get('/api/dashboard/summary').json()['data']
    assert data['alerts'] == sum(data['severity_counts'].values()) == len(FIXTURES['alerts'])


def test_models_compile_for_postgresql():
    configure_mappers()
    assert len(Base.metadata.tables) == 6
    for table in Base.metadata.sorted_tables:
        assert 'CREATE TABLE' in str(CreateTable(table).compile(dialect=postgresql.dialect()))
