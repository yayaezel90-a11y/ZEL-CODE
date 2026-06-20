export interface AppModuleDefinition {
  id: string;
  label: string;
  route: string;
  priority: 'core' | 'growth' | 'enterprise' | 'ecosystem';
  capabilities: string[];
}

export const webModuleRegistry: AppModuleDefinition[] = [
  { id: 'command-center', label: 'Command Center', route: '/command', priority: 'core', capabilities: ['global search', 'quick actions', 'workspace commands', 'AI execution'] },
  { id: 'auth', label: 'Authentication', route: '/auth', priority: 'core', capabilities: ['login', 'register', 'password recovery', '2FA', 'passkeys', 'sessions'] },
  { id: 'onboarding', label: 'Onboarding', route: '/onboarding', priority: 'core', capabilities: ['assistant conversation', 'profile questions', 'dashboard personalization'] },
  { id: 'workspace', label: 'Workspace OS', route: '/workspace', priority: 'core', capabilities: ['workspace home', 'quick actions', 'members', 'analytics', 'activity'] },
  { id: 'projects', label: 'Projects', route: '/projects', priority: 'core', capabilities: ['project dashboard', 'milestones', 'reports', 'members'] },
  { id: 'tasks', label: 'Tasks', route: '/tasks', priority: 'core', capabilities: ['kanban', 'list', 'timeline', 'calendar', 'subtasks', 'dependencies'] },
  { id: 'chat', label: 'AI Chat', route: '/chat', priority: 'core', capabilities: ['streaming', 'files', 'voice', 'deep research', 'response actions'] },
  { id: 'agents', label: 'Agents', route: '/agents', priority: 'core', capabilities: ['agent catalog', 'agent task', 'thinking panel', 'multi-agent consensus'] },
  { id: 'memory', label: 'Memory', route: '/memory', priority: 'core', capabilities: ['timeline', 'graph', 'pinning', 'semantic retrieval'] },
  { id: 'knowledge', label: 'Knowledge', route: '/knowledge', priority: 'core', capabilities: ['items', 'relations', 'graph', 'semantic search', 'sources'] },
  { id: 'billing', label: 'Billing', route: '/billing', priority: 'core', capabilities: ['plans', 'usage', 'payments', 'invoices', 'coupons', 'referrals'] },
  { id: 'developer', label: 'Developer Platform', route: '/developers', priority: 'ecosystem', capabilities: ['API keys', 'webhooks', 'SDKs', 'usage logs'] },
  { id: 'marketplace', label: 'Marketplace', route: '/marketplace', priority: 'ecosystem', capabilities: ['apps', 'integrations', 'templates', 'agents', 'workflows'] },
  { id: 'community', label: 'Community', route: '/community', priority: 'growth', capabilities: ['posts', 'groups', 'reputation', 'discussion hub'] },
];
