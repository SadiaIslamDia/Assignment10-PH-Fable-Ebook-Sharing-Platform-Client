'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn, Mail, Lock } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { useAuth } from '@/context/AuthContext';
import { User } from '@/types';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const { user, loginWithToken } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // If returning from BetterAuth Google OAuth callback, sync session to backend JWT
  useEffect(() => {
    async function syncBetterAuthSession() {
      if (user) return;
      try {
        const session = await authClient.getSession();
        if (session?.data?.user?.email) {
          const res = await apiFetch<{
            token: string;
            user: User;
            isNewUser?: boolean;
          }>('/auth/google', {
            method: 'POST',
            body: JSON.stringify({
              email: session.data.user.email,
              name: session.data.user.name,
              avatar: session.data.user.image || '',
            }),
          });
          loginWithToken(res.token, res.user);
          toast.success(`Welcome back, ${res.user.name}!`);
          if (res.isNewUser) {
            router.push('/choose-role');
          } else {
            router.push(
              res.user.role === 'user' ? '/' : `/dashboard/${res.user.role}`
            );
          }
        }
      } catch {
        // No active BetterAuth session
      }
    }
    syncBetterAuthSession();
  }, [user, loginWithToken, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiFetch<{ token: string; user: User }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      loginWithToken(res.token, res.user);
      toast.success(`Welcome back, ${res.user.name}!`);
      if (res.user.role === 'admin') {
        router.push('/dashboard/admin');
      } else if (res.user.role === 'writer') {
        router.push('/dashboard/writer');
      } else {
        router.push('/');
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: 'google',
        callbackURL: '/login',
      });
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : 'Google Sign-In requires GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET'
      );
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-3xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-ink-800">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
            Welcome Back
          </h1>
          <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">
            Sign in to access your Fable library & dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
              Email Address
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-stone-300 bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-stone-300 bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
          >
            <LogIn className="h-4 w-4" />
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
          <span className="text-xs font-medium text-stone-400">OR</span>
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-stone-300 bg-white py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-ink-900 dark:text-stone-200 dark:hover:bg-ink-700"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-stone-600 dark:text-stone-400">
          Don&apos;t have an account?{' '}
          <Link
            href="/register"
            className="font-semibold text-brand-600 hover:underline dark:text-brand-400"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
