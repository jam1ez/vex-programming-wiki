import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        lesson: z.object({
          stage: z.string(),
          minutes: z.number().positive(),
          toolchain: z.string(),
          hardware: z.string(),
        }).optional(),
      }),
    }),
  }),
};
