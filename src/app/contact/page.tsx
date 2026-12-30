'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message received! Our editorial team will reply soon.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
        <Mail className="h-4 w-4" />
        Get in Touch
      </div>
      <h1 className="mt-2 font-serif text-4xl font-bold text-stone-900 dark:text-stone-100">
        Contact Us
      </h1>
      <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
        Have questions about publishing, orders, or reader accounts? Drop us a note.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-ink-800"
      >
        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
            Name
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
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
            Message
          </label>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-stone-700"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <Send className="h-4 w-4" />
          Send Message
        </button>
      </form>
    </div>
  );
}
