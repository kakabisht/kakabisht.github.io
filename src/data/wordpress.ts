const WORDPRESS_API =
  'https://public-api.wordpress.com/rest/v1.1/sites/programmerprodigy.code.blog/posts/';

export interface WordPressPost {
  ID: number;
  date: string;
  URL: string;
  title: string;
  excerpt: string;
  slug: string;
}

interface WordPressResponse {
  found: number;
  posts: WordPressPost[];
}

export async function getWordPressPosts(): Promise<WordPressPost[]> {
  try {
    const response = await fetch(`${WORDPRESS_API}?number=10&order_by=modified&order=DESC`);

    if (!response.ok) {
      throw new Error(`Failed to fetch WordPress posts: ${response.status} ${response.statusText}`);
    }

    const data: WordPressResponse = await response.json();

    return Array.isArray(data?.posts) ? data.posts : [];
  } catch (error) {
    console.warn('Unable to load WordPress posts; rendering without the writing archive.', error);
    return [];
  }
}
