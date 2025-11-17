import { defineCollection, z } from 'astro:content';

const versionInfoCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(), 
    slug: z.string().optional(),
  }),
});

const newsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Tretors Valhalla Team'),
    image: z.string().optional(),
  }),
});

const docsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    emoji: z.string().default('📄'),
    category: z.string().default('General'),
    image: z.string().optional(),
  }),
});

export const collections = {
  'version-info': versionInfoCollection,
  'news': newsCollection,
  'docs': docsCollection,
};