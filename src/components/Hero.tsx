import { Activity, ArrowDown, ArrowUpRight, Code2, MapPin, Smartphone } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { sectors } from '@/data/profile';
import { siteStats } from '@/data/projects';

function Orbit() {
  const { x } = useLang();
  return (
    <div className="relative mx-auto h-[300px] w-[300px] sm:h-[390px] sm:w-[390px]" aria-hidden>
      <div className="glow absolute inset-[-10%] rounded-full" />
      <div className="absolute inset-[6%] rounded-full border border-primary/25" />
      <div className="orbit-a absolute inset-[20%] rounded-full border border-dashed border-primary/30" />
      <div className="orbit-b absolute inset-[33%] rounded-full border border-primary/35" />
      <div className="orbit-a absolute inset-0"><span className="absolute left-[46%] top-[4%] h-3 w-3 rounded-full bg-primary shadow-[0_0_0_8px_color-mix(in_srgb,var(--primary)_14%,transparent)]" /></div>
      <div className="floaty absolute right-[8%] top-[16%] rounded-2xl border border-border bg-card p-3"><Code2 size={18} className="text-primary" /></div>
      <div className="floaty-2 absolute bottom-[22%] left-[2%] rounded-2xl border border-border bg-card p-3"><Smartphone size={18} className="text-primary" /></div>
      <div className="floaty absolute bottom-[8%] right-[18%] rounded-2xl border border-border bg-card p-3"><Activity size={18} className="text-primary" /></div>
      <div className="absolute inset-[30%] grid place-items-center rounded-full border border-primary/50 bg-background shadow-[0_0_70px_color-mix(in_srgb,var(--primary)_18%,transparent)]">
        <div className="text-center">
          <div className="text-4xl font-semibold tracking-[-.1em]">Y<span className="text-primary">B</span></div>
          <div className="mono mt-1 text-[8px] uppercase leading-tight tracking-[.14em] text-muted-foreground">{x('Intelligent', 'Systèmes', 'Intelligente')}<br />{x('Systems', 'intelligents', 'Systeme')}</div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, x } = useLang();
  const stats = [
    { v: String(siteStats.projects), l: x('projects', 'projets', 'Projekte') },
    { v: String(siteStats.delivered), l: x('delivered', 'livrés', 'abgeschlossen') },
    { v: String(siteStats.platforms).padStart(2, '0'), l: x('platforms', 'plateformes', 'Plattformen'), sub: 'web · mobile · desktop · IoT' },
    { v: siteStats.years, l: x('years building', 'ans d’expérience', 'Jahre Erfahrung') },
  ];
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div className="soft-grid absolute inset-0 opacity-40" />
      <div className="glow absolute left-[48%] top-0 h-[560px] w-[560px] -translate-x-1/2" />
      <div className="wrap relative grid items-center gap-10 pb-14 pt-16 lg:grid-cols-[1.1fr_.9fr] lg:pt-24">
        <div>
          <div className="reveal mb-8 flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" /></span>
            <span className="eyebrow">{x('Available for work', 'Disponible', 'Verfügbar')}</span>
            <span className="h-px w-10 bg-border" /><span className="mono text-[11px] text-muted-foreground">01 / 04</span>
          </div>
          <h1 className="reveal reveal-2 text-[clamp(3rem,8.2vw,6.8rem)] font-semibold leading-[.92] tracking-[-.07em]">
            <span className="block">Youghorta</span><span className="block text-primary">Bouzid</span><span className="block text-primary">Mahammed</span>
          </h1>
          <p className="reveal reveal-3 mono mt-6 text-sm text-primary">{'// '}{x('IoT & Intelligent Systems', 'IoT & systèmes intelligents', 'IoT & Intelligente Systeme')}</p>
          <p className="reveal reveal-3 mt-5 max-w-xl text-2xl font-medium leading-tight tracking-[-.04em] sm:text-[1.75rem]">
            {x('I build connected products,', 'Je crée des produits connectés,', 'Ich baue vernetzte Produkte,')} <span className="text-muted-foreground">{x('from sensor to dashboard.', 'du capteur au tableau de bord.', 'vom Sensor bis zum Dashboard.')}</span>
          </p>
          <p className="reveal reveal-4 mt-4 max-w-lg text-[15px] leading-7 text-muted-foreground">
            {x('Full-stack, embedded and data engineering across IoT, web, mobile and desktop, focused on making complex work feel clear.', 'Ingénierie full-stack, embarquée et data, de l’IoT au web, au mobile et au desktop, avec le souci de rendre le complexe plus clair.', 'Full-Stack-, Embedded- und Dateningenieurwesen für IoT, Web, Mobile und Desktop, mit dem Ziel, Komplexes verständlich zu machen.')}
          </p>
          <div className="reveal reveal-4 mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">{x('Explore selected work', 'Découvrir mes projets', 'Ausgewählte Projekte ansehen')}<ArrowDown size={16} /></a>
            <a href="#contact" className="btn btn-ghost">{x('Let’s talk', 'Parlons-en', 'Lassen Sie uns sprechen')}<ArrowUpRight size={16} /></a>
          </div>
          <p className="mono mt-9 flex items-center gap-2 text-[11px] text-muted-foreground"><MapPin size={14} />{x('Based in Algeria · Working worldwide', 'Basé en Algérie · Ouvert au monde', 'Sitz in Algerien · Weltweit tätig')}</p>
          <p className="sr-only">{x('IoT & Intelligent Systems Specialist · Software Engineer', 'Spécialiste IoT & systèmes intelligents · Ingénieur logiciel', 'Spezialist für IoT & Intelligente Systeme · Softwareingenieur')}</p>
        </div>
        <Orbit />
      </div>

      <div className="wrap relative pb-14">
        <div className="grid grid-cols-2 border-y border-border md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.l} className={`px-4 py-6 first:pl-0 ${i % 2 === 1 ? 'border-l border-border' : ''} ${i > 0 ? 'md:border-l md:border-border' : ''} ${i >= 2 ? 'border-t border-border md:border-t-0' : ''}`}>
              <div className="flex items-baseline gap-2"><strong className="text-4xl font-semibold tracking-[-.07em]">{s.v}</strong><span className="mono text-[10px] uppercase tracking-[.14em] text-muted-foreground">{s.l}</span></div>
              {s.sub && <p className="mono mt-1 text-[10px] text-muted-foreground">{s.sub}</p>}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-6">
          <span className="eyebrow mr-2">{x('Sectors I know', 'Secteurs connus', 'Branchen, die ich kenne')}</span>
          {sectors.map(s => <span key={s.en} className="pill">{t(s)}</span>)}
        </div>
      </div>
    </section>
  );
}
