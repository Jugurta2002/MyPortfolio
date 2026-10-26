import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Boxes, BarChart3, CalendarDays, ClipboardCheck, HeartPulse, Landmark, Leaf, ShoppingBag, Smartphone, Sprout, Stethoscope, Truck, Users, Building2, X } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useEscape, useReveal } from '@/lib/hooks';
import type { Art } from '@/data/projects';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`in-view ${className}`}>{children}</div>;
}

export function SectionHead({ label, title, index, intro }: { label: string; title: string; index?: string; intro?: string }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="mb-4 flex items-center gap-3">
        <span className="eyebrow">{label}</span>
        <span className="h-px w-10 bg-primary/50" />
        {index && <span className="mono text-[11px] text-muted-foreground">{index}</span>}
      </div>
      <h2 className="section-title max-w-3xl">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted-foreground">{intro}</p>}
    </div>
  );
}

const artIcons: Record<Art, typeof Leaf> = {
  events: CalendarDays, 'health-mobile': Stethoscope, 'health-desktop': HeartPulse, admin: Building2, delivery: Truck,
  recruit: Users, evaluation: ClipboardCheck, agri: Sprout, erp: Boxes, bank: Landmark, dash: BarChart3, plant: Leaf, shop: ShoppingBag,
};

/** Designed cover: used when a thumbnail file is missing, so there is never a broken image. */
export function Cover({ art, accent }: { art: Art; accent: string }) {
  const Icon = artIcons[art] ?? Smartphone;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: `linear-gradient(140deg, ${accent}2e, transparent 60%), linear-gradient(0deg, var(--card), var(--muted))` }} aria-hidden>
      <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border" style={{ borderColor: `${accent}40` }} />
      <div className="absolute -right-2 -top-2 h-32 w-32 rounded-full border" style={{ borderColor: `${accent}55` }} />
      <div className="absolute inset-x-6 top-1/2 h-px -translate-y-1/2 opacity-30" style={{ background: accent }} />
      <Icon className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2" style={{ color: accent }} strokeWidth={1.2} />
    </div>
  );
}

/** Static image with graceful failure. `src` may be a list of fallbacks tried in order (parent keeps its own cover underneath). */
export function Img({ src, alt, className = '', eager = false }: { src: string | string[]; alt: string; className?: string; eager?: boolean }) {
  const list = Array.isArray(src) ? src : [src];
  const key = list.join('|');
  const [idx, setIdx] = useState(0);
  useEffect(() => setIdx(0), [key]);
  if (!list[idx]) return null;
  return <img key={list[idx]} src={list[idx]} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setIdx(i => i + 1)} className={className} />;
}

/** Thumbnail in a fixed 16:10 frame, image fills it (cover, aligned to the top). Logos (pad) are shown whole on white. Falls back to a designed cover. */
export function Thumb({ src, alt, art, accent, pad = false }: { src: string | string[]; alt: string; art: Art; accent: string; pad?: boolean }) {
  const list = Array.isArray(src) ? src : [src];
  const key = list.join('|');
  const [idx, setIdx] = useState(0);
  useEffect(() => setIdx(0), [key]);
  if (!list[idx]) return <div className="relative aspect-[16/10] overflow-hidden"><Cover art={art} accent={accent} /></div>;
  return (
    <div className={`relative aspect-[16/10] overflow-hidden ${pad ? 'bg-white' : 'bg-muted'}`}>
      <img key={list[idx]} src={list[idx]} alt={alt} loading="lazy" decoding="async" onError={() => setIdx(i => i + 1)} className={pad ? 'absolute inset-0 h-full w-full object-contain p-12' : 'absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]'} />
    </div>
  );
}

export function Lightbox({ items, index, onClose, onIndex }: { items: { src: string; caption: string }[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const { x } = useLang();
  const open = index !== null;
  const go = useCallback((d: number) => { if (index !== null) onIndex((index + d + items.length) % items.length); }, [index, items.length, onIndex]);
  useEscape(open, onClose);
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [open, go]);
  if (index === null) return null;
  const item = items[index];
  return (
    <div role="dialog" aria-modal="true" aria-label={x('Image preview', 'Aperçu de l’image', 'Bildvorschau')} className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur" onClick={onClose}>
      <button className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" onClick={onClose} aria-label={x('Close', 'Fermer', 'Schließen')}><X size={20} /></button>
      {items.length > 1 && <button className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8" onClick={e => { e.stopPropagation(); go(-1); }} aria-label={x('Previous', 'Précédent', 'Zurück')}><ArrowLeft size={20} /></button>}
      <figure className="max-h-[90vh] max-w-[92vw] text-center" onClick={e => e.stopPropagation()}>
        <img src={item.src} alt={item.caption} className="mx-auto max-h-[78vh] max-w-full rounded-xl object-contain" />
        <figcaption className="mt-3 text-xs text-white/75">{item.caption} · {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</figcaption>
      </figure>
      {items.length > 1 && <button className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8" onClick={e => { e.stopPropagation(); go(1); }} aria-label={x('Next', 'Suivant', 'Weiter')}><ArrowRight size={20} /></button>}
    </div>
  );
}

export const accentStyle = (c: string): CSSProperties => ({ ['--accent' as string]: c });

export function prefillContact(subject: string) {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  window.setTimeout(() => window.dispatchEvent(new CustomEvent('yb-prefill', { detail: subject })), 350);
}
