import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/* Each collection below becomes an editable section in the CMS at /admin */

const rooms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/rooms' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    bannerImage: z.string().optional(),
    intro: z.string(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    footnote: z.string().optional(),
    order: z.number().default(50),
  }),
});

const timetable = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/timetable' }),
  schema: z.object({
    day: z.string(),
    order: z.number(),
    slots: z.array(z.object({ name: z.string(), detail: z.string() })).default([]),
  }),
});

const rates = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/rates' }),
  schema: z.object({
    heading: z.string(),
    order: z.number(),
    rows: z.array(z.object({ item: z.string(), price: z.string() })).default([]),
  }),
});

const trustees = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/trustees' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    phone: z.string().optional(),
    phoneTwo: z.string().optional(),
    email: z.string().optional(),
    isVolunteer: z.boolean().default(false),
    order: z.number().default(50),
  }),
});

const documents = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/documents' }),
  schema: z.object({
    title: z.string(),
    group: z.enum(['Minutes of meetings', 'Annual General Meeting', 'Policies', 'Governing documents']),
    dateLabel: z.string(),
    file: z.string(),
    order: z.number().default(50),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    summary: z.string(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { rooms, timetable, rates, trustees, documents, news };
