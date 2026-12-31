'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Ebook } from '@/types';
import { Tag } from 'lucide-react';

interface EbookCardProps {
  ebook: Ebook;
  index?: number;
}

export default function EbookCard({ ebook, index = 0 }: EbookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.35) }}
      whileHover={{ y: -4 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-stone-800 dark:bg-ink-800"
    >
      <Link href={`/ebooks/${ebook._id}`} className="flex flex-1 flex-col p-3">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-900">
          <img
            src={ebook.coverImage}
            alt={ebook.title}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.dataset.fallback) {
                target.dataset.fallback = '1';
                target.src =
                  'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=70&auto=format';
              }
            }}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-stone-900/75 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
              <Tag className="h-3 w-3" />
              {ebook.genre}
            </span>
          </div>
          {ebook.availability === 'sold' && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow">
              Sold
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-1 flex-col justify-between px-1">
          <div>
            <h3 className="line-clamp-1 font-serif text-base font-semibold text-stone-900 transition-colors group-hover:text-brand-600 dark:text-stone-100 dark:group-hover:text-brand-400">
              {ebook.title}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-stone-500 dark:text-stone-400">
              by {ebook.writer?.name || 'Independent Writer'}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 dark:border-stone-700/60">
            <span className="text-base font-bold text-brand-700 dark:text-brand-400">
              ${Number(ebook.price).toFixed(2)}
            </span>
            <span className="text-xs font-medium text-stone-500 group-hover:text-brand-600 dark:text-stone-400">
              View Details &rarr;
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
