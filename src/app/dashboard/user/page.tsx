'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardGuard from '@/components/DashboardGuard';
import ProfilePanel from '@/components/ProfilePanel';
import { apiFetch } from '@/lib/api';
import { Ebook, Purchase } from '@/types';
import { TableRowSkeleton } from '@/components/LoadingSpinner';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import {
  BookOpen,
  History,
  Bookmark,
  Heart,
  User as UserIcon,
  ShoppingBag,
} from 'lucide-react';

type UserTab = 'purchased' | 'history' | 'bookmarks' | 'wishlist' | 'profile';

export default function UserDashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<UserTab>('purchased');
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [bookmarks, setBookmarks] = useState<Ebook[]>([]);
  const [wishlist, setWishlist] = useState<Ebook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUserDashboard() {
      setLoading(true);
      try {
        const [pRes, bRes, wRes] = await Promise.all([
          apiFetch<{ purchases: Purchase[] }>('/payments/my-purchases', { auth: true }),
          apiFetch<{ bookmarks: Ebook[] }>('/users/bookmarks', { auth: true }),
          apiFetch<{ wishlist: Ebook[] }>('/users/wishlist', { auth: true }),
        ]);
        setPurchases(pRes.purchases || []);
        setBookmarks(bRes.bookmarks || []);
        setWishlist(wRes.wishlist || []);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    }
    if (user) loadUserDashboard();
  }, [user]);

  const handleBuyFromWishlist = async (ebookId: string) => {
    try {
      const res = await apiFetch<{ url: string }>('/payments/create-checkout-session', {
        method: 'POST',
        auth: true,
        body: JSON.stringify({ ebookId }),
      });
      if (res.url) window.location.href = res.url;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Checkout failed');
    }
  };

  const tabs: { id: UserTab; label: string; icon: React.ReactNode }[] = [
    { id: 'purchased', label: 'Purchased Ebooks', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'history', label: 'Purchase History', icon: <History className="h-4 w-4" /> },
    { id: 'bookmarks', label: 'Bookmarks', icon: <Bookmark className="h-4 w-4" /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart className="h-4 w-4" /> },
    { id: 'profile', label: 'Profile', icon: <UserIcon className="h-4 w-4" /> },
  ];

  return (
    <DashboardGuard allowedRoles={['user', 'admin']}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src={
                user?.avatar ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'
              }
              alt={user?.name || 'Reader'}
              className="h-14 w-14 rounded-full object-cover ring-2 ring-brand-300"
            />
            <div>
              <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                Reader Dashboard
              </h1>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                Welcome back, {user?.name} ({user?.email})
              </p>
            </div>
          </div>
          <Link
            href="/ebooks"
            className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Browse More Ebooks
          </Link>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                tab === t.id
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-stone-700 hover:bg-stone-100 dark:bg-ink-800 dark:text-stone-300 dark:hover:bg-ink-700'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {tab === 'purchased' && (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {purchases.length === 0 ? (
                <p className="col-span-full py-10 text-center text-sm text-stone-500">
                  You haven&apos;t purchased any ebooks yet.
                </p>
              ) : (
                purchases.map((p) => (
                  <Link
                    key={p._id}
                    href={`/ebooks/${p.ebook?._id}`}
                    className="group overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 transition hover:shadow-md dark:border-stone-800 dark:bg-ink-800"
                  >
                    <img
                      src={p.ebook?.coverImage}
                      alt={p.ebook?.title}
                      className="aspect-[3/4] w-full rounded-xl object-cover"
                    />
                    <h3 className="mt-3 line-clamp-1 font-serif text-base font-semibold group-hover:text-brand-600">
                      {p.ebook?.title}
                    </h3>
                    <p className="text-xs text-stone-500">Read full book &rarr;</p>
                  </Link>
                ))
              )}
            </div>
          )}

          {tab === 'history' && (
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-ink-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-700 dark:bg-ink-900">
                  <tr>
                    <th className="px-4 py-3.5">Ebook Name</th>
                    <th className="px-4 py-3.5">Writer</th>
                    <th className="px-4 py-3.5">Price</th>
                    <th className="px-4 py-3.5">Purchase Date</th>
                    <th className="px-4 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <TableRowSkeleton key={i} cols={5} />
                    ))
                  ) : purchases.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-stone-500">
                        No purchase history found.
                      </td>
                    </tr>
                  ) : (
                    purchases.map((p) => (
                      <tr
                        key={p._id}
                        className="border-b border-stone-100 dark:border-stone-800"
                      >
                        <td className="px-4 py-3.5 font-medium">
                          {p.ebook?.title || 'Untitled'}
                        </td>
                        <td className="px-4 py-3.5 text-stone-500">
                          {p.writer?.name || 'Writer'}
                        </td>
                        <td className="px-4 py-3.5 font-semibold">
                          ${Number(p.amount).toFixed(2)}
                        </td>
                        <td className="px-4 py-3.5 text-stone-500">
                          {new Date(p.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'bookmarks' && (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {bookmarks.length === 0 ? (
                <p className="col-span-full py-10 text-center text-sm text-stone-500">
                  No bookmarked ebooks yet.
                </p>
              ) : (
                bookmarks.map((book) => (
                  <Link
                    key={book._id}
                    href={`/ebooks/${book._id}`}
                    className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-ink-800"
                  >
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="aspect-[3/4] w-full rounded-xl object-cover"
                    />
                    <h3 className="mt-3 line-clamp-1 font-serif text-base font-semibold">
                      {book.title}
                    </h3>
                    <p className="text-xs text-stone-500">
                      by {book.writer?.name} &bull; ${Number(book.price).toFixed(2)}
                    </p>
                  </Link>
                ))
              )}
            </div>
          )}

          {tab === 'wishlist' && (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {wishlist.length === 0 ? (
                <p className="col-span-full py-10 text-center text-sm text-stone-500">
                  Your wishlist is empty.
                </p>
              ) : (
                wishlist.map((book) => (
                  <div
                    key={book._id}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-ink-800"
                  >
                    <Link href={`/ebooks/${book._id}`}>
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="aspect-[3/4] w-full rounded-xl object-cover"
                      />
                      <h3 className="mt-3 line-clamp-1 font-serif text-base font-semibold">
                        {book.title}
                      </h3>
                      <p className="text-xs text-stone-500">
                        ${Number(book.price).toFixed(2)}
                      </p>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleBuyFromWishlist(book._id)}
                      className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Purchase
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'profile' && <ProfilePanel />}
        </div>
      </div>
    </DashboardGuard>
  );
}
