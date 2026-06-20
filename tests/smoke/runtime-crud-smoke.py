from urllib.request import Request, urlopen
import json

base = 'http://127.0.0.1:4173'
for path in ('/api/projects', '/api/tasks', '/api/knowledge', '/api/memory', '/api/notifications', '/api/search?q=agent'):
    response = urlopen(base + path, timeout=5)
    assert response.status == 200, path
    print(path, response.status, response.headers.get_content_type())

request = Request(
    base + '/api/projects',
    data=json.dumps({'title': 'Runtime Created Project', 'status': 'Draft', 'progress': 0}).encode(),
    headers={'content-type': 'application/json'},
    method='POST',
)
response = urlopen(request, timeout=5)
assert response.status == 201
print('/api/projects POST', response.status, response.headers.get_content_type())
