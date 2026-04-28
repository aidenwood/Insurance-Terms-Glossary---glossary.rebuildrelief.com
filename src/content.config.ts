import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const terms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/terms' }),
  schema: z.object({
    term: z.string(),
    slug: z.string(),
    definition: z.string(),
    category: z.enum([
      'Policy Basics',
      'Claims Process',
      'Coverage Types',
      'Financial Terms',
      'Property & Damage',
      'Legal & Compliance',
      'People & Roles',
      'Documentation',
    ]),
    relatedTerms: z.array(z.string()).optional(),
    letter: z.string().length(1),
  }),
});

export const collections = { terms };
