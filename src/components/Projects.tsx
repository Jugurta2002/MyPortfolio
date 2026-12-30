import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, Lock, Search } from 'lucide-react';
import { Link } from 'wouter';
import { useLang } from '@/lib/i18n';
import { shotCandidates } from '@/lib/shots';
import { featuredOrder, projects, type Kind, type Project, type Status } from '@/data/projects';
import { t as mk } from '@/lib/t';
import { accentStyle, prefillContact, Reveal, SectionHead, Thumb } from './ui';

const kindLabel: Record<Kind, ReturnType<typeof mk>> = {
  web: mk('Web', 'Web', 'Web'), mobile: mk('Mobile', 'Mobile', 'Mobile'), desktop: mk('Desktop', 'Desktop', 'Desktop'), data: mk('Data / IoT', 'Data / IoT', 'Daten / IoT'), erp: mk('ERP', 'ERP', 'ERP'),
};
const statusLabel: Record<Status, ReturnType<typeof mk>> = {
  delivered: mk('Delivered', 'Livré', 'Abgeschlossen'),
  progress: mk('In progress · Confidential', 'En cours · Confidentiel', 'In Arbeit · Vertraulich'),
  demo: mk('Demo · not finalized', 'Démo · non finalisée', 'Demo · nicht finalisiert'),
  confidential: mk('Confidential client', 'Client confidentiel', 'Vertraulicher Kunde'),
  internship: mk('Internship', 'Stage', 'Praktikum als Odoo-Entwickler'),
  prototype: mk('Prototype · Confidential', 'Prototype · Confidentiel', 'Prototyp · Vertraulich'),
  presentation: mk('Presentation page', 'Page de présentation', 'Präsentationsseite'),
  academic: mk('Academic', 'Académique', 'Akademisch'),
};

function Card({ p }: { p: Project }) {
  const { lang, t, x } = useLang();
  const confidential = p.status === 'confidential' || p.status === 'progress' || p.status === 'prototype';
  return (
    <article className="group card flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]" style={accentStyle(p.accent)} data-testid={`card-${p.slug}`}>
      <div className="relative overflow-hidden border-b border-border">
        <Thumb src={(p.image || p.imageSrc) && !p.private ? (p.imageSrc ?? shotCandidates(p.image!, lang, p.imageLangs)) : []} alt={`${t(p.title)} — ${x('preview', 'aperçu', 'Vorschau')}`} art={p.art} accent={p.accent} pad={p.imagePad} />
        <span className="pill pill-solid absolute bottom-3 left-3 !text-[10px]"><span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />{t(kindLabel[p.kind])} · {t(p.sector)}</span>
        <span className="pill pill-solid absolute right-3 top-3 !text-[10px] !text-[#bff0d3]">{confidential && <Lock size={11} />}{t(statusLabel[p.status])}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">{t(p.date)}</p>
        <h3 className="mt-2 text-lg font-medium leading-snug tracking-[-.03em]">{t(p.title)}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{t(p.desc)}</p>
        {p.items && <ul className="mt-3 space-y-1.5">{p.items.map(it => <li key={it.en} className="flex gap-2 text-xs leading-5 text-muted-foreground"><span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: p.accent }} />{t(it)}</li>)}</ul>}
        <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map(tag => <span key={tag} className="pill !text-[10px]">{tag}</span>)}</div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 [&:not(:first-child)]:mt-5">
          <span className="h-0.5 w-8 rounded-full" style={{ background: p.accent }} />
          <div className="flex flex-wrap items-center gap-3">
            {p.route && (p.route.startsWith('/')
              ? <Link href={p.route} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">{p.routeLabel ? t(p.routeLabel) : x('Case study', 'Étude de cas', 'Fallstudie')}<ArrowUpRight size={13} /></Link>
              : <a href={p.route} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">{p.routeLabel ? t(p.routeLabel) : ''}<ArrowUpRight size={13} /></a>)}
            {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-primary !px-4 !py-2 text-xs">{x('Live site', 'Site en ligne', 'Live-Seite')}<ArrowUpRight size={13} /></a>}
            {p.private && <button onClick={() => prefillContact(x('Demo on request · private project', 'Démonstration sur demande · projet privé', 'Demo auf Anfrage · privates Projekt'))} className="btn btn-ghost !px-4 !py-2 text-xs"><Lock size={12} />{x('Demo on request', 'Démo sur demande', 'Demo auf Anfrage')}</button>}
            {!p.url && !p.private && !p.route && <span className="text-[11px] text-muted-foreground">{x('Details confidential', 'Détails confidentiels', 'Details vertraulich')}</span>}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t, x } = useLang();
  const [kind, setKind] = useState<'all' | Kind>('all');
  const [q, setQ] = useState('');
  const [tech, setTech] = useState('');
  const featured = featuredOrder.map(slug => projects.find(pr => pr.slug === slug)!).filter(Boolean);
  const archive = projects; // every project is listed here, including the featured ones
  const techs = useMemo(() => Array.from(new Set(archive.flatMap(p => p.tags))).sort(), [archive]);
  const list = archive.filter(p => (kind === 'all' || p.kind === kind) && (!tech || p.tags.includes(tech)) && `${p.title.en} ${p.title.fr} ${p.title.de} ${p.desc.en} ${p.tags.join(' ')} ${p.sector.en}`.toLowerCase().includes(q.toLowerCase()));
  const kinds: ('all' | Kind)[] = ['all', 'web', 'mobile', 'desktop', 'data', 'erp'];
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal><SectionHead label={x('Selected work / 2023—26', 'Sélection / 2023—26', 'Auswahl / 2023—26')} title={x('A few things I’ve built.', 'Quelques réalisations.', 'Einiges, das ich gebaut habe.')} index="04 / 04" intro={x('A cross-section of delivered products, experiments and systems in progress.', 'Un échantillon de produits livrés, d’expériences et de systèmes en cours.', 'Ein Querschnitt aus abgeschlossenen Produkten, Experimenten und laufenden Systemen.')} /></Reveal>
        <div className="grid gap-5 md:grid-cols-2">{featured.map(p => <Reveal key={p.slug}><Card p={p} /></Reveal>)}</div>

        <div className="mt-20 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><span className="eyebrow">{x('Archive', 'Archives', 'Archiv')} / 2023—2026</span><h3 className="mt-3 text-3xl font-semibold tracking-[-.05em] sm:text-4xl">{x('More work', 'Plus de projets', 'Weitere Projekte')}</h3></div>
          <span className="mono text-[11px] text-muted-foreground">{String(list.length).padStart(2, '0')} / {String(archive.length).padStart(2, '0')}</span>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px]">
          <label className="relative"><span className="sr-only">{x('Search', 'Rechercher', 'Suchen')}</span><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" /><input className="field !pl-11" placeholder={x('Search projects or technology…', 'Rechercher un projet ou une technologie…', 'Projekte oder Technologie suchen…')} value={q} onChange={e => setQ(e.target.value)} /></label>
          <label className="relative"><span className="sr-only">{x('Technology', 'Technologie', 'Technologie')}</span><select className="field appearance-none !pr-10" value={tech} onChange={e => setTech(e.target.value)}><option value="">{x('All technologies', 'Toutes les technologies', 'Alle Technologien')}</option>{techs.map(tc => <option key={tc} value={tc}>{tc}</option>)}</select><ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" /></label>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={x('Filter by type', 'Filtrer par type', 'Nach Typ filtern')}>
          {kinds.map(k => <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={`pill shrink-0 cursor-pointer !text-xs transition-colors ${kind === k ? '!border-primary !bg-primary/10 !text-primary' : 'hover:!border-primary/50'}`}>{k === 'all' ? x('All work', 'Tout', 'Alle') : t(kindLabel[k])}</button>)}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(p => <Card key={p.slug} p={p} />)}
          {list.length === 0 && <div className="card col-span-full p-12 text-center text-sm text-muted-foreground">{x('No matching work.', 'Aucun projet ne correspond.', 'Keine passenden Projekte.')} <button className="text-primary underline" onClick={() => { setKind('all'); setQ(''); setTech(''); }}>{x('Clear filters', 'Effacer les filtres', 'Filter zurücksetzen')}</button></div>}
        </div>
      </div>
    </section>
  );
}
