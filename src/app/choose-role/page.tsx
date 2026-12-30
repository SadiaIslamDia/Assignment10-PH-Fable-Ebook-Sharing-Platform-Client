'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, Feather } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { User } from '@/types';
import DashboardGuard from '@/components/DashboardGuard';
import toast from 'react-hot-toast';

export default function ChooseRolePage() {
  const router = useRouter();
  const { loginWithToken } = useAuth();
  const [saving, setSaving] = useState(false);

  const handleSelectRole = async (role: 'user' | 'writer') => {
    setSaving(true);
    try {
      const res = await apiFetch<{ token: string; user: User }>('/auth/role', {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify({ role }),
      });
      loginWithToken(res.token, res.user);
      toast.success(
        role === 'writer'
          ? 'Welcome, Writer! Redirecting to Home...'
          : 'Welcome, Reader! Redirecting to Home...'
      );
      router.push('/');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to set role');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardGuard>
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
          One Last Step
        </span>
        <h1 className="mt-2 text-center font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
          How will you use Fable?
        </h1>
        <p className="mt-2 text-center text-sm text-stone-600 dark:text-stone-400">
          Choose your primary role. You can start reading immediately or publish your own ebooks.
        </p>

        <div className="mt-8 grid w-full gap-5 sm:grid-cols-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSelectRole('user')}
            className="flex flex-col items-start rounded-3xl border border-stone-200 bg-white p-6 text-left transition hover:border-brand-500 hover:shadow-md dark:border-stone-800 dark:bg-ink-800"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
              <BookOpen className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
              Reader (User)
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
              Browse catalogs, bookmark favorites, purchase ebooks, and build your personal library.
            </p>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSelectRole('writer')}
            className="flex flex-col items-start rounded-3xl border border-stone-200 bg-white p-6 text-left transition hover:border-brand-500 hover:shadow-md dark:border-stone-800 dark:bg-ink-800"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
              <Feather className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
              Writer (Author)
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
              Upload original ebooks, manage pricing and availability, and track your sales history.
            </p>
          </button>
        </div>
      </div>
    </DashboardGuard>
  );
}
