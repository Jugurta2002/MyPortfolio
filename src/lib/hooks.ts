import { useEffect, useRef, useState } from 'react';

/** Fade/slide in once when the element enters the viewport. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('seen'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('seen'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** True when a static file really exists (SPA fallbacks return html, so we check the content type). */
export function useFileExists(url: string | undefined, kind: 'pdf' | 'video') {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!url) return;
    let alive = true;
    fetch(url, { method: 'HEAD' })
      .then(r => { const ct = r.headers.get('content-type') || ''; if (alive) setOk(r.ok && (kind === 'pdf' ? ct.includes('pdf') : ct.includes('video'))); })
      .catch(() => alive && setOk(false));
    return () => { alive = false; };
  }, [url, kind]);
  return ok;
}

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('yb-theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  };
  return { dark, toggle };
}

export function useEscape(active: boolean, fn: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') fn(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [active, fn]);
}

/** Loads the first candidate URL that really exists. */
export function resolveImage(cands: string[]): Promise<string | null> {
  return cands.reduce<Promise<string | null>>((p, src) => p.then(found => found ?? new Promise<string | null>(res => {
    const i = new Image();
    i.onload = () => res(i.naturalWidth > 0 ? src : null);
    i.onerror = () => res(null);
    i.src = src;
  })), Promise.resolve(null));
}

/** For each candidate list, returns the URL that exists (missing ones are skipped). */
export function useResolvedImages(lists: string[][]) {
  const [ok, setOk] = useState<string[]>([]);
  const key = lists.map(l => l.join(',')).join('|');
  useEffect(() => {
    let alive = true;
    Promise.all(lists.map(resolveImage)).then(r => { if (alive) setOk(r.filter((x): x is string => !!x)); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return ok;
}
