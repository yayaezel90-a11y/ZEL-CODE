export type NotificationChannel = 'system' | 'workspace' | 'projects' | 'tasks' | 'agents' | 'billing' | 'security' | 'updates';
export type NotificationPriority = 'low' | 'normal' | 'high' | 'critical';

export interface NotificationMessage {
  id: string;
  channel: NotificationChannel;
  priority: NotificationPriority;
  title: string;
  content: string;
  read: boolean;
  pinned: boolean;
}
