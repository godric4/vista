# Vista

Godric Ikeji’s software development portfolio, built with Next.js App Router, TypeScript, Tailwind CSS, and pnpm.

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

Vista uses typed local data and a permanent Espresso & Cream palette. Edit [src/lib/data.ts](src/lib/data.ts) to update the profile or add, edit, and remove projects. Keep published slugs stable. Set `featured` to show a project on the homepage. Add real screenshots under `public/projects`, put the cover first in `gallery`, and give each image useful alt text. Use `caseStudy` for optional detail sections and publish links only when they are verified.

## Contact

Contact links open WhatsApp, the visitor’s email application, or the phone dialer. The public contact details in [src/lib/data.ts](src/lib/data.ts) are the source for all three actions. Keep the phone number in international format and confirm that any replacement details are intended for public use. The site requires no contact environment variables.

See [architecture and design](docs/portfolio-upgrade.md) and [validation and handover](docs/upgrade-progress.md).
