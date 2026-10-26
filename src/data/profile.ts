import { t } from '@/lib/t';

export const sectors = [
  t('Healthcare', 'Santé', 'Gesundheit'), t('Finance', 'Finance', 'Finanzen'), t('Logistics', 'Logistique', 'Logistik'),
  t('HR & recruitment', 'RH & recrutement', 'Personal & Recruiting'), t('Agritech', 'Agritech', 'Agrartechnik'), t('IoT', 'IoT', 'IoT'),
  t('Industry', 'Industrie', 'Industrie'), t('Pharma sales', 'Visites médicales', 'Pharmavertrieb'),
];

export const skillGroups: { name: ReturnType<typeof t>; items: string[] }[] = [
  { name: t('IoT & Embedded', 'IoT & systèmes embarqués', 'IoT & Embedded'), items: ['ESP32', 'Arduino', 'Raspberry Pi', 'Sensors & Actuators', 'Circuit design', 'MQTT', 'WebSockets', 'Wi-Fi', 'HTTP', 'Node-RED'] },
  { name: t('Low-level', 'Bas niveau', 'Hardwarenah'), items: ['C/C++', 'Computer architecture', 'Bus & I/O'] },
  { name: t('AI & Data', 'IA & données', 'KI & Daten'), items: ['Computer Vision', 'Image Processing', 'Data Science', 'Python', 'InfluxDB'] },
  { name: t('Frontend', 'Frontend', 'Frontend'), items: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { name: t('Backend', 'Backend', 'Backend'), items: ['PHP', 'Laravel', 'Python', 'REST APIs', 'Odoo (XML/QWeb)', 'Node.js', 'TypeScript', 'Java'] },
  { name: t('Mobile & Desktop', 'Mobile & desktop', 'Mobile & Desktop'), items: ['Flutter / Dart', 'Firebase', 'Electron'] },
  { name: t('Databases & Cloud', 'Bases de données & cloud', 'Datenbanken & Cloud'), items: ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase', 'Firebase', 'PouchDB'] },
  { name: t('Big Data', 'Big Data', 'Big Data'), items: ['Cloudera', 'Hadoop', 'HDFS', 'MapReduce', 'NoSQL'] },
  { name: t('Tools', 'Outils', 'Werkzeuge'), items: ['Git', 'GitHub', 'Linux', 'Responsive UI'] },
];

/** Language certificates are intentionally not listed. No proof documents are published. */
export const recognition = [
  { id: 'giz', issuer: t('GIZ Algerian-German Cooperation', 'Coopération algéro-allemande GIZ', 'Algerisch-deutsche GIZ-Kooperation'), detail: t('InnovAgro / DGA · Green & Digital Economic Development programme', 'InnovAgro / DGA · programme de développement économique vert et numérique', 'InnovAgro / DGA · Programm für grüne und digitale Wirtschaftsentwicklung'), year: t('2025', '2025', '2025'), mono: 'GIZ' },
  { id: 'label', issuer: t('Ministry of Startups, Algeria', 'Ministère des Startups, Algérie', 'Startup-Ministerium, Algerien'), detail: t('“Projet Innovant” label', 'Label « Projet Innovant »', '„Projet Innovant“-Label'), year: t('28 Jan 2026', '28 janv. 2026', '28. Jan. 2026'), mono: 'PI' },
  { id: 'diploma', issuer: t('Start-up Diploma', 'Diplôme Startup', 'Start-up-Diplom'), detail: t('UMMTO incubator · Fast-Track 2025 selection', 'Incubateur UMMTO · sélection Fast-Track 2025', 'UMMTO-Inkubator · Auswahl für den Fast-Track 2025'), year: t('Sep 2025', 'sept. 2025', 'Sept. 2025'), mono: 'SU' },
  { id: 'cisco', issuer: t('Cisco Networking Academy', 'Cisco Networking Academy', 'Cisco Networking Academy'), detail: t('IoT Fundamentals · Data Science · Python Essentials 1', 'IoT Fundamentals · Data Science · Python Essentials 1', 'IoT Fundamentals · Data Science · Python Essentials 1'), year: t('2024', '2024', '2024'), mono: 'CSC' },
  { id: 'ibm', issuer: t('IBM SkillsBuild', 'IBM SkillsBuild', 'IBM SkillsBuild'), detail: t('AI Fundamentals', 'AI Fundamentals', 'AI Fundamentals'), year: t('2024', '2024', '2024'), mono: 'IBM' },
];

export const education = [
  { when: '2023 — 2025', title: t('Master 2 · Intelligent Computer Systems', 'Master 2 · Systèmes informatiques intelligents', 'Master 2 · Intelligente Informatiksysteme'), where: 'UMMTO, Tizi Ouzou' },
  { when: '2020 — 2023', title: t('Bachelor · Computer Science, Systems Engineering', 'Licence · Informatique, ingénierie des systèmes', 'Bachelor · Informatik, Systemtechnik'), where: 'UMMTO' },
  { when: '2020', title: t('Baccalauréat · Mathematics', 'Baccalauréat · Mathématiques', 'Baccalauréat · Mathematik'), where: 'Algeria' },
];

export const journey = [
  { year: '2023', title: t('First systems', 'Premiers systèmes', 'Erste Systeme'), text: t('Started building professionally in October. First web product (event platform). Master 2 begins.', 'Début de l’activité professionnelle en octobre. Premier produit web (plateforme événementielle). Début du Master 2.', 'Beginn der beruflichen Tätigkeit im Oktober. Erstes Webprodukt (Eventplattform). Start des Master 2.') },
  { year: '2024', title: t('Business software', 'Logiciels métier', 'Business-Software'), text: t('Web and mobile products across healthcare, finance, logistics and HR. Freelance since March. Odoo internship (Sep—Nov). Cisco and IBM certifications.', 'Produits web et mobiles en santé, finance, logistique et RH. Freelance depuis mars. Stage Odoo (sept.—nov.). Certifications Cisco et IBM.', 'Web- und Mobile-Produkte in Gesundheit, Finanzen, Logistik und HR. Freelance seit März. Odoo-Praktikum (Sept.—Nov.). Cisco- und IBM-Zertifikate.') },
  { year: '2025', title: t('Connected systems', 'Systèmes connectés', 'Vernetzte Systeme'), text: t('Smart Plant takes shape: GIZ programme, Fast-Track selection, Start-up Diploma (September), data dashboards. Master 2 completed at UMMTO.', 'Smart Plant prend forme : programme GIZ, sélection Fast-Track, diplôme Startup (septembre), tableaux de bord data. Master 2 obtenu à l’UMMTO.', 'Smart Plant nimmt Form an: GIZ-Programm, Fast-Track-Auswahl, Start-up-Diplom (September), Daten-Dashboards. Master 2 an der UMMTO abgeschlossen.') },
  { year: '2026', title: t('Teaching & growth', 'Enseignement & croissance', 'Lehre & Wachstum'), text: t('“Projet Innovant” label (28 January). Part-time lecturer at UMMTO (February). Official auto-entrepreneur since 11/2025. Medical software rebuild, an agritech client project and, in October, a new agricultural management prototype.', 'Label « Projet Innovant » (28 janvier). Enseignant vacataire à l’UMMTO (février). Auto-entrepreneur officiel depuis 11/2025. Refonte du logiciel médical, projet client agritech et, en octobre, un nouveau prototype de gestion agricole.', '„Projet Innovant“-Label (28. Januar). Lehrbeauftragter an der UMMTO (Februar). Offizieller Auto-Entrepreneur seit 11/2025. Neuaufbau der Medizin-Software, ein Agritech-Kundenprojekt und im Oktober ein neuer Prototyp zur Agrarverwaltung.') },
];
