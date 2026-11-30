---
title: "docsbot: one command line for the jobs docs teams script by hand"
description: "Why I built docsbot, an open-source toolkit for documentation teams: checks, a knowledge graph, audits, agent readiness, AsciiDoc conversion, cited drafts, and a documentation agent that waits for a person to approve."
date: "2026-11-29"
categories: ["Documentation"]
tags: ["docsbot", "Docs-as-Code", "Documentation Engineering", "AI agents", "MCP", "Go", "Open Source"]
---

Every documentation team I have worked with has a folder of scripts. One checks links before a release. One turns AsciiDoc into Markdown for a migration that is always nearly finished. Another builds an `llms.txt` file because someone asked whether the docs work with AI assistants. Each script solves one problem for one repository, and each one quietly stops working when the site generator changes.

I built [docsbot](/docsbot/) to put those jobs into one tool. It is a single Go binary, open source under the Apache License 2.0, that reads a local docs repository or a live site. It checks the docs, maps them as a knowledge graph, audits them, measures how well AI agents can use them, converts AsciiDoc, and writes cited drafts. It also includes a documentation agent that finds what the code defines and the docs miss, and drafts the fix.

This post explains what it does and, as importantly, what it refuses to do.

## Five rules

Documentation tooling fails in predictable ways, so docsbot is built around five rules.

**No silent edits.** Tools that "fix" content tend to fix it wrongly in a few places nobody notices. docsbot never changes your source. The converter, the agent-file generator, the drafting command and the agent all write to a separate folder and refuse to write into the docs. Anything they could not carry over exactly goes into a report, with the file and line.

**No publishing.** Nothing is pushed, deployed or posted. A person decides what ships. Even the agent can only add a new page after a person has verified every claim in it and approved it, and it never overwrites a page that exists.

**Nothing leaves your machine unless you say so.** Only drafting and the agent can use a language model. Both work without one, they use a local model when you configure one, and they refuse to send passages from your repository anywhere else unless you set `allow_remote`.

**Evidence over opinion.** Every finding, graph edge and draft statement carries the file and line it came from. Scores come with the method that produced them, and they are labelled as indicators, not measurements of whether readers succeed.

**Rules, not models, for analysis.** Checks, entity extraction and scoring follow fixed rules, so the same docs always give the same result. A model may write prose, but it never decides whether something is correct.

## What it does

<figure class="diagram"><a href="/blogs/introducing-docsbot/how-docsbot-works-light.svg"><img class="diagram-light" src="/blogs/introducing-docsbot/how-docsbot-works-light.svg" width="1173" height="868" alt="How docsbot works. Docs feed four kinds of command: analysis (check, graph, audit and agent-ready), which produces findings, a graph, scores and llms.txt; convert, which produces Markdown and a report; draft, which produces a cited draft with flagged details; and the agent. The agent also reads the code, optionally at a Git ref, and product context over MCP, for example from docsbot mcp serve. It finds gaps, drafts and validates. A draft with blockers or a score under 80 does not pass. One that passes goes to a person for review: an approved new page is added with agent approve --publish, and for an existing page a person applies the diff." /><img class="diagram-dark" src="/blogs/introducing-docsbot/how-docsbot-works-dark.svg" width="1173" height="868" alt="How docsbot works. Docs feed four kinds of command: analysis (check, graph, audit and agent-ready), which produces findings, a graph, scores and llms.txt; convert, which produces Markdown and a report; draft, which produces a cited draft with flagged details; and the agent. The agent also reads the code, optionally at a Git ref, and product context over MCP, for example from docsbot mcp serve. It finds gaps, drafts and validates. A draft with blockers or a score under 80 does not pass. One that passes goes to a person for review: an approved new page is added with agent approve --publish, and for an existing page a person applies the diff." /></a><figcaption>The shaded box is docsbot: one Go binary. Select the diagram to open it full size.</figcaption></figure>

**Check.** `docsbot check` catches what a docs CI job should: broken links and anchors, missing images, orphan pages, skipped heading levels, invalid front matter and leftover TODOs, across 31 rules whose severities you can change. It understands how Hugo, MkDocs, Docusaurus and friends turn files into URLs, so a link that works on the published site is not reported as broken. On a pull request it reports only on the files that changed, as annotations, through a GitHub Action that runs one command.

**Graph.** `docsbot graph` builds a knowledge graph of pages and sections, and of the commands, flags, configuration keys, endpoints and terms the docs talk about. Each edge records whether it is explicit (a link), extracted (found by a rule) or inferred (two pages look alike). That makes a question like "which pages mention this setting, and does any of them define it?" answerable with a file and line for each answer.

**Audit.** `docsbot audit` scores structure and findability and ends with a fix-first list. Give it the tasks your readers have and a log of what they search for, and it tests whether search finds the right page. The weights are starting values, and the report says so.

**Agent readiness.** `docsbot agent-ready` wraps [AFDocs](https://afdocs.dev), the agent-friendly documentation checks. It samples pages deterministically, so the same site gives the same result, and when AFDocs caps a score it leads with the problem that caused the cap. It works on a repository before anything is deployed, and it can generate `llms.txt` and Markdown copies of every page into a folder you review.

**Convert.** `docsbot convert` turns AsciiDoc into Markdown without Pandoc. Its main feature is the report: every admonition title it had to approximate, every conditional it could not evaluate, every cross reference it could not resolve. A content check afterwards lists source lines whose words did not make it into the output. I ran it over the public Asciidoctor documentation (95 pages) during development, and the problems that run turned up are now regression tests.

**Draft.** `docsbot draft` writes a best-practice draft on a topic from the repository's own pages, and every statement cites the passage it came from. It then pulls out the details a reviewer must check (numbers, versions, flags, commands, defaults) and checks each one against the cited passage and against the repository itself. A default in the docs that differs from the config schema is reported as a conflict. A model can write the prose, but it is not trusted: an invented number shows up as "not found in the cited source", and a sentence without a real citation is marked uncited.

## The documentation agent

The newest part, `docsbot agent`, puts those pieces together to answer a question every docs team has: what has the product grown that the docs don't cover yet?

It runs five fixed steps on a repository:

1. **Find the gaps.** It reads the code for command-line flags, environment variables, HTTP endpoints and configuration keys, and looks for each one in the docs. Given a git ref, it also reads what a branch changed: a default that changed while a page still gives the old one is reported as outdated, and a removed flag that a page still names is reported as stale.
2. **Fetch context.** Code says what a flag is called and what its default is; it rarely says why anyone would use it. So the agent asks the servers you list for product context over the Model Context Protocol, and cites what comes back. docsbot can be that server too: `docsbot mcp serve` turns a folder of product notes into a knowledge base, and the same command gives Claude Code, or any MCP client, search over your docs.
3. **Draft** each page, citing the code, the context and the existing docs.
4. **Validate** the draft. Examples must parse, every flag in a shell example must exist in the code, links must resolve, and no fact may contradict the repository.
5. **Score** the draft out of 100 against a gate. A contradicted fact or an invented flag blocks a draft whatever its score.

Then it stops. A person reads the draft, verifies each claim and approves it. Only then can `agent approve --publish` add the new page to the docs. For pages that already exist, the agent writes the proposed changes as a diff and leaves applying them to a person.

## What it isn't yet

It is not finished. The audit thresholds need tuning on real sites, and an information architecture review is deferred until there is a rubric to apply. The agent-readiness regression fixture still needs findings from a real site. The agent reads the common frameworks for Go, Python and Node, not every way a program can define a flag. The decisions behind the design, and their reasons, are [written down](/docsbot/decisions/), so you can see why it works the way it does and argue with it.

## Try it

With Go 1.26 or later:

```bash
go install github.com/kakabisht/Docs-toolkit/cmd/docsbot@latest
docsbot check docs --offline
```

The [getting started guide](/docsbot/getting-started/) goes from installing to a check on every pull request in about ten minutes, and the rest of the [documentation](/docsbot/) covers each command. The code is on [GitHub](https://github.com/kakabisht/Docs-toolkit). Issues and pull requests are welcome; the [contributing guide](https://github.com/kakabisht/Docs-toolkit/blob/main/CONTRIBUTING.md) explains how.

If you try it on your docs, I would like to hear what it found, and especially what it got wrong.
