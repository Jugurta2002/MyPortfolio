import { useState } from 'react';
import { Link } from 'wouter';
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, Cpu, ExternalLink, Layers, Play } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useFileExists, useResolvedImages } from '@/lib/hooks';
import { shotCandidates } from '@/lib/shots';
import { ecosystem, plantBadges, plantDigital, plantFlow, plantGallery, plantMarkers, plantDashboards, plantMetrics, plantPhysical, plantRecognition, plantSteps, plantStack, plantTech } from '@/data/plant';
import { Cover, Lightbox, prefillContact, Reveal, SectionHead, Thumb } from '@/components/ui';
import Contact from '@/components/Contact';

export default function SmartPlantPage() {
  const { lang, t, tl, x } = useLang();
  const existing = useResolvedImages(plantGallery.map(g => [g.src]));
  const gallery = plantGallery.filter(g => existing.includes(g.src));
  const [lb, setLb] = useState<number | null>(null);
  const [stackLb, setStackLb] = useState<number | null>(null);
  const [dashLb, setDashLb] = useState<number | null>(null);
  const [marker, setMarker] = useState(0);
  const video = useFileExists('/assets/smart-plant/demo.mp4', 'video');
  const metrics = plantMetrics.filter(m => m.value.trim());
  const top = existing.includes('/assets/smart-plant/prototype-top.webp');
  // Every gallery photo shares the same 3:2 ratio. With 5+ photos the first one is shown larger (2x2 tiles).
  const featured = gallery.length >= 5;

  return (
    <div className="scope-plant bg-background text-foreground">
      <section className="relative overflow-hidden pb-12 pt-[110px]">
        <div className="glow absolute -right-32 -top-32 h-[620px] w-[620px]" />
        <div className="wrap relative">
          <Link href="/" className="mb-8 flex w-fit items-center gap-2 text-xs text-muted-foreground hover:text-primary"><ArrowLeft size={14} />{x('Back to portfolio', 'Retour au portfolio', 'Zurück zum Portfolio')}</Link>
          <span className="eyebrow">{x('Flagship case study', 'Étude de cas phare', 'Leitprojekt · Fallstudie')} / 2025 — {x('present', 'aujourd’hui', 'heute')}</span>
          <h1 className="mt-5 text-[clamp(4rem,12vw,9rem)] font-semibold leading-[.85] tracking-[-.09em]">Smart<br /><span className="text-primary">Plant.</span></h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">{x('An intelligent agritech IoT solution, from physical sensors to predictive analytics.', 'Une solution IoT agritech intelligente, des capteurs physiques à l’analyse prédictive.', 'Eine intelligente Agritech-IoT-Lösung – von physischen Sensoren bis zur prädiktiven Analyse.')}</p>
          <p className="mono mt-5 text-[11px] uppercase text-muted-foreground">{x('Co-founder & technical architect', 'Co-fondateur & architecte technique', 'Mitgründer & Technischer Architekt')} <span className="text-primary">/ 2025 — {x('now', 'auj.', 'heute')}</span></p>
          <div className="mt-6 flex flex-wrap gap-2">{plantBadges.map(b => <span key={b.en} className="pill !border-primary/30 !text-foreground">{t(b)}</span>)}</div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="wrap pb-16">
          <div className={`grid grid-cols-2 gap-3 ${featured ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
            {gallery.map((g, i) => (
              <button key={g.src} onClick={() => setLb(i)} aria-label={t(g.caption)}
                className={`group relative aspect-[3/2] overflow-hidden rounded-2xl border border-border bg-card text-left ${featured && i === 0 ? 'col-span-2 md:row-span-2 md:aspect-auto' : ''}`}>
                <img src={g.src} alt={t(g.caption)} loading={i === 0 ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="pill pill-solid absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] !text-[10px]"><span className="truncate">{t(g.caption)}</span></span>
              </button>
            ))}
          </div>
          {video && (
            <figure className="mt-3">
              <video className="aspect-video w-full max-w-3xl rounded-2xl border border-border object-cover" src="/assets/smart-plant/demo.mp4" autoPlay muted loop playsInline aria-label={x('Demonstration of the prototype working', 'Démonstration du prototype en fonctionnement', 'Demonstration des funktionierenden Prototyps')} />
              <figcaption className="mono mt-2 flex items-center gap-2 text-[11px] text-muted-foreground"><Play size={12} className="text-primary" />{x('Prototype in action', 'Prototype en fonctionnement', 'Prototyp in Aktion')}</figcaption>
            </figure>
          )}
        </section>
      )}

      <section className="border-y border-border bg-card/40 py-16 md:py-24">
        <div className="wrap grid gap-10 md:grid-cols-[.7fr_1.3fr]">
          <div><span className="eyebrow">{x('The premise', 'Le concept', 'Die Idee')}</span><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.05em]">{x('A greenhouse that can read its own conditions.', 'Une serre capable de lire ses propres conditions.', 'Ein Gewächshaus, das seine eigenen Bedingungen lesen kann.')}</h2></div>
          <div className="space-y-5 text-[15px] leading-7 text-muted-foreground">
            <p>{x('A startup co-founded and incubated at UMMTO, supported in 2025 by the Algerian-German GIZ cooperation (InnovAgro / DGA, Green & Digital Economic Development programme). It was selected for the Fast-Track 2025, earned the Start-up Diploma in September 2025 and received the “Projet Innovant” label from the Ministry of Startups on 28 January 2026.', 'Une startup cofondée et incubée à l’UMMTO, soutenue en 2025 par la coopération algéro-allemande GIZ (InnovAgro / DGA, programme de développement économique vert et numérique). Elle a été sélectionnée au Fast-Track 2025, a obtenu le diplôme Startup en septembre 2025 et le label « Projet Innovant » du ministère des Startups le 28 janvier 2026.', 'Ein am UMMTO mitgegründetes und inkubiertes Startup, 2025 von der algerisch-deutschen GIZ-Kooperation unterstützt (InnovAgro / DGA, Programm für grüne und digitale Wirtschaftsentwicklung). Es wurde für den Fast-Track 2025 ausgewählt, erhielt im September 2025 das Start-up-Diplom und am 28. Januar 2026 das Label „Projet Innovant“ des Startup-Ministeriums.')}</p>
            <p>{x('The full IoT chain: physical sensors for environmental monitoring (temperature, humidity, soil / air), automated greenhouse control, computer vision to detect plant diseases, and continuous sensor-data analysis.', 'La chaîne IoT complète : capteurs physiques pour la surveillance environnementale (température, humidité, sol / air), contrôle automatisé de la serre, vision par ordinateur pour détecter les maladies des plantes, et analyse continue des données.', 'Die komplette IoT-Kette: physische Sensoren zur Umweltüberwachung (Temperatur, Luftfeuchtigkeit, Boden / Luft), automatisierte Gewächshaussteuerung, Computer Vision zur Erkennung von Pflanzenkrankheiten und fortlaufende Analyse der Sensordaten.')}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal><SectionHead label={x('One system, two dimensions', 'Un système, deux dimensions', 'Ein System, zwei Dimensionen')} title={x('Physical signals. Digital decisions.', 'Des signaux physiques. Des décisions numériques.', 'Physische Signale. Digitale Entscheidungen.')} /></Reveal>
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_72px_1fr]">
            <div className="card p-7"><span className="eyebrow">01 / {x('Physical dimension', 'Dimension physique', 'Physische Dimension')}</span><h3 className="mt-3 text-xl font-semibold">{x('Real environment · IoT', 'Environnement réel · IoT', 'Reale Umgebung · IoT')}</h3><ul className="mt-6 space-y-3">{tl(plantPhysical).map(it => <li key={it} className="flex gap-3 text-sm leading-6 text-muted-foreground"><Cpu size={16} className="mt-1 shrink-0 text-primary" />{it}</li>)}</ul></div>
            <div className="grid place-items-center text-primary"><ArrowRight className="hidden lg:block" /><ArrowRight className="rotate-90 lg:hidden" /></div>
            <div className="card border-primary/30 bg-primary/5 p-7"><span className="eyebrow">02 / {x('Digital dimension', 'Dimension numérique', 'Digitale Dimension')}</span><h3 className="mt-3 text-xl font-semibold">{x('Interfaces & data', 'Interfaces & données', 'Oberflächen & Daten')}</h3><ul className="mt-6 space-y-3">{tl(plantDigital).map(it => <li key={it} className="flex gap-3 text-sm leading-6 text-muted-foreground"><Layers size={16} className="mt-1 shrink-0 text-primary" />{it}</li>)}</ul></div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border p-4">
            {plantFlow.map((f, i) => <span key={f.en} className="flex items-center gap-2"><span className="pill !text-xs">{t(f)}</span>{i < plantFlow.length - 1 && <ArrowRight size={14} className="text-primary" />}</span>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal><SectionHead label={x('The technical chain', 'La chaîne technique', 'Die technische Kette')} title={x('From sensor to dashboard', 'Du capteur au dashboard', 'Vom Sensor zum Dashboard')} intro={x('The technical chain behind Smart Plant: from the sensors to the database.', 'La chaîne technique derrière Smart Plant : des capteurs jusqu’à la base de données.', 'Die technische Kette hinter Smart Plant: von den Sensoren bis zur Datenbank.')} /></Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {plantStack.map((s, i) => (
              <article key={s.n} className="card flex flex-col overflow-hidden">
                <div className="p-5 pb-4"><span className="mono text-[11px] text-primary">{s.n}</span><h3 className="mt-2 text-lg font-semibold tracking-[-.03em]">{t(s.title)}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{t(s.text)}</p></div>
                <button onClick={() => setStackLb(i)} aria-label={`${t(s.title)} — ${x('enlarge image', 'agrandir l’image', 'Bild vergrößern')}`} className="relative mt-auto aspect-[16/10] w-full cursor-zoom-in border-t border-border bg-muted">
                  <img src={`/assets/smart-plant/stack/${s.file}`} alt={t(s.alt)} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain p-3" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal><SectionHead label={x('Analysis & use', 'Analyse & usage', 'Analyse & Nutzung')} title={x('From data to decisions', 'Des données à la décision', 'Von Daten zu Entscheidungen')} intro={x('What Smart Plant does with the measurements: analysis for the expert, a simple view for the farmer.', 'Ce que Smart Plant fait des mesures : analyse pour l’expert, lecture simple pour l’agriculteur.', 'Was Smart Plant mit den Messwerten macht: Analyse für den Experten, eine einfache Ansicht für den Landwirt.')} /></Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {plantDashboards.map((s, i) => (
              <article key={s.n} className="card flex flex-col overflow-hidden">
                <div className="p-5 pb-4"><span className="mono text-[11px] text-primary">{s.n}</span><h3 className="mt-2 text-lg font-semibold tracking-[-.03em]">{t(s.title)}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{t(s.text)}</p>{s.tags && <div className="mt-4 flex flex-wrap gap-2">{tl(s.tags).map(tag => <span key={tag} className="pill">{tag}</span>)}</div>}</div>
                <button onClick={() => setDashLb(i)} aria-label={`${t(s.title)} — ${x('enlarge image', 'agrandir l’image', 'Bild vergrößern')}`} className="relative mt-auto aspect-[16/10] w-full cursor-zoom-in border-t border-border bg-muted">
                  <img src={`/assets/smart-plant/dashboard/${s.file}`} alt={t(s.alt)} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain p-3" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/40 py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead label={x('Prototype details', 'Détails du prototype', 'Prototyp-Details')} title={x('Built in the real world.', 'Construit dans le réel.', 'In der realen Welt gebaut.')} />
            {top ? (
              <>
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-border bg-card">
                  <img src="/assets/smart-plant/prototype-top.webp" alt={x('Top view of the prototype with numbered components', 'Vue de dessus du prototype avec ses composants numérotés', 'Ansicht des Prototyps von oben mit nummerierten Komponenten')} loading="lazy" className="h-full w-full object-cover" />
                  {plantMarkers.map((m, i) => (
                    <button key={m.n} onClick={() => setMarker(i)} aria-pressed={marker === i} aria-label={`${m.n}: ${t(m.label)}`} style={{ left: `${m.x}%`, top: `${m.y}%` }} className={`mono absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-primary bg-background text-[10px] font-medium text-primary shadow-lg transition-transform hover:scale-110 ${marker === i ? 'scale-110 ring-4 ring-primary/30' : ''}`}>{m.n}</button>
                  ))}
                </div>
                <div className="mt-4 grid gap-1 sm:grid-cols-2">
                  {plantMarkers.map((m, i) => <button key={m.n} onClick={() => setMarker(i)} className={`flex items-center gap-3 rounded-lg p-2 text-left text-xs transition-colors ${marker === i ? 'bg-primary/10 text-foreground' : 'text-muted-foreground hover:text-foreground'}`}><span className="mono text-primary">{m.n}</span>{t(m.label)}</button>)}
                </div>
              </>
            ) : <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-border"><Cover art="plant" accent="#8be36b" /></div>}
          </div>
          <div>
            <span className="eyebrow">{x('How it works', 'Fonctionnement', 'Funktionsweise')}</span>
            <div className="mt-6">
              {plantSteps.map(s => (
                <div key={s.n} className="relative flex gap-5 border-l border-border pb-8 pl-7 last:pb-0">
                  <span className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                  <span className="mono pt-1 text-[11px] text-primary">{s.n}</span>
                  <div><h3 className="text-xl font-semibold tracking-[-.03em]">{t(s.title)}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{t(s.text)}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow">{x('Recognition', 'Reconnaissance', 'Anerkennung')}</span>
            <ol className="mt-6 space-y-5 border-l border-border pl-6">
              {plantRecognition.map(r => <li key={r.what.en} className="relative"><span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" /><span className="mono text-[11px] text-primary">{t(r.when)}</span><p className="mt-1 text-sm leading-6">{t(r.what)}</p></li>)}
            </ol>
          </div>
          <div>
            <span className="eyebrow">{x('Technology', 'Technologies', 'Technologie')}</span>
            <div className="mt-6 flex flex-wrap gap-2">{plantTech.map(it => <span key={it} className="pill">{it}</span>)}</div>
            {metrics.length > 0 && <div className="mt-10 grid grid-cols-3 gap-3">{metrics.map(m => <div key={m.label.en} className="card p-4"><p className="text-3xl font-semibold tracking-[-.05em] text-primary">{m.value}</p><p className="mono mt-1 text-[10px] uppercase text-muted-foreground">{t(m.label)}</p></div>)}</div>}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-16 md:py-24">
        <div className="wrap">
          <Reveal><SectionHead label={x('Connected products', 'Produits connectés', 'Vernetzte Produkte')} title={x('One ecosystem, three entry points.', 'Un écosystème, trois portes d’entrée.', 'Ein Ökosystem, drei Einstiegspunkte.')} /></Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {ecosystem.map((e, i) => (
              <a key={e.url} href={e.url} target="_blank" rel="noreferrer" className="group card overflow-hidden transition-colors hover:border-primary/60">
                <Thumb src={shotCandidates(e.image, lang)} alt={t(e.title)} art="plant" accent="#8be36b" />
                <div className="p-5"><span className="eyebrow">{e.kind === 'product' ? x('Product', 'Produit', 'Produkt') : x('Presentation page', 'Page de présentation', 'Präsentationsseite')} / 0{i + 1}</span><h3 className="mt-3 text-xl font-semibold tracking-tight">{t(e.title)}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{t(e.desc)}</p><div className="mt-4 flex items-center justify-between"><span className="mono text-[10px] text-muted-foreground">{e.tags}</span><ExternalLink size={15} className="text-primary" /></div></div>
              </a>
            ))}
          </div>
          <div className="mt-10 flex justify-center"><button onClick={() => prefillContact(x('Discuss the Smart Plant project', 'Discuter du projet Smart Plant', 'Über das Smart-Plant-Projekt sprechen'))} className="btn btn-primary"><Activity size={16} />{x('Discuss this project', 'Parler de ce projet', 'Über dieses Projekt sprechen')}<ArrowUpRight size={15} /></button></div>
        </div>
      </section>

      <Contact />
      <Lightbox items={plantStack.map(s => ({ src: `/assets/smart-plant/stack/${s.file}`, caption: `${s.n} · ${t(s.title)}` }))} index={stackLb} onClose={() => setStackLb(null)} onIndex={setStackLb} />
      <Lightbox items={plantDashboards.map(s => ({ src: `/assets/smart-plant/dashboard/${s.file}`, caption: `${s.n} · ${t(s.title)}` }))} index={dashLb} onClose={() => setDashLb(null)} onIndex={setDashLb} />
      <Lightbox items={gallery.map(g => ({ src: g.src, caption: t(g.caption) }))} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </div>
  );
}
