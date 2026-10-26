import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight, ExternalLink, Leaf, Wifi } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { shotCandidates } from '@/lib/shots';
import { ecosystem, plantBadges, plantGallery, plantSteps } from '@/data/plant';
import { Cover, Img, Lightbox, Reveal, Thumb } from './ui';

/** Smart Plant is its own world: fresh greenhouse greens instead of the site's night green. */
export default function PlantTeaser() {
  const { lang, t, x } = useLang();
  const [lb, setLb] = useState<number | null>(null);
  const hero = plantGallery[0];
  return (
    <section id="smart-plant" className="scope-plant relative overflow-hidden bg-background py-20 text-foreground md:py-28">
      <div className="glow absolute -right-40 -top-40 h-[560px] w-[560px]" />
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-[.18]" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${i * 52 + 10} 160 C ${i * 52 + 10} 110, ${i * 52 + 34} 100, ${i * 52 + 30} ${60 + (i % 5) * 12}`} fill="none" stroke="var(--primary)" strokeWidth="1.6" />)}
      </svg>
      <div className="wrap relative">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow flex items-center gap-2"><Leaf size={14} />{x('Flagship project', 'Projet phare', 'Leitprojekt')} <span className="text-muted-foreground">/ 2025 — {x('now', 'aujourd’hui', 'heute')}</span></span>
              <h2 className="mt-4 text-6xl font-semibold leading-[.9] tracking-[-.08em] sm:text-8xl">Smart Plant<span className="text-primary">.</span></h2>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted-foreground">{x('An intelligent agritech IoT solution, from physical sensors to predictive analytics.', 'Une solution IoT agritech intelligente, des capteurs physiques à l’analyse prédictive.', 'Eine intelligente Agritech-IoT-Lösung – von physischen Sensoren bis zur prädiktiven Analyse.')}</p>
              <div className="mt-5 flex flex-wrap gap-2">{plantBadges.map(b => <span key={b.en} className="pill !border-primary/30 !text-foreground">{t(b)}</span>)}</div>
            </div>
            <Link href="/smart-plant" className="btn btn-primary shrink-0">{x('Read the case study', 'Voir l’étude de cas', 'Fallstudie lesen')}<ArrowUpRight size={16} /></Link>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal>
            <button onClick={() => setLb(0)} className="group relative block aspect-[3/2] w-full overflow-hidden rounded-3xl border border-border bg-card text-left" aria-label={t(hero.caption)}>
              <Cover art="plant" accent="#8be36b" />
              <Img src={hero.src} alt={t(hero.caption)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" eager />
              <span className="pill pill-solid absolute bottom-4 left-4">{x('Prototype v1 · proof of concept', 'Prototype v1 · preuve de concept', 'Prototyp v1 · Machbarkeitsnachweis')}</span>
            </button>
          </Reveal>
          <Reveal className="flex flex-col gap-5">
            <div className="card p-6">
              <span className="eyebrow">{x('Co-founder & technical architect', 'Co-fondateur & architecte technique', 'Mitgründer & Technischer Architekt')}</span>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{x('A working prototype connecting a real growing environment to interfaces and analysis: sensors, computer vision, a field app and an analytics platform.', 'Un prototype fonctionnel qui relie un environnement de culture réel à des interfaces et à des analyses : capteurs, vision par ordinateur, application de terrain et plateforme d’analyse.', 'Ein funktionsfähiger Prototyp, der eine reale Anbauumgebung mit Oberflächen und Analysen verbindet: Sensorik, Computer Vision, eine Feld-App und eine Analyseplattform.')}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {plantSteps.map(s => (
                <div key={s.n} className="rounded-2xl border border-border bg-card/60 p-4">
                  <span className="mono text-[11px] text-primary">{s.n}</span>
                  <p className="mt-1 font-semibold">{t(s.title)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-5 grid gap-3 md:grid-cols-3">
          {ecosystem.map(e => (
            <a key={e.url} href={e.url} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-2xl border border-border bg-card/70 transition-colors hover:border-primary/60">
              <Thumb src={shotCandidates(e.image, lang)} alt={t(e.title)} art="plant" accent="#8be36b" />
              <div className="flex items-start justify-between gap-3 p-5">
                <div><p className="font-semibold group-hover:text-primary">{t(e.title)}</p><p className="mono mt-1 text-[10px] text-muted-foreground">{e.tags}</p></div>
                <ExternalLink size={15} className="mt-1 shrink-0 text-primary" />
              </div>
            </a>
          ))}
        </Reveal>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className="mono flex items-center gap-2 text-[11px] text-muted-foreground"><Wifi size={13} className="text-primary" />{x('2 live products + 1 presentation page', '2 produits en ligne + 1 page de présentation', '2 Produkte online + 1 Präsentationsseite')}</span>
          <Link href="/smart-plant" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">{x('Architecture, gallery and how it works', 'Architecture, galerie et fonctionnement', 'Architektur, Galerie und Funktionsweise')}<ArrowRight size={15} /></Link>
        </div>
      </div>
      <Lightbox items={plantGallery.map(g => ({ src: g.src, caption: t(g.caption) }))} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
}
