# Civilia Developments — Website

## Project Overview

Marketing website for **Civilia Developments**, an Egyptian real estate developer.
Built with **Next.js** (App Router), **TypeScript**, **Tailwind CSS**, **next-intl** (i18n), GSAP, and Framer Motion.

## Architecture

```
src/
  app/[locale]/        # Route pages (home, about, news, projects, careers, contact)
  components/          # Feature-grouped UI components
  lib/
    api.ts             # CMS API calls (Wagtail)
    data.ts            # Static/local data
  i18n/                # next-intl config and navigation helpers
```

## Steep Mall page

`/en/projects/steep-mall` and `/ar/المشاريع/steep-mall`, linked from the Projects dropdown.

- Everything it needs is in `src/steep/` (words in `lib/content.ts`, styles in `steep.css`, motion in `lib/experience.js`) and `public/steep/`.
- It has its own root layout (`src/app/(steep)`), so its styles never mix with the rest of the site (`src/app/(site)`). Links between the two are full page loads.
- Its navbar and footer use the site's own words from `messages/`.
- The three forms (contact, careers, Steep) send through `src/lib/web3forms.ts` to one inbox; the sender name, the subject and the `form` field say which one a message came from.

## GitHub Pages copy

Every push to `main` builds a copy without a server (`scripts/pages.mjs`, `.github/workflows/pages.yml`) and publishes it.
In the copy the news articles are missing (they come from the dashboard), the Arabic pages use the English addresses, and search engines are told to skip it.
The normal build (`npm run build`) is not affected.

## Admin Dashboard Integration

The website content is managed through an **admin dashboard** backed by a **Wagtail CMS** REST API.

Base API URL is set via the `NEXT_PUBLIC_WAGTAIL_API_URL` environment variable (defaults to `http://127.0.0.1:8000/api/v2`).
All CMS fetch logic lives in [src/lib/api.ts](src/lib/api.ts).

### News — Done
News articles are fully wired to the admin dashboard.
- API page type: `home.CiviliaNewsPage`
- Fetching helpers: `fetchNewsItems()` and `fetchNewsItemBySlug()` in `src/lib/api.ts`
- News list page revalidates every 60 seconds; individual article pages use `no-store`.
- To add/edit/remove a news article, use the Wagtail admin — no code change needed.

### Projects — Planned
Projects are currently static (hardcoded components under `src/components/projects/`).
The next milestone is connecting projects to the admin dashboard so new projects can be created and managed without touching code.
- Will follow the same Wagtail API pattern used for news.
- A new `fetchProjects()` helper will be added to `src/lib/api.ts`.
- Project detail pages will become dynamic routes similar to `src/app/[locale]/news/[slug]/page.tsx`.

## Dev Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run lint     # ESLint
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WAGTAIL_API_URL` | Wagtail CMS base URL (e.g. `https://seodashboard.respect-solutions.cloud/api/v2`) |
