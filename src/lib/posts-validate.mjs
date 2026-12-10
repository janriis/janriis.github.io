// Shared validation for the posts data. Plain ESM with no dependencies so it can be
// used both by the Astro build (src/lib/posts.ts) and by scripts/add-posts.mjs.

export const PLATFORMS = ['x', 'linkedin'];
export const ACCOUNTS = ['jan', 'neuphlo'];

const KEYS = ['id', 'platform', 'account', 'url', 'date', 'text'];
// ISO 8601 date or date-time, e.g. 2026-12-10 or 2026-12-10T12:29:22.000Z
const ISO_8601 = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;

/**
 * Validate one entry. Returns a list of human-readable problems (empty if valid).
 * @param {unknown} entry
 * @returns {string[]}
 */
export function validatePost(entry) {
  if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) {
    return ['must be an object'];
  }
  const e = /** @type {Record<string, unknown>} */ (entry);
  const problems = [];

  for (const key of KEYS) {
    if (typeof e[key] !== 'string') problems.push(`"${key}" must be a string`);
  }
  if (problems.length > 0) return problems;

  if (e.id.trim() === '') problems.push('"id" must not be empty');
  if (!PLATFORMS.includes(e.platform)) {
    problems.push(`"platform" must be one of ${PLATFORMS.map((p) => `"${p}"`).join(', ')} (got "${e.platform}")`);
  }
  if (!ACCOUNTS.includes(e.account)) {
    problems.push(`"account" must be one of ${ACCOUNTS.map((a) => `"${a}"`).join(', ')} (got "${e.account}")`);
  }
  try {
    const url = new URL(e.url);
    if (url.protocol !== 'https:') problems.push('"url" must be an https URL');
  } catch {
    problems.push('"url" must be a valid absolute URL');
  }
  if (!ISO_8601.test(e.date) || Number.isNaN(Date.parse(e.date))) {
    problems.push(`"date" must be an ISO 8601 date string (got "${e.date}")`);
  }
  if (e.text.trim() === '') problems.push('"text" must not be empty');

  const extra = Object.keys(e).filter((k) => !KEYS.includes(k));
  if (extra.length > 0) problems.push(`unexpected field(s): ${extra.join(', ')}`);

  return problems;
}

/**
 * Validate a whole array. Returns every problem found, labelled by index and id.
 * Also reports duplicate platform+id keys.
 * @param {unknown} value
 * @returns {string[]}
 */
export function validatePosts(value) {
  if (!Array.isArray(value)) return ['top-level value must be an array of posts'];
  const errors = [];
  const seen = new Map();
  value.forEach((entry, index) => {
    const label =
      entry && typeof entry === 'object' && 'id' in entry ? `entry #${index} (id ${JSON.stringify(entry.id)})` : `entry #${index}`;
    for (const problem of validatePost(entry)) errors.push(`${label}: ${problem}`);
    if (entry && typeof entry === 'object' && typeof entry.platform === 'string' && typeof entry.id === 'string') {
      const key = `${entry.platform}:${entry.id}`;
      if (seen.has(key)) errors.push(`${label}: duplicate of entry #${seen.get(key)} (platform+id "${key}")`);
      else seen.set(key, index);
    }
  });
  return errors;
}

/** Newest first; ties broken by id (descending) so the order is deterministic. */
export function comparePostsNewestFirst(a, b) {
  const diff = Date.parse(b.date) - Date.parse(a.date);
  if (diff !== 0) return diff;
  if (a.platform !== b.platform) return a.platform < b.platform ? -1 : 1;
  return a.id < b.id ? 1 : a.id > b.id ? -1 : 0;
}
