# Database Schema Blueprint

Core PostgreSQL tables:

- users, user_settings, user_devices, user_sessions
- organizations, workspaces, workspace_members
- projects, project_members, milestones, goals
- tasks, subtasks, task_comments, task_dependencies
- documents, document_versions
- files, file_versions
- knowledge_items, knowledge_relations
- memory_items, memory_relations
- chats, messages, message_attachments
- agents, agent_memory, agent_tasks
- subscriptions, payments, invoices, coupons
- notifications, audit_logs, system_logs

## Event types

UserCreated, ProjectCreated, TaskCreated, DocumentCreated, FileUploaded, KnowledgeCreated, ChatStarted, MessageSent, PaymentSuccess, SubscriptionChanged.
