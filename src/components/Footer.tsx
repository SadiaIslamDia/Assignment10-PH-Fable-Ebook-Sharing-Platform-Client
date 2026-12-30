'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BookOpen, Mail, Github, Twitter, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }
    toast.success('Thanks for subscribing to the Fable Literary Digest!');
    setEmail('');
  };

  return (
    <footer className="border-t border-stone-200 bg-[#f3ede3] dark:border-stone-800 dark:bg-[#171512]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold text-stone-900 dark:text-stone-100"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <BookOpen className="h-4 w-4" />
              </span>
              <span className="font-serif text-xl">Fable</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Connecting passionate readers and collectors with independent writers
              worldwide. Discover original ebooks crafted with care.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 text-stone-600 transition hover:border-brand-500 hover:text-brand-600 dark:border-stone-700 dark:text-stone-400"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 text-stone-600 transition hover:border-brand-500 hover:text-brand-600 dark:border-stone-700 dark:text-stone-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://fable.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Website"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 text-stone-600 transition hover:border-brand-500 hover:text-brand-600 dark:border-stone-700 dark:text-stone-400"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-stone-400">
              <li>
                <Link href="/ebooks" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Browse Ebooks
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Become a Writer
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-brand-600 dark:hover:text-brand-400">
                  My Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-stone-400">
              <li>
                <Link href="/about" className="hover:text-brand-600 dark:hover:text-brand-400">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Newsletter
            </h3>
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400">
              Weekly curated picks and new releases from emerging authors.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 outline-none focus:border-brand-500 dark:border-stone-700 dark:bg-ink-800 dark:text-stone-100"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-brand-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6 text-center text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
          &copy; {new Date().getFullYear()} Fable – Ebook Sharing Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
