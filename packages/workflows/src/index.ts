export type WorkflowTrigger = 'file-upload' | 'new-project' | 'task-completion' | 'schedule' | 'webhook';
export type WorkflowNodeType = 'trigger' | 'condition' | 'action' | 'ai-analysis' | 'notification' | 'storage';

export interface WorkflowNode {
  id: string;
  type: WorkflowNodeType;
  label: string;
  config: Record<string, unknown>;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  trigger: WorkflowTrigger;
  nodes: WorkflowNode[];
}
