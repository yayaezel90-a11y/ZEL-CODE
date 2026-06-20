export type ModelIntent = 'general' | 'coding' | 'research' | 'vision' | 'business' | 'strategy';

export interface ModelProfile {
  id: string;
  label: string;
  intent: ModelIntent;
  speed: number;
  reasoning: number;
  coding: number;
  research: number;
  creativity: number;
  recommendedUsage: string;
}

export const modelCatalog: ModelProfile[] = [
  { id: 'zel-core-lite', label: 'ZEL Core Lite', intent: 'general', speed: 95, reasoning: 55, coding: 50, research: 45, creativity: 60, recommendedUsage: 'Fast daily work and short answers.' },
  { id: 'zel-core-pro', label: 'ZEL Core Pro', intent: 'general', speed: 82, reasoning: 75, coding: 70, research: 68, creativity: 72, recommendedUsage: 'Balanced workspace assistance.' },
  { id: 'zel-coding', label: 'ZEL Coding', intent: 'coding', speed: 76, reasoning: 85, coding: 95, research: 65, creativity: 55, recommendedUsage: 'Code generation, refactoring, debugging, and architecture.' },
  { id: 'zel-research', label: 'ZEL Research', intent: 'research', speed: 64, reasoning: 92, coding: 62, research: 96, creativity: 58, recommendedUsage: 'Deep research and source verification.' },
  { id: 'zel-vision', label: 'ZEL Vision', intent: 'vision', speed: 70, reasoning: 78, coding: 55, research: 74, creativity: 82, recommendedUsage: 'Image, video, and visual analysis.' },
];

export function routeModel(intent: ModelIntent): ModelProfile {
  return modelCatalog.find((model) => model.intent === intent) ?? modelCatalog[1];
}
