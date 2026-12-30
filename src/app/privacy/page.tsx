export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <span className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
        Legal
      </span>
      <h1 className="mt-2 font-serif text-4xl font-bold text-stone-900 dark:text-stone-100">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
        <p>
          Fable respects your privacy. We collect only the information required to
          authenticate your account, deliver purchased ebooks, and process writer
          publishing verifications securely via Stripe.
        </p>
        <p>
          Passwords are hashed using industry-standard algorithms and never stored in
          plain text. Payment card details are handled directly by Stripe and never
          touch our servers.
        </p>
      </div>
    </div>
  );
}
