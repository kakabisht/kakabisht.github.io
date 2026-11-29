# Testing

This site has two kinds of automated check:

- **Unit tests** (Vitest) for the code that brings content in from outside the repository:
  the one-time WordPress import and the docsbot documentation sync.
- **Build checks**: linting, type checking, formatting, CSS rules and a validation of the
  built `/blogs` page.

None of the tests touch the network. HTTP is replaced with fake `fetch` functions, and
anything written to disk goes into a temporary folder that is deleted after each test.

## Run the checks

```bash
npm ci                  # install exact dependencies
npm test                # unit tests (Vitest), once
npm run test:watch      # unit tests, re-run on every change
npm run lint            # ESLint
npm run check           # Astro and TypeScript type checking
npm run format:check    # Prettier
npm run stylelint       # CSS rules
npm run build           # build the site into dist/
npm run validate:blogs  # check the built blog against src/content/blog (run after build)
```

Before pushing a change, run at least `npm test`, `npm run lint`, `npm run check` and
`npm run build`.

## Where the tests are

| File                                                               | Tests    | What it covers                                                                                |
| ------------------------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------- |
| [`tests/wordpress-import.test.ts`](tests/wordpress-import.test.ts) | 16       | converting WordPress posts to Markdown: images, links, code, tables, front matter             |
| [`tests/wordpress.test.ts`](tests/wordpress.test.ts)               | 10       | the WordPress REST client and post normalisation, which the importer uses                     |
| [`tests/docsbot.test.ts`](tests/docsbot.test.ts)                   | 16       | turning the Docs-toolkit `docs/` folder into `/docsbot` pages, the sync, and the docs sidebar |
| [`tests/images.test.ts`](tests/images.test.ts)                     | 7        | width, height, lazy loading and phone-sized copies for Markdown images                        |
| [`scripts/validate-blog-build.ts`](scripts/validate-blog-build.ts) | 1 script | the built blog matches `src/content/blog/`                                                    |

Vitest picks up files matching `tests/**/*.test.ts` (see [`vitest.config.ts`](vitest.config.ts)).

> [!IMPORTANT]
> `.gitignore` ignores everything in `tests/` except named test files. When you add a test
> file, add a `!tests/<name>.test.ts` line to `.gitignore`, or it will not be committed.

## WordPress import tests

File: [`tests/wordpress-import.test.ts`](tests/wordpress-import.test.ts)

Code under test: [`scripts/import-wordpress.ts`](scripts/import-wordpress.ts), which imported
the posts from programmerprodigy.code.blog once. The import is not run again, but these
tests record how each WordPress construct was converted, which matters if you re-import a
post or read an imported one and wonder why it looks the way it does.

### Images

| Test                                                            | Verifies                                                                                                                                                                                       |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| prefers the original upload over a resized copy                 | `?w=1000` and other resizing parameters are dropped from WordPress media URLs, and `i0.wp.com` proxy URLs point at the image they proxy.                                                       |
| tries the image behind a DuckDuckGo proxy link                  | For `external-content.duckduckgo.com` links, the proxied image is tried after the proxy.                                                                                                       |
| finds each image once, skipping emoji, and reads data-orig-file | Repeated images are downloaded once, WordPress emoji images are skipped, and the full-size `data-orig-file` is tried first.                                                                    |
| gives readable, unique file names                               | Names come from the original file name, in lower case with hyphens. Clashes get `-2`, and unreadable names (such as Google Docs image IDs) get `image-<hash>`.                                 |
| uses the downloaded copy, or says the image is gone             | Images point at their copy in `public/blogs/<slug>/`. Captions become an italic line. An image that could not be downloaded becomes "_[Image no longer available: alt text]_" and is reported. |
| drops a link around an image to its own file or attachment page | A link from an image to its own full-size file or WordPress attachment page is removed, leaving the image.                                                                                     |

### Links

| Test                                                                 | Verifies                                                                                                                                  |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| points links to imported posts at /blogs/<slug>/, keeping the anchor | `programmerprodigy.code.blog/YYYY/MM/DD/<slug>/#part` becomes `/blogs/<slug>/#part`, and the blog's home page becomes `/blogs/`.          |
| leaves other links alone and reports other old-site pages            | External links are unchanged. Links to old-site pages that are not posts (such as `/about/`) are kept and listed in the migration report. |

### Blocks

| Test                                                            | Verifies                                                                                                                                                                        |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| turns SyntaxHighlighter blocks into fenced code with a language | `<pre class="brush: jscript">` becomes a `javascript` block. This guards a bug found during the import: a more general rule caught these blocks first and dropped the language. |
| keeps the language of core code blocks                          | `<code class="language-yaml">` becomes a `yaml` block.                                                                                                                          |
| turns verse blocks into paragraphs with their line breaks       | Verse blocks, which the old posts used for ordinary text, become paragraphs with line breaks, not code blocks. Markdown characters in them are escaped.                         |
| turns other preformatted blocks into plain code blocks          | `wp-block-preformatted` becomes a code block without a language.                                                                                                                |
| converts tables, using the first row as the header              | WordPress tables have no header row, so the first row is promoted to one, and the bold WordPress put around header text is dropped.                                             |
| removes bold that wraps a whole heading                         | `<h2><strong>Setup</strong></h2>` becomes `## Setup`.                                                                                                                           |
| removes Jetpack contact forms and counts them                   | Contact forms can't work on a static site, so they are removed and counted for the report.                                                                                      |

### Front matter

| Test                                                             | Verifies                                                                                                                                                                                       |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| records the original URL and leaves out an unchanged update date | Values are written as quoted JSON strings, so titles with quotes survive. `originalUrl` records where the post was first published, and `updated` is only written when it differs from `date`. |

## WordPress API tests

File: [`tests/wordpress.test.ts`](tests/wordpress.test.ts)

Code under test: [`src/data/wordpress.ts`](src/data/wordpress.ts) (`fetchWordPressPosts`,
`normalizeWordPressPosts`). The importer uses `normalizeWordPressPosts` for each post's
title, description, dates, categories, tags and cover image. These tests date from the
scheduled WordPress sync, which the import replaced.

### WordPress REST API

| Test                                                                                     | Verifies                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| requests published posts with embeds and follows the pagination headers                  | The first request goes to the WordPress.com API for `programmerprodigy.code.blog` with `status=publish`, `per_page=100`, `orderby=date`, `order=desc` and `_embed=1`. It asks for no `page` parameter, does not request post `content`, and passes an `AbortSignal`. With `X-WP-Total: 101` it fetches page 2 and returns all 101 posts in order. |
| allows a confirmed empty archive and rejects an empty payload without pagination headers | An empty list with `X-WP-Total: 0` is a valid empty archive. An empty list without pagination headers is an error (`pagination header`), so a broken response can't wipe the archive.                                                                                                                                                             |
| rejects pagination drift or missing records (3 cases)                                    | The sync fails when page 2 comes back empty while the total says 0 or 101 (`incomplete or changing archive`), or repeats a post already seen (`duplicate IDs`). This catches posts being published or deleted mid-sync.                                                                                                                           |
| retries a rate limit and honors Retry-After                                              | After a `429` with `Retry-After: 2`, the client waits exactly 2 seconds (checked with fake timers) and retries once.                                                                                                                                                                                                                              |
| surfaces server failures, timeouts and malformed API responses                           | A `503` is retried once, then fails with `HTTP 503 on page 1`. A timeout is retried after a second, then fails with `request failed on page 1`. A body that isn't JSON fails with `Unable to read the WordPress response`, and JSON that isn't a list fails as an incomplete archive.                                                             |

### Normalising published posts

| Test                                                                                    | Verifies                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| decodes entities and extracts the excerpt, image, terms, author, dates and original URL | HTML entities in titles, alt text, categories and author names are decoded. The excerpt is reduced to plain text: tags, the "Read More" link and `<script>` contents are removed. The featured image, categories, de-duplicated tags, author, ISO dates and original URL are kept. |
| handles missing metadata and invalid dates, and limits long excerpts                    | Missing embeds give empty values rather than errors. Impossible dates (`0000-00-00`, 30 February) become `null`. A `javascript:` image URL is dropped. Long excerpts are cut at a word boundary, end with `…`, and are at most 240 characters.                                     |
| uses publication order and keeps the newest revision of each ID                         | Drafts are removed. When a post ID appears twice, the most recently modified version wins, including a changed title and URL. Posts are sorted newest first; the local `date` is used when `date_gmt` is missing, and posts with invalid dates go last.                            |

## docsbot documentation tests

File: [`tests/docsbot.test.ts`](tests/docsbot.test.ts)

Code under test: [`src/lib/docsbot.ts`](src/lib/docsbot.ts) (routes, link rewriting,
front matter), [`scripts/sync-docsbot.ts`](scripts/sync-docsbot.ts) (reading from GitHub or
a local clone, writing the snapshot), [`src/data/docsbot-nav.ts`](src/data/docsbot-nav.ts)
(sidebar) and [`src/lib/nav.ts`](src/lib/nav.ts) (header highlighting).

The tests use a fixed set of published pages: `README.md`, `getting-started.md`,
`decisions.md`, `solutions/check.md` and `reference/cli.md`.

### Routes

| Test                                     | Verifies                                                                                                                                                                             |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| maps docs paths to routes under /docsbot | `README.md` → `/docsbot/`, `getting-started.md` → `/docsbot/getting-started/`, `solutions/check.md` → `/docsbot/solutions/check/`, and a folder's `README.md` → that folder's route. |
| writes README.md as index.md             | `README.md` files are stored as `index.md` in the content collection, at any depth. Other files keep their names.                                                                    |

### Rewriting one link (`rewriteTarget`)

| Test                                                           | Verifies                                                                                                                                                                                                                    |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| points published pages at their routes and keeps the anchor    | Relative links to published pages, including `../` links, become site routes, and the `#anchor` is kept.                                                                                                                    |
| sends files outside the docs, and unpublished pages, to GitHub | Links to repository files outside `docs/` (`docsbot.example.yml`, `CONTRIBUTING.md`) and to unpublished pages (the blog draft) become `github.com/kakabisht/Docs-toolkit/blob/main/...` links instead of broken site links. |
| leaves external links, mail links and same-page anchors alone  | `https://`, `mailto:` and `#anchor` links are returned unchanged.                                                                                                                                                           |

### Rewriting a page (`rewriteLinks`)

| Test                                                      | Verifies                                                                                                                                                                                                         |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| rewrites inline links, including ones whose text has code | A link like ``[`check` in the CLI reference](../reference/cli.md#docsbot-check)`` is rewritten. This guards a bug found while building the feature: code in the link text stopped the link from being rewritten. |
| rewrites reference-style link definitions                 | `[cli]: reference/cli.md "CLI"` becomes `[cli]: /docsbot/reference/cli/ "CLI"`, and the title is kept.                                                                                                           |
| leaves fenced code and inline code untouched              | Link syntax inside a fenced code block or an inline code span is not changed, so examples in the docs show what readers should type.                                                                             |

### Building the site pages (`buildSiteDocs`)

| Test                                                           | Verifies                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| skips drafts, adds a title from the H1, and records the source | Pages with `status: draft` and files that aren't Markdown are left out. A page without front matter gets its title from its H1. Every page gets a `source` path (used for "Edit this page on GitHub"), descriptions are kept, and the output is checked byte for byte. |
| detects drafts from front matter only                          | `status: "draft"` in front matter marks a draft. The same words in the body do not.                                                                                                                                                                                    |

### Sync

| Test                                                   | Verifies                                                                                                                                                                                                            |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| reads Markdown from a local clone                      | `--from` reads only `.md` files under `docs/`, including subfolders, and ignores other files such as images.                                                                                                        |
| reads Markdown under docs/ from GitHub                 | From the repository tree, only Markdown files under `docs/` are downloaded. Folders and Markdown files outside `docs/` (like the root `README.md`) are ignored, and paths are made relative to `docs/`.             |
| fails without touching the snapshot when GitHub errors | A `503` from GitHub makes the fetch fail with `HTTP 503`. The fetch fails before anything is written, so the snapshot stays as it was. This test checks the error; the snapshot itself is checked in the next test. |
| replaces the snapshot, removing pages that are gone    | A second sync reports `1 added, 1 edited, 1 removed`, deletes the removed page, and writes the new contents. A third, identical sync reports `docsbot docs unchanged`.                                              |

### Navigation

| Test                                                   | Verifies                                                                                                                                                                                              |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| drops missing pages and lists unlisted ones under More | Sidebar entries for pages that don't exist are dropped, along with sections left empty. Synced pages missing from the sidebar list are added under **More**, so a new docs page is never unreachable. |
| highlights Projects in the header on docsbot pages     | `/docsbot/` and its subpages highlight **Projects** in the header. `/projects` still does, and a lookalike path such as `/docsbotx` does not.                                                         |

## Image tests

File: [`tests/images.test.ts`](tests/images.test.ts)

Code under test: [`src/lib/image-attributes.ts`](src/lib/image-attributes.ts), the Markdown
plugin that adds attributes to images, and the sizes file that
[`scripts/optimize-images.ts`](scripts/optimize-images.ts) writes.

| Test                                                                    | Verifies                                                                                                                                                                         |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| loads the first image straight away and the rest lazily                 | The first image on a page has no `loading` attribute, because it may be the largest thing on screen. Later images get `loading="lazy"`, and every image gets `decoding="async"`. |
| adds width and height from the sizes file                               | Images listed in `src/data/image-sizes.json` get their width and height, so the page doesn't jump as they load.                                                                  |
| offers the 740px copy to phones when there is one                       | A wide WebP image with a 740px copy gets a `srcset` and `sizes`, so phones download the smaller file.                                                                            |
| adds no srcset without a copy, for narrow images, or for non-WebP files | No `srcset` points at a file that doesn't exist.                                                                                                                                 |
| only lazy-loads images it has no size for, such as remote ones          | Images missing from the sizes file still render, with lazy loading and no invented size.                                                                                         |
| names the phone copy after the image                                    | `name.webp` → `name-740.webp`, matching what the optimiser writes.                                                                                                               |
| has a size for every blog image referenced in a post                    | Every local image in `src/content/blog/` (SVGs aside) is in the sizes file. If this fails, run `npm run optimize:images`.                                                        |

## Build checks

### Validating the blog

[`scripts/validate-blog-build.ts`](scripts/validate-blog-build.ts) compares the built site
in `dist/` with `src/content/blog/`, and fails if:

- `/blogs` doesn't list every published post exactly once (drafts are not counted)
- the canonical URL of `/blogs` is not `/blogs`
- posts are listed out of publication order
- a listing entry links somewhere other than a post page
- a post page's title or date differs from its listing entry, or its canonical URL is not
  `/blogs/<slug>/`
- an image a post uses is missing from the build

Run it after `npm run build`.

### Other checks

| Command                | Checks                                                                                                                                                                                                                |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`         | ESLint, with TypeScript and Astro rules ([`eslint.config.js`](eslint.config.js))                                                                                                                                      |
| `npm run check`        | Astro and TypeScript types, including the content collection schema in [`src/content.config.ts`](src/content.config.ts)                                                                                               |
| `npm run format:check` | Prettier formatting. `src/content/docsbot/` (generated) and `src/content/blog/` are excluded ([`.prettierignore`](.prettierignore)): formatting the imported posts changed code examples and emphasis in some of them |
| `npm run stylelint`    | CSS rules ([`.stylelintrc.json`](.stylelintrc.json))                                                                                                                                                                  |

At the time of writing, `stylelint` reports five errors in `src/styles/global.css`, which
were there before the blog and docs work.

### Checking links on the built site by hand

The unit tests cover link rewriting, but not the rendered pages. After changing a template,
syncing the docs or editing many posts, check every internal link, anchor and image on the
built site with [docsbot](https://hridyesh.dev/docsbot/):

```bash
npm run build
docsbot serve dist --addr 127.0.0.1:8499 &
docsbot check http://127.0.0.1:8499/docsbot/ --only links --offline
docsbot check http://127.0.0.1:8499/blogs --only links,images --offline --max-pages 400
```

For the blog, expect `image-missing-alt` warnings: most images imported from WordPress
have no alt text.

## In CI

No workflow runs the tests at the moment. The WordPress sync workflow, which used to run
them, was removed when the posts moved into this repository. Run the checks above before
pushing.

## Adding a test

1. Add the test to the matching file, or create `tests/<area>.test.ts`. A new file also
   needs a `!tests/<area>.test.ts` line in `.gitignore`.
2. Keep tests offline: pass a fake `fetch` to the function under test, or test the pure
   functions, as the existing files do.
3. Write files only into a folder from `mkdtemp`, and delete it in `afterEach`.
4. Name the test after the behaviour it protects, and add a row for it to this file.
