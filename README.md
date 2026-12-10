# janriis.github.io

Personal website of Jan Riis Sørensen, built with [Astro](https://astro.build) and hosted on GitHub Pages at <https://janriis.github.io>.

Static output, no UI framework, light/dark mode (follows the system, with a manual toggle).

## Develop

Requires Node 22.23.4+ (see `.nvmrc`; Node 24 recommended).

```sh
npm install
npm run dev       # http://localhost:4321 — drafts are visible here
npm run build     # type-check + production build to ./dist (drafts excluded)
npm run preview   # serve ./dist locally
```

## Content

All content lives in `src/content/` as Markdown with validated frontmatter (schemas in `src/content.config.ts`).

| Collection | Folder | Notes |
| --- | --- | --- |
| Talks | `src/content/talks/` | `title`, `event`, `city`, optional `date`, `coPresenters`, `slides`, `video`. **Upcoming vs. past is computed from `date` at build time** — never set by hand. Talks without a date are listed as "date to be confirmed". |
| Projects | `src/content/projects/` | `title`, `description`, optional `url` / `repo`, `tags`, `order`. |
| Blog | `src/content/blog/` | `title`, `description`, `pubDate`, optional `updatedDate`, `draft`. Posts with `draft: true` are shown in dev only and never built in production (pages and RSS). |

The RSS feed is generated at `/rss.xml`.

Placeholder text is marked `TODO:` — search for it (`grep -rn TODO src`) before publishing.

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` using the official `actions/deploy-pages`. It also rebuilds daily so the talks split stays current. Pull requests run `.github/workflows/build-check.yml`.

**One-time setup:** in the repository go to *Settings → Pages → Build and deployment → Source* and select **GitHub Actions**.
