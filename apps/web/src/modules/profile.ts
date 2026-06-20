export const moduleName = 'profile';

export const features = ["overview", "statistics", "activity", "customization", "settings"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
