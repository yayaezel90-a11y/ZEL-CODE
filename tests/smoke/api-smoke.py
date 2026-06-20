from urllib.request import Request, urlopen
import json

base = 'http://127.0.0.1:4173'
for path in ('/api/health', '/api/platform', '/api/demo-workspace', '/api/modules/web', '/api/modules/admin', '/api/billing/plans', '/api/agents'):
    response = urlopen(base + path, timeout=5)
    assert response.status == 200, path
    print(path, response.status, response.headers.get_content_type())

request = Request(
    base + '/api/command/execute',
    data=json.dumps({'command': 'Build AI Startup'}).encode(),
    headers={'content-type': 'application/json'},
    method='POST',
)
response = urlopen(request, timeout=5)
assert response.status == 202
print('/api/command/execute', response.status, response.headers.get_content_type())
