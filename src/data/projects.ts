import { t } from '@/lib/t';
import type { Lang, T } from '@/lib/i18n';

export type Kind = 'web' | 'mobile' | 'desktop' | 'data' | 'erp';
export type Status = 'delivered' | 'progress' | 'demo' | 'confidential' | 'internship' | 'prototype' | 'presentation' | 'academic';
export type Art = 'events' | 'health-mobile' | 'health-desktop' | 'admin' | 'delivery' | 'recruit' | 'evaluation' | 'agri' | 'erp' | 'bank' | 'dash' | 'plant' | 'shop';

export interface Project {
  slug: string;
  title: T;
  date: T;
  kind: Kind;
  sector: T;
  desc: T;
  tags: string[];
  /** Optional compact list shown under the description (e.g. grouped academic work) */
  items?: T[];
  status: Status;
  /** Public live URL. Leave undefined for private work. */
  url?: string;
  /** Localized screenshot: "<folder>/<name>", file = <name>_<lang>.png. Missing files fall back to a designed cover. */
  image?: string;
  /** Languages the screenshot exists in (default: en, fr, de) */
  imageLangs?: Lang[];
  /** Explicit image candidates (not localized). Used instead of `image` when set. */
  imageSrc?: string[];
  /** Show the image fully, centered on white with padding (logos) */
  imagePad?: boolean;
  art: Art;
  /** Per-project accent so each card feels native to its domain. */
  accent: string;
  /** internal link (case study, section anchor) */
  route?: string;
  routeLabel?: T;
  /** private / confidential work: no public link, a "demo on request" button instead */
  private?: boolean;
  /** counted in the headline numbers (presentation pages and the internship are not projects) */
  counted?: boolean;
  featured?: boolean;
}

const GREEN = '#5fd698';
const BLUE = '#5aa9ff';
const TEAL = '#35d0c0';
const AMBER = '#f0b45a';
const VIOLET = '#a98bd8';
const ROSE = '#f08aa3';

export const projects: Project[] = [
  {
    slug: 'ina-expo',
    title: t('Event Management Platform', 'Plateforme de gestion événementielle', 'Plattform für Eventmanagement'),
    date: t('Oct 2023 — Mar 2024', 'oct. 2023 — mars 2024', 'Okt. 2023 — März 2024'),
    kind: 'web', sector: t('Events', 'Événementiel', 'Veranstaltungen'),
    desc: t('Dedicated spaces for users, exhibitors and organizers: interactive booth map, sponsor management and networking.', 'Espaces dédiés aux visiteurs, exposants et organisateurs : plan interactif des stands, gestion des sponsors et mise en réseau.', 'Eigene Bereiche für Besucher, Aussteller und Veranstalter: interaktiver Standplan, Sponsorenverwaltung und Networking.'),
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'], status: 'demo', url: 'https://ina-expo.vercel.app',
    image: 'projects/site_evenements', art: 'events', accent: ROSE,
  },
  {
    slug: 'doctordz', featured: true,
    title: t('Medical Appointment App', 'Application de rendez-vous médicaux', 'App für Arzttermine'),
    date: t('Apr 2024', 'avr. 2024', 'Apr. 2024'),
    kind: 'mobile', sector: t('Healthcare', 'Santé', 'Gesundheit'),
    desc: t('Appointment booking between patients and doctors, with the location of nearby pharmacies and laboratories.', 'Prise de rendez-vous entre patients et médecins, avec localisation des pharmacies et laboratoires à proximité.', 'Terminbuchung zwischen Patienten und Ärzten, mit Standort von Apotheken und Laboren in der Nähe.'),
    tags: ['Flutter', 'Firebase'], status: 'delivered', url: 'https://application-rdv-medicale-avril-2024.vercel.app',
    image: 'projects/doctordz', art: 'health-mobile', accent: BLUE,
  },
  {
    slug: 'banking-platform', private: true,
    title: t('Banking Platform, Pre-domiciliation', 'Plateforme bancaire, pré-domiciliation', 'Bankplattform, Vor-Domizilierung'),
    date: t('Apr — Jul 2024', 'avr. — juil. 2024', 'Apr. — Juli 2024'),
    kind: 'web', sector: t('Finance', 'Finance', 'Finanzen'),
    desc: t('A web banking platform with order tracking, pre-domiciliation requests, online contract signing and certificate management.', 'Une plateforme bancaire web : suivi des ordres, demandes de pré-domiciliation, signature de contrats en ligne et gestion des certificats.', 'Eine Web-Bankplattform mit Auftragsverfolgung, Vor-Domizilierungsanträgen, Online-Vertragsunterzeichnung und Zertifikatsverwaltung.'),
    tags: ['PHP', 'MySQL'], status: 'confidential', art: 'bank', accent: TEAL,
  },
  {
    slug: 'telecom-admin',
    title: t('Administrative Management Interface', 'Interface de gestion administrative', 'Oberfläche für die Verwaltung'),
    date: t('May 2024', 'mai 2024', 'Mai 2024'),
    kind: 'web', sector: t('Telecom', 'Télécoms', 'Telekommunikation'),
    desc: t('A multi-role management interface for internal administration.', 'Une interface de gestion multi-rôles pour l’administration interne.', 'Eine Verwaltungsoberfläche mit mehreren Rollen für die interne Administration.'),
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'], status: 'delivered', url: 'https://administrative-management-interface--dev.vercel.app',
    image: 'projects/gestion_administrative', art: 'admin', accent: VIOLET,
  },
  {
    slug: 'fast-delivery',
    title: t('Ordering & Delivery Platform', 'Plateforme de commande et livraison', 'Plattform für Bestellung und Lieferung'),
    date: t('Jun 2024', 'juin 2024', 'Juni 2024'),
    kind: 'web', sector: t('Logistics', 'Logistique', 'Logistik'),
    desc: t('An online platform for ordering from restaurants and tracking deliveries.', 'Une plateforme en ligne pour commander auprès de restaurants et suivre les livraisons.', 'Eine Online-Plattform zum Bestellen bei Restaurants und zur Verfolgung von Lieferungen.'),
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel'], status: 'delivered', url: 'https://delivery-at-home--dev.vercel.app',
    image: 'projects/site_livraison', art: 'delivery', accent: GREEN,
  },
  {
    slug: 'recruitment-platform',
    title: t('Recruitment Platform', 'Plateforme de recrutement', 'Recruiting-Plattform'),
    date: t('Jun — Aug 2024', 'juin — août 2024', 'Juni — Aug. 2024'),
    kind: 'web', sector: t('HR & recruitment', 'RH & recrutement', 'Personal & Recruiting'),
    desc: t('Candidates apply to job offers and chat directly with recruiters.', 'Les candidats postulent aux offres et échangent directement avec les recruteurs.', 'Bewerber bewerben sich auf Stellenangebote und chatten direkt mit Recruitern.'),
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'], status: 'delivered', url: 'https://recruitementplatform--dev.vercel.app',
    image: 'projects/plateforme_recrutement', art: 'recruit', accent: '#6f8cff',
  },
  {
    slug: 'hr-evaluation',
    title: t('Applications & Evaluation System', 'Système de candidatures et d’évaluation', 'System für Bewerbungen und Bewertung'),
    date: t('Aug 2024', 'août 2024', 'Aug. 2024'),
    kind: 'web', sector: t('HR & recruitment', 'RH & recrutement', 'Personal & Recruiting'),
    desc: t('Management of applications and their evaluation for internal job postings.', 'Gestion des candidatures et de leur évaluation pour des offres d’emploi internes.', 'Verwaltung von Bewerbungen und deren Bewertung für interne Stellenausschreibungen.'),
    tags: ['PHP', 'Laravel'], status: 'delivered', url: 'https://application-evaluation-system--dev.vercel.app',
    image: 'projects/systeme_candidature', art: 'evaluation', accent: '#f08a5a',
  },
  {
    slug: 'odoo-modules', counted: false, route: '#odoo', routeLabel: t('See the modules', 'Voir les modules', 'Module ansehen'),
    title: t('Business Systems · Odoo Modules', 'Systèmes de gestion · modules Odoo', 'Geschäftssysteme · Odoo-Module'),
    date: t('Sep — Nov 2024', 'sept. — nov. 2024', 'Sept. — Nov. 2024'),
    kind: 'erp', sector: t('ERP', 'ERP', 'ERP'),
    desc: t('About ten custom business modules built during a three-month internship: sales, invoicing, purchasing, CRM and data exchange.', 'Une dizaine de modules métier sur mesure développés pendant un stage de trois mois : ventes, facturation, achats, CRM et échange de données.', 'Rund zehn individuelle Fachmodule, entstanden in einem dreimonatigen Praktikum: Verkauf, Fakturierung, Einkauf, CRM und Datenaustausch.'),
    tags: ['Odoo 13', 'Python', 'XML', 'QWeb', 'PostgreSQL'], status: 'internship',
    imageSrc: ['/assets/projects/odoo.png', '/assets/projects/odoo.jpg', '/assets/projects/odoo.webp'], imagePad: true, art: 'erp', accent: '#a37fb0',
  },
  {
    slug: 'medical-v1', route: '#medical', routeLabel: t('See the story', 'Voir l’histoire', 'Zur Geschichte'),
    title: t('Medical Software, Patient Management (v1)', 'Logiciel médical, gestion des patients (v1)', 'Medizin-Software, Patientenverwaltung (v1)'),
    date: t('Sep — Dec 2024', 'sept. — déc. 2024', 'Sept. — Dez. 2024'),
    kind: 'desktop', sector: t('Healthcare', 'Santé', 'Gesundheit'),
    desc: t('Management of medical records, prescriptions and certificates for patients, with secure local storage.', 'Gestion des dossiers médicaux, ordonnances et certificats des patients, avec stockage local sécurisé.', 'Verwaltung von Patientenakten, Rezepten und Bescheinigungen mit sicherer lokaler Speicherung.'),
    tags: ['Flutter', 'SQLite'], status: 'delivered', url: 'https://logiciel-medicale-septembre-2024.vercel.app',
    image: 'projects/logic_medicale1', art: 'health-desktop', accent: BLUE,
  },
  {
    slug: 'business-dashboard',
    title: t('Business Performance Dashboard', 'Tableau de bord de performance', 'Business-Performance-Dashboard'),
    date: t('Jan — Feb 2025', 'janv. — févr. 2025', 'Jan. — Feb. 2025'),
    kind: 'data', sector: t('Telecom', 'Télécoms', 'Telekommunikation'),
    desc: t('An interactive dashboard for KPI tracking, billing anomaly detection and Top/Flop classification.', 'Un tableau de bord interactif : suivi des KPI, détection d’anomalies de facturation et classement Top/Flop.', 'Ein interaktives Dashboard für KPI-Tracking, Erkennung von Abrechnungsanomalien und Top/Flop-Klassifizierung.'),
    tags: ['React', 'Python', 'TypeScript', 'Node.js'], status: 'delivered', url: 'https://traitement-donnees-entreprise.vercel.app',
    image: 'projects/business-dashboard', art: 'dash', accent: AMBER,
  },
  {
    slug: 'smart-plant-control', route: '/smart-plant', routeLabel: t('Case study', 'Étude de cas', 'Fallstudie'),
    title: t('Smart Plant, Greenhouse Control', 'Smart Plant, contrôle de serre', 'Smart Plant, Gewächshaussteuerung'),
    date: t('Mar — Dec 2025', 'mars — déc. 2025', 'März — Dez. 2025'),
    kind: 'desktop', sector: t('Agritech / IoT', 'Agritech / IoT', 'Agrartechnik / IoT'),
    desc: t('Remote control of a smart greenhouse: local weather monitoring and plant health.', 'Contrôle à distance d’une serre intelligente : météo locale et santé des plantes.', 'Fernsteuerung eines intelligenten Gewächshauses: Überwachung des lokalen Wetters und der Pflanzengesundheit.'),
    tags: ['Flutter', 'InfluxDB', 'Firebase', 'Node-RED'], status: 'delivered', url: 'https://smart-plant-swart.vercel.app',
    image: 'projects/smart-plant-control', art: 'plant', accent: '#8be36b',
  },
  {
    slug: 'smart-plant-data', route: '/smart-plant', routeLabel: t('Case study', 'Étude de cas', 'Fallstudie'),
    title: t('Smart Plant, Data Analysis', 'Smart Plant, analyse de données', 'Smart Plant, Datenanalyse'),
    date: t('Mar — Dec 2025', 'mars — déc. 2025', 'März — Dez. 2025'),
    kind: 'data', sector: t('Agritech / IoT', 'Agritech / IoT', 'Agrartechnik / IoT'),
    desc: t('Plant data collection and predictive analysis of needs and growth.', 'Collecte des données des plantes et analyse prédictive de leurs besoins et de leur croissance.', 'Erfassung von Pflanzendaten und prädiktive Analyse von Bedarf und Wachstum.'),
    tags: ['InfluxDB', 'Data Analysis', 'Node.js'], status: 'delivered', url: 'https://smart-plant-data-analyse.vercel.app',
    image: 'projects/smart_plant_data', art: 'plant', accent: '#8be36b',
  },
  {
    slug: 'smart-plant-showcase', counted: false, route: '/smart-plant', routeLabel: t('Case study', 'Étude de cas', 'Fallstudie'),
    title: t('Smart Plant, Presentation Page', 'Smart Plant, page de présentation', 'Smart Plant, Präsentationsseite'),
    date: t('Dec 2025', 'déc. 2025', 'Dez. 2025'),
    kind: 'data', sector: t('Agritech / IoT', 'Agritech / IoT', 'Agrartechnik / IoT'),
    desc: t('A page that presents the Smart Plant project and explains it to visitors. It is not a standalone application.', 'Une page qui présente le projet Smart Plant et l’explique aux visiteurs. Ce n’est pas une application à part entière.', 'Eine Seite, die das Smart-Plant-Projekt vorstellt und Besuchern erklärt. Keine eigenständige Anwendung.'),
    tags: ['React', 'Node.js'], status: 'presentation', url: 'https://smart-plant-accueil.vercel.app',
    image: 'projects/smart-plant-showcase', art: 'plant', accent: '#8be36b',
  },
  {
    slug: 'katywarm', featured: true,
    title: t('Katywarm, Winter Clothing Store', 'Katywarm, boutique de vêtements d’hiver', 'Katywarm, Winterbekleidungs-Shop'),
    date: t('2026', '2026', '2026'),
    kind: 'web', sector: t('E-commerce', 'E-commerce', 'E-Commerce'),
    desc: t('An e-commerce showcase website for a winter clothing brand.', 'Un site vitrine e-commerce pour une marque de vêtements d’hiver.', 'Eine E-Commerce-Showcase-Website für eine Winterbekleidungsmarke.'),
    tags: ['React', 'Node.js'], status: 'delivered', url: 'https://katywarm.vercel.app/',
    image: 'projects/katywarm', art: 'shop', accent: '#7fb6e8',
  },
  {
    slug: 'medical-v2', route: '#medical', routeLabel: t('See the story', 'Voir l’histoire', 'Zur Geschichte'),
    title: t('Medical Software, Rebuild (v2)', 'Logiciel médical, refonte (v2)', 'Medizin-Software, Neuaufbau (v2)'),
    date: t('Jan — Jul 2026', 'janv. — juil. 2026', 'Jan. — Juli 2026'),
    kind: 'desktop', sector: t('Healthcare', 'Santé', 'Gesundheit'),
    desc: t('Complete rebuild of the patient management software for stronger security and data reliability.', 'Refonte complète du logiciel de gestion des patients pour plus de sécurité et de fiabilité des données.', 'Kompletter Neuaufbau der Patientenverwaltung für mehr Sicherheit und Datenzuverlässigkeit.'),
    tags: ['Electron', 'React', 'PouchDB', 'Node.js'], status: 'delivered', url: 'https://logiciel-medicale-juillet-2026.vercel.app',
    image: 'projects/logic_medicale2', art: 'health-desktop', accent: BLUE,
  },
  {
    slug: 'agri-client',
    title: t('Agricultural Mobile Application', 'Application mobile agricole', 'Mobile Agrar-App'),
    date: t('Aug 2026 — present', 'août 2026 — aujourd’hui', 'Aug. 2026 — heute'),
    kind: 'mobile', sector: t('Agritech', 'Agritech', 'Agrartechnik'),
    desc: t('A mobile app in development for a client in the agricultural sector. Details are confidential.', 'Une application mobile en développement pour un client du secteur agricole. Détails confidentiels.', 'Eine mobile App in Entwicklung für einen Kunden aus der Landwirtschaft. Details vertraulich.'),
    tags: ['Mobile', 'Agritech', 'Node.js'], status: 'progress', art: 'agri', accent: '#8be36b',
  },
  {
    slug: 'agri-management',
    title: t('Agricultural Management Prototype', 'Prototype de gestion agricole', 'Prototyp einer Agrarverwaltung'),
    date: t('Oct 2026', 'oct. 2026', 'Okt. 2026'),
    kind: 'mobile', sector: t('Agritech', 'Agritech', 'Agrartechnik'),
    desc: t('A prototype of an agricultural management mobile application. Details are confidential.', 'Prototype d’une application mobile de gestion agricole. Détails confidentiels.', 'Prototyp einer mobilen App zur Agrarverwaltung. Details vertraulich.'),
    tags: ['Mobile', 'Node.js'], status: 'prototype', art: 'agri', accent: '#b6e36b',
  },
  {
    slug: 'academic-projects', counted: false,
    title: t('Academic Projects (Master’s)', 'Projets académiques (Master)', 'Akademische Projekte (Master)'),
    date: t('Master’s programme', 'Cursus Master', 'Masterstudium'),
    kind: 'data', sector: t('Academic', 'Académique', 'Akademisch'),
    desc: t('Coursework from the Master’s programme, grouped here without detail.', 'Travaux du cursus Master, regroupés ici sans détail.', 'Arbeiten aus dem Masterstudium, hier ohne Details zusammengefasst.'),
    items: [
      t('Big Data: full module on the Hadoop ecosystem on Cloudera (HDFS, MapReduce, NoSQL)', 'Big Data : module complet autour de l’écosystème Hadoop sous Cloudera (HDFS, MapReduce, NoSQL)', 'Big Data: vollständiges Modul zum Hadoop-Ökosystem unter Cloudera (HDFS, MapReduce, NoSQL)'),
      t('Data Mining: K-Means and hierarchical clustering applied to medical data', 'Data Mining : clustering K-Means et hiérarchique, appliqué à des données médicales', 'Data Mining: K-Means- und hierarchisches Clustering, angewendet auf medizinische Daten'),
      t('Computer vision: region-based image segmentation', 'Vision artificielle : segmentation d’images par région', 'Computer Vision: regionenbasierte Bildsegmentierung'),
      t('Smart greenhouse (IoT module, Master 1): first prototype, origin of Smart Plant', 'Serre intelligente (module IoT, Master 1) : premier prototype, origine de Smart Plant', 'Intelligentes Gewächshaus (IoT-Modul, Master 1): erster Prototyp, Ursprung von Smart Plant'),
      t('Neural networks: model implemented from scratch', 'Réseaux de neurones : modèle implémenté de zéro', 'Neuronale Netze: von Grund auf implementiertes Modell'),
      t('Biometrics: fingerprint recognition system', 'Biométrie : système de reconnaissance d’empreintes digitales', 'Biometrie: Fingerabdruck-Erkennungssystem'),
      t('Semantic Web: ontology creation and integration', 'Web sémantique : création et intégration d’une ontologie', 'Semantic Web: Erstellung und Integration einer Ontologie'),
      t('Information retrieval: query expansion with LLMs', 'Recherche d’information : expansion de requêtes avec des LLM', 'Information Retrieval: Query-Erweiterung mit LLMs'),
      t('NLP: building a chatbot', 'NLP : création d’un chatbot', 'NLP: Entwicklung eines Chatbots'),
      t('Web services with Java', 'Services Web avec Java', 'Webservices mit Java'),
    ],
    tags: ['Hadoop', 'Cloudera', 'NoSQL', 'Python', 'Java', 'IoT', 'IA'], status: 'academic', art: 'dash', accent: VIOLET,
  },
];

/** Order of the cards in "A few things I've built" */
export const featuredOrder = ['doctordz', 'katywarm'];

/** Headline numbers, computed from the data above. */
const counted = projects.filter(p => p.counted !== false);
export const siteStats = {
  projects: projects.length,
  delivered: counted.filter(p => p.status !== 'progress' && p.status !== 'prototype').length,
  platforms: 4, // web, mobile, desktop, IoT / embedded
  years: '3+',
} as const;
