const SECTION_PATHS = {
  about: '/about',
  talks: '/talks',
  blogs: '/blogs',
  projects: '/projects',
  contact: '/contact'
} as const;

export type NavSection = keyof typeof SECTION_PATHS;

// Pages that live outside a section's path but belong to it in the navigation.
const SECTION_ALIASES: Partial<Record<NavSection, string[]>> = {
  projects: ['/docsbot']
};

export function normalizePath(pathname: string | undefined | null): string {
  if (!pathname) return '/';

  const trimmed = pathname.replace(/\/+$/, '');

  return trimmed === '' ? '/' : trimmed;
}

export function isHomeActive(pathname: string | undefined | null): boolean {
  return normalizePath(pathname) === '/';
}

export function isNavActive(pathname: string | undefined | null, section: NavSection): boolean {
  const path = normalizePath(pathname);
  const bases = [SECTION_PATHS[section], ...(SECTION_ALIASES[section] ?? [])];

  return bases.some((base) => path === base || path.startsWith(`${base}/`));
}
