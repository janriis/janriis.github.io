#!/usr/bin/env node
// Merge new posts into src/data/posts.json.
//
// Usage: node scripts/add-posts.mjs <new-posts.json> [--dry-run]
//
// - <new-posts.json> is a JSON array of {id, platform, account, url, date, text}.
// - Entries are deduplicated by platform + id. An existing entry wins, unless the new
//   one has a different text: then the text is updated and the rest is kept.
// - Exits non-zero on invalid input without modifying anything.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { comparePostsNewestFirst, validatePosts } from '../src/lib/posts-validate.mjs';

const DATA_FILE = fileURLToPath(new URL('../src/data/posts.json', import.meta.url));

function fail(message) {
  console.error(`add-posts: ${message}`);
  process.exit(1);
}

function readJson(file, what) {
  let raw;
  try {
    raw = readFileSync(file, 'utf8');
  } catch (err) {
    fail(`cannot read ${what} (${file}): ${err.message}`);
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    fail(`${what} (${file}) is not valid JSON: ${err.message}`);
  }
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const positional = args.filter((a) => !a.startsWith('--'));
const unknownFlags = args.filter((a) => a.startsWith('--') && a !== '--dry-run');
if (unknownFlags.length > 0 || positional.length !== 1) {
  console.error('Usage: node scripts/add-posts.mjs <new-posts.json> [--dry-run]');
  process.exit(2);
}

const incoming = readJson(positional[0], 'input file');
const incomingErrors = validatePosts(incoming);
if (incomingErrors.length > 0) {
  fail(`invalid input, nothing was changed:\n${incomingErrors.map((e) => `  - ${e}`).join('\n')}`);
}

const existing = readJson(DATA_FILE, 'src/data/posts.json');
const existingErrors = validatePosts(existing);
if (existingErrors.length > 0) {
  fail(`src/data/posts.json is malformed, nothing was changed:\n${existingErrors.map((e) => `  - ${e}`).join('\n')}`);
}

const keyOf = (p) => `${p.platform}:${p.id}`;
const merged = new Map(existing.map((p) => [keyOf(p), p]));
let added = 0;
let updated = 0;
let skipped = 0;

for (const post of incoming) {
  const current = merged.get(keyOf(post));
  if (!current) {
    merged.set(keyOf(post), post);
    added++;
  } else if (current.text !== post.text) {
    merged.set(keyOf(post), { ...current, text: post.text });
    updated++;
  } else {
    skipped++;
  }
}

const result = [...merged.values()].sort(comparePostsNewestFirst);
const output = JSON.stringify(result, null, 2) + '\n';
const changed = output !== readFileSync(DATA_FILE, 'utf8');

if (!dryRun && changed) writeFileSync(DATA_FILE, output);

console.log(
  `${dryRun ? '[dry run] ' : ''}added=${added} updated=${updated} skipped=${skipped} total=${result.length}` +
    (dryRun ? ' (posts.json not modified)' : changed ? '' : ' (no changes)'),
);
