import { getCollection, type CollectionEntry } from 'astro:content';

export type Talk = CollectionEntry<'talks'>;

function startOfTodayUTC(now = new Date()): number {
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

/**
 * Splits talks into upcoming / past / undated, computed from "now" at build time.
 * A talk on today's date still counts as upcoming. Nothing is hardcoded:
 * the deploy workflow also rebuilds on a schedule so talks move to "past" on their own.
 */
export async function getTalkGroups(now = new Date()) {
  const talks = await getCollection('talks');
  const today = startOfTodayUTC(now);

  const dated = talks.filter((t): t is Talk & { data: { date: Date } } => t.data.date !== undefined);
  const upcoming = dated
    .filter((t) => t.data.date.valueOf() >= today)
    .sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  const past = dated
    .filter((t) => t.data.date.valueOf() < today)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const undated = talks.filter((t) => t.data.date === undefined);

  return { upcoming, past, undated };
}
