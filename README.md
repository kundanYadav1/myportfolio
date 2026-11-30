# Portfolio — kundanprasadyadav.com.np

Next.js (App Router) portfolio, styled with the Kosh design system and deployed to Cloudflare Workers through
[OpenNext](https://opennext.js.org/cloudflare) (`wrangler.jsonc`, worker name `myportfolio`).

## Sections

Navbar → Hero → Projects → Skills → Experience and education → Latest writing (hidden until the API returns
posts) → Questions (FAQ) → Contact.

## Content

Content is read at build time through `src/lib/api.ts`. The built-in content in `src/data/sample.ts` is used when
`API_URL` is unset or a request fails, so the site always builds with real content.

| Function           | Endpoint                        | Fallback            |
| ------------------ | ------------------------------- | ------------------- |
| `getProfile()`     | `GET /api/profile`              | `sample.profile`    |
| `getProjects()`    | `GET /api/projects`             | `sample.projects`   |
| `getExperience()`  | `GET /api/experience`           | `sample.experience` |
| `getLatestPosts()` | `GET /api/blogs?page=1&limit=3` | `sample.latestPosts` |

Skills, FAQ and phone are not served by the API yet. They always come from `sample.profile`.
Response shapes are in `src/types/content.ts`.

## Design

Tokens (light and dark) live in `src/app/globals.css` and use the Kosh names: `surface-*`, `ink`, `ink-muted`,
`brand`, `brand-tint`, `accent`, `line`. Fonts: Fraunces for the hero heading, Manrope for everything else.
Logo: the Kosh mark, unchanged from the design system (`src/app/icon.svg` favicon, `src/app/apple-icon.png`,
`public/kosh-icon.svg` in the navbar and footer). Social preview: `public/og-image.png`.

## Develop

```bash
cp .env.example .env.local   # optional
npm install
npm run dev                  # http://localhost:3000
npm run build
```

## Deploy

```bash
npm run preview   # build with OpenNext and run it locally on the Workers runtime
npm run deploy    # build and deploy the worker
```

Env vars: `API_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BLOG_URL` (see `.env.example`).
