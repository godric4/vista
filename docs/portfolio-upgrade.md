# Vista portfolio architecture

## Baseline and architecture

Phase 1 started from the clean `godric4/vista` remote default branch `main` at `0bb7beb`. The older local checkout contained uncommitted layout, dashboard, and login changes and was left untouched. Development took place in an independent clone on `feature/portfolio-modernization`.

Vista already used Next.js App Router, TypeScript, Tailwind CSS, and pnpm. Keeping App Router avoids a migration and gives the portfolio pre-rendered pages, metadata, project slug routes, and a clear place for future case studies and blog posts. Phase 1 uses typed local data. The disconnected Sanity scaffold and its dependencies were removed from the Phase 1 runtime. Phase 2 can add the integration against the typed data contract. GitHub shows Production deployment records and the repository advertises a Vercel site. No deployment settings changed.

## Design and routes

Phase 2 sets a permanent Espresso & Cream palette and removes the Phase 1 theme selector and preference storage. The wordmark still uses Satisfy, with Space Grotesk, Geist, and JetBrains Mono for the rest of the site. Homepage featured cards use a wider two-column layout. The archive preserves every previous project.

| Token | Espresso & Cream |
| --- | --- |
| Background | `#1C1714` |
| Surface | `#29211D` |
| Accent | `#C89B6D` |
| Primary text | `#F5EFE6` |
| Secondary text | `#B5A497` |
| Border | `#40342C` |

Existing `/`, `/#top`, `/#projects`, `/#about`, and `/#contact` URLs still work. Professional experience is directly readable alongside technical skills. The new archive and project details live at `/projects` and `/projects/[slug]`. The same typed models support optional case study links and screenshot galleries. Extend each existing project slug with an approved case study when available. Reserve `/blog` and `/blog/[slug]` for published articles with slugs, titles, summaries, publication dates, and typed body content. There is no public blog route until it has approved content.

## Content and contact

The featured projects are Kivesta and CollaboBoard. The supplied Kivesta screenshot is the cover. The supplied CollaboBoard capture is in the gallery alongside its clean dashboard cover. The assets were optimized locally and trimmed to remove desktop chrome and the browser tooltip. The 16:10 image frames preserve the resulting proportions. Phoenix SMS uses a branded fallback and is identified as backend work in progress.

Kivesta’s local source supports the documented frontend architecture, dashboard, onboarding, PWA foundations, and backend integration work. Its preview runs a browser-local demo. The case study gives team and individual contributions separately and leaves production offline synchronisation unverified. CollaboBoard’s project sources document local persistence, Markdown task descriptions and simulated cross-tab updates. Phoenix SMS’s backend source confirms the Express, TypeScript, Prisma and PostgreSQL stack and the student report workflow.

Keep project data in `src/lib/data.ts`. Typed case-study sections fit the current content and keep the editing workflow in one place. Markdown or MDX can be reconsidered if longer articles justify it.

The homepage pairs the hero headline with its supporting copy and actions on wide screens. The About section combines the profile, professional experience, and technical skills in one reading sequence, while retaining the original experience anchor.

Contact uses direct WhatsApp, email, and telephone links built from the verified public profile details. GitHub and LinkedIn remain available in the footer. No contact service or environment configuration is required.
