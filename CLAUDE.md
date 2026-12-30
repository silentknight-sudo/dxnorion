# CLAUDE.md — DXN Orion

Pre-launch marketing site + lead CRM/blog admin for **DXN Orion**, Sector 22D, Yamuna Expressway (YEIDA), Greater Noida. Live domain: https://www.dxn-orion.com

## Commands
- `npm run dev` / `npm start` — runs `server.ts` via tsx (Express + Vite middleware in dev, serves `dist/` in prod)
- `npm run build` — `vite build` to `dist/`
- `npm run lint` — `tsc --noEmit` (the only check; there are no tests)

## Architecture (actual, as of Oct 2026)
- **Frontend:** React 19 + TypeScript + Tailwind v4, single SPA in `src/` (`App.tsx` does client-side routing; pages in `src/pages/`, admin in `src/pages/admin/`).
- **Backend:** `server.ts` (Express). On Vercel it runs as a serverless function via `api/index.ts`; `vercel.json` rewrites `/api/*`, `/sitemap.xml`, `/robots.txt`, `/blog/rss.xml` to it and everything else to `index.html`.
- **Data:** `src/server/db.ts` keeps a JSON store (`data/db.json`) synced with **Firebase Firestore** (`src/lib/firebase.ts`, `firestoreService.ts`, rules in `firestore.rules`). Leads, posts and site settings live in Firestore.
  - README / `prisma/` / `.env.example` still describe Cloud SQL + Prisma + GCS; that stack is **not** wired up in code — treat as stale.
- **Images:** admin uploads go through `/api/admin/upload`; `src/utils/imageCompressor.ts` compresses client-side to stay under Firestore's 1 MB doc limit.
- **Admin auth:** cookie/JWT via `/api/admin/*` and `src/utils/adminAuth.ts`.
- **Tracking:** `src/utils/analytics.ts` — `trackEvent`/`fireLeadConversion`; `loadTrackingScripts()` (called in `main.tsx`) injects GA4 / Google Ads / Meta Pixel only when `VITE_GA4_ID`, `VITE_GOOGLE_ADS_ID`, `VITE_META_PIXEL_ID` are set at build time.

## SEO conventions (from the HOTH audit, Oct 2026)
- `index.html` holds the head SEO: title ≤60 chars, meta description 120–160 chars, canonical `https://www.dxn-orion.com/`, hreflang `en-IN` + `x-default`, OG/Twitter cards, JSON-LD `@graph` (ApartmentComplex, RealEstateListing, Organization, WebSite, FAQPage, BreadcrumbList).
- `#root` contains static crawlable HTML (H1, price list, location, amenities, FAQs, address) for search/AI crawlers; React replaces it on mount. Keep it in sync with HomePage facts.
- One H1 per page containing "DXN Orion Sector 22D Yamuna Expressway"; headings must not skip levels (H2 → H3, no H4 directly under H2).
- Target keywords: DXN Orion, DXN Orion Sector 22D, DXN Orion Yamuna Expressway, DXN Orion price list / floor plan, 3 & 4 BHK Yamuna Expressway, flats near Jewar / Noida International Airport, YEIDA Sector 22D.
- Sitemap, robots.txt and RSS are generated in `server.ts`.

## Brand / business facts
- Logo: `public/logo.png` (ORION Yamuna Expressway, 178×63, dark text).
- Theme (Oct 2026, property-portal style, light): white bg, alt sections `#F4F6FA`, ink `#111827`, body text `#4B5563`, borders `#E5E7EB`, brand blue `#0E4D92`, CTA orange `#F26522` (hover `#D9541A`); headings Poppins, body Open Sans. Tokens in `src/index.css` `@theme`. Avoid dark/gold glassmorphism, serif headings and gradient text. Text over photos stays white on a `from-black/..` overlay.
- Old blog HTML in Firestore still has dark-theme classes; `.post-body` overrides in `index.css` remap them.
- Sales phone: +91 72172 27777 (also in `App.tsx` / `db.ts` defaults). Keep JSON-LD phone in sync.
- Address used: Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway, Greater Noida, Uttar Pradesh (PIN to be confirmed: builder shows 203301).
- Unit sizes (saleable area): 3 BHK 2,160–2,300, 3 BHK + Servant 2,740–2,865, 4 BHK 3,415 sq.ft; approx. 10.5 acres, 7 Art Deco-inspired towers.
- RERA: UPRERAPRJ880689/10/2026 dated 08-10-2026 (promoter Emerald Promoters Pvt. Ltd.). Price on request until builder supplies a dated price list. Operator: Elite Capital Advisors (agent reg. to be supplied); not the official project website.

## Gotchas
- Running `bun install`/`npm i` rewrites `bun.lock`; don't commit that unless dependencies actually changed.
- `public/uploads/` contains admin-uploaded files committed to the repo.
- Site verification: set `GSC_VERIFICATION` / `BING_VERIFICATION` env vars (token only); `vite.config.ts` injects them at `<!--site-verification-->`. IndexNow key file is `public/<key>.txt` (key in `server.ts`); published posts auto-submit, admin "ping" submits all URLs.
- Outstanding off-code SEO tasks: GSC/Bing verification tokens, real tracking IDs, social profiles + `sameAs`, SPF/DMARC DNS, Google Business Profile.

## Per-page SEO (server + client)
- Keyword landing pages `/price-list` and `/faq` come from `LANDING_PAGES`/`FAQ_ITEMS` in `src/seo/pages.ts`, rendered by `src/pages/LandingPage.tsx`. Use both "DXN Orion" and "Orion DXN" word orders (competitor domain oriondxn.co.in).
- `src/seo/pages.ts` — single source of per-route title/description/crawlable body. Edit here when adding a page.
- `src/server/seoRender.ts` — in production/Vercel, `server.ts` renders every non-file, non-API URL through this: page-specific `<title>`, meta, canonical, hreflang, OG/Twitter, JSON-LD (WebPage/BlogPosting/CollectionPage/Breadcrumb/FAQ) and HTML inside `<!--seo-root-start-->…<!--seo-root-end-->` in `index.html` (keep those markers). Unknown URLs return 404; `/blog/tag/*` is noindex.
- `vercel.json` 301-redirects dxnorion.com / www.dxnorion.com (a second Vercel project) to https://www.dxn-orion.com, the only canonical domain. It also rewrites all non-static paths to `api/index.ts` and bundles `dist/index.html` into the function (`includeFiles`).
- `src/seo/applySeo.ts` updates the same tags on client-side navigation (`App.tsx`, `BlogPostPage.tsx`).
