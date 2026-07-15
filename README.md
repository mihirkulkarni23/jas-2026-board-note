# JAS 2026 Board Note — WisdmLabs Services Division

A structured, presentation-ready web version of the board note
*"AMJ 2026 Review and JAS 2026 Execution Plan"* (14 July 2026). Built to be
presented as a live page instead of the source PDF, and shared afterward as a link.

The *In-person speaking notes* section of the source PDF is intentionally excluded.

## Stack
- Next.js 14 (App Router) + React 18 + TypeScript
- No CSS framework — brand tokens (navy `#1B2B4B`, orange `#E07B39`) in `app/globals.css`, matching the WisdmLabs MARP theme.

## Layout
Single scrolling document with a sticky section nav, scroll-progress bar, KPI strip,
and the two portfolio/channel tables. All content lives in `app/content.ts`.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy to Vercel
Push this folder to a Git repo and import it in Vercel — it auto-detects Next.js.
No environment variables required. Or, from this directory:
```bash
npx vercel        # preview
npx vercel --prod # production
```

## Files
- `app/content.ts` — all board-note copy (edit here to update text)
- `app/page.tsx` — page structure / section rendering
- `app/TopNav.tsx` — sticky nav, active-section highlight, scroll progress
- `app/globals.css` — brand styling
