from urllib.request import Request, urlopen
import json

base = 'http://127.0.0.1:4173'
create = Request(
    base + '/api/tasks',
    data=json.dumps({'id': 'task-smoke-persisted', 'title': 'Smoke Persisted Task', 'status': 'Todo', 'priority': 'Medium'}).encode(),
    headers={'content-type': 'application/json'},
    method='POST',
)
response = urlopen(create, timeout=5)
assert response.status == 201
print('/api/tasks POST', response.status, response.headers.get_content_type())

update = Request(
    base + '/api/tasks/task-smoke-persisted',
    data=json.dumps({'status': 'Done'}).encode(),
    headers={'content-type': 'application/json'},
    method='PUT',
)
response = urlopen(update, timeout=5)
assert response.status == 200
print('/api/tasks/:id PUT', response.status, response.headers.get_content_type())

response = urlopen(base + '/api/tasks/task-smoke-persisted', timeout=5)
assert response.status == 200
print('/api/tasks/:id GET', response.status, response.headers.get_content_type())

delete = Request(base + '/api/tasks/task-smoke-persisted', method='DELETE')
response = urlopen(delete, timeout=5)
assert response.status == 200
print('/api/tasks/:id DELETE', response.status, response.headers.get_content_type())
