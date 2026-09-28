import type { APIRoute } from 'astro';

const profile = {
  name: 'Hridyesh Bisht',
  url: 'https://hridyesh.dev/',
  jobTitle: 'Documentation Engineer',
  description:
    'Documentation engineer working across technical documentation, documentation architecture, developer experience, AI, open source, and developer communities.',
  areas: [
    'Technical documentation',
    'Documentation engineering',
    'Documentation architecture',
    'Docs-as-code',
    'Developer experience',
    'Developer education',
    'AI agents',
    'Large language models',
    'Model Context Protocol',
    'Open source'
  ],
  links: {
    github: 'https://github.com/kakabisht',
    linkedin: 'https://www.linkedin.com/in/hridyesh-bisht',
    website: 'https://hridyesh.dev/'
  }
};

export const GET = (() => {
  return new Response(JSON.stringify(profile, null, 2), {
    headers: {
      'Content-Type': 'application/json'
    }
  });
}) satisfies APIRoute;
