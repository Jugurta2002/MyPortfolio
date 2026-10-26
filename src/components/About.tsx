import { ArrowRight, GraduationCap, Languages, Lock } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { Reveal, SectionHead } from './ui';

export default function About() {
  const { x } = useLang();
  const pillars = [
    ['01', x('Web products', 'Produits web', 'Web-Produkte'), x('Interfaces and full-stack systems that turn complicated workflows into clear tools.', 'Des interfaces et systèmes full-stack qui transforment les flux complexes en outils clairs.', 'Oberflächen und Full-Stack-Systeme, die komplizierte Abläufe in klare Werkzeuge verwandeln.')],
    ['02', x('Mobile & desktop', 'Mobile & desktop', 'Mobile & Desktop'), x('Practical applications shaped around the people who use them every day.', 'Des applications utiles, pensées autour des personnes qui les utilisent chaque jour.', 'Praktische Anwendungen, gestaltet für die Menschen, die sie täglich nutzen.')],
    ['03', x('Data & connected systems', 'Données & systèmes connectés', 'Daten & vernetzte Systeme'), x('IoT, sensors and time-series data brought into one coherent picture.', 'IoT, capteurs et séries temporelles réunis en une vision cohérente.', 'IoT, Sensoren und Zeitreihendaten zu einem stimmigen Gesamtbild vereint.')],
  ];
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <SectionHead label={x('A little about me', 'Un peu de moi', 'Ein bisschen über mich')} title={x('Useful software, built with care.', 'Des logiciels utiles, conçus avec soin.', 'Nützliche Software, mit Sorgfalt gebaut.')} index="02 / 04" />
          <p className="max-w-md text-[15px] leading-7 text-muted-foreground">
            {x('I’m a full-stack and IoT engineer building since October 2023, from the first interface to the systems behind it, and from the sensor to the dashboard.', 'Ingénieur full-stack et IoT, je construis depuis octobre 2023, de la première interface aux systèmes qui la font vivre, et du capteur au tableau de bord.', 'Ich bin Full-Stack- und IoT-Ingenieur und baue seit Oktober 2023 – von der ersten Oberfläche bis zu den Systemen dahinter, vom Sensor bis zum Dashboard.')}
          </p>
          <p className="mt-5 flex max-w-md items-start gap-3 border-l-2 border-primary/50 pl-4 text-xs leading-6 text-muted-foreground"><Lock size={14} className="mt-1 shrink-0 text-primary" />{x('Some work is covered by confidentiality. Private demos are available on request.', 'Certains travaux sont confidentiels. Des démos privées sont disponibles sur demande.', 'Einige Arbeiten unterliegen der Vertraulichkeit. Private Demos sind auf Anfrage verfügbar.')}</p>
          <div className="mt-8 max-w-md rounded-3xl border border-primary/30 bg-primary/5 p-6">
            <span className="eyebrow">{x('Open to the right next chapter', 'Ouvert à la bonne prochaine étape', 'Offen für das nächste Kapitel')}</span>
            <p className="mt-3 text-sm text-muted-foreground">{x('Available for freelance engagements and full-time roles.', 'Disponible pour des missions freelance et des postes à temps plein.', 'Verfügbar für Freelance-Aufträge und Festanstellungen.')}</p>
            <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">{x('Let’s talk', 'Parlons-en', 'Lassen Sie uns sprechen')}<ArrowRight size={15} /></a>
          </div>
          <p className="mono mt-8 text-[11px] text-muted-foreground">{x('Also known as', 'Également connu sous le nom de', 'Auch bekannt als')} <span className="text-foreground">Jugurta</span></p>
        </Reveal>

        <Reveal className="space-y-3">
          {pillars.map(([n, title, text]) => (
            <div key={n} className="card flex gap-5 p-6 transition-colors hover:border-primary/40">
              <span className="mono pt-1 text-[11px] text-primary">{n}</span>
              <div><h3 className="text-lg font-medium tracking-tight">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>
            </div>
          ))}
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <div className="card p-6">
              <span className="eyebrow flex items-center gap-2"><GraduationCap size={14} />{x('Teaching · UMMTO', 'Enseignement · UMMTO', 'Lehre · UMMTO')}</span>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {x('Part-time university lecturer since February 2026: Computer Structure & Applications (hardware fundamentals, processor architecture, memory management, I/O, algorithmics) and Free & Open Source Software (Linux, SQL, GitHub).', 'Enseignant vacataire depuis février 2026 : Structure des ordinateurs et applications (matériel, architecture des processeurs, mémoire, entrées/sorties, algorithmique) et Logiciels libres (Linux, SQL, GitHub).', 'Lehrbeauftragter an der Universität seit Februar 2026: Rechnerstruktur und Anwendungen (Hardwaregrundlagen, Prozessorarchitektur, Speicherverwaltung, E/A, Algorithmik) sowie Freie und Open-Source-Software (Linux, SQL, GitHub).')}
              </p>
            </div>
            <div className="card p-6">
              <span className="eyebrow flex items-center gap-2"><Languages size={14} />{x('Languages', 'Langues', 'Sprachen')}</span>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                <li>{x('English', 'Anglais', 'Englisch')} <span className="text-foreground">· B2</span></li>
                <li>{x('German', 'Allemand', 'Deutsch')} <span className="text-foreground">· B1</span></li>
                <li>{x('French', 'Français', 'Französisch')} <span className="text-foreground">· C2</span></li>
                <li>Tamazight <span className="text-foreground">· {x('native', 'langue maternelle', 'Muttersprache')}</span></li>
                <li>{x('Arabic', 'Arabe', 'Arabisch')} <span className="text-foreground">· {x('Fluent', 'Courant', 'Fließend')}</span></li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
