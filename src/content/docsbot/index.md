---
title: "docsbot documentation"
description: "Guides and reference for docsbot, a command-line toolkit for documentation teams."
source: "docs/README.md"
---

# docsbot documentation

docsbot is a command-line toolkit for documentation teams: one Go binary that checks,
maps, audits, converts and drafts docs, without editing your content or sending it
anywhere you have not configured.

## Start here

- [Get started](/docsbot/getting-started/): install docsbot, run your first check, add a
  configuration file and run it on every pull request.

## Solutions

| Guide | Use it to |
| --- | --- |
| [Check links, structure and front matter](/docsbot/solutions/check/) | catch broken links, missing images, orphan pages and invalid front matter before they ship |
| [Explore the knowledge graph](/docsbot/solutions/graph/) | see which pages document which commands, flags and settings, and where they disagree |
| [Audit structure and findability](/docsbot/solutions/audit/) | score a docs set and get a ranked list of what to fix first |
| [Make docs agent-ready](/docsbot/solutions/agent-ready/) | score how well AI agents can use the docs, and generate `llms.txt` and Markdown copies |
| [Convert AsciiDoc to Markdown](/docsbot/solutions/convert/) | migrate with a report of everything that did not convert exactly |
| [Draft cited pages](/docsbot/solutions/draft/) | start a page from your repository and transcripts, with a citation on every statement |
| [Run the documentation agent](/docsbot/solutions/agent/) | find what the code defines that the docs miss, draft the fix, and approve it |
| [Serve docs over MCP](/docsbot/solutions/mcp/) | search your docs from Claude Code or any MCP client |
| [Run docsbot in CI](/docsbot/solutions/ci/) | gate pull requests with the GitHub Action, SARIF or JUnit |

## Reference

- [Command-line reference](/docsbot/reference/cli/): every command and flag
- [Configuration reference](/docsbot/reference/configuration/): every key in `docsbot.yml`
- [Check rules](/docsbot/reference/rules/): the 31 rules, their groups and severities
- [File formats](/docsbot/reference/file-formats/): vocabulary, tasks, query log, templates and
  the files docsbot writes

## Background

- [Design decisions](/docsbot/decisions/): what was decided and why
- [Contributing](https://github.com/kakabisht/Docs-toolkit/blob/main/CONTRIBUTING.md): how to report a bug, propose a change or send a pull
  request
