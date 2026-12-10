import { getCollection } from 'astro:content';

/**
 * Published blog posts, newest first.
 * Drafts are excluded in production builds (and therefore from pages and the RSS feed),
 * but included in `astro dev` so they can be previewed.
 */
export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) =>
    import.meta.env.PROD ? data.draft !== true : true,
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
