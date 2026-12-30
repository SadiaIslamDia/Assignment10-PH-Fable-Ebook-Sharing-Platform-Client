'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Bookmark,
  Heart,
  ShoppingBag,
  CheckCircle2,
  Calendar,
  Tag,
  Lock,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Ebook } from '@/types';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function EbookDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { user, refreshUser } = useAuth();

  const [ebook, setEbook] = useState<Ebook | null>(null);
  const [isPurchased, setIsPurchased] = useState(false);
  const [canReadFull, setCanReadFull] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [purchasing, setPurchasing] = useState(false);

  const isBookmarked = Boolean(user?.bookmarks?.includes(id));
  const isWishlisted = Boolean(user?.wishlist?.includes(id));

  useEffect(() => {
    async function loadDetails() {
      setLoading(true);
      setNotFound(false);
      try {
        const data = await apiFetch<{
          ebook: Ebook;
          isPurchased: boolean;
          canReadFull: boolean;
        }>(`/ebooks/${id}`);
        setEbook(data.ebook);
        setIsPurchased(data.isPurchased);
        setCanReadFull(data.canReadFull);
      } catch (err) {
        setNotFound(true);
        toast.error(err instanceof Error ? err.message : 'Ebook not found');
      } finally {
        setLoading(false);
      }
    }
    if (id) loadDetails();
  }, [id, user]);

  const handlePurchase = async () => {
    if (!user) {
      toast.error('Please login to purchase this ebook');
      router.push('/login');
      return;
    }

    setPurchasing(true);
    try {
      const data = await apiFetch<{ url: string }>('/payments/create-checkout-session', {
        method: 'POST',
        auth: true,
        body: JSON.stringify({ ebookId: id }),
      });
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Checkout failed');
      setPurchasing(false);
    }
  };

  const handleToggleBookmark = async () => {
    if (!user) {
      toast.error('Please login to bookmark ebooks');
      router.push('/login');
      return;
    }
    try {
      const res = await apiFetch<{ bookmarked: boolean }>(`/users/bookmarks/${id}`, {
        method: 'POST',
        auth: true,
      });
      await refreshUser();
      toast.success(res.bookmarked ? 'Added to bookmarks' : 'Removed from bookmarks');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update bookmark');
    }
  };

  const handleToggleWishlist = async () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      router.push('/login');
      return;
    }
    try {
      const res = await apiFetch<{ wishlisted: boolean }>(`/users/wishlist/${id}`, {
        method: 'POST',
        auth: true,
      });
      await refreshUser();
      toast.success(res.wishlisted ? 'Added to wishlist' : 'Removed from wishlist');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update wishlist');
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="aspect-[3/4] animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800 md:col-span-5" />
          <div className="space-y-4 md:col-span-7">
            <div className="h-8 w-3/4 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-32 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !ebook) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
          Ebook not found
        </h1>
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
          The ebook you requested does not exist or has been removed.
        </p>
        <Link
          href="/ebooks"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Browse Ebooks
        </Link>
      </div>
    );
  }

  const isOwnBook = Boolean(user && ebook.writer?._id === user._id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/ebooks"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-brand-600 dark:text-stone-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Catalog
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-12">
        {/* Cover Image */}
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white p-3 shadow-md dark:border-stone-800 dark:bg-ink-800">
            <img
              src={ebook.coverImage}
              alt={ebook.title}
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        {/* Metadata & Actions */}
        <div className="flex flex-col justify-between md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800 dark:bg-brand-900/40 dark:text-brand-300">
                <Tag className="h-3.5 w-3.5" />
                {ebook.genre}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  ebook.availability === 'sold'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                }`}
              >
                {ebook.availability === 'sold' ? 'Sold' : 'Available'}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold text-stone-900 dark:text-stone-100 sm:text-4xl">
              {ebook.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-stone-600 dark:text-stone-400">
              <span>
                Written by{' '}
                <Link
                  href={`/writers/${ebook.writer?._id}`}
                  className="font-semibold text-brand-600 underline-offset-2 hover:underline dark:text-brand-400"
                >
                  {ebook.writer?.name}
                </Link>
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(ebook.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-stone-900 dark:text-stone-100">
                ${Number(ebook.price).toFixed(2)}
              </span>
              <span className="text-xs text-stone-500">USD • Instant Digital Access</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {isPurchased ? (
                <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white">
                  <CheckCircle2 className="h-4 w-4" />
                  Already Purchased
                </div>
              ) : (
                <button
                  type="button"
                  disabled={isOwnBook || purchasing}
                  onClick={handlePurchase}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {isOwnBook
                    ? 'Your Published Ebook'
                    : purchasing
                    ? 'Redirecting to Stripe...'
                    : 'Buy Now'}
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleBookmark}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  isBookmarked
                    ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                    : 'border-stone-300 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-ink-800'
                }`}
              >
                <Bookmark className="h-4 w-4" />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>

              <button
                type="button"
                onClick={handleToggleWishlist}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  isWishlisted
                    ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
                    : 'border-stone-300 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-ink-800'
                }`}
              >
                <Heart className="h-4 w-4" />
                {isWishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>
          </div>

          {/* Preview / Full Content Box */}
          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3 dark:border-stone-700">
              <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                <BookOpen className="h-4 w-4 text-brand-600" />
                {canReadFull ? 'Full Ebook Content' : 'Read-Only Preview'}
              </h2>
              {!canReadFull && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500">
                  <Lock className="h-3.5 w-3.5" />
                  Purchase to unlock full book
                </span>
              )}
            </div>

            <div className="prose-reading mt-4 text-sm text-stone-700 dark:text-stone-300">
              {ebook.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
