from pathlib import Path

required_paths = [
    'index.html',
    'src/app.js',
    'src/styles.css',
    'pages/auth.html',
    'pages/dashboard.html',
    'pages/chat.html',
    'pages/workspace.html',
    'pages/admin.html',
    'pages/billing.html',
    'apps/web/src/module-registry.ts',
    'apps/admin/src/admin-registry.ts',
    'packages/types/src/index.ts',
    'packages/ai/src/index.ts',
    'services/auth-service/src/index.ts',
    'database/schema.sql',
    'docs/product/requirements-traceability.md',
    'docs/product/completion-status.md',
    'docs/api/openapi.yaml',
    'infrastructure/docker/docker-compose.yml',
]

missing = [path for path in required_paths if not Path(path).exists()]
if missing:
    raise SystemExit('Missing required ZEL CODE scaffold paths:\n' + '\n'.join(missing))

print(f'Validated {len(required_paths)} required ZEL CODE scaffold paths.')
