export const moduleName = 'chat';

export const features = ["newChat", "inputToolbar", "streamingResponse", "responseActions", "codeBlocks", "fileAnalysis", "voiceChat", "modelSelector", "deepResearch"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
