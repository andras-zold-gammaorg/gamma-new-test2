import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts live in src/content/blog/<lang>/<slug>.md.
 * `translationKey` links the HU and EN versions of the same article (for the language switcher).
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      /** Opening paragraph on the article page; falls back to `description`. */
      lead: z.string().optional(),
      date: z.coerce.date(),
      lang: z.enum(['hu', 'en']),
      slug: z.string(),
      translationKey: z.string(),
      /** Case studies are also listed on the Software page. */
      category: z.enum(['article', 'case-study']).default('article'),
      /** Drawn cover (components/CaseArt.astro), used when there is no `cover` image. */
      art: z.enum(['approval', 'report', 'recruit']).optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
