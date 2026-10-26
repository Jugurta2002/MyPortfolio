import { ArrowRight, ArrowUpRight, Check, HeartPulse } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { shotCandidates } from '@/lib/shots';
import { medicalChanges, medicalPoints, medicalVersions } from '@/data/medical';
import { Reveal, Thumb } from './ui';

function VersionCard({ i }: { i: number }) {
  const { lang, t, x } = useLang();
  const v = medicalVersions[i];
  return (
    <article className={`card flex h-full flex-col overflow-hidden ${i === 1 ? 'border-primary/40' : ''}`}>
      <div className="relative overflow-hidden border-b border-border">
        <Thumb src={shotCandidates(v.image, lang)} alt={`${t(v.title)} — ${x('preview', 'aperçu', 'Vorschau')}`} art="health-desktop" accent="#5aa9ff" />
        <span className="pill pill-solid absolute bottom-3 left-3 !text-[10px]">{v.n} · Desktop</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">{t(v.date)}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-[-.03em]">{t(v.title)}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{t(v.desc)}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{v.tags.map(tag => <span key={tag} className="pill !text-[10px]">{tag}</span>)}</div>
        <a href={v.url} target="_blank" rel="noreferrer" className="btn btn-primary mt-6 self-start !px-4 !py-2 text-xs">{x('Live site', 'Site en ligne', 'Live-Seite')}<ArrowUpRight size={13} /></a>
      </div>
    </article>
  );
}

/** The two versions of the patient-management software, told as one short story (clinical blue theme). */
export default function Medical() {
  const { t, tl, x } = useLang();
  return (
    <section id="medical" className="scope-medical relative overflow-hidden bg-background py-20 text-foreground md:py-28">
      <div className="glow absolute -left-40 top-0 h-[480px] w-[480px]" />
      <div className="wrap relative">
        <Reveal>
          <span className="eyebrow flex items-center gap-2"><HeartPulse size={14} />{x('Medical software', 'Logiciel médical', 'Medizin-Software')} <span className="text-muted-foreground">/ 2024 — 2026</span></span>
          <h2 className="section-title mt-4 max-w-3xl">{x('From local records to a secure rebuild.', 'Des dossiers locaux à une refonte sécurisée.', 'Von lokalen Akten zu einem sicheren Neuaufbau.')}</h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted-foreground">{x('A patient-management desktop software built in two stages: a first version with secure local storage, then a complete rebuild focused on security and data reliability.', 'Un logiciel de bureau de gestion des patients construit en deux temps : une première version avec stockage local sécurisé, puis une refonte complète axée sur la sécurité et la fiabilité des données.', 'Eine Desktop-Software zur Patientenverwaltung, in zwei Etappen gebaut: eine erste Version mit sicherer lokaler Speicherung, danach ein kompletter Neuaufbau mit Fokus auf Sicherheit und Datenzuverlässigkeit.')}</p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[1fr_64px_1fr]">
          <Reveal><VersionCard i={0} /></Reveal>
          <div className="grid place-items-center text-primary"><ArrowRight className="hidden lg:block" /><ArrowRight className="rotate-90 lg:hidden" /></div>
          <Reveal><VersionCard i={1} /></Reveal>
        </div>

        <Reveal className="mt-6 grid gap-4 md:grid-cols-[1.2fr_.8fr]">
          <div className="card p-6">
            <span className="eyebrow">{x('What changed', 'Ce qui a changé', 'Was sich geändert hat')}</span>
            <div className="mt-4 divide-y divide-border">
              {medicalChanges.map(c => (
                <div key={c.label.en} className="grid items-center gap-2 py-3 text-sm sm:grid-cols-[110px_1fr_28px_1fr]">
                  <span className="mono text-[11px] uppercase tracking-[.1em] text-muted-foreground">{t(c.label)}</span>
                  <span>{typeof c.from === 'string' ? c.from : t(c.from)}</span>
                  <ArrowRight size={14} className="hidden text-primary sm:block" />
                  <span className="font-medium">{typeof c.to === 'string' ? c.to : t(c.to)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <span className="eyebrow">{x('At a glance', 'En bref', 'Auf einen Blick')}</span>
            <ul className="mt-4 space-y-2.5">{tl(medicalPoints).map(p => <li key={p} className="flex gap-2.5 text-sm text-muted-foreground"><Check size={15} className="mt-0.5 shrink-0 text-primary" />{p}</li>)}</ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
