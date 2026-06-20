export const moduleName = 'workspace';

export const features = ["workspaceHome", "workspaceHeader", "quickActions", "switcher", "projectOS", "kanban", "timeline", "calendar", "fileSystem", "documents", "knowledgeGraph", "memoryGraph", "team"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
