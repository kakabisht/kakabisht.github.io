// turndown-plugin-gfm ships without types. Only the plugin used by
// scripts/import-wordpress.ts is declared.
declare module 'turndown-plugin-gfm' {
  import type TurndownService from 'turndown';

  export const gfm: TurndownService.Plugin;
}
