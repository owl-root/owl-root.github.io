import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    // editions: which edition a page is about. version: the release it was written against. keywords: other words people
    // search for, found by the search and not shown (components/MarkdownContent.astro).
    schema: docsSchema({ extend: z.object({ editions: z.enum(['windows', 'kali', 'both']).optional(), version: z.string().optional(), keywords: z.string().optional() }) }),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
