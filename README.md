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

## Posts

The `/posts` page lists Jan's and Neuphlo's posts on X and LinkedIn, newest first. The data lives in `src/data/posts.json` and is **maintained by a daily automation** — it is updated without touching code. Posts are links and short excerpts only: no embeds, trackers or external requests.

`src/data/posts.json` is an array of:

```json
{
  "id": "2131003336094544313",
  "platform": "x",
  "account": "jan",
  "url": "https://x.com/JanRiisSrensen1/status/2131003336094544313",
  "date": "2026-12-10T12:29:22.000Z",
  "text": "Full post text. The page shows an excerpt of about 280 characters."
}
```

| Field | Rules |
| --- | --- |
| `id` | Non-empty string, the platform's post id. Together with `platform` it is the dedupe key. |
| `platform` | `"x"` or `"linkedin"`. |
| `account` | `"jan"` or `"neuphlo"`. |
| `url` | `https` link to the original post. |
| `date` | ISO 8601 string, e.g. `2026-12-10T12:29:22.000Z`. |
| `text` | Full post text (line breaks kept). |

The build validates this file and fails with a message naming the offending entry if it is malformed (shared validator: `src/lib/posts-validate.mjs`).

To add posts, write the new entries to a JSON array (same shape) and run:

```sh
node scripts/add-posts.mjs new-posts.json            # merge into src/data/posts.json
node scripts/add-posts.mjs new-posts.json --dry-run  # report only, change nothing
```

The script validates every entry, dedupes by `platform` + `id` (an existing entry wins unless the new one has different `text`, in which case only the text is updated), sorts newest first, writes the file and prints how many entries were added / updated / skipped. It exits non-zero on invalid input and leaves `posts.json` untouched. No dependencies, plain Node.

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` using the official `actions/deploy-pages`. It also rebuilds daily so the talks split stays current. Pull requests run `.github/workflows/build-check.yml`.

**One-time setup:** in the repository go to *Settings → Pages → Build and deployment → Source* and select **GitHub Actions**.
