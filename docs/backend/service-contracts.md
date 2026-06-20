# Service Contracts

Each service follows the same internal pattern:

```text
controllers -> services -> repositories -> entities -> events
```

## Core service responsibilities

- Auth Service: register, login, logout, refresh, 2FA, passkeys, OAuth, sessions.
- User Service: profiles, settings, devices, sessions, activity, identity center.
- Workspace Service: workspaces, members, permissions, invitations, backups, search.
- Project Service: projects, milestones, roadmaps, members, reports, analytics.
- Task Service: tasks, subtasks, comments, dependencies, assignments, views.
- Chat Service: chats, messages, attachments, context engine, model selector, exports.
- Agent Service: agents, tools, memory, tasks, orchestration, discussion, consensus.
- Memory Service: short-term, long-term, semantic, workspace, and agent memory.
- Knowledge Service: items, relations, embeddings, graph, semantic search.
- Billing Service: plans, subscriptions, payments, invoices, coupons, referrals.
- Analytics Service: usage, revenue, AI metrics, retention, productivity.
- Notification Service: email, push, in-app, webhook, priority routing.
- Search Service: global, workspace, knowledge, document, memory, vector search.
- Storage Service: uploads, scanning, metadata, thumbnails, versioning, restore.
