import json
from pathlib import Path
from fastapi import HTTPException

FIXTURES = json.loads((Path(__file__).parents[1] / 'data/mock/fixtures.json').read_text(encoding='utf-8'))


def envelope(data):
    return {'metadata': FIXTURES['metadata'], 'data': data}


def records(collection):
    return envelope(FIXTURES[collection])


def find_record(collection, record_id):
    for record in FIXTURES[collection]:
        if record['id'] == record_id:
            return record
    raise HTTPException(status_code=404, detail='Fixture record not found.')


def summary():
    return envelope({
        'hosts': len(FIXTURES['hosts']),
        'flows': len(FIXTURES['flows']),
        'alerts': len(FIXTURES['alerts']),
        'severity_counts': {severity: sum(alert['severity'] == severity for alert in FIXTURES['alerts'])
                            for severity in ['Critical', 'High', 'Medium', 'Low']},
    })
