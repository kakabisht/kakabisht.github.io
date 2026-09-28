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

Writing is currently managed through WordPress and retrieved through the WordPress.com public API.

The homepage displays the latest posts, while `/blogs` provides the complete writing archive.

The WordPress integration is isolated in:

```text
src/data/wordpress.ts
```

This allows the presentation layer to remain independent of the content source.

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
