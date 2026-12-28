import { typographier } from './typographie.mjs';

const echapper = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Markdown minimal (`code`, **gras**) pour les textes passés en props aux composants. */
export function enLigne(source: string): string {
  return source
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.startsWith('`') && part.endsWith('`') && part.length > 1
        ? `<code>${echapper(part.slice(1, -1))}</code>`
        : echapper(typographier(part)).replace(
            /\*\*(.+?)\*\*/g,
            '<strong>$1</strong>',
          ),
    )
    .join('');
}
