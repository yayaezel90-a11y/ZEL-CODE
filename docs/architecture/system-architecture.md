# System Architecture

```text
Frontend Layer
  apps/web
  apps/admin
  apps/docs
  apps/marketing
  apps/mobile

API Gateway
  REST API
  Realtime API
  Internal API
  Admin API

Application Layer
  Auth Service
  User Service
  Workspace Service
  Project Service
  Task Service
  Chat Service
  Agent Service
  Memory Service
  Knowledge Service
  Billing Service
  Analytics Service
  Notification Service
  Search Service
  Storage Service

AI Layer
  Model Router
  Context Engine
  Memory Engine
  Knowledge Engine
  Research Engine
  Agent Engine
  Workflow Engine

Data Layer
  PostgreSQL
  Redis
  Object Storage
  Search Index
  Vector Store
  Queue System
```

## Performance targets

- Page load under 2 seconds.
- Navigation under 200ms.
- Chat response start under 1 second.
- Search response under 300ms.
- Target SLA from 99.9% to 99.99%.
