# Hridyesh Bisht — Personal Website

Personal portfolio and resume website for [Hridyesh Bisht](https://hridyesh.dev), a Documentation Engineer working across technical documentation, documentation architecture, developer experience, AI, open source, and developer communities.

The site brings together my work, talks, writing, projects, open-source contributions, and community involvement.

## 🛠️ Tech stack

- [Astro](https://astro.build/)
- TypeScript
- CSS
- WordPress.com REST API for the writing archive
- JSON-LD / Schema.org structured data
- Static JSON endpoints
- GitHub
- Vercel

## 📁 Project structure

```text
.
├── public/
│   ├── images/
│   │   └── talks/
│   ├── Hridyesh_Resume_2026.pdf
│   ├── robots.txt
│   └── llms.txt
│
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   └── ...
│   │
│   ├── data/
│   │   ├── talks.ts
│   │   └── wordpress.ts
│   │
│   ├── layouts/
│   │   └── Layout.astro
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── talks.astro
│   │   ├── projects.astro
│   │   ├── blogs.astro
│   │   ├── contact.astro
│   │   └── api/
│   │       └── profile.json.ts
│   │
│   └── styles/
│       └── global.css
│
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## 🌐 Site sections

| Route               | Purpose                        |
| ------------------- | ------------------------------ |
| `/`                 | Homepage and overview          |
| `/talks`            | Conference and community talks |
| `/projects`         | Projects and experiments       |
| `/blogs`            | Writing archive                |
| `/contact`          | Contact information            |
| `/api/profile.json` | Machine-readable profile       |
| `/llms.txt`         | LLM-oriented site map          |

## 🤖 Machine-readable content

The site is designed to make its content useful to both people and machines.

### Person structured data

The homepage exposes a Schema.org `Person` entity describing Hridyesh's professional identity, areas of work, and external profiles.

The entity uses a stable identifier:

```text
https://hridyesh.dev/#person
```

This identifier can be referenced by structured data on other pages, such as talks and articles.

### Profile JSON

The site exposes a machine-readable profile at:

```text
/api/profile.json
```

This provides structured information about Hridyesh without requiring a consumer to parse the site's HTML.

### `llms.txt`

The site also provides:

```text
/llms.txt
```

This gives AI systems a concise overview of the site and links to important content.

### Structured writing

Technical content is written with clear headings, explicit terminology, self-contained examples, and descriptive links so that individual sections remain understandable when retrieved independently.

## 📝 Writing

### Source and synchronization

[WordPress](https://programmerprodigy.code.blog/) is the source of truth for the writing archive. The sync reads the [public WordPress.com REST API](https://public-api.wordpress.com/wp/v2/sites/programmerprodigy.code.blog/posts) without credentials. The site's direct `/wp-json/wp/v2/posts` URL returned HTTP 404. The working endpoint returns up to 100 published posts per request and reports the archive size and page count in `X-WP-Total` and `X-WP-TotalPages`.

The script replaces `src/data/wordpress-posts.json` only after it fetches and validates the complete archive. It keeps titles, dates, excerpts, and other listing metadata. Astro builds the complete `/blogs` archive in publication order and uses the same snapshot for the homepage's three recently updated articles. The links open the original WordPress articles.

GitHub Actions runs **Sync WordPress archive** every 15 minutes on the default branch. When the snapshot changes, the workflow runs tests, builds Astro, and validates the generated archive. It then pushes only the updated snapshot so Vercel's existing Git integration can deploy it to the custom domain. An unchanged snapshot skips the build and push. A full refresh picks up edits and removes any posts that WordPress has deleted or unpublished.

### Setup and manual runs

1. After production rollout is approved, merge the workflow and its initial snapshot to the default branch. In Vercel, confirm the project is connected to this repository and its Production branch tracks the GitHub default branch (`master`).
2. Confirm GitHub Actions is enabled and repository rules allow this workflow's built-in token to push the generated snapshot to the default branch. The workflow requests `contents: write` and needs no repository secrets. The existing GitHub-managed Pages workflow is independent of the site's Vercel deployment.
3. In GitHub, open **Actions → Sync WordPress archive → Run workflow**, select the default branch, and leave **Publish changes through the existing Vercel Git integration** unchecked for a dry run. Enable it for an approved production run. A publishing run pushes only if it finds a change. Confirm the first changed sync in Vercel's deployment log and on the public `/blogs` page.

Use Node.js 24 for the same local environment as the workflow.

```bash
npm ci
npm run sync:wordpress
npm test
npm run build
npm run validate:blogs
npm run preview
```

[TESTING.md](TESTING.md) describes every test and check, and how to add new ones.

### WordPress webhooks

The [WordPress.com webhook documentation](https://wordpress.com/support/webhooks/) describes an admin-only settings page for non-plugin-enabled sites. The source blog's [webhook settings](https://programmerprodigy.code.blog/wp-admin/options-general.php?page=webhooks) redirect to sign-in, so an administrator would need to confirm availability. If a receiver is added later, select **Add webhook**, choose `publish_post`, and point it at the HTTPS receiver. WordPress sends this event for new posts and edits to published posts. The receiver would need to authenticate WordPress requests and dispatch the workflow using server-side GitHub credentials. Keep the scheduled sync to reconcile deletions and unpublishing. This integration uses scheduled sync as its trigger.

### Troubleshooting

- **WordPress errors** Review the Actions log for the failed API page or HTTP status. The script retries transient failures once, respects short `Retry-After` values, and keeps the last successful snapshot if a request or pagination check fails. Run a manual sync once WordPress recovers.
- **Push errors** Check token permissions and default-branch rules. If another commit reached the branch during sync, rerun against the latest branch. The workflow uses an ordinary Git push.
- **Vercel errors** If Actions pushed the snapshot, check the matching commit in Vercel for rejected bot commits, skipped builds, or build errors. Redeploy the commit in Vercel after resolving the failure. Sync compares against the committed snapshot, so a repeat run with identical WordPress data skips the push.
- **Missing scheduled runs** GitHub may delay scheduled runs and may disable them after 60 days of public repository inactivity. Check the workflow's status in Actions and re-enable it if needed. [GitHub Actions schedule documentation](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

## 🎤 Talks

Talk information is maintained as structured data in:

```text
src/data/talks.ts
```

The same data powers the talks page and the homepage's featured talks section.

This keeps talk metadata in one place and makes it easier to reuse the content in future machine-readable formats.

## 🎨 Design

The site uses a minimal, editorial-inspired design with:

- Light-first color palette
- Dark-mode support
- Typography-focused layouts
- Responsive design
- Minimal visual decoration
- Consistent section ornaments
- Compact content lists
- Semantic HTML

The goal is to keep the interface quiet and let the work remain the focus.

## 🚀 Getting started

### Prerequisites

- Node.js
- npm

Astro's current installation documentation lists Node.js `v22.12.0` or higher as a prerequisite. Check the Astro documentation if you are setting up the project from scratch.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Astro's development server is typically available at:

```text
http://localhost:4321
```

Astro documents `npm run dev` as the standard way to start the development server.

### Build the site

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## 🔧 Configuration

The main Astro configuration lives in:

```text
astro.config.mjs
```

Site-wide metadata, canonical URLs, Open Graph metadata, Twitter/X metadata, theme handling, and JSON-LD rendering are handled by:

```text
src/layouts/Layout.astro
```

## 📦 Content architecture

The site follows a simple principle:

> Keep content structured at the source and reuse it across different representations.

For example:

```text
Talk data
   │
   ├── Homepage
   ├── Talks page
   └── Future machine-readable formats
```

The same approach can be extended to projects, community contributions, and other content as the site grows.

## 🔮 Future direction

The site is intentionally being built as more than a traditional portfolio.

Potential future improvements include:

- Markdown representations of important pages
- More structured content collections
- Article-level structured data
- Improved content discovery for AI systems
- MCP integration
- Automated content validation
- Additional developer-facing APIs where there is a concrete use case

The goal is not to optimize the site specifically for AI. The goal is to make the information **structured, discoverable, explicit, and useful to both humans and machines**.

## 📄 License

The site's source code and content may have different licensing requirements.

Unless otherwise specified:

- Code is provided for reference and learning.
- Personal content, writing, photography, resume material, and other original content should not be reused without permission.

## 👤 About

**Hridyesh Bisht**
Documentation Engineer

Working across:

- Technical documentation
- Documentation engineering
- Documentation architecture
- Docs-as-code
- Developer experience
- AI agents and knowledge systems
- Model Context Protocol
- Open source
- Developer communities

🌐 [hridyesh.dev](https://hridyesh.dev)
💼 [LinkedIn](https://www.linkedin.com/in/hridyesh-bisht)
💻 [GitHub](https://github.com/kakabisht)
