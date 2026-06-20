export const moduleName = 'billing';

export const features = ["plans", "usageAnalytics", "paymentMethods", "paymentFlow", "invoices", "subscriptionHistory", "referrals", "coupons"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
