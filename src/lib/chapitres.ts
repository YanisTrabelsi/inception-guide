import { getCollection, type CollectionEntry } from 'astro:content';

export type Chapitre = CollectionEntry<'chapitres'>;

export const PARTIES = [
  'Fondations',
  'Les trois services',
  'Données et réseau',
  'Assembler le projet',
  'Valider',
] as const;

export async function tousLesChapitres(): Promise<Chapitre[]> {
  const chapitres = await getCollection('chapitres');
  return chapitres.sort((a, b) => a.data.ordre - b.data.ordre);
}

export async function parParties() {
  const chapitres = await tousLesChapitres();
  return PARTIES.map((nom) => ({
    nom,
    chapitres: chapitres.filter((c) => c.data.partie === nom),
  }));
}

/** Préfixe un chemin interne (« /nginx/#tls ») avec le chemin de base du déploiement. */
export function lien(chemin: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + chemin;
}
