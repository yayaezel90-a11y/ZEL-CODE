export interface SessionDevice {
  deviceName: string;
  browser: string;
  os: string;
  ip: string;
  location?: string;
  lastActive: string;
  trusted: boolean;
}

export const authProviders = ['email', 'google', 'github', 'microsoft', 'passkey'] as const;
export const mfaMethods = ['email-otp', 'authenticator-app', 'backup-codes', 'recovery-methods'] as const;
