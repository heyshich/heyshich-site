// Rules for the case-study text files in src/content/work/.
// Every file must have these fields; the build stops with a clear message if one is missing.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // full name, shown as the page heading
      shortTitle: z.string(), // shorter name for the work list and "Next" link
      client: z.string(),
      category: z.array(z.string()), // the small tags on the homepage card
      type: z.array(z.string()),
      role: z.array(z.string()), // what Shich did ("Scope" on the old site)
      year: z.string(),
      summary: z.string(), // one or two sentences for search engines and link previews
      order: z.number(), // position in the work list (1 = first)
      cover: image(),
      coverAlt: z.string(),
      // Only where real numbers exist (PLAN D12)
      results: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    }),
});

export const collections = { work };
