'use client';

import { useEffect, useState } from 'react';
import DashboardGuard from '@/components/DashboardGuard';
import ProfilePanel from '@/components/ProfilePanel';
import { apiFetch } from '@/lib/api';
import { AdminStats, Ebook, Transaction, User, UserRole } from '@/types';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import {
  BarChart3,
  Users,
  BookOpen,
  Receipt,
  User as UserIcon,
  Trash2,
  Eye,
  EyeOff,
  DollarSign,
  ShoppingBag,
  Feather,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

type AdminTab = 'overview' | 'users' | 'ebooks' | 'transactions' | 'profile';

const PIE_COLORS = ['#d97a3d', '#0f766e', '#6366f1', '#e11d48', '#ca8a04', '#0284c7'];

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [sRes, uRes, eRes, tRes] = await Promise.all([
        apiFetch<AdminStats>('/admin/stats', { auth: true }),
        apiFetch<{ users: User[] }>('/admin/users', { auth: true }),
        apiFetch<{ ebooks: Ebook[] }>('/admin/ebooks', { auth: true }),
        apiFetch<{ transactions: Transaction[] }>('/admin/transactions', { auth: true }),
      ]);
      setStats(sRes);
      setUsers(uRes.users || []);
      setEbooks(eRes.ebooks || []);
      setTransactions(tRes.transactions || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') loadAdminData();
  }, [user]);

  const handleRoleChange = async (userId: string, role: UserRole) => {
    try {
      await apiFetch(`/admin/users/${userId}/role`, {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify({ role }),
      });
      toast.success('User role updated');
      loadAdminData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update role');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Delete this user permanently?')) return;
    try {
      await apiFetch(`/admin/users/${userId}`, { method: 'DELETE', auth: true });
      toast.success('User deleted');
      loadAdminData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete user');
    }
  };

  const handleToggleEbookStatus = async (book: Ebook) => {
    const nextStatus = book.status === 'published' ? 'unpublished' : 'published';
    try {
      await apiFetch(`/admin/ebooks/${book._id}/status`, {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify({ status: nextStatus }),
      });
      toast.success(`Ebook ${nextStatus}`);
      loadAdminData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  const handleDeleteEbook = async (bookId: string) => {
    if (!confirm('Delete this ebook permanently?')) return;
    try {
      await apiFetch(`/admin/ebooks/${bookId}`, { method: 'DELETE', auth: true });
      toast.success('Ebook deleted');
      loadAdminData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete ebook');
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Analytics Overview', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'users', label: 'Manage Users', icon: <Users className="h-4 w-4" /> },
    { id: 'ebooks', label: 'Manage Ebooks', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'transactions', label: 'Transactions', icon: <Receipt className="h-4 w-4" /> },
    { id: 'profile', label: 'Profile', icon: <UserIcon className="h-4 w-4" /> },
  ];

  return (
    <DashboardGuard allowedRoles={['admin']}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800">
          <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Admin Control Center
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Monitor platform revenue, manage user roles, moderate ebooks, and audit transactions.
          </p>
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

        <div className="mt-6">
          {/* Analytics Overview */}
          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-ink-800">
                  <div className="flex items-center justify-between text-stone-500">
                    <span className="text-xs font-semibold uppercase">Total Users</span>
                    <Users className="h-4 w-4 text-brand-600" />
                  </div>
                  <p className="mt-2 font-serif text-3xl font-bold">
                    {loading ? '...' : stats?.totalUsers ?? 0}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-ink-800">
                  <div className="flex items-center justify-between text-stone-500">
                    <span className="text-xs font-semibold uppercase">Total Writers</span>
                    <Feather className="h-4 w-4 text-amber-600" />
                  </div>
                  <p className="mt-2 font-serif text-3xl font-bold">
                    {loading ? '...' : stats?.totalWriters ?? 0}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-ink-800">
                  <div className="flex items-center justify-between text-stone-500">
                    <span className="text-xs font-semibold uppercase">Ebooks Sold</span>
                    <ShoppingBag className="h-4 w-4 text-emerald-600" />
                  </div>
                  <p className="mt-2 font-serif text-3xl font-bold">
                    {loading ? '...' : stats?.totalEbooksSold ?? 0}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-ink-800">
                  <div className="flex items-center justify-between text-stone-500">
                    <span className="text-xs font-semibold uppercase">Total Revenue</span>
                    <DollarSign className="h-4 w-4 text-brand-600" />
                  </div>
                  <p className="mt-2 font-serif text-3xl font-bold">
                    ${loading ? '...' : Number(stats?.totalRevenue ?? 0).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800">
                  <h2 className="font-serif text-lg font-bold">Monthly Sales Revenue</h2>
                  <div className="mt-4 h-72 w-full">
                    {stats?.monthlySales && stats.monthlySales.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats.monthlySales}>
                          <XAxis dataKey="month" fontSize={12} />
                          <YAxis fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="revenue" fill="#d97a3d" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-stone-500">
                        No completed sales data yet.
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800">
                  <h2 className="font-serif text-lg font-bold">Ebooks by Genre</h2>
                  <div className="mt-4 h-72 w-full">
                    {stats?.ebooksByGenre && stats.ebooksByGenre.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={stats.ebooksByGenre}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            label
                          >
                            {stats.ebooksByGenre.map((_, idx) => (
                              <Cell
                                key={idx}
                                fill={PIE_COLORS[idx % PIE_COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-stone-500">
                        No genre distribution data yet.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Manage Users */}
          {tab === 'users' && (
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-ink-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-700 dark:bg-ink-900">
                  <tr>
                    <th className="px-4 py-3.5">Name</th>
                    <th className="px-4 py-3.5">Email</th>
                    <th className="px-4 py-3.5">Role</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr
                      key={u._id}
                      className="border-b border-stone-100 dark:border-stone-800"
                    >
                      <td className="px-4 py-3.5 font-medium">{u.name}</td>
                      <td className="px-4 py-3.5 text-stone-500">{u.email}</td>
                      <td className="px-4 py-3.5">
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handleRoleChange(u._id, e.target.value as UserRole)
                          }
                          className="rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-semibold dark:border-stone-700 dark:bg-ink-900"
                        >
                          <option value="user">user</option>
                          <option value="writer">writer</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(u._id)}
                          className="rounded-lg border border-stone-200 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-stone-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Manage All Ebooks */}
          {tab === 'ebooks' && (
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-ink-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-700 dark:bg-ink-900">
                  <tr>
                    <th className="px-4 py-3.5">Title</th>
                    <th className="px-4 py-3.5">Writer</th>
                    <th className="px-4 py-3.5">Price</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ebooks.map((book) => (
                    <tr
                      key={book._id}
                      className="border-b border-stone-100 dark:border-stone-800"
                    >
                      <td className="px-4 py-3.5 font-medium">{book.title}</td>
                      <td className="px-4 py-3.5 text-stone-500">
                        {book.writer?.name || 'Writer'}
                      </td>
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
                            onClick={() => handleToggleEbookStatus(book)}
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
                            onClick={() => handleDeleteEbook(book._id)}
                            className="rounded-lg border border-stone-200 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-stone-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* View All Transactions */}
          {tab === 'transactions' && (
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-ink-800">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-stone-700 dark:bg-ink-900">
                  <tr>
                    <th className="px-4 py-3.5">Transaction ID</th>
                    <th className="px-4 py-3.5">Type</th>
                    <th className="px-4 py-3.5">User/Writer Email</th>
                    <th className="px-4 py-3.5">Amount</th>
                    <th className="px-4 py-3.5">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-stone-500">
                        No transactions recorded yet.
                      </td>
                    </tr>
                  ) : (
                    transactions.map((tx) => (
                      <tr
                        key={tx._id}
                        className="border-b border-stone-100 dark:border-stone-800"
                      >
                        <td className="px-4 py-3.5 font-mono text-xs">
                          {tx.transactionId.slice(0, 22)}...
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800 dark:bg-brand-900/40 dark:text-brand-300">
                            {tx.type === 'publishing_fee' ? 'Publishing Fee' : 'Purchase'}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-stone-500">{tx.userEmail}</td>
                        <td className="px-4 py-3.5 font-semibold">
                          ${Number(tx.amount).toFixed(2)}
                        </td>
                        <td className="px-4 py-3.5 text-stone-500">
                          {new Date(tx.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'profile' && <ProfilePanel />}
        </div>
      </div>
    </DashboardGuard>
  );
}
