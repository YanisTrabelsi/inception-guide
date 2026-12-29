import { dictionnaire, type Langue } from './i18n';
import { FRANCAIS, type Glossaire } from './termes';

/** En chinois et en coréen, un terme peut toucher les mots voisins. */
export const sansEspaces = (langue: Langue) => langue === 'zh' || langue === 'ko';

const parLangue = new Map<Langue, Glossaire>([['fr', FRANCAIS]]);
export function glossaireDe(langue: Langue): Glossaire {
  if (!parLangue.has(langue)) {
    const { glossaire } = dictionnaire(langue);
    parLangue.set(langue, FRANCAIS.map((t) => {
      const trad = glossaire[t.cle];
      if (trad) return { ...t, formes: undefined, ...trad };
      if (process.env.I18N_EXTRAIRE === '1') return t;
      throw new Error(`Terme non traduit (${langue}) dans src/i18n/${langue}.json : ${t.cle}`);
    }));
  }
  return parLangue.get(langue)!;
}
