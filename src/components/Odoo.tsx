import { useState } from 'react';
import { ArrowUpRight, Check, ChevronRight, Eye, FileText, Lock } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useResolvedImages } from '@/lib/hooks';
import { shotCandidates } from '@/lib/shots';
import { alsoBuilt, demoModules, odooMeta, ODOO_SHOT_LANGS, privateModules, type DemoModule } from '@/data/odoo';
import { Lightbox, prefillContact, Reveal } from './ui';

function Sketch({ m }: { m: DemoModule }) {
  const { t } = useLang();
  if (!m.sketch.length) return null;
  return (
    <div className="mx-5 mb-5 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
      <div className="grid grid-cols-2 gap-x-6 gap-y-2">
        {m.sketch.map(f => (
          <div key={f.label.en} className="flex items-baseline justify-between gap-3 border-b border-dashed border-[var(--border)] pb-1.5 text-xs">
            <span className="font-semibold text-foreground">{t(f.label)}</span><span className="mono text-primary">{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Module({ m, i, onOpen }: { m: DemoModule; i: number; onOpen: (srcs: string[], at: number, name: string) => void }) {
  const { lang, t, tl, x } = useLang();
  const imgs = useResolvedImages(m.images.map(b => shotCandidates(b, lang, [...ODOO_SHOT_LANGS])));
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-background shadow-[0_1px_2px_rgba(113,75,103,.08)]">
      <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-5 py-3">
        <span className="mono text-[10px] uppercase tracking-[.14em] text-muted-foreground">{x('Demo module', 'Module de démo', 'Demo-Modul')} / 0{i + 1}</span>
      </header>
      <div className="p-5">
        <h3 className="text-xl font-semibold tracking-[-.03em]">{t(m.name)}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(m.problem)}</p>
        <ul className="mt-4 space-y-2">{tl(m.built).map(b => <li key={b} className="flex gap-2 text-[13px] leading-5 text-foreground/80"><Check size={14} className="mt-0.5 shrink-0 text-primary" />{b}</li>)}</ul>
        <div className="mt-4 flex flex-wrap gap-1.5">{m.tags.map(tag => <span key={tag} className="pill !text-[10px]">{tag}</span>)}</div>
      </div>
      {imgs.length === 0 && <Sketch m={m} />}
      {imgs.length > 0 && (
        <div className="mt-auto border-t border-[var(--border)] bg-[var(--card)] p-2">
          {imgs.map((src, j) => (
            <button key={src} onClick={() => onOpen(imgs, j, t(m.name))} className="group relative block w-full overflow-hidden rounded-md border border-[var(--border)] bg-background" aria-label={`${t(m.name)} ${x('screenshot', 'capture', 'Screenshot')} ${j + 1}`}>
              <img src={src} alt={`${t(m.name)} ${x('demo screenshot', 'capture de démonstration', 'Demo-Screenshot')} ${j + 1}`} loading="lazy" className="block h-auto w-full" />
              <span className="absolute right-2 top-2 rounded bg-black/55 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"><Eye size={13} /></span>
            </button>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Odoo() {
  const { t, x } = useLang();
  const [lb, setLb] = useState<{ srcs: string[]; at: number; name: string } | null>(null);
  return (
    <section id="odoo" className="section">
      <div className="wrap">
        {/* The Odoo section is a light "application window": white + Odoo violet, whatever the site theme. */}
        <div className="scope-odoo overflow-hidden rounded-3xl border border-[var(--border)] bg-background text-foreground shadow-[0_30px_80px_-30px_rgba(113,75,103,.45)]">
          <div className="odoo-bar flex items-center gap-4 px-5 py-3 text-[13px]">
            <span className="grid h-6 w-6 grid-cols-2 gap-0.5" aria-hidden>{[0, 1, 2, 3].map(i => <i key={i} className="rounded-[2px] bg-white" />)}</span>
            <strong className="text-lg font-light tracking-tight">{x('Sales', 'Vente', 'Verkauf')}</strong>
            <nav className="hidden gap-4 opacity-95 sm:flex" aria-hidden><span>{x('Orders', 'Commandes', 'Aufträge')}</span><span>{x('To invoice', 'À facturer', 'Abzurechnen')}</span><span>{x('Products', 'Articles', 'Produkte')}</span><span>{x('Reporting', 'Analyse', 'Berichte')}</span></nav>
            <span className="mono ml-auto text-[11px] opacity-90">{odooMeta.version}</span>
          </div>
          <div className="px-5 pb-10 pt-8 sm:px-10 md:px-14 md:pb-14">
            <nav className="mono flex items-center gap-1.5 text-[11px] text-muted-foreground" aria-label="breadcrumb">{x('Modules', 'Modules', 'Module')}<ChevronRight size={12} />{x('Custom', 'Personnalisés', 'Individuell')}<ChevronRight size={12} /><span className="text-foreground">{x('My developments', 'Mes développements', 'Meine Entwicklungen')}</span></nav>
            <Reveal>
              <h2 className="mt-5 max-w-3xl text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-none tracking-[-.055em]">{x('Business modules, built to be used.', 'Des modules métier, pensés pour l’usage.', 'Fachmodule, gebaut für den Alltag.')}</h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted-foreground">{x('A three-month Odoo Developer internship on ERP and business modules: about ten custom modules in Python, XML, QWeb and PostgreSQL. The four modules below are rebuilt on a demonstration database.', 'Stage de développeur Odoo (ERP & modules métier) de trois mois : une dizaine de modules sur mesure en Python, XML, QWeb et PostgreSQL. Les quatre modules ci-dessous sont reconstruits sur une base de démonstration.', 'Dreimonatiges Praktikum als Odoo-Entwickler (ERP & Fachmodule): rund zehn individuelle Module in Python, XML, QWeb und PostgreSQL. Die vier Module unten sind auf einer Demodatenbank nachgebaut.')}</p>
              <div className="mt-6 flex flex-wrap gap-2">{odooMeta.chips.map(c => <span key={c.en} className="pill !border-primary/30 !bg-primary/10 !text-primary">{t(c)}</span>)}</div>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2">{demoModules.map((m, i) => <Reveal key={m.slug}><Module m={m} i={i} onOpen={(srcs, at, name) => setLb({ srcs, at, name })} /></Reveal>)}</div>

            <div className="mt-14 flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Lock size={16} /></span>
              <div><h3 className="text-2xl font-semibold tracking-[-.04em]">{x('Real-world modules', 'Modules en contexte réel', 'Module im Praxiseinsatz')}</h3><p className="mt-1 text-sm text-muted-foreground">{x('Six modules used in real conditions. Confidential, discretion requested: no screenshots, no names, no code.', 'Six modules utilisés en conditions réelles. Confidentiel, discrétion demandée : aucune capture, aucun nom, aucun code.', 'Sechs Module im realen Einsatz. Vertraulich, Diskretion erbeten: keine Screenshots, keine Namen, kein Code.')}</p></div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {privateModules.map((m, i) => (
                <div key={i} className="rounded-xl border border-[var(--border)] border-l-4 border-l-primary bg-[var(--card)] p-4">
                  <div className="mb-2 flex items-center justify-between"><span className="mono text-[10px] text-primary">0{i + 1}</span><span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-background px-2 py-0.5 text-[10px] text-muted-foreground"><Lock size={10} />{x('Confidential', 'Confidentiel', 'Vertraulich')}</span></div>
                  <p className="text-[13px] leading-5 text-foreground/80">{t(m)}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-muted-foreground"><FileText size={14} className="mt-0.5 shrink-0 text-primary" />{t(alsoBuilt)}</p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
              <p className="text-sm text-muted-foreground">{x('Private walkthrough available on request.', 'Présentation privée disponible sur demande.', 'Private Vorführung auf Anfrage verfügbar.')}</p>
              <button onClick={() => prefillContact(x('Private Odoo walkthrough · discreet', 'Présentation privée Odoo · discrétion', 'Private Odoo-Vorführung · diskret'))} className="btn btn-primary">{x('Request a discreet walkthrough', 'Demander une présentation discrète', 'Diskrete Vorführung anfragen')}<ArrowUpRight size={15} /></button>
            </div>
          </div>
        </div>
      </div>
      {lb && <Lightbox items={lb.srcs.map(src => ({ src, caption: lb.name }))} index={lb.at} onClose={() => setLb(null)} onIndex={at => setLb({ ...lb, at })} />}
    </section>
  );
}
