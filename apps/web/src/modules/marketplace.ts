export const moduleName = 'marketplace';

export const features = ["apps", "templates", "agents", "workflows", "creatorEconomy"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
