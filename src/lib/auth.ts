import { betterAuth } from 'better-auth';

const baseURL =
  process.env.BETTER_AUTH_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET || 'fable_better_auth_dev_secret_1234567890',
  baseURL,
  trustedOrigins: [
    'http://localhost:3000',
    'https://assignment10-ph-fable-ebook-sharing-zeta.vercel.app',
  ],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || 'google-client-id-placeholder',
      clientSecret:
        process.env.GOOGLE_CLIENT_SECRET || 'google-client-secret-placeholder',
    },
  },
});
