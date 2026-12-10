import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const talks = defineCollection({
  loader: glob({ base: './src/content/talks', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    event: z.string(),
    city: z.string(),
    // Optional so a talk can be listed before its date is known.
    // Upcoming vs. past is computed from this at build time (see src/lib/talks.ts).
    date: z.coerce.date().optional(),
    coPresenters: z.array(z.string()).default([]),
    slides: z.url().optional(),
    video: z.url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.url().optional(),
    repo: z.url().optional(),
    tags: z.array(z.string()).default([]),
    // Lower numbers are listed first.
    order: z.number().default(100),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Drafts are visible in `npm run dev` only; they never build in production.
    draft: z.boolean().default(false),
  }),
});

export const collections = { talks, projects, blog };
