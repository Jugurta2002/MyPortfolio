import { t, tl } from '@/lib/t';

export const medicalVersions = [
  {
    slug: 'v1', n: 'v1',
    title: t('Version 1 · Patient records', 'Version 1 · Dossiers patients', 'Version 1 · Patientenakten'),
    date: t('Sep — Dec 2024', 'sept. — déc. 2024', 'Sept. — Dez. 2024'),
    desc: t('Management of medical records, prescriptions and certificates for patients, with secure local storage.', 'Gestion des dossiers médicaux, ordonnances et certificats des patients, avec stockage local sécurisé.', 'Verwaltung von Patientenakten, Rezepten und Bescheinigungen mit sicherer lokaler Speicherung.'),
    tags: ['Flutter', 'SQLite'],
    image: 'projects/logic_medicale1',
    url: 'https://logiciel-medicale-septembre-2024.vercel.app',
  },
  {
    slug: 'v2', n: 'v2',
    title: t('Version 2 · Complete rebuild', 'Version 2 · Refonte complète', 'Version 2 · Kompletter Neuaufbau'),
    date: t('Jan — Jul 2026', 'janv. — juil. 2026', 'Jan. — Juli 2026'),
    desc: t('Complete overhaul of the patient management software for stronger security and data reliability.', 'Refonte complète du logiciel de gestion des patients pour plus de sécurité et de fiabilité des données.', 'Kompletter Neuaufbau der Patientenverwaltung für mehr Sicherheit und Datenzuverlässigkeit.'),
    tags: ['Electron', 'React', 'PouchDB'],
    image: 'projects/logic_medicale2',
    url: 'https://logiciel-medicale-juillet-2026.vercel.app',
  },
];

export const medicalChanges = [
  { label: t('Stack', 'Technologies', 'Technologien'), from: 'Flutter · SQLite', to: 'Electron · React · PouchDB' },
  { label: t('Focus', 'Priorité', 'Schwerpunkt'), from: t('Secure local storage', 'Stockage local sécurisé', 'Sichere lokale Speicherung'), to: t('Security & data reliability', 'Sécurité et fiabilité des données', 'Sicherheit & Datenzuverlässigkeit') },
];
export const medicalPoints = tl(
  ['Patient records, prescriptions and certificates', 'Built as a desktop application', 'Rebuilt from scratch rather than patched'],
  ['Dossiers patients, ordonnances et certificats', 'Conçu comme application de bureau', 'Reconstruit de zéro plutôt que corrigé'],
  ['Patientenakten, Rezepte und Bescheinigungen', 'Als Desktop-Anwendung entwickelt', 'Von Grund auf neu gebaut statt nur ausgebessert'],
);
