// Sidebar for /docsbot. IDs are content collection IDs (paths without .md).
// Pages that are synced but not listed here are added under "More", so a new
// page in the Docs-toolkit repository is never unreachable.

export interface DocsNavItem {
  id: string;
  label: string;
}

export interface DocsNavSection {
  title: string;
  items: DocsNavItem[];
}

export const docsbotNav: DocsNavSection[] = [
  {
    title: 'Start here',
    items: [
      { id: 'index', label: 'Overview' },
      { id: 'getting-started', label: 'Get started' }
    ]
  },
  {
    title: 'Solutions',
    items: [
      { id: 'solutions/check', label: 'Check links and structure' },
      { id: 'solutions/graph', label: 'Knowledge graph' },
      { id: 'solutions/audit', label: 'Audit' },
      { id: 'solutions/agent-ready', label: 'Agent readiness' },
      { id: 'solutions/convert', label: 'Convert AsciiDoc' },
      { id: 'solutions/draft', label: 'Cited drafts' },
      { id: 'solutions/agent', label: 'Documentation agent' },
      { id: 'solutions/mcp', label: 'Serve docs over MCP' },
      { id: 'solutions/ci', label: 'Run in CI' }
    ]
  },
  {
    title: 'Reference',
    items: [
      { id: 'reference/cli', label: 'Command line' },
      { id: 'reference/configuration', label: 'Configuration' },
      { id: 'reference/rules', label: 'Check rules' },
      { id: 'reference/file-formats', label: 'File formats' }
    ]
  },
  {
    title: 'Background',
    items: [{ id: 'decisions', label: 'Design decisions' }]
  }
];

/** The sidebar for the pages that exist: unknown IDs dropped, unlisted pages appended. */
export function resolveDocsNav(
  entries: { id: string; title: string }[],
  nav: DocsNavSection[] = docsbotNav
): DocsNavSection[] {
  const titles = new Map(entries.map((e) => [e.id, e.title]));
  const listed = new Set<string>();
  const sections = nav
    .map((section) => ({
      title: section.title,
      items: section.items.filter((item) => {
        if (!titles.has(item.id)) return false;
        listed.add(item.id);
        return true;
      })
    }))
    .filter((section) => section.items.length > 0);

  const extra = entries
    .filter((e) => !listed.has(e.id))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((e) => ({ id: e.id, label: e.title }));
  if (extra.length > 0) sections.push({ title: 'More', items: extra });
  return sections;
}
