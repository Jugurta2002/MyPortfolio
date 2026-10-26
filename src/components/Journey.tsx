import { useLang } from '@/lib/i18n';
import { education, journey } from '@/data/profile';
import { Reveal, SectionHead } from './ui';

export default function Journey() {
  const { t, x } = useLang();
  return (
    <section id="journey" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHead label={x('The journey so far', 'Le parcours', 'Der bisherige Weg')} title={x('From first build to broader systems.', 'Des premiers projets aux systèmes connectés.', 'Von den ersten Projekten zu umfassenderen Systemen.')} intro={x('A practical progression: start with the essentials, then connect the pieces.', 'Une progression pragmatique : commencer par l’essentiel, puis relier les pièces.', 'Ein pragmatischer Weg: erst das Wesentliche, dann die Teile verbinden.')} />
          <span className="eyebrow">{x('Education', 'Formation', 'Ausbildung')}</span>
          <div className="mt-5 space-y-5">
            {education.map(e => <div key={e.when} className="border-l-2 border-border pl-5 transition-colors hover:border-primary"><span className="mono text-[11px] text-primary">{e.when}</span><h3 className="mt-1 text-[15px] font-medium">{t(e.title)}</h3><p className="text-xs text-muted-foreground">{e.where}</p></div>)}
          </div>
        </div>
        <ol className="relative space-y-10 border-l border-border pl-8">
          {journey.map((j, i) => (
            <Reveal key={j.year}>
              <li className="relative">
                <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                <div className="flex items-center gap-4"><span className="mono text-sm text-primary">{j.year}</span><span className="h-px flex-1 bg-border" /><span className="mono text-[10px] text-muted-foreground">0{i + 1}</span></div>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-.04em]">{t(j.title)}</h3>
                <p className="mt-2 max-w-lg text-sm leading-7 text-muted-foreground">{t(j.text)}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
