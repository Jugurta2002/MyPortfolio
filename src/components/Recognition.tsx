import { useLang } from '@/lib/i18n';
import { recognition } from '@/data/profile';
import { Reveal, SectionHead } from './ui';

export default function Recognition() {
  const { t, x } = useLang();
  return (
    <section id="recognition" className="section bg-card/40">
      <div className="wrap">
        <Reveal><SectionHead label={x('Selected milestones', 'Repères marquants', 'Wichtige Meilensteine')} title={x('Recognition & certifications', 'Distinctions & certifications', 'Auszeichnungen & Zertifikate')} /></Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recognition.map((r, i) => (
            <Reveal key={r.id}>
              <div className="card flex h-full flex-col p-6 transition-colors hover:border-primary/40">
                <div className="flex items-start justify-between"><span className="mono text-[11px] tracking-[.1em] text-primary">0{i + 1}</span><span className="mono rounded-md border border-border px-2 py-1 text-[11px] font-medium">{r.mono}</span></div>
                <h3 className="mt-6 text-lg font-medium leading-snug tracking-[-.02em]">{t(r.issuer)}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(r.detail)}</p>
                <div className="mt-auto pt-4"><span className="pill">{t(r.year)}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
