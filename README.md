# ZEL CODE

Premium prototype and enterprise blueprint for the ZEL CODE AI Operating System vision by ZEL TECHNOLOGIES.

## What is included now

This repository now contains both the runnable static prototype and the complete scaffold requested by the master specification.

### Runnable prototype

- Cinematic boot sequence with animated neural particles and staged system readiness copy.
- Full-screen landing hero with custom neural-node Z logo, premium dark visual system, command CTAs, and interactive particle background.
- Command Center section that positions the product as an AI operating system rather than a chatbot.
- Interactive app-frame preview with sidebar navigation, workspace dashboard widgets, agent thinking panel, context panel, and knowledge graph visual.
- Core feature cards for chat, workspace, knowledge, memory, research, automation, billing, and admin systems.
- Multi-agent showcase covering CEO, CTO, Developer, Security, Marketing, and Product agents.
- Authentication and billing preview cards aligned with the product specification.
- Enterprise architecture section covering frontend, application, AI, and data layers.
- Pricing, FAQ, footer, global command palette, responsive layout, and SEO metadata.

### Complete scaffold

```text
apps/
  web/
  admin/
  docs/
  marketing/
  mobile/
packages/
  ui/
  types/
  config/
  auth/
  database/
  ai/
  events/
  permissions/
  notifications/
  workflows/
  search/
  storage/
  analytics/
  billing/
services/
  auth-service/
  user-service/
  workspace-service/
  project-service/
  task-service/
  chat-service/
  agent-service/
  memory-service/
  knowledge-service/
  billing-service/
  analytics-service/
  notification-service/
  search-service/
  storage-service/
infrastructure/
  docker/
  kubernetes/
  terraform/
  monitoring/
docs/
  product/
  architecture/
  api/
  security/
  roadmap/
  ux/
  backend/
  admin/
  ai/
  workspace/
  billing/
  marketplace/
  community/
  growth/
  operations/
  testing/
  localization/
database/
migrations/
scripts/
tests/
tools/
```

## Run locally

```bash
npm run start
```

Then open `http://localhost:4173`.

## Build

```bash
npm run build
```

The build script copies the static application into `dist/`.

## Validate

```bash
npm run check
```

Or run the script directly:

```bash
scripts/check-static-site.sh
```


## Specification coverage

The repository now includes a traceability matrix for the full 630-point master specification, covering brand, UI, auth, chat, agents, workspace, admin, backend, ecosystem, engineering, roadmap, and growth tracks. See `docs/product/requirements-traceability.md`.

## Backend and platform blueprints

- `database/schema.sql` captures the initial PostgreSQL table blueprint.
- `docs/api/openapi.yaml` captures the public REST API starting point.
- `packages/events`, `packages/permissions`, `packages/workflows`, `packages/search`, `packages/storage`, `packages/analytics`, and `packages/billing` provide shared primitives for future implementation.
- `infrastructure/docker/docker-compose.yml` provides a local platform starting point for web, Redis, and PostgreSQL.

## Security note

Secrets must never be committed. Use `.env.example` as a template and set real values through secure environment variables, especially `GEMINI_API_KEY`.

## Notes

The current prototype is dependency-free at runtime. It uses native HTML, CSS, and JavaScript so it can run in constrained environments without installing packages. The monorepo scaffold is intentionally included now so future implementation can proceed module-by-module without restructuring the repository.
