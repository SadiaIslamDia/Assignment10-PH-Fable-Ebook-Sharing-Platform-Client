export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <span className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
        Our Story
      </span>
      <h1 className="mt-2 font-serif text-4xl font-bold text-stone-900 dark:text-stone-100">
        About Fable
      </h1>
      <div className="mt-6 space-y-5 text-base leading-relaxed text-stone-600 dark:text-stone-300">
        <p>
          Fable is a digital ebook sharing platform built to connect curious readers and
          collectors directly with independent writers around the world.
        </p>
        <p>
          Traditional publishing often leaves emerging voices waiting on gatekeepers. On
          Fable, verified writers can publish original manuscripts, manage their
          catalogs, and earn directly from every reader who purchases their work.
        </p>
        <p>
          Readers enjoy a distraction-free reading room, curated genre discovery,
          wishlist and bookmark tools, and instant access to purchased titles.
        </p>
      </div>
    </div>
  );
}
