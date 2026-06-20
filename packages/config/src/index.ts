export const appConfig = {
  productName: 'ZEL CODE',
  companyName: 'ZEL TECHNOLOGIES',
  defaultTheme: 'dark',
  defaultAccent: 'blue',
  apiBaseUrl: process.env.API_BASE_URL ?? '/api',
  realtimeUrl: process.env.REALTIME_URL ?? '/realtime',
  geminiApiKey: process.env.GEMINI_API_KEY,
};

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}
