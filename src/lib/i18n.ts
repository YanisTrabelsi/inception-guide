/**
 * Langues du site. Le français est la source : ses textes servent de clés dans src/i18n/<langue>.json.
 * Une clé absente arrête la construction, pour qu'aucune page ne mélange deux langues.
 */
export const LANGUES = {
  fr: { nom: 'Français', court: 'FR', html: 'fr', og: 'fr_FR', wp: 'fr_FR' },
  en: { nom: 'English', court: 'EN', html: 'en', og: 'en_US', wp: 'en_US' },
  es: { nom: 'Español', court: 'ES', html: 'es', og: 'es_ES', wp: 'es_MX' },
  zh: { nom: '简体中文', court: '中', html: 'zh-CN', og: 'zh_CN', wp: 'zh_CN' },
  ko: { nom: '한국어', court: '한', html: 'ko', og: 'ko_KR', wp: 'ko_KR' },
} as const;
export type Langue = keyof typeof LANGUES;
export const TRADUITES = (Object.keys(LANGUES) as Langue[]).filter((l) => l !== 'fr');

export interface TermeTraduit { terme: string; definition: string; formes?: string[] }
interface Dictionnaire { textes: Record<string, string>; glossaire: Record<string, TermeTraduit> }
const fichiers = import.meta.glob<Dictionnaire>('../i18n/*.json', { eager: true, import: 'default' });
export const dictionnaire = (l: Langue): Dictionnaire => fichiers[`../i18n/${l}.json`] ?? { textes: {}, glossaire: {} };

/** Avec I18N_EXTRAIRE=1, tous les textes utilisés sont listés, et un texte non traduit n'arrête pas la construction. */
const extraire = process.env.I18N_EXTRAIRE === '1';
const listes = new Set<string>();
export function traduire(langue: Langue, source: string, valeurs: Record<string, string | number> = {}): string {
  let texte = source;
  if (langue !== 'fr' && source.trim()) {
    if (extraire && !listes.has(source)) { listes.add(source); console.log(`@@I18N ${JSON.stringify(source)}`); }
    const trouve = dictionnaire(langue).textes[source];
    if (trouve !== undefined) texte = trouve;
    else if (!extraire) throw new Error(`Traduction absente (${langue}) dans src/i18n/${langue}.json : ${source}`);
  }
  return texte.replace(/\{(\w+)\}/g, (tout, cle) => (cle in valeurs ? String(valeurs[cle]) : tout));
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export function langueDe(url: URL): Langue {
  const premier = url.pathname.slice(base.length).split('/')[1] as Langue;
  return premier !== 'fr' && premier in LANGUES ? premier : 'fr';
}
/** Préfixe un chemin interne (« /nginx/#tls ») avec le chemin de base et la langue. */
export const lienVers = (langue: Langue, chemin: string) => base + (langue === 'fr' ? '' : `/${langue}`) + chemin;
/** Fichier commun à toutes les langues. */
export const fichierPublic = (chemin: string) => base + chemin;

/** À appeler dans chaque composant : const { t, lien } = i18n(Astro.url); */
export function i18n(url: URL) {
  const langue = langueDe(url);
  return {
    langue,
    t: (source: string, valeurs?: Record<string, string | number>) => traduire(langue, source, valeurs),
    lien: (chemin: string) => lienVers(langue, chemin),
  };
}
