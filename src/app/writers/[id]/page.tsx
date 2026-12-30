'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { Ebook, User } from '@/types';
import EbookCard from '@/components/EbookCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { BadgeCheck } from 'lucide-react';

export default function WriterProfilePage() {
  const params = useParams();
  const id = params.id as string;

  const [writer, setWriter] = useState<User | null>(null);
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWriter() {
      try {
        const data = await apiFetch<{ writer: User; ebooks: Ebook[] }>(
          `/users/writer/${id}`
        );
        setWriter(data.writer);
        setEbooks(data.ebooks);
      } catch {
        setWriter(null);
      } finally {
        setLoading(false);
      }
    }
    if (id) loadWriter();
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading writer profile..." />;

  if (!writer) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-serif text-3xl font-bold">Writer not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start gap-6 rounded-3xl border border-stone-200 bg-white p-8 dark:border-stone-800 dark:bg-ink-800 sm:flex-row sm:items-center">
        <img
          src={
            writer.avatar ||
            'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'
          }
          alt={writer.name}
          className="h-20 w-20 rounded-full object-cover ring-2 ring-brand-400"
        />
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-3xl font-bold text-stone-900 dark:text-stone-100">
              {writer.name}
            </h1>
            {writer.isVerifiedWriter && (
              <BadgeCheck className="h-5 w-5 text-brand-600 dark:text-brand-400" />
            )}
          </div>
          <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
            {writer.bio || 'Independent author publishing original ebooks on Fable.'}
          </p>
        </div>
      </div>

      <h2 className="mt-10 font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
        Published Ebooks ({ebooks.length})
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {ebooks.map((ebook, idx) => (
          <EbookCard
            key={ebook._id}
            ebook={{ ...ebook, writer: { _id: writer._id, name: writer.name } }}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}
