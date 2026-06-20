export const storageBuckets = ['avatars', 'documents', 'videos', 'audio', 'exports', 'backups'] as const;
export type StorageBucket = typeof storageBuckets[number];

export interface StoredFile {
  id: string;
  bucket: StorageBucket;
  name: string;
  size: number;
  mimeType: string;
  storageUrl: string;
  version: number;
}
