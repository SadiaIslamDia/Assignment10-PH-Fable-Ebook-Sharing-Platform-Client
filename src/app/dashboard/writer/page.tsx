'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardGuard from '@/components/DashboardGuard';
import ProfilePanel from '@/components/ProfilePanel';
import { apiFetch } from '@/lib/api';
import { uploadImageToImgBB } from '@/lib/imgbb';
import { Ebook, EBOOK_GENRES, Purchase } from '@/types';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import {
  BookPlus,
  Library,
  Bookmark,
  DollarSign,
  User as UserIcon,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Upload,
  BadgeCheck,
  ShieldAlert,
} from 'lucide-react';

type WriterTab = 'manage' | 'add' | 'bookmarks' | 'sales' | 'profile';

export default function WriterDashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<WriterTab>('manage');
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [bookmarks, setBookmarks] = useState<Ebook[]>([]);
  const [sales, setSales] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);

  // Add / Edit Ebook form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [genre, setGenre] = useState<string>('Fiction');
  const [coverImage, setCoverImage] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [savingBook, setSavingBook] = useState(false);

  const loadWriterData = async () => {
    setLoading(true);
    try {
      const [myRes, bRes, sRes] = await Promise.all([
        apiFetch<{ ebooks: Ebook[] }>('/ebooks/writer/my-ebooks', { auth: true }),
        apiFetch<{ bookmarks: Ebook[] }>('/users/bookmarks', { auth: true }),
        apiFetch<{ sales: Purchase[] }>('/payments/writer-sales', { auth: true }),
      ]);
      setEbooks(myRes.ebooks || []);
      setBookmarks(bRes.bookmarks || []);
      setSales(sRes.sales || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load writer data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadWriterData();
  }, [user]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setPrice('');
    setGenre('Fiction');
    setCoverImage('');
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const url = await uploadImageToImgBB(file);
      setCoverImage(url);
      toast.success('Cover image uploaded to imgBB');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Cover upload failed');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSaveEbook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coverImage.trim()) {
      toast.error('Please upload a cover image or provide an image URL');
      return;
    }

    setSavingBook(true);
    try {
      const payload = {
        title,
        description,
        price: Number(price),
        genre,
        coverImage,
      };

      if (editingId) {
        await apiFetch(`/ebooks/${editingId}`, {
          method: 'PATCH',
          auth: true,
          body: JSON.stringify(payload),
        });
        toast.success('Ebook updated successfully');
      } else {
        await apiFetch('/ebooks', {
          method: 'POST',
          auth: true,
          body: JSON.stringify(payload),
        });
        toast.success('Ebook published!');
      }

      resetForm();
      setTab('manage');
      loadWriterData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save ebook');
    } finally {
      setSavingBook(false);
    }
  };

  const handleEditClick = async (book: Ebook) => {
    try {
      const fullRes = await apiFetch<{ ebook: Ebook }>(`/ebooks/${book._id}`, {
        auth: true,
      });
      const full = fullRes.ebook;
      setEditingId(full._id);
      setTitle(full.title);
      setDescription(full.description || '');
      setPrice(String(full.price));
      setGenre(full.genre);
      setCoverImage(full.coverImage);
      setTab('add');
    } catch {
      toast.error('Could not load ebook details for editing');
    }
  };

  const handleToggleStatus = async (book: Ebook) => {
    const nextStatus = book.status === 'published' ? 'unpublished' : 'published';
    try {
      await apiFetch(`/ebooks/${book._id}`, {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify({ status: nextStatus }),
      });
      toast.success(`Ebook ${nextStatus}`);
      loadWriterData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Status update failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this ebook?')) return;
    try {
      await apiFetch(`/ebooks/${id}`, { method: 'DELETE', auth: true });
      toast.success('Ebook deleted');
      loadWriterData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const handleVerifyWriter = async () => {
    try {
      const res = await apiFetch<{ url: string }>(
        '/payments/writer-verification-session',
        { method: 'POST', auth: true }
      );
      if (res.url) window.location.href = res.url;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Verification checkout failed');
    }
  };

  const tabs: { id: WriterTab; label: string; icon: React.ReactNode }[] = [
    { id: 'manage', label: 'Manage Ebooks', icon: <Library className="h-4 w-4" /> },
    {
      id: 'add',
      label: editingId ? 'Edit Ebook' : 'Add Ebook',
      icon: <BookPlus className="h-4 w-4" />,
    },
    { id: 'sales', label: 'Sales History', icon: <DollarSign className="h-4 w-4" /> },
    { id: 'bookmarks', label: 'Bookmarks', icon: <Bookmark className="h-4 w-4" /> },
    { id: 'profile', label: 'Profile', icon: <UserIcon className="h-4 w-4" /> },
  ];

  return (
    <DashboardGuard allowedRoles={['writer', 'admin']}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                Writer Studio
              </h1>
              {user?.isVerifiedWriter && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified Writer
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              Publish, edit, and track your original ebooks on Fable.
            </p>
          </div>

          {!user?.isVerifiedWriter && (
            <button
              type="button"
              onClick={handleVerifyWriter}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-700"
            >
              <ShieldAlert className="h-4 w-4" />
              Pay Verification Fee ($15)
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                if (t.id === 'add' && tab !== 'add') resetForm();
                setTab(t.id);
              }}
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

        <div className="mt-6">
          {/* Manage Ebooks */}
          {tab === 'manage' && (
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-ink-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-700 dark:bg-ink-900">
                  <tr>
                    <th className="px-4 py-3.5">Title</th>
                    <th className="px-4 py-3.5">Genre</th>
                    <th className="px-4 py-3.5">Price</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-stone-500">
                        Loading your ebooks...
                      </td>
                    </tr>
                  ) : ebooks.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-stone-500">
                        You haven&apos;t uploaded any ebooks yet.
                      </td>
                    </tr>
                  ) : (
                    ebooks.map((book) => (
                      <tr
                        key={book._id}
                        className="border-b border-stone-100 dark:border-stone-800"
                      >
                        <td className="px-4 py-3.5 font-medium">{book.title}</td>
                        <td className="px-4 py-3.5 text-stone-500">{book.genre}</td>
                        <td className="px-4 py-3.5 font-semibold">
                          ${Number(book.price).toFixed(2)}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              book.status === 'published'
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                                : 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-300'
                            }`}
                          >
                            {book.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              title={
                                book.status === 'published' ? 'Unpublish' : 'Publish'
                              }
                              onClick={() => handleToggleStatus(book)}
                              className="rounded-lg border border-stone-200 p-1.5 hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-ink-700"
                            >
                              {book.status === 'published' ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              title="Edit"
                              onClick={() => handleEditClick(book)}
                              className="rounded-lg border border-stone-200 p-1.5 text-brand-600 hover:bg-brand-50 dark:border-stone-700"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              title="Delete"
                              onClick={() => handleDelete(book._id)}
                              className="rounded-lg border border-stone-200 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-stone-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Add / Edit Ebook Form */}
          {tab === 'add' && (
            <form
              onSubmit={handleSaveEbook}
              className="max-w-3xl space-y-5 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800"
            >
              <h2 className="font-serif text-xl font-bold">
                {editingId ? 'Edit Ebook' : 'Upload New Ebook'}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium">Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="The Glass Cartographer"
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium">Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="9.99"
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Genre</label>
                    <select
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700 dark:bg-ink-900"
                    >
                      {EBOOK_GENRES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Cover Image (imgBB)</label>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 px-4 py-2.5 text-xs font-semibold hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-ink-700">
                    <Upload className="h-4 w-4" />
                    {uploadingCover ? 'Uploading...' : 'Upload to imgBB'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleCoverUpload}
                    />
                  </label>
                  <input
                    type="url"
                    required
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="Or paste cover image URL (https://...)"
                    className="flex-1 rounded-xl border border-stone-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">
                  Full Ebook Content / Description
                </label>
                <textarea
                  rows={8}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write or paste the chapters of your ebook..."
                  className="mt-1.5 w-full rounded-xl border border-stone-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={savingBook}
                  className="rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
                >
                  {savingBook
                    ? 'Saving...'
                    : editingId
                    ? 'Update Ebook'
                    : 'Publish Ebook'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setTab('manage');
                    }}
                    className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium dark:border-stone-700"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Sales History */}
          {tab === 'sales' && (
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-ink-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-700 dark:bg-ink-900">
                  <tr>
                    <th className="px-4 py-3.5">Ebook Title</th>
                    <th className="px-4 py-3.5">Buyer Name</th>
                    <th className="px-4 py-3.5">Purchase Date</th>
                    <th className="px-4 py-3.5">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-stone-500">
                        No sales recorded yet.
                      </td>
                    </tr>
                  ) : (
                    sales.map((s) => (
                      <tr
                        key={s._id}
                        className="border-b border-stone-100 dark:border-stone-800"
                      >
                        <td className="px-4 py-3.5 font-medium">
                          {s.ebook?.title || 'Ebook'}
                        </td>
                        <td className="px-4 py-3.5 text-stone-500">
                          {s.buyer?.name || 'Reader'}
                        </td>
                        <td className="px-4 py-3.5 text-stone-500">
                          {new Date(s.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                          ${Number(s.amount).toFixed(2)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Bookmarks */}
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
                      ${Number(book.price).toFixed(2)}
                    </p>
                  </Link>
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
