export const moduleName = 'agents';

export const features = ["agentCatalog", "agentAvatarStates", "thinkingPanel", "multiAgentCollaboration", "discussionView", "finalConsensus"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
