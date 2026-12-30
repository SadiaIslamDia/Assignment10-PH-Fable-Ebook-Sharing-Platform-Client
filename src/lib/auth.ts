import { betterAuth } from 'better-auth';

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET || 'fable_better_auth_dev_secret_1234567890',
  baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:3000',
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || 'google-client-id-placeholder',
      clientSecret:
        process.env.GOOGLE_CLIENT_SECRET || 'google-client-secret-placeholder',
    },
  },
});
