export const analyticsMetrics = ['activeUsers', 'projects', 'tasks', 'documents', 'storage', 'aiUsage', 'revenue', 'retention', 'churn'] as const;
export type AnalyticsMetric = typeof analyticsMetrics[number];
