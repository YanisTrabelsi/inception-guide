/** Textes utilisés par les scripts du navigateur. La page fournit leur traduction dans <body data-textes>. */
const textes: Record<string, string> = JSON.parse(document.body.dataset.textes ?? '{}');
export const tc = (source: string) => textes[source] ?? source;
