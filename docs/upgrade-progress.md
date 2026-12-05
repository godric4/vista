# Vista upgrade progress

## Phase 1

Work is on `feature/portfolio-modernization` from `origin/main` at `0bb7beb`. The separate local checkout’s uncommitted work was preserved. Next.js App Router, TypeScript, Tailwind CSS, and pnpm provide the current architecture.

- Rebuilt navigation, hero, projects, profile, skills, experience, education, contact, and footer with Obsidian & Copper tokens and persistent theme choices.
- Preserved original homepage anchors and signature typography. Added a project archive and slug-based detail pages driven by typed local content.
- Prioritized authentic 16:10 screenshots, kept available public demo and source links, and used branded fallbacks for Kivesta and Phoenix SMS.

| Area | Phase 1 changes |
| --- | --- |
| `src/app/` | Root layout, home page, global tokens, archive, project details, and 404 |
| `src/components/` | Navigation, theme, screenshot-first project cards and filtering, and direct contact links |
| `src/lib/data.ts` | Typed profile, timeline, and project data |
| `public/projects/` | Optimized screenshots and branded SVG fallback |
| `package.json`, `pnpm-lock.yaml` | Font and dependency update, lint and type check scripts |
| `README.md`, `docs/` | Local usage, design decisions, validation, and handover |

## Validation

- Frozen pnpm install, lint, TypeScript checks, production build, and Git whitespace checks passed. The build retains Next.js 15 and resolves version 15.5.29.
- Chromium checks at 360, 390, 768, 1024, 1280, and 1440 px passed for overflow, sticky header, reduced-motion scroll behavior, and 16:10 card frames. Mobile and desktop screenshots were visually inspected.
- Keyboard checks passed for focus visibility, skip navigation, menu activation, Escape, focus restoration, and anchor offsets. Light, dark, system changes, and saved preferences passed.
- Axe reported zero WCAG 2.0/2.1 A or AA violations for the homepage in light and dark at 390 and 1440 px, plus the archive and two representative detail pages.
- All seven project covers loaded when scrolled into view. Technology filtering, legacy homepage anchors, and the missing-project 404 passed.

## Phase 2 refinement

- Replaced Obsidian & Copper with a fixed Espresso & Cream theme.
- Featured Kivesta and CollaboBoard with authentic screenshot assets and source-reviewed case studies. Added the Phoenix SMS backend work to Currently building and retained the original archive.
- Kept typed local content with no new dependencies. Added canonical URLs and social preview metadata.

## Phase 2 validation

- Lint, TypeScript, Git whitespace checks, and the production build passed.
- Production Chromium checks passed at 360, 390, 768, 1024, 1280, and 1440 px. Verified keyboard navigation, reduced motion, sticky-header offsets, project filtering, legacy anchors, 404 handling, and optimized covers.
- Axe reported zero violations for the tested WCAG 2.0 and 2.1 A/AA rules on the homepage, archive, and three case studies. Verified the homepage canonical and social preview image.

## Final refinement

Based on deployed `main` at `4a35e66`. Revised the hero and removed the résumé request and education sections. About now combines professional experience and skills in one layout. Replaced the contact form and its dependency with direct links using the previously published email and international phone number. Preserved the permanent Espresso & Cream palette, signature wordmark, featured projects, and all case-study content.

- Frozen pnpm install, lint, TypeScript, production build, and Git whitespace checks passed.
- Chromium passed at 360, 390, 768, 1024, 1280, and 1440 px with no horizontal overflow. Verified the wide desktop headline, keyboard navigation, sticky anchors, reduced motion, screenshot loading, project filtering, metadata, and the missing-project page.
- Axe reported zero violations on the tested homepage, archive, and case-study pages. All three contact links matched the published details and supported keyboard activation. Browser tests intercepted the actions before opening an external application.
