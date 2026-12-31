import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { PARTIES } from '../data/parties';
import type { Langue } from './i18n';

export interface Chapitre {
  id: string;
  data: CollectionEntry<'chapitres'>['data'];
  /** Le texte dans la langue demandée, et sa source française */
  texte: CollectionEntry<'chapitres'> | CollectionEntry<'traductions'>;
  source: CollectionEntry<'chapitres'>;
}

export async function tousLesChapitres(langue: Langue = 'fr'): Promise<Chapitre[]> {
  const chapitres = (await getCollection('chapitres')).sort((a, b) => a.data.ordre - b.data.ordre);
  return Promise.all(chapitres.map(async (source) => {
    if (langue === 'fr') return { id: source.id, data: source.data, texte: source, source };
    const texte = await getEntry('traductions', `${langue}/${source.id}`);
    if (!texte) {
      if (process.env.I18N_EXTRAIRE === '1') return { id: source.id, data: source.data, texte: source, source };
      throw new Error(`Chapitre non traduit : src/content/traductions/${langue}/${source.id}.mdx`);
    }
    return { id: source.id, data: { ...source.data, ...texte.data }, texte, source };
  }));
}

/** Nombre de mots de la source française : la progression est ainsi la même dans toutes les langues. */
export const longueur = (c: Chapitre) => (c.source.body ?? '').split(/\s+/).length;

/** Part du guide, entre 0 et 1, située avant un chapitre, et part de ce chapitre. */
export async function situer(id: string) {
  const chapitres = await tousLesChapitres();
  const mots = chapitres.map(longueur);
  const total = mots.reduce((a, b) => a + b, 0);
  const rang = chapitres.findIndex((c) => c.id === id);
  return { debut: mots.slice(0, rang).reduce((a, b) => a + b, 0) / total, part: mots[rang] / total };
}

export async function parParties(langue: Langue = 'fr') {
  const chapitres = await tousLesChapitres(langue);
  return PARTIES.map((nom) => ({ nom, chapitres: chapitres.filter((c) => c.data.partie === nom) }));
}
