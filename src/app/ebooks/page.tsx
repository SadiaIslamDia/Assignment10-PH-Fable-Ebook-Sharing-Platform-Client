'use client';

import { Suspense, useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, BookX, ChevronLeft, ChevronRight } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Ebook, EBOOK_GENRES } from '@/types';
import EbookCard from '@/components/EbookCard';
import { EbookCardSkeleton, LoadingSpinner } from '@/components/LoadingSpinner';
import toast from 'react-hot-toast';

function BrowseEbooksContent() {
  const searchParams = useSearchParams();
  const initialGenre = searchParams.get('genre') || 'All';

  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState(initialGenre);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [availability, setAvailability] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchEbooks = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (genre && genre !== 'All') params.set('genre', genre);
      if (minPrice !== '') params.set('minPrice', minPrice);
      if (maxPrice !== '') params.set('maxPrice', maxPrice);
      if (availability) params.set('availability', availability);
      params.set('sort', sort);
      params.set('page', String(page));
      params.set('limit', '8');

      const data = await apiFetch<{
        ebooks: Ebook[];
        total: number;
        page: number;
        totalPages: number;
      }>(`/ebooks?${params.toString()}`);

      setEbooks(data.ebooks);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load ebooks');
    } finally {
      setLoading(false);
    }
  }, [search, genre, minPrice, maxPrice, availability, sort, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEbooks();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchEbooks]);

  const handleResetFilters = () => {
    setSearch('');
    setGenre('All');
    setMinPrice('');
    setMaxPrice('');
    setAvailability('');
    setSort('newest');
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 dark:border-stone-800 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            Fable Catalog
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-stone-900 dark:text-stone-100 sm:text-4xl">
            Browse Ebooks
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            {total} original {total === 1 ? 'title' : 'titles'} available to discover
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetFilters}
          className="self-start rounded-lg border border-stone-300 px-3.5 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-ink-800 sm:self-auto"
        >
          Reset Filters
        </button>
      </div>

      {/* Search & Filters */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-stone-200/80 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-ink-800 md:grid-cols-6">
        {/* Search */}
        <div className="relative md:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by title or writer..."
            className="w-full rounded-xl border border-stone-200 bg-transparent py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
          />
        </div>

        {/* Genre */}
        <div>
          <select
            value={genre}
            onChange={(e) => {
              setGenre(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by genre"
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700 dark:bg-ink-900"
          >
            <option value="All">All Genres</option>
            {EBOOK_GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        {/* Availability */}
        <div>
          <select
            value={availability}
            onChange={(e) => {
              setAvailability(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by availability"
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700 dark:bg-ink-900"
          >
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="sold">Sold</option>
          </select>
        </div>

        {/* Price Range */}
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Min $"
            className="w-full rounded-xl border border-stone-200 bg-transparent px-2.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
          />
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Max $"
            className="w-full rounded-xl border border-stone-200 bg-transparent px-2.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
          />
        </div>

        {/* Sort */}
        <div className="relative flex items-center">
          <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-stone-400" />
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            aria-label="Sort ebooks"
            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-500 dark:border-stone-700 dark:bg-ink-900"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Grid: 2 cols mobile, 3 tablet, 4 desktop */}
      {loading ? (
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <EbookCardSkeleton key={idx} />
          ))}
        </div>
      ) : ebooks.length === 0 ? (
        <div className="mt-14 flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 py-16 text-center dark:border-stone-700">
          <BookX className="h-12 w-12 text-stone-400" />
          <h2 className="mt-4 font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            No ebooks match your filters
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Try clearing your search query or adjusting the genre and price range.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {ebooks.map((ebook, idx) => (
              <EbookCard key={ebook._id} ebook={ebook} index={idx} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-700 disabled:opacity-40 dark:border-stone-700 dark:text-stone-300"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`h-9 w-9 rounded-lg text-sm font-semibold transition ${
                      page === pageNum
                        ? 'bg-brand-600 text-white'
                        : 'border border-stone-300 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-ink-800'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-700 disabled:opacity-40 dark:border-stone-700 dark:text-stone-300"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function BrowseEbooksPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading ebooks catalog..." />}>
      <BrowseEbooksContent />
    </Suspense>
  );
}
