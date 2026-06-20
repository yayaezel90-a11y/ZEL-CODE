export interface OrganizationEntity {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  ownerId: string;
}

export interface DocumentEntity {
  id: string;
  workspaceId: string;
  title: string;
  content: string;
  ownerId: string;
  version: number;
}

export interface KnowledgeEntity {
  id: string;
  workspaceId: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  sources: string[];
}

export interface MemoryEntity {
  id: string;
  userId?: string;
  workspaceId?: string;
  agentId?: string;
  category: string;
  content: string;
  importance: number;
  pinned: boolean;
}

export interface InvoiceEntity {
  id: string;
  invoiceNumber: string;
  userId: string;
  amount: number;
  tax: number;
  status: 'draft' | 'paid' | 'void' | 'refunded';
  paymentMethod: string;
}
