# Vista

Godric Ikeji’s frontend development portfolio, built with Next.js App Router, TypeScript, Tailwind CSS, and pnpm.

## Local development

Use Node.js 22 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Portfolio content

Vista uses typed local data and a permanent Espresso & Cream palette. Edit [src/lib/data.ts](src/lib/data.ts) to update the profile or add, edit, and remove projects. Keep published slugs stable. Set `featured` to show a project on the homepage. Add real screenshots under `public/projects`, put the cover first in `gallery`, and give each image useful alt text. Use `caseStudy` for optional detail sections and publish links only when they are verified. Set `profile.resume` when a verified public résumé is available. The site offers an email request in the meantime.

## Contact

The browser form uses Vista’s existing EmailJS service. Set these in `.env.local` before building:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

Use the EmailJS public key. Set provider-side origin and abuse controls in EmailJS. The site validates required fields and includes a basic hidden-field spam filter. When configuration is absent, Vista shows the direct email link and explains that the form is unavailable.

See [architecture and design](docs/portfolio-upgrade.md) and [validation and handover](docs/upgrade-progress.md).
