export const moduleName = 'community';

export const features = ["profiles", "posts", "groups", "reputation", "discussionHub"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
