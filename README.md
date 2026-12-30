# Fable – Ebook Sharing Platform (Client)

Frontend web application for **Fable**, a digital ebook sharing platform connecting readers, collectors, and independent writers worldwide. Built with Next.js App Router, Tailwind CSS, Framer Motion, BetterAuth, Recharts, and `next-themes`.

## Live URL
- **Live Site:** https://assignment10-ph-fable-ebook-sharing-zeta.vercel.app
- **Backend API:** https://assignment10-ph-fable-ebook-sharing.vercel.app

## Purpose
Fable democratizes access to independent literature by giving emerging writers a studio to publish and sell original ebooks while offering readers a refined, distraction-free discovery and reading experience.

## Key Features
- **Responsive Editorial UI:** Warm parchment light theme & deep ink dark mode toggle (`next-themes`) persisted in `localStorage`.
- **Home Page:** Animated hero carousel, Featured Ebooks (6 latest/featured), Top Writers showcase, and Ebook Genres grid using Framer Motion.
- **Browse Ebooks:** Search by title/writer, filter by genre, price range, and availability (Available / Sold), sort by newest or price, and paginate results.
- **Ebook Details & Content Protection:** Read-only preview for guests; full ebook content unlocked after Stripe Checkout purchase, with Bookmark and Wishlist toggles.
- **Authentication:** Email/password registration & login with JWT (7-day expiry), Google OAuth via BetterAuth, and post-registration role selection (`user` or `writer`).
- **Role-Based Dashboards:**
  - **Reader (`/dashboard/user`):** Purchased ebooks gallery, purchase history table, bookmarks, wishlist with quick purchase, and profile management.
  - **Writer (`/dashboard/writer`):** One-time writer verification payment, add/edit/delete/publish-unpublish ebooks with imgBB cover uploads, bookmarks, and sales history.
  - **Admin (`/dashboard/admin`):** Analytics overview cards, monthly sales bar chart & genre distribution pie chart (Recharts), user role management, ebook moderation, and transaction ledger.

## NPM Packages Used
- `next` – React framework (App Router)
- `react` & `react-dom` – UI library
- `tailwindcss` – Utility-first CSS framework
- `framer-motion` – Smooth page, card, and carousel animations
- `next-themes` – Persistent dark/light mode toggle
- `better-auth` – Google OAuth authentication flow
- `recharts` – Admin analytics bar and pie charts
- `lucide-react` – Crisp UI icons
- `react-hot-toast` – API error and success toast notifications

## Environment Variables
Create a `.env.local` file in `client` based on `.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

## Running Locally
```bash
npm install
npm run dev
```

## Admin Credentials
- **Email:** `admin@fable.com`
- **Password:** `Admin@123`
