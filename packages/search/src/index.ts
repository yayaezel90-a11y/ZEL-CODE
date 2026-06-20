export const searchableResources = ['projects', 'tasks', 'documents', 'files', 'knowledge', 'agents', 'chats', 'memory'] as const;
export type SearchableResource = typeof searchableResources[number];

export interface SearchQuery {
  query: string;
  workspaceId?: string;
  resources?: SearchableResource[];
  limit?: number;
}
