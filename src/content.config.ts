import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { typographier } from './lib/typographie.mjs';

const texte = z.string().transform(typographier);

const chapitres = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/chapitres' }),
  schema: z.object({
    ordre: z.number().int().positive(),
    titre: texte,
    court: texte,
    resume: texte,
    partie: z.enum([
      'Fondations',
      'Les trois services',
      'Données et réseau',
      'Assembler le projet',
      'Valider',
    ]),
  }),
});

export const collections = { chapitres };
