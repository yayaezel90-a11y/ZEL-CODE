export const moduleName = 'onboarding';

export const features = ["collectProfile", "personalizeDashboard", "createInitialWorkspace", "showWelcomeSequence"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
