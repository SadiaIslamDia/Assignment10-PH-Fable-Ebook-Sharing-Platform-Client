'use client';

import { BookOpen } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading Fable...' }: { label?: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
      <div className="relative flex h-14 w-14 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600 dark:border-brand-900 dark:border-t-brand-400" />
        <BookOpen className="h-5 w-5 text-brand-600 dark:text-brand-400" />
      </div>
      <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
        {label}
      </p>
    </div>
  );
}

export function EbookCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-3 dark:border-stone-800 dark:bg-ink-800">
      <div className="aspect-[3/4] w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-700" />
      <div className="mt-3 space-y-2 px-1">
        <div className="h-4 w-3/4 animate-pulse rounded bg-stone-200 dark:bg-stone-700" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-stone-200 dark:bg-stone-700" />
        <div className="mt-2 flex items-center justify-between pt-1">
          <div className="h-4 w-14 animate-pulse rounded bg-stone-200 dark:bg-stone-700" />
          <div className="h-5 w-16 animate-pulse rounded-full bg-stone-200 dark:bg-stone-700" />
        </div>
      </div>
    </div>
  );
}

export function TableRowSkeleton({ cols = 5 }: { cols?: number }) {
  return (
    <tr className="border-b border-stone-100 dark:border-stone-800">
      {Array.from({ length: cols }).map((_, idx) => (
        <td key={idx} className="px-4 py-3.5">
          <div className="h-4 w-full max-w-[140px] animate-pulse rounded bg-stone-200 dark:bg-stone-700" />
        </td>
      ))}
    </tr>
  );
}
