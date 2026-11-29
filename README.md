# Hridyesh Bisht — Personal Website

Personal portfolio and resume website for [Hridyesh Bisht](https://hridyesh.dev), a Documentation Engineer working across technical documentation, documentation architecture, developer experience, AI, open source, and developer communities.

The site brings together my work, talks, writing, projects, open-source contributions, and community involvement.

## 🛠️ Tech stack

- [Astro](https://astro.build/)
- TypeScript
- CSS
- Markdown content collections for the blog and the docsbot docs
- JSON-LD / Schema.org structured data
- Static JSON endpoints
- GitHub
- Vercel

## 📁 Project structure

```text
.
├── public/
│   ├── blogs/<slug>/          # blog post images
│   ├── images/
│   │   └── talks/
│   ├── Hridyesh_Resume_2026.pdf
│   ├── robots.txt
│   └── llms.txt
│
├── src/
│   ├── content/
│   │   ├── blog/              # blog posts (Markdown)
│   │   └── docsbot/           # docsbot docs, synced from Docs-toolkit
│   │
│   ├── components/
│   │   ├── Header.astro
│   │   └── ...
│   │
│   ├── data/
│   │   ├── talks.ts
│   │   └── wordpress.ts      # WordPress API client, used by the one-time import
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
| `/blogs/<slug>`     | Blog posts                     |
| `/docsbot`          | docsbot documentation          |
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

Blog posts live in this repository as Markdown, one file per post, and are published at `/blogs/<slug>/`. The `/blogs` page lists every post, newest first, and the homepage shows the three most recently updated.

### Write a post

Add `src/content/blog/<slug>.md`. The file name is the URL.

```markdown
---
title: 'Your post title'
description: 'One or two sentences for the listing, search results and link previews.'
date: '2026-12-01'
categories: ['OpenTelemetry']
tags: ['Observability', 'Tracing']
image: '/blogs/<slug>/cover.png' # optional; used for link previews
imageAlt: 'What the cover image shows'
draft: true # optional; drafts show in `npm run dev` but are not built
---

The post, in Markdown.
```

Put the post's images in `public/blogs/<slug>/` and link them as `/blogs/<slug>/name.png`. Code blocks are highlighted and follow the site's light and dark themes. The front matter is checked when the site builds (see `src/content.config.ts`).

Then optimise the images, check and push:

```bash
npm run optimize:images   # WebP, phone-sized copies, the listing thumbnail, image sizes
npm run build && npm run validate:blogs
```

### Images and page weight

Pages stay light because images are prepared before they are committed, not at build time:

- `npm run optimize:images` ([`scripts/optimize-images.ts`](scripts/optimize-images.ts)) converts blog images to WebP no wider than 1480px (twice the 740px text column) and updates the Markdown to match. It writes a 740px copy of wide images for phones, a 320×180 thumbnail of each cover image for `/blogs`, smaller copies of the profile and talk photos, and `src/data/image-sizes.json`. It only changes what is not optimised yet, so it is safe to run any time. Originals in `public/images/` are kept, because other sites and link previews use their URLs.
- When the site builds, [`src/lib/image-attributes.ts`](src/lib/image-attributes.ts) gives every Markdown image its width and height (so pages don't jump as images load), lazy loading after the first image, and the phone-sized copy as a `srcset`.

A test fails if a post uses an image that is missing from `src/data/image-sizes.json`, which means `npm run optimize:images` was not run.

Large animated GIFs are better as video: an MP4 is often a tenth of the size. Convert one with ffmpeg and put a `<video>` tag in the Markdown in place of the image:

```bash
ffmpeg -i in.gif -movflags +faststart -pix_fmt yuv420p \
  -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 28 -preset slow out.mp4
```

```html
<video
  src="/blogs/<slug>/out.mp4"
  width="718"
  height="306"
  autoplay
  loop
  muted
  playsinline
  aria-label="What the animation shows"
></video>
```

[`vercel.json`](vercel.json) sets how long browsers cache files. Astro's hashed files in `/_astro/` are cached for a year. Images and videos under `/blogs/`, `/images/` and `/projects/` are cached for a week, because they keep their names when they change.

### Posts imported from WordPress

The 106 posts published on [programmerprodigy.code.blog](https://programmerprodigy.code.blog/) between 2019 and 2026 were imported with `npm run import:wordpress` ([`scripts/import-wordpress.ts`](scripts/import-wordpress.ts)). They carry an `originalUrl`, and each post page says where it was first published. Their images were downloaded into `public/blogs/<slug>/`.

- [`migration/wordpress-report.md`](migration/wordpress-report.md) lists what could not be carried over: images that no longer load anywhere, Jetpack contact forms that were removed, and links to old-site pages that are not posts.
- [`migration/redirects.csv`](migration/redirects.csv) maps every old post URL to its new one, for when the WordPress site is redirected or retired.

The imported files are now the originals: edit them here, not in WordPress. Do not re-run the import, because it overwrites `src/content/blog/`. Prettier skips `src/content/blog/`, because reformatting changed code examples and emphasis in some imported posts.

```bash
npm ci
npm test
npm run build
npm run validate:blogs
npm run preview
```

[TESTING.md](TESTING.md) describes every test and check, and how to add new ones.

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
