import { t, tl } from '@/lib/t';
import type { T, TL } from '@/lib/i18n';

export const odooMeta = {
  version: 'Odoo 13',
  chips: [
    t('~10 modules', '~10 modules', '~10 Module'),
    t('3 months · Sep—Nov 2024', '3 mois · sept.—nov. 2024', '3 Monate · Sept.—Nov. 2024'),
    t('Odoo 13', 'Odoo 13', 'Odoo 13'),
    t('Demo data, fictional', 'Données de démo fictives', 'Demodaten, fiktiv'),
  ],
};

/** Odoo screenshots exist in French (fr) and English (en); German uses the English ones. */
export const ODOO_SHOT_LANGS = ['en', 'fr'] as const;

export interface DemoModule {
  slug: string;
  name: T;
  problem: T;
  built: TL;
  /** Screenshot bases, file = <base>_<lang>.png */
  images: string[];
  /** Field sketch, only used while a screenshot is missing */
  sketch: { label: T; value: string }[];
  tags: string[];
}

export const demoModules: DemoModule[] = [
  {
    slug: 'amendments',
    name: t('Contract amendments', 'Avenants aux contrats', 'Vertragsnachträge'),
    problem: t('A confirmed quotation needed a traceable way to change the deal without altering the original order.', 'Un devis confirmé devait pouvoir évoluer de façon traçable, sans modifier la commande d’origine.', 'Ein bestätigtes Angebot musste nachvollziehbar geändert werden können, ohne den ursprünglichen Auftrag zu verändern.'),
    built: tl(
      ['“Add an amendment” button on confirmed quotations', 'Smart button showing the number of amendments', 'Amendment list and form'],
      ['Bouton « Ajouter un avenant » sur les devis confirmés', 'Bouton intelligent affichant le nombre d’avenants', 'Liste et formulaire d’avenant'],
      ['Schaltfläche „Nachtrag hinzufügen“ bei bestätigten Angeboten', 'Smart-Button mit der Anzahl der Nachträge', 'Liste und Formular für Nachträge'],
    ),
    images: ['odoo/avanants'], sketch: [], tags: ['Python', 'XML', 'QWeb'],
  },
  {
    slug: 'rebate',
    name: t('Product rebate', 'Ristourne produit', 'Produktrabatt'),
    problem: t('Sales needed the rebate visible at line level and document level, calculated automatically.', 'Les ventes avaient besoin de voir la ristourne par ligne et sur le document, calculée automatiquement.', 'Der Vertrieb brauchte den Rabatt auf Zeilen- und Belegebene, automatisch berechnet.'),
    built: tl(
      ['Rebate % on the product (sales tab)', 'Rebate pulled automatically from the product onto the lines', 'Computed rebate amount per line and total rebate'],
      ['Ristourne (%) sur la fiche produit, onglet vente', 'Ristourne reprise automatiquement du produit vers les lignes', 'Montant de ristourne calculé par ligne et total de la ristourne'],
      ['Rabatt in % am Produkt (Vertriebs-Reiter)', 'Rabatt wird automatisch vom Produkt in die Zeilen übernommen', 'Berechneter Rabattbetrag je Zeile und Gesamtrabatt'],
    ),
    images: ['odoo/rebate-1'],
    sketch: [
      { label: t('Unit price', 'Prix unitaire', 'Einzelpreis'), value: '3 000' },
      { label: t('Rebate %', 'Ristourne %', 'Rabatt %'), value: '10' },
      { label: t('Rebate amount', 'Montant ristourne', 'Rabattbetrag'), value: '300' },
      { label: t('Total rebate', 'Total ristourne', 'Gesamtrabatt'), value: '300' },
    ],
    tags: ['Python', 'XML', 'QWeb'],
  },
  {
    slug: 'dimensions',
    name: t('Dimensions, weight & surface analysis', 'Dimensions, poids et analyse des surfaces', 'Abmessungen, Gewicht & Flächenanalyse'),
    problem: t('Product dimensions had to flow from the product to the quotation, the delivery order and a sales analysis.', 'Les dimensions produit devaient circuler de l’article au devis, au bon de livraison puis à une analyse des ventes.', 'Produktabmessungen mussten vom Produkt über das Angebot und den Lieferschein bis in eine Verkaufsanalyse fließen.'),
    built: tl(
      ['Thickness, length and width on products,  on quotes and deliveries', 'Computed total weight and total surface on the delivery order', '“Analysis of surfaces” menu by date range'],
      ['Épaisseur, longueur et largeur sur l’article, sur devis et livraisons', 'Poids total et surface totale calculés sur le bon de livraison', 'Menu « Analyse des surfaces » par période'],
      ['Dicke, Länge und Breite am Produkt, in Angeboten und Lieferungen', 'Berechnetes Gesamtgewicht und Gesamtfläche auf dem Lieferschein', 'Menü „Flächenanalyse“ nach Zeitraum'],
    ),
    images: ['odoo/dimensions-1'],
    sketch: [
      { label: t('Thickness', 'Épaisseur', 'Dicke'), value: '—' },
      { label: t('Length', 'Longueur', 'Länge'), value: '—' },
      { label: t('Width', 'Largeur', 'Breite'), value: '—' },
      { label: t('Total surface', 'Surface totale', 'Gesamtfläche'), value: 'Σ' },
    ],
    tags: ['Python', 'XML', 'PostgreSQL'],
  },
  {
    slug: 'costs',
    name: t('Realization costs', 'Coûts de réalisation', 'Realisierungskosten'),
    problem: t('Planned and actual costs needed to sit next to the realized sale, with vocabulary that matches the business.', 'Les coûts prévisionnels et réels devaient accompagner la vente réalisée, avec le vocabulaire du métier.', 'Geplante und tatsächliche Kosten sollten neben dem realisierten Verkauf stehen, mit Begriffen, die zum Geschäft passen.'),
    built: tl(
      ['Sale price relabelled “realization price”', 'Planned cost vs actual cost', '“Quantity delivered” renamed “quantity realized”, plus an installation cost'],
      ['Prix de vente renommé « prix de réalisation »', 'Coût prévisionnel et coût réel', '« Quantité livrée » renommée « quantité réalisée », plus un coût de pose'],
      ['Verkaufspreis in „Realisierungspreis“ umbenannt', 'Geplante vs. tatsächliche Kosten', '„Gelieferte Menge“ in „realisierte Menge“ umbenannt, plus Montagekosten'],
    ),
    images: ['odoo/costs-1'],
    sketch: [
      { label: t('Realization price', 'Prix de réalisation', 'Realisierungspreis'), value: '—' },
      { label: t('Planned cost', 'Coût prévisionnel', 'Geplante Kosten'), value: '—' },
      { label: t('Actual cost', 'Coût réel', 'Tatsächliche Kosten'), value: '—' },
      { label: t('Installation cost', 'Coût de pose', 'Montagekosten'), value: '—' },
    ],
    tags: ['Python', 'XML'],
  },
];

export const privateModules: T[] = [
  t('Field-visit planning for a pharma sales force: period wizard (dates default to today), visit list grouped by representative, green / red rows by status, same-day-only prospect additions.', 'Planification des visites terrain pour une force de vente pharma : assistant de période (dates du jour par défaut), liste groupée par délégué, lignes vertes / rouges selon l’état, ajout de prospects le jour même uniquement.', 'Außendienstplanung für einen Pharma-Vertrieb: Zeitraum-Assistent (Datum standardmäßig heute), Besuchsliste nach Vertreter gruppiert, grüne / rote Zeilen je nach Status, Hinzufügen von Prospects nur am selben Tag.'),
  t('Prospect types, specialties and grades, a sub-brick item, and tracking of won prospects per day per representative.', 'Types, spécialités et grades de prospects, un item sous-brick et le suivi des prospects gagnés par jour et par délégué.', 'Prospect-Typen, Fachgebiete und Grade, ein Sub-Brick-Eintrag sowie Nachverfolgung gewonnener Prospects pro Tag und Vertreter.'),
  t('Product launch sheet: extra fields and a typed dropdown.', 'Fiche de lancement produit : champs supplémentaires et liste déroulante typée.', 'Produkteinführungsblatt: zusätzliche Felder und eine typisierte Auswahlliste.'),
  t('Purchasing flags: “to produce” / “not to produce” checkboxes on purchase orders.', 'Indicateurs d’achat : cases « à produire » / « à ne pas produire » sur les bons de commande.', 'Einkaufs-Kennzeichen: Kontrollkästchen „zu produzieren“ / „nicht zu produzieren“ in Bestellungen.'),
  t('Data exchange with industrial cutting software: order-transfer files following an exchange protocol, corrected after validation tests.', 'Échange de données avec un logiciel industriel de découpe : fichiers de transfert de commandes selon un protocole, corrigés après tests de validation.', 'Datenaustausch mit industrieller Zuschnittsoftware: Auftragsübertragungsdateien nach einem Austauschprotokoll, nach Validierungstests korrigiert.'),
  t('Bank-transfer payment method: a custom payment mode reused for two companies.', 'Mode de paiement par virement : un mode personnalisé réutilisé pour deux entreprises.', 'Zahlungsart Banküberweisung: eine eigene Zahlungsart, für zwei Unternehmen wiederverwendet.'),
];

export const alsoBuilt = t(
  'Also built: absence authorisation (HR), delivery planning wizard, POS customisation, inventory adjustment, product modification.',
  'Également développé : autorisation d’absence (RH), assistant de planning de livraison, personnalisation du point de vente, ajustement d’inventaire, modification de produit.',
  'Außerdem entwickelt: Abwesenheitsgenehmigung (HR), Assistent für die Lieferplanung, Kassensystem-Anpassung (POS), Bestandskorrektur, Produktänderung.',
);
