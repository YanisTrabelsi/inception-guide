import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PARTIES } from './data/parties';
import { typographier } from './lib/typographie.mjs';

const texte = z.string().transform(typographier);
const entete = { titre: texte, court: texte, resume: texte };

const chapitres = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/chapitres' }),
  schema: z.object({ ordre: z.number().int().positive(), ...entete, partie: z.enum(PARTIES) }),
});
/** <langue>/<chapitre>.mdx ; l'ordre et la partie viennent du chapitre français. */
const traductions = defineCollection({
  loader: glob({ pattern: '*/*.mdx', base: './src/content/traductions' }),
  schema: z.object(entete),
});

export const collections = { chapitres, traductions };
