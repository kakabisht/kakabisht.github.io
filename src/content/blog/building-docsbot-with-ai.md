---
title: "I built docsbot in a week with AI. The joy came later."
description: "What building a documentation toolkit with AI felt like: the decisions I spent my time on instead of the code, what I missed about writing it line by line, and the technical details of what I ended up with."
date: "2026-11-30"
categories: ["Documentation"]
tags: ["docsbot", "AI agents", "Developer Experience", "Go", "Open Source"]
draft: true
---

I want you to remember the thrill and satisfaction of building something yourself. AI has changed that experience. When an AI tool can turn an idea into a working application in minutes, the satisfaction of building it line by line feels different. Many of us are still working out where the fulfilment is in this new way of working. You're not alone in feeling this.

I recently built [docsbot](/blogs/introducing-docsbot/), a command-line tool that checks documentation, finds what the docs are missing and drafts the fixes. A few years ago, a tool like this would have taken a team months. With AI, I built and tested it in about a week. This post is about what that week was like, and what I spent it on, because it wasn't the code.

## Where the time went

docsbot reads a docs repository and builds a knowledge graph of it: every page and section, and every command, flag, configuration key, endpoint and term the pages talk about. A question like "which pages mention this setting, and does any of them define it?" becomes a query with a file and a line for each answer.

Before AI, building that graph would have been the whole project. Parsing Markdown, storing nodes and edges, writing the exports: weeks of work before I could ask it a single question. This time the implementation took a fraction of the week. I spent most of my time on a decision instead.

**Should a language model find the entities, or should fixed rules?**

A model is the obvious choice. Point it at a page and it will tell you which commands, flags and settings the page defines, including ones no rule anticipated. It would have found more, and it would have been quicker to build.

I chose fixed rules, and that was the hard part, because I knew what I was giving up. A rule only finds what it was written to find. A flag mentioned in an unusual way slips through, and a model would have caught it.

What tipped it was what I wanted the graph for. A docs team uses it to decide what to fix, and sometimes to fail a pull request. For that, the graph has to give the same answer for the same docs every time, and every edge has to point to the file, line and text it came from, so a person can check it. A model gives neither. Run it twice and you can get two graphs. Ask it why an edge exists and you get a plausible explanation, not a line number.

So the rules came first, and the decision turned into parameters, each a small argument with myself:

- **When is a command the product's own?** Docs are full of `git`, `curl` and `kubectl`. A command counts as the product's when a page title or heading names it, or when it appears on at least 30% as many pages as the most used command.
- **When are two pages related?** By TF-IDF cosine similarity over titles, headings and prose, with headings weighted three times. Two pages are related at 0.35 or more, and each page keeps its top three.
- **When do two pages overlap?** When at least 50% of the shorter page's five-word sequences also appear in the other.

None of these numbers is measured. They are starting values, every one is configurable, and the [design decisions](/docsbot/decisions/) page says so. A model can still add inferred edges, but each one must quote the passage it came from, and it can never replace an edge a rule found.

That decision shaped the rest of the tool. It became one of docsbot's five rules: models may write prose, but they never decide whether something is correct.

## What I missed

I missed writing the code. I missed being stuck on a problem for an afternoon, searching Stack Overflow, and finally understanding why something didn't work. That struggle used to be where I learned, and where the satisfaction came from.

There is a particular joy in building something from scratch: implementing exactly what you wanted, and understanding every decision because you had to make each one with your hands on the code. Building with AI, I still made the decisions, but I made them in conversation, and the code arrived already written. While I was building docsbot, that joy wasn't there.

## Where the joy came from

I found it later, when I used what I had built.

The first time I ran `docsbot check` on this website, it read all 123 pages and reported 211 errors. Most were real: 119 links in posts I wrote years ago now return "not found". One link redirected to an unrelated site that looked like a hijacked domain, the kind of thing I would never have found by reading my own posts. The run also found a bug in docsbot itself: it didn't understand how this Astro site turns files into addresses, so it reported working links as broken. I fixed that the same day, and docsbot now has a `routes` setting because of it.

That was the moment it felt like mine. Not because I had typed it, but because it was useful to me, it found problems I couldn't see, and I understood why it reported each one, because I had made those decisions.

## Technical details

| | |
| --- | --- |
| What it is | A single binary, `docsbot`, from the [Docs-toolkit](https://github.com/kakabisht/Docs-toolkit) repository |
| Language | Go 1.26, about 26,000 lines across 22 internal packages |
| Licence | Apache License 2.0 |
| Reads | A local docs repository, or a live site through llms.txt, the sitemap and crawling. Understands Hugo, MkDocs, Docusaurus, Astro, Mintlify, Jekyll, Sphinx and Antora |
| Commands | `check`, `graph`, `audit`, `agent-ready`, `convert`, `draft`, `agent` and `mcp serve` |
| Checks | 31 rules for links, anchors, images, structure, metadata and leftover TODOs, each with a severity you can change |
| Output formats | Text, JSON, GitHub annotations, SARIF and JUnit |
| Knowledge graph | One SQLite file through a pure Go driver, so no C compiler is needed. Exports to JSON, GraphML, CSV, JSON-LD, Cypher, Mermaid and DOT |
| Search | A local BM25 index, so findability scores work offline and give the same answer every time |
| AsciiDoc conversion | Native Go, with no Pandoc or Python to install. Every construct it can't carry over exactly goes into a report with its file and line |
| Models | Optional, for drafting and the agent only: Ollama, any OpenAI-compatible server, or Anthropic. Sending text to a server off your machine needs `allow_remote` |
| Documentation agent | Five fixed steps: find gaps, fetch context over MCP, draft, validate, score. A draft needs 80 out of 100 and no blocking problems, then a person's approval tied to a SHA-256 hash of the exact text they approved |
| Main libraries | goldmark for Markdown, modernc.org/sqlite, cobra, the MCP Go SDK and the Anthropic Go SDK |
| Current release | v0.2.1 |

Every choice above, and what would change it, is in the [design decisions](/docsbot/decisions/). To try it:

```bash
go install github.com/kakabisht/Docs-toolkit/cmd/docsbot@latest
docsbot check docs --offline
```

## Finding the joy again

I don't think the satisfaction of building has gone. It has moved. Less of it is in the typing, and more of it is in the deciding, and in using what you have made. If you miss the old way, you're not wrong to. But try making the decisions the part you own, and see whether the joy finds you when the tool does something useful.
