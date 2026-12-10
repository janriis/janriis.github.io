import postsData from '../data/posts.json';
import { comparePostsNewestFirst, validatePosts, type Post } from './posts-validate.mjs';

export type { Post };

export const PLATFORM_LABEL: Record<Post['platform'], string> = { x: 'X', linkedin: 'LinkedIn' };
export const ACCOUNT_LABEL: Record<Post['account'], string> = { jan: 'Jan', neuphlo: 'Neuphlo' };

const EXCERPT_LENGTH = 280;

/** Load src/data/posts.json, fail the build with a clear message if it is malformed. */
export function getPosts(): Post[] {
  const errors = validatePosts(postsData);
  if (errors.length > 0) {
    throw new Error(
      `src/data/posts.json is malformed (${errors.length} problem${errors.length === 1 ? '' : 's'}):\n` +
        errors.map((e) => `  - ${e}`).join('\n'),
    );
  }
  return [...(postsData as Post[])].sort(comparePostsNewestFirst);
}

/** ~280 characters, cut at a word boundary with an ellipsis. Line breaks are kept (max one blank line). */
export function excerpt(text: string, max = EXCERPT_LENGTH): string {
  const clean = text.replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (clean.length <= max) return clean;
  let cut = clean.slice(0, max);
  const lastSpace = cut.search(/\s\S*$/);
  if (lastSpace > max * 0.6) cut = cut.slice(0, lastSpace);
  return cut.replace(/[\s.,;:!?-]+$/, '') + '…';
}
