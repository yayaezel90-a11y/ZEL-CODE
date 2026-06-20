# Prototype Runtime

`server.js` provides a dependency-free Node.js runtime for the static prototype and a small JSON API layer.

## Static routes

- `/`
- `/pages/auth.html`
- `/pages/dashboard.html`
- `/pages/chat.html`
- `/pages/workspace.html`
- `/pages/admin.html`
- `/pages/billing.html`

## System API routes

- `GET /api/health`
- `GET /api/platform`
- `GET /api/demo-workspace`
- `GET /api/modules/web`
- `GET /api/modules/admin`
- `GET /api/billing/plans`
- `GET /api/agents`
- `POST /api/command/execute`

## Runtime domain API routes

The prototype runtime now includes file-backed domain collections so the product can be exercised beyond static pages. Runtime data is written to `.data/runtime-store.json`, which is intentionally gitignored.

Collections: `projects`, `tasks`, `knowledge`, `memory`, and `notifications`.

For every collection:

- `GET /api/:collection`
- `POST /api/:collection`
- `GET /api/:collection/:id`
- `PUT /api/:collection/:id`
- `DELETE /api/:collection/:id`

Search:

- `GET /api/search?q=...`

This is not the final backend architecture, but it makes the repository immediately runnable beyond static HTML and gives future API modules a concrete local starting point with basic persistence semantics.
