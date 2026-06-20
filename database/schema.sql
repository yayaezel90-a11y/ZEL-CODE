-- ZEL CODE PostgreSQL schema blueprint
create table if not exists users (
  id uuid primary key,
  email text unique not null,
  username text unique not null,
  password_hash text,
  full_name text,
  avatar_url text,
  bio text,
  timezone text default 'UTC',
  language text default 'en',
  status text default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists organizations (
  id uuid primary key,
  name text not null,
  slug text unique not null,
  logo text,
  owner_id uuid references users(id),
  created_at timestamptz default now()
);

create table if not exists workspaces (
  id uuid primary key,
  organization_id uuid references organizations(id),
  name text not null,
  description text,
  plan text default 'FREE',
  status text default 'active',
  created_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key,
  workspace_id uuid references workspaces(id),
  title text not null,
  description text,
  status text default 'Draft',
  priority text default 'Medium',
  owner_id uuid references users(id),
  progress integer default 0,
  created_at timestamptz default now()
);

create table if not exists tasks (
  id uuid primary key,
  project_id uuid references projects(id),
  title text not null,
  description text,
  status text default 'Todo',
  priority text default 'Medium',
  deadline timestamptz,
  assignee_id uuid references users(id),
  created_at timestamptz default now()
);

create table if not exists documents (
  id uuid primary key,
  workspace_id uuid references workspaces(id),
  title text not null,
  content text,
  owner_id uuid references users(id),
  created_at timestamptz default now()
);

create table if not exists knowledge_items (
  id uuid primary key,
  workspace_id uuid references workspaces(id),
  title text not null,
  content text,
  category text,
  owner_id uuid references users(id),
  created_at timestamptz default now()
);

create table if not exists memory_items (
  id uuid primary key,
  user_id uuid references users(id),
  workspace_id uuid references workspaces(id),
  category text,
  content text not null,
  importance integer default 1,
  pinned boolean default false,
  created_at timestamptz default now()
);

create table if not exists agents (
  id uuid primary key,
  workspace_id uuid references workspaces(id),
  name text not null,
  role text,
  description text,
  avatar text,
  status text default 'Idle',
  created_at timestamptz default now()
);

create table if not exists chats (
  id uuid primary key,
  workspace_id uuid references workspaces(id),
  title text,
  created_by uuid references users(id),
  created_at timestamptz default now()
);

create table if not exists messages (
  id uuid primary key,
  chat_id uuid references chats(id),
  role text not null,
  content text not null,
  model text,
  created_at timestamptz default now()
);

create table if not exists subscriptions (
  id uuid primary key,
  user_id uuid references users(id),
  plan text not null,
  status text not null,
  renewal_date timestamptz,
  created_at timestamptz default now()
);

create table if not exists audit_logs (
  id uuid primary key,
  actor_id uuid references users(id),
  action text not null,
  resource text not null,
  resource_id text,
  timestamp timestamptz default now()
);
