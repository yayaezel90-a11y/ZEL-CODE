from urllib.request import urlopen

for path in ('/', '/src/styles.css', '/src/app.js'):
    response = urlopen('http://127.0.0.1:4173' + path, timeout=5)
    assert response.status == 200, path
    print(path, response.status, response.headers.get_content_type())
