'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Award,
  Compass,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Ebook, TopWriter } from '@/types';
import EbookCard from '@/components/EbookCard';
import { EbookCardSkeleton } from '@/components/LoadingSpinner';
import toast from 'react-hot-toast';

const HERO_SLIDES = [
  {
    badge: 'Independent Digital Library',
    title: 'Discover & Read Original Ebooks',
    subtitle:
      'Explore curated stories directly from emerging and established writers. Support creators, build your private library, and read anywhere.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80',
    cta: 'Browse Ebooks',
    href: '/ebooks',
  },
  {
    badge: 'For Storytellers & Authors',
    title: 'Publish Your Voice to Global Readers',
    subtitle:
      'Verify your writer profile once, upload your manuscripts with custom cover art, and track every sale in real time.',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80',
    cta: 'Start Writing',
    href: '/register',
  },
  {
    badge: 'Curated Collections',
    title: 'Every Genre, One Quiet Reading Room',
    subtitle:
      'From atmospheric mysteries to deep-space sci-fi and heartfelt romance—find your next unforgettable read.',
    image:
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1200&q=80',
    cta: 'Explore Genres',
    href: '#genres',
  },
];

const GENRE_CARDS = [
  { name: 'Fiction', desc: 'Literary & contemporary tales', color: 'from-amber-500/20 to-orange-500/10' },
  { name: 'Mystery', desc: 'Whodunits & noir thrillers', color: 'from-slate-500/20 to-zinc-500/10' },
  { name: 'Romance', desc: 'Heartfelt & timeless love', color: 'from-rose-500/20 to-pink-500/10' },
  { name: 'Sci-Fi', desc: 'Futures, AI & deep space', color: 'from-cyan-500/20 to-blue-500/10' },
  { name: 'Fantasy', desc: 'Mythic worlds & magic', color: 'from-violet-500/20 to-purple-500/10' },
  { name: 'Horror', desc: 'Chilling & eerie suspense', color: 'from-red-500/20 to-stone-500/10' },
  { name: 'Thriller', desc: 'High-stakes page turners', color: 'from-emerald-500/20 to-teal-500/10' },
  { name: 'Non-Fiction', desc: 'Essays, craft & memoirs', color: 'from-yellow-500/20 to-amber-500/10' },
];

export default function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [featured, setFeatured] = useState<Ebook[]>([]);
  const [topWriters, setTopWriters] = useState<TopWriter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [featuredRes, writersRes] = await Promise.all([
          apiFetch<{ ebooks: Ebook[] }>('/ebooks/featured'),
          apiFetch<{ writers: TopWriter[] }>('/ebooks/top-writers'),
        ]);
        setFeatured(featuredRes.ebooks || []);
        setTopWriters(writersRes.writers || []);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : 'Failed to load featured ebooks'
        );
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Banner / Carousel */}
      <section className="relative overflow-hidden border-b border-stone-200/70 bg-[#f5efe6] dark:border-stone-800 dark:bg-[#191714]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-300/70 bg-brand-100/70 px-3.5 py-1 text-xs font-semibold text-brand-800 dark:border-brand-700/50 dark:bg-brand-900/40 dark:text-brand-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {currentSlide.badge}
                </span>

                <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-stone-900 dark:text-stone-50 sm:text-5xl lg:text-6xl">
                  {currentSlide.title}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 dark:text-stone-300 sm:text-lg">
                  {currentSlide.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={currentSlide.href}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
                  >
                    {currentSlide.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/ebooks"
                    className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-ink-800 dark:text-stone-100 dark:hover:bg-ink-700"
                  >
                    <BookOpen className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                    Browse Catalog
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls */}
            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlideIndex(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition hover:border-brand-500 dark:border-stone-700 dark:bg-ink-800 dark:text-stone-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIndex
                        ? 'w-7 bg-brand-600'
                        : 'w-2 bg-stone-300 dark:bg-stone-700'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() =>
                  setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition hover:border-brand-500 dark:border-stone-700 dark:bg-ink-800 dark:text-stone-200"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45 }}
                className="relative overflow-hidden rounded-3xl border border-stone-200/80 shadow-xl dark:border-stone-800"
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/90 px-4 py-3 backdrop-blur-md dark:bg-ink-900/90">
                  <div>
                    <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                      Fable Digital Library
                    </p>
                    <p className="font-serif text-sm font-semibold text-stone-900 dark:text-stone-100">
                      Original works • Instant access
                    </p>
                  </div>
                  <span className="rounded-lg bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                    Curated
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Featured Ebooks */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Handpicked Stories
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
              Featured Ebooks
            </h2>
          </div>
          <Link
            href="/ebooks"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
          >
            View all ebooks
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <EbookCardSkeleton key={idx} />
              ))
            : featured.map((ebook, idx) => (
                <EbookCard key={ebook._id} ebook={ebook} index={idx} />
              ))}
        </div>
      </section>

      {/* Extra Section 1: Top Writers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-stone-200/80 bg-white p-8 dark:border-stone-800 dark:bg-ink-800 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            <Award className="h-4 w-4" />
            Community Favorites
          </div>
          <h2 className="mt-1 font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
            Top Writers
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
            Meet the independent authors whose stories resonate most with Fable readers.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {topWriters.length > 0 ? (
              topWriters.map((writer, idx) => (
                <motion.div
                  key={writer._id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-[#faf7f2] p-6 dark:border-stone-700 dark:bg-ink-900"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={
                        writer.avatar ||
                        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'
                      }
                      alt={writer.name}
                      className="h-14 w-14 rounded-full object-cover ring-2 ring-brand-300 dark:ring-brand-700"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                        {writer.name}
                      </h3>
                      <p className="text-xs font-medium text-brand-600 dark:text-brand-400">
                        {writer.totalSales} copies sold &bull; {writer.bookCount} titles
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 line-clamp-2 text-sm text-stone-600 dark:text-stone-400">
                    {writer.bio || 'Independent author publishing original ebooks on Fable.'}
                  </p>
                  <Link
                    href={`/writers/${writer._id}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
                  >
                    View Writer Profile
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </motion.div>
              ))
            ) : (
              <p className="text-sm text-stone-500">
                Top writers will appear here once ebooks are published.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Extra Section 2: Ebook Genres */}
      <section id="genres" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
          <Compass className="h-4 w-4" />
          Browse by Mood
        </div>
        <h2 className="mt-1 font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
          Ebook Genres
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {GENRE_CARDS.map((genre, idx) => (
            <motion.div
              key={genre.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ scale: 1.02 }}
            >
              <Link
                href={`/ebooks?genre=${encodeURIComponent(genre.name)}`}
                className={`block rounded-2xl border border-stone-200/80 bg-gradient-to-br ${genre.color} p-5 transition hover:border-brand-400 dark:border-stone-800`}
              >
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  {genre.name}
                </h3>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  {genre.desc}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
