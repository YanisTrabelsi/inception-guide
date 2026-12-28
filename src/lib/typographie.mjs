const INSECABLE = '\u00a0';

/** Remplace les espaces ordinaires par des insécables devant la ponctuation double. */
export function espacesInsecables(texte) {
  return texte
    .replace(/ ([:;!?»])/g, `${INSECABLE}$1`)
    .replace(/« /g, `«${INSECABLE}`)
    .replace(/\bp\. (?=\d)/g, `p.${INSECABLE}`);
}

/** Pour les textes hors Markdown : espaces insécables et apostrophes courbes. */
export function typographier(texte) {
  return espacesInsecables(texte).replace(/'/g, '’');
}

/** Plugin mdast : applique la règle au texte courant, jamais au code. */
export function typographieFrancaise() {
  return {
    name: 'typographie-francaise',
    text(node, ctx) {
      const value = espacesInsecables(node.value);
      if (value !== node.value) ctx.setProperty(node, 'value', value);
    },
  };
}
