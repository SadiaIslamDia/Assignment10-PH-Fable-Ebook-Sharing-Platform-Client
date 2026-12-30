'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { LoadingSpinner } from '@/components/LoadingSpinner';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { refreshUser } = useAuth();

  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [resultType, setResultType] = useState<'purchase' | 'publishing_fee'>('purchase');
  const [ebookId, setEbookId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function verify() {
      if (!sessionId) {
        setStatus('error');
        setErrorMsg('Missing Stripe session ID.');
        return;
      }

      try {
        const res = await apiFetch<{
          verified: boolean;
          type: 'purchase' | 'publishing_fee';
          ebookId?: string;
        }>('/payments/verify-session', {
          method: 'POST',
          auth: true,
          body: JSON.stringify({ sessionId }),
        });

        setResultType(res.type);
        if (res.ebookId) setEbookId(res.ebookId);
        await refreshUser();
        setStatus('success');
      } catch (err) {
        setStatus('error');
        setErrorMsg(err instanceof Error ? err.message : 'Payment verification failed');
      }
    }
    verify();
  }, [sessionId, refreshUser]);

  if (status === 'verifying') {
    return <LoadingSpinner label="Confirming your Stripe payment..." />;
  }

  if (status === 'error') {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <XCircle className="h-14 w-14 text-rose-500" />
        <h1 className="mt-4 font-serif text-3xl font-bold">Payment Verification Issue</h1>
        <p className="mt-2 text-sm text-stone-500">{errorMsg}</p>
        <Link
          href="/ebooks"
          className="mt-6 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Return to Ebooks
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
        <CheckCircle2 className="h-9 w-9" />
      </div>
      <h1 className="mt-5 font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
        Payment Successful!
      </h1>
      <p className="mt-2 max-w-md text-sm text-stone-600 dark:text-stone-400">
        {resultType === 'publishing_fee'
          ? 'Your writer account is now verified. You can publish and manage ebooks from your dashboard.'
          : 'Your purchase is complete and your receipt has been logged. Enjoy reading your new ebook!'}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {resultType === 'purchase' && ebookId ? (
          <Link
            href={`/ebooks/${ebookId}`}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Read Full Ebook
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            href="/dashboard/writer"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Go to Writer Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
        <Link
          href="/dashboard"
          className="rounded-xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200"
        >
          Open Dashboard
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Verifying payment..." />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
