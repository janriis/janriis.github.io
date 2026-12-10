export interface Post {
  id: string;
  platform: 'x' | 'linkedin';
  account: 'jan' | 'neuphlo';
  url: string;
  date: string;
  text: string;
}
export const PLATFORMS: readonly ['x', 'linkedin'];
export const ACCOUNTS: readonly ['jan', 'neuphlo'];
export function validatePost(entry: unknown): string[];
export function validatePosts(value: unknown): string[];
export function comparePostsNewestFirst(a: Post, b: Post): number;
