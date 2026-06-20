export const moduleName = 'developer';

export const features = ["apiKeys", "webhooks", "integrations", "sdkDashboard", "developerDocs"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
