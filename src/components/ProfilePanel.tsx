'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import { uploadImageToImgBB } from '@/lib/imgbb';
import { User } from '@/types';
import toast from 'react-hot-toast';
import { Upload, Save } from 'lucide-react';

export default function ProfilePanel() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setAvatar(url);
      toast.success('Profile picture uploaded');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch<{ user: User }>('/auth/profile', {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify({ name, bio, avatar }),
      });
      await refreshUser();
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-ink-800">
      <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
        Profile Management
      </h2>
      <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
        Manage your public display name, bio, and avatar.
      </p>

      <form onSubmit={handleSave} className="mt-6 space-y-5">
        <div className="flex flex-wrap items-center gap-4">
          <img
            src={
              avatar ||
              'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'
            }
            alt={name}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-brand-300"
          />
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-ink-700">
            <Upload className="h-4 w-4" />
            {uploading ? 'Uploading...' : 'Upload Avatar (imgBB)'}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarUpload}
            />
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
            Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
            Email
          </label>
          <input
            type="email"
            disabled
            value={user?.email || ''}
            className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-100 px-4 py-2.5 text-sm text-stone-500 dark:border-stone-700 dark:bg-ink-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
            Bio
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell readers a bit about yourself..."
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
