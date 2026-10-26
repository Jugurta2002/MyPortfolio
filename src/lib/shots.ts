import type { Lang } from './i18n';

/**
 * Screenshot files are named  <name>_<lang>.<ext>  (e.g. doctordz_fr.png).
 * If you convert them to WebP (npm run images), set this to 'webp'.
 */
export const SHOT_EXT: 'png' | 'webp' = 'png';

/** Candidate URLs for a localized screenshot, best match first, then fallbacks. */
export function shotCandidates(path: string, lang: Lang, available: Lang[] = ['en', 'fr', 'de']): string[] {
  const first: Lang = available.includes(lang) ? lang : 'en';
  const rest = (['en', 'fr', 'de'] as Lang[]).filter(l => l !== first && available.includes(l));
  return [first, ...rest].map(l => `/assets/${path}_${l}.${SHOT_EXT}`);
}
