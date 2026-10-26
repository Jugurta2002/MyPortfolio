import { useLang } from '@/lib/i18n';
import { skillGroups } from '@/data/profile';
import { Reveal, SectionHead } from './ui';

export default function Skills() {
  const { t, x } = useLang();
  const total = new Set(skillGroups.flatMap(g => g.items)).size; // unique tools (a tool listed in two families counts once)
  return (
    <section id="skills" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div><div className="lg:sticky lg:top-28">
          <SectionHead label={x('Tools of the trade', 'Les outils du métier', 'Handwerkszeug')} title={x('A versatile toolkit.', 'Une boîte à outils polyvalente.', 'Ein vielseitiges Toolkit.')} intro={x('The right tool for the job, with a bias toward maintainable systems and thoughtful interfaces. From hardware and data to the finished product.', 'Le bon outil pour la tâche, avec un penchant pour les systèmes maintenables et les interfaces soignées. Du matériel aux données, puis au produit.', 'Das richtige Werkzeug für die Aufgabe, mit Vorliebe für wartbare Systeme und durchdachte Oberflächen. Von Hardware und Daten bis zum fertigen Produkt.')} />
          <div className="inline-flex items-baseline gap-3 rounded-2xl border border-border bg-card/60 px-5 py-3"><span className="text-4xl font-semibold tracking-[-.07em] text-primary">{String(total).padStart(2, '0')}</span><span className="mono text-[10px] tracking-[.16em] text-muted-foreground">STACK / {String(skillGroups.length).padStart(2, '0')} {x('GROUPS', 'FAMILLES', 'GRUPPEN')}</span></div>
        </div></div>
        <Reveal>
          <div className="divide-y divide-border border-y border-border">
            {skillGroups.map((g, i) => (
              <div key={g.name.en} className="grid gap-3 py-5 sm:grid-cols-[170px_1fr]">
                <div className="flex items-center justify-between sm:block"><h3 className="text-sm font-semibold"><span className="mono mr-2 text-primary">0{i + 1}</span>{t(g.name)}</h3><span className="mono text-[10px] text-muted-foreground sm:mt-1 sm:block">{g.items.length} {x('tools', 'outils', 'Tools')}</span></div>
                <div className="flex flex-wrap gap-2">{g.items.map(it => <span key={it} className="pill">{it}</span>)}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
