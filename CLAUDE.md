# Axiora-home-website

Marketing and product website with subscription management UI. Static Astro site; Supabase handles auth directly from the browser.

The brand shared by the app and the website is in `../../axiora-branding/`: read `RULES.md` there first, and `mindset.md` before writing any text. After changing a color, run `python3 ../../axiora-branding/check.py`.

Design rules for this site are in `DESIGN.md`, the audience and voice in `PRODUCT.md`.

## Stack
- Astro 5 (static output, no SSR), TypeScript
- Plain CSS: tokens and shared classes in `src/styles/global.css`, the rest scoped in each component. No Tailwind.
- @fontsource-variable/readex-pro, @supabase/supabase-js, astro-icon (tabler)

## Run / Build
```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static output → dist/
npm run preview   # preview built site
```

## Key Folder Structure
```
src/
  pages/              # index, features, pricing, about, blog, legal, usage, coming-soon (download), 404
    auth/             # callback (Google and desktop login), reset-password
  layouts/Layout.astro  # head, header, footer, theme; every page uses it
  components/         # Header, AccountDialogs, Footer, Close, Privacy, Faq...
    home/             # homepage sections; Demo + Chart are the working report
  scripts/session.ts  # API calls with token refresh, desktop login handover
  data/               # shop.ts (sample file figures), faq.ts
  pages/sitemap.xml.ts  # list new public pages here
  assets/app/         # captures of the desktop app; replace them when the app changes
  lib/                # supabase.ts, auth.ts
```

## Communication
- **Backend API**: `import.meta.env.PUBLIC_API_URL` → defaults to `https://api.axiora.software`
- **Supabase**: `PUBLIC_SUPABASE_URL` + `PUBLIC_SUPABASE_ANON_KEY` (direct client-side SDK)
- No server-side API calls — all requests are browser-to-backend.

## Environment Variables
```
PUBLIC_SUPABASE_URL=https://<project>.supabase.co
PUBLIC_SUPABASE_ANON_KEY=<anon-key>
PUBLIC_API_URL=https://api.axiora.software
```
All vars must be prefixed `PUBLIC_` to be exposed to the browser in Astro.

## Active Constraints
- Static site: no Astro SSR adapter configured; all dynamic data is client-side JS. The one exception is `api/country.ts`, a Vercel function that returns the visitor's country.
- `/pricing` shows LE in Egypt and USD elsewhere. LE prices come from the backend (`cost_egp` on each plan); until every paid plan has one, Egypt sees USD. In dev, test with `/pricing?country=EG`. Checkout must decide the currency itself, never from this.
- `/?desktop_login=true&desktop_callback=<url>` hands the access token to the desktop app. `session.ts` only accepts Axiora's own backends; keep that check.
- `?account=create` or `?account=login` opens the account dialog. Any button can open it with `data-open-account`.
- The app sends column names, totals, sample rows and query results to an AI provider. Never write that data stays on the computer without saying so.
- Icon sets are tree-shaken at build time via the `include` list in `astro.config.mjs`; add new icons there before using them.
- Tokens are kept in localStorage (`access_token`, `refresh_token`, `user`) by `lib/auth.ts`; the Supabase SDK is loaded only for Google login and password reset.
