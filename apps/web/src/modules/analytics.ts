export const moduleName = 'analytics';

export const features = ["usage", "productivity", "goals", "milestones", "activityTimeline", "workspaceNotifications"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
