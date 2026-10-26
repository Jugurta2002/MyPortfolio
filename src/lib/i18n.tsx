import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'fr' | 'de';
export const LANGS: Lang[] = ['en', 'fr', 'de'];
export type T = { en: string; fr: string; de: string };
export type TL = { en: string[]; fr: string[]; de: string[] };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (v: T) => string;
  tl: (v: TL) => string[];
  /** inline picker: x('English', 'Français', 'Deutsch') */
  x: (en: string, fr: string, de: string) => string;
};
const LangCtx = createContext<Ctx | null>(null);

function detect(): Lang {
  try {
    const s = localStorage.getItem('yb-lang');
    if (s === 'fr' || s === 'de' || s === 'en') return s;
    const n = navigator.language.slice(0, 2);
    if (n === 'fr' || n === 'de') return n;
  } catch { /* ignore */ }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detect);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('yb-lang', lang); } catch { /* ignore */ }
  }, [lang]);
  const value: Ctx = {
    lang, setLang,
    t: v => v[lang],
    tl: v => v[lang],
    x: (en, fr, de) => (lang === 'fr' ? fr : lang === 'de' ? de : en),
  };
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error('useLang outside provider');
  return c;
}
