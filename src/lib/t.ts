import type { T, TL } from './i18n';
export const t = (en: string, fr: string, de: string): T => ({ en, fr, de });
export const tl = (en: string[], fr: string[], de: string[]): TL => ({ en, fr, de });
