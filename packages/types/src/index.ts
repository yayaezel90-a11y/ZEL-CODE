export * from './api';
export * from './entities';

export type Plan = 'FREE' | 'PRO' | 'PROMAX' | 'ENTERPRISE';
export type UserRole = 'User' | 'Pro User' | 'ProMax User' | 'Enterprise User' | 'Admin' | 'Super Admin' | 'Owner';
export type WorkspaceRole = 'Owner' | 'Admin' | 'Manager' | 'Editor' | 'Contributor' | 'Viewer' | 'Guest';
export type ProjectStatus = 'Draft' | 'Planning' | 'Active' | 'Review' | 'Completed' | 'Archived';
export type TaskStatus = 'Backlog' | 'Todo' | 'In Progress' | 'Review' | 'Done' | 'Cancelled';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical' | 'Urgent';
export type AgentStatus = 'Idle' | 'Thinking' | 'Researching' | 'Working' | 'Completed' | 'Offline';

export interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  avatarUrl?: string;
  timezone: string;
  language: string;
  status: 'active' | 'suspended' | 'deleted';
  role: UserRole;
}

export interface Workspace {
  id: string;
  organizationId?: string;
  name: string;
  description: string;
  plan: Plan;
  memberCount: number;
  storageUsageGb: number;
}

export interface Project {
  id: string;
  workspaceId: string;
  title: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  ownerId: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  deadline?: string;
  assigneeId?: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  status: AgentStatus;
  performanceScore: number;
}
