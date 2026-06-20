export const moduleName = 'auth';

export const features = ["login", "register", "passwordRecovery", "securityCenter", "sessionManagement", "twoFactorAuthentication"] as const;

export function describeModule() {
  return { moduleName, features, status: 'blueprint-ready' };
}
