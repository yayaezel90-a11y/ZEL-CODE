export interface AdminModuleDefinition {
  id: string;
  label: string;
  level: 'support' | 'operations' | 'system' | 'super-admin' | 'owner';
  metrics: string[];
  actions: string[];
}

export const adminModuleRegistry: AdminModuleDefinition[] = [
  { id: 'users', label: 'User Management', level: 'support', metrics: ['users', 'plans', 'countries', 'status'], actions: ['suspend', 'unsuspend', 'reset password', 'reset MFA', 'grant credits'] },
  { id: 'workspaces', label: 'Workspace Management', level: 'operations', metrics: ['owner', 'members', 'storage', 'plan', 'status'], actions: ['inspect', 'archive', 'restore', 'change plan'] },
  { id: 'billing', label: 'Billing Management', level: 'operations', metrics: ['revenue', 'MRR', 'ARR', 'churn', 'refunds'], actions: ['refund', 'coupon', 'invoice export'] },
  { id: 'ai-usage', label: 'AI Usage', level: 'system', metrics: ['requests', 'latency', 'errors', 'cost', 'model popularity'], actions: ['inspect request', 'throttle', 'route model'] },
  { id: 'system-health', label: 'System Health', level: 'system', metrics: ['database', 'API', 'storage', 'queue', 'cache', 'workers'], actions: ['acknowledge', 'escalate', 'restart worker'] },
  { id: 'security', label: 'Security Center', level: 'super-admin', metrics: ['failed logins', 'suspicious activity', 'IP changes', 'API abuse'], actions: ['block IP', 'force logout', 'reset MFA'] },
  { id: 'audit-logs', label: 'Audit Logs', level: 'owner', metrics: ['actor', 'action', 'resource', 'timestamp'], actions: ['export', 'retain', 'investigate'] },
];
