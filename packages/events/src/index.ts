export const eventTypes = [
  'UserCreated',
  'ProjectCreated',
  'TaskCreated',
  'DocumentCreated',
  'FileUploaded',
  'KnowledgeCreated',
  'ChatStarted',
  'MessageSent',
  'PaymentSuccess',
  'SubscriptionChanged',
] as const;

export type EventType = typeof eventTypes[number];

export interface DomainEvent {
  id: string;
  type: EventType;
  actorId?: string;
  workspaceId?: string;
  resourceId?: string;
  payload: Record<string, unknown>;
  createdAt: string;
}
