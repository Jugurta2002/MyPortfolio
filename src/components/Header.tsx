import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { LANGS, useLang, type Lang } from '@/lib/i18n';
import { useFileExists, useTheme } from '@/lib/hooks';
import { t } from '@/lib/t';

const nav = [
  { id: 'about', label: t('About', 'À propos', 'Über mich') },
  { id: 'smart-plant', label: t('Smart Plant', 'Smart Plant', 'Smart Plant') },
  { id: 'medical', label: t('Medical', 'Logiciel médical', 'Medizin-Software') },
  { id: 'projects', label: t('Projects', 'Projets', 'Projekte') },
  { id: 'odoo', label: t('ERP & Odoo', 'ERP & Odoo', 'ERP & Odoo') },
  { id: 'skills', label: t('Skills', 'Compétences', 'Kompetenzen') },
  { id: 'journey', label: t('Journey', 'Parcours', 'Werdegang') },
  { id: 'contact', label: t('Contact', 'Contact', 'Kontakt') },
];

function CvButton({ compact = false }: { compact?: boolean }) {
  const { lang, x } = useLang();
  const has = { fr: useFileExists('/cv/cv-fr.pdf', 'pdf'), en: useFileExists('/cv/cv-en.pdf', 'pdf'), de: useFileExists('/cv/cv-de.pdf', 'pdf') };
  const order: Lang[] = [lang, 'en', 'fr', 'de'];
  const pick = order.find(l => has[l]);
  if (!pick) return null;
  return (
    <a href={`/cv/cv-${pick}.pdf`} download className={`btn btn-ghost ${compact ? '!px-3 !py-2 text-xs' : '!px-4 !py-2.5 text-xs'}`}>
      <Download size={14} />{x('Download CV', 'Télécharger le CV', 'Lebenslauf herunterladen')}
    </a>
  );
}

export default function Header() {
  const { lang, setLang, t: tr, x } = useLang();
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [loc] = useLocation();
  const href = (id: string) => (loc === '/' ? `#${id}` : `/#${id}`);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={x('Home', 'Accueil', 'Startseite')}>
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-primary/40 font-semibold tracking-[-.08em] text-primary">YM</span>
          <span className="hidden text-sm font-semibold sm:block">Youghorta <span className="text-muted-foreground">Mahammed</span></span>
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label={x('Main navigation', 'Navigation principale', 'Hauptnavigation')}>
          {nav.map(n => <a key={n.id} href={href(n.id)} className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">{tr(n.label)}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={x('Language', 'Langue', 'Sprache')} className="mono flex items-center rounded-full border border-border bg-card/70 p-0.5 text-[11px]">
            {LANGS.map(l => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2.5 py-1.5 uppercase transition-colors ${lang === l ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{l}</button>
            ))}
          </div>
          <button className="icon-btn" onClick={toggle} aria-label={dark ? x('Light theme', 'Thème clair', 'Helles Design') : x('Dark theme', 'Thème sombre', 'Dunkles Design')}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
          <span className="hidden lg:block"><CvButton /></span>
          <button className="icon-btn xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {open && (
        <nav className="grid grid-cols-2 gap-2 border-t border-border bg-background p-4 xl:hidden" aria-label="Mobile">
          {nav.map(n => <a key={n.id} href={href(n.id)} onClick={() => setOpen(false)} className="rounded-xl bg-card p-3 text-sm">{tr(n.label)}</a>)}
          <span className="col-span-2"><CvButton compact /></span>
          <a href={href('contact')} onClick={() => setOpen(false)} className="btn btn-primary col-span-2 justify-center">{x('Let’s talk', 'Parlons-en', 'Lassen Sie uns sprechen')}<ArrowUpRight size={15} /></a>
        </nav>
      )}
    </header>
  );
}
