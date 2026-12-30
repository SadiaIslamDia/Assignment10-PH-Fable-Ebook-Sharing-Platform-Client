import Link from 'next/link';
import { BookX, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
        <BookX className="h-10 w-10" />
      </div>
      <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
        Error 404
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-stone-900 dark:text-stone-100">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-stone-600 dark:text-stone-400">
        The chapter or page you are looking for has been moved or does not exist in our library.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
      >
        <Home className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
