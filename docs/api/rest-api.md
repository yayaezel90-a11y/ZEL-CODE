# REST API Blueprint

## Auth

- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- POST /api/auth/refresh
- POST /api/auth/2fa/verify
- POST /api/auth/passkeys

## Workspaces and projects

- GET /api/workspaces
- POST /api/workspaces
- GET /api/projects
- POST /api/projects
- PUT /api/projects/:id
- DELETE /api/projects/:id

## Tasks, documents, knowledge, memory, agents

- GET /api/tasks
- POST /api/tasks
- GET /api/documents
- POST /api/documents/upload
- GET /api/knowledge
- POST /api/knowledge
- GET /api/memory
- POST /api/memory
- GET /api/agents
- POST /api/agents/run

## Billing and analytics

- GET /api/billing/plans
- POST /api/billing/checkout
- GET /api/invoices
- GET /api/analytics/usage
- GET /api/analytics/revenue
