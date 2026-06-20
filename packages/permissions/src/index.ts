export const permissions = [
  'create:project',
  'delete:project',
  'manage:team',
  'manage:billing',
  'manage:workspace',
  'manage:knowledge',
  'manage:agents',
  'view:audit_logs',
  'admin:users',
  'admin:security',
] as const;

export type Permission = typeof permissions[number];

export const rolePermissions: Record<string, Permission[]> = {
  Owner: [...permissions],
  Admin: ['create:project', 'manage:team', 'manage:workspace', 'manage:knowledge', 'manage:agents'],
  Manager: ['create:project', 'manage:knowledge', 'manage:agents'],
  Editor: ['create:project', 'manage:knowledge'],
  Viewer: [],
};
