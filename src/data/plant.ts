import { t, tl } from '@/lib/t';

export const plantBadges = [
  t('“Projet Innovant” label · Jan 2026', 'Label « Projet Innovant » · janv. 2026', '„Projet Innovant“-Label · Jan. 2026'),
  t('GIZ-supported', 'Soutenu par la GIZ', 'Von der GIZ unterstützt'),
  t('Incubated at UMMTO', 'Incubé à l’UMMTO', 'Am UMMTO inkubiert'),
  t('Fast-Track 2025', 'Fast-Track 2025', 'Fast-Track 2025'),
];

export const plantGallery = [
  { src: '/assets/smart-plant/prototype-main.webp', caption: t('Working prototype v1 (proof of concept), shown at the UMMTO incubator', 'Prototype fonctionnel v1 (preuve de concept), présenté à l’incubateur de l’UMMTO', 'Funktionsfähiger Prototyp v1 (Machbarkeitsnachweis), präsentiert im UMMTO-Inkubator') },
  { src: '/assets/smart-plant/prototype-portrait.webp', caption: t('Prototype, portrait view', 'Prototype, vue portrait', 'Prototyp, Hochformat') },
  { src: '/assets/smart-plant/prototype-top.webp', caption: t('Prototype, top view', 'Prototype, vue de dessus', 'Prototyp, Ansicht von oben') },
  { src: '/assets/smart-plant/prototype-dev-1.webp', caption: t('Earlier development version', 'Version de développement antérieure', 'Frühere Entwicklungsversion') },
  { src: '/assets/smart-plant/prototype-dev-2.webp', caption: t('Earlier development version', 'Version de développement antérieure', 'Frühere Entwicklungsversion') },
];

/** Positions are percentages of the top-view photo. TODO: confirm each component name. */
export const plantMarkers = [
  { n: '01', x: 12, y: 26, label: t('LED matrix', 'Matrice LED', 'LED-Matrix') },
  { n: '02', x: 15, y: 58, label: t('Camera', 'Caméra', 'Kamera') },
  { n: '03', x: 62, y: 30, label: t('Temperature / humidity sensor', 'Capteur de température / humidité', 'Temperatur-/Feuchtigkeitssensor') },
  { n: '04', x: 89, y: 35, label: t('Fan', 'Ventilateur', 'Lüfter') },
  { n: '05', x: 47, y: 87, label: t('Water pump', 'Pompe à eau', 'Wasserpumpe') },
  { n: '06', x: 71, y: 75, label: t('Electronics box', 'Boîtier électronique', 'Elektronikbox') },
  { n: '07', x: 43, y: 53, label: t('Sound sensor', 'Capteur de son', 'Geräuschsensor') },
  { n: '08', x: 44, y: 18, label: t('Servomotor', 'Servomoteur', 'Servomotor') },
  { n: '09', x: 73, y: 15, label: t('Light sensor', 'Capteur de lumière', 'Lichtsensor') },
];

export const plantSteps = [
  { n: '01', title: t('Sense', 'Mesurer', 'Messen'), text: t('Sensors continuously monitor temperature, humidity, light, sound and soil / air conditions.', 'Les capteurs suivent en continu la température, l’humidité, la luminosité, le son et les conditions du sol et de l’air.', 'Sensoren überwachen kontinuierlich Temperatur, Luftfeuchtigkeit, Licht, Geräusche sowie Boden- und Luftbedingungen.') },
  { n: '02', title: t('Analyze', 'Analyser', 'Analysieren'), text: t('Computer vision detects plant diseases. Vision combined with sound analysis detects insects.', 'La vision par ordinateur détecte les maladies des plantes. La vision associée à l’analyse sonore détecte les insectes.', 'Computer Vision erkennt Pflanzenkrankheiten. Vision in Kombination mit Klanganalyse erkennt Insekten.') },
  { n: '03', title: t('Act', 'Agir', 'Handeln'), text: t('Actuators (pump, fan, LED matrix, servomotor) respond to measured conditions, and the farmer can also control equipment manually.', 'Les actionneurs (pompe, ventilateur, matrice LED, servomoteur) réagissent aux mesures, et l’agriculteur peut aussi piloter les équipements manuellement.', 'Aktoren (Pumpe, Lüfter, LED-Matrix, Servomotor) reagieren auf die gemessenen Bedingungen, und der Landwirt kann Geräte auch manuell steuern.') },
  { n: '04', title: t('Anticipate', 'Anticiper', 'Vorausschauen'), text: t('Predictive analysis on historical data anticipates needs, spots anomalies and supports decisions.', 'L’analyse prédictive de l’historique anticipe les besoins, repère les anomalies et aide à décider.', 'Prädiktive Analysen historischer Daten sehen Bedarf voraus, erkennen Anomalien und unterstützen Entscheidungen.') },
];

export const plantPhysical = tl(
  ['Mini-greenhouse prototype', 'Sensors & actuators: temperature, humidity, light, sound, soil / air; pump, fan, LED matrix, servomotor', 'Insect detection combining AI vision and sound analysis'],
  ['Prototype de mini-serre', 'Capteurs et actionneurs : température, humidité, lumière, son, sol / air ; pompe, ventilateur, matrice LED, servomoteur', 'Détection d’insectes combinant vision par IA et analyse sonore'],
  ['Mini-Gewächshaus-Prototyp', 'Sensoren & Aktoren: Temperatur, Luftfeuchtigkeit, Licht, Geräusche, Boden / Luft; Pumpe, Lüfter, LED-Matrix, Servomotor', 'Insektenerkennung mit KI-Vision und Klanganalyse'],
);
export const plantDigital = tl(
  ['Mobile / desktop app: the farmer’s daily tool to see greenhouse status and control equipment manually', 'Advanced web analytics platform: predictive analysis, trends, anomalies, informed decisions'],
  ['Application mobile / desktop : l’outil quotidien de l’agriculteur pour suivre la serre et piloter les équipements', 'Plateforme web d’analyse avancée : analyse prédictive, tendances, anomalies, décisions éclairées'],
  ['Mobile-/Desktop-App: das tägliche Werkzeug des Landwirts, um den Zustand des Gewächshauses zu sehen und Geräte manuell zu steuern', 'Fortgeschrittene Web-Analyseplattform: prädiktive Analyse, Trends, Anomalien, fundierte Entscheidungen'],
);
export const plantFlow = [
  t('Sensors & actuators', 'Capteurs & actionneurs', 'Sensoren & Aktoren'),
  t('Data acquisition', 'Acquisition des données', 'Datenerfassung'),
  t('Database / cloud', 'Base de données / cloud', 'Datenbank / Cloud'),
  t('App + analytics', 'Application + analyses', 'App + Analysen'),
];

/** Sensor-to-database chain (section "From sensor to dashboard"). Images: public/assets/smart-plant/stack/<file> (replace in place, same names). */
export const plantStack = [
  { n: '01', file: 'wiring.png', title: t('Wiring diagram', 'Schéma de câblage', 'Verdrahtungsplan'), text: t('Wiring and interconnection of the ESP32 boards and the Raspberry Pi 4: sensors, actuators and control system.', 'Câblage et interconnexion des ESP32 et de la Raspberry Pi 4 : capteurs, actionneurs et système de commande.', 'Verdrahtung und Vernetzung der ESP32 und des Raspberry Pi 4: Sensoren, Aktoren und Steuerungssystem.'), alt: t('Wiring diagram of the ESP32 connected to the fan, servomotor, pump and LED matrix', 'Schéma de câblage de l’ESP32 relié au ventilateur, au servomoteur, à la pompe et à la matrice LED', 'Verdrahtungsplan des ESP32 mit Lüfter, Servomotor, Pumpe und LED-Matrix') },
  { n: '02', file: 'arduino.png', title: t('Arduino IDE firmware', 'Firmware Arduino IDE', 'Arduino-IDE-Firmware'), text: t('Embedded program of the ESP32: reads the sensors and sends the data.', 'Programme embarqué de l’ESP32 : lecture des capteurs et envoi des données.', 'Eingebettetes Programm des ESP32: liest die Sensoren aus und sendet die Daten.'), alt: t('Arduino IDE screenshot of the ESP32 firmware that reads the sensors and sends the data', 'Capture d’écran d’Arduino IDE montrant le firmware de l’ESP32 qui lit les capteurs et envoie les données', 'Screenshot der Arduino IDE mit der ESP32-Firmware, die die Sensoren ausliest und die Daten sendet') },
  { n: '03', file: 'node-red.png', title: t('Node-RED', 'Node-RED', 'Node-RED'), text: t('Greenhouse control flow: thresholds, comparisons and actuator commands for two zones.', 'Flux de contrôle de la serre : seuils, comparaisons et commandes des actionneurs pour deux zones.', 'Steuerungsfluss des Gewächshauses: Schwellenwerte, Vergleiche und Aktorbefehle für zwei Zonen.'), alt: t('Node-RED flow of the greenhouse with thresholds, comparisons and actuator commands for two zones', 'Flux Node-RED de la serre avec seuils, comparaisons et commandes des actionneurs pour deux zones', 'Node-RED-Fluss des Gewächshauses mit Schwellenwerten, Vergleichen und Aktorbefehlen für zwei Zonen') },
  { n: '04', file: 'influxdb.png', title: t('InfluxDB 2.x', 'InfluxDB 2.x', 'InfluxDB 2.x'), text: t('Storage and visualization of the time series coming from the sensors.', 'Stockage et visualisation des séries temporelles issues des capteurs.', 'Speicherung und Visualisierung der Zeitreihen der Sensoren.'), alt: t('InfluxDB 2.x interface showing the time series recorded from the sensors', 'Interface d’InfluxDB 2.x affichant les séries temporelles enregistrées par les capteurs', 'InfluxDB-2.x-Oberfläche mit den von den Sensoren aufgezeichneten Zeitreihen') },
];

/** Data-to-decision views (section "From data to decisions"). Images: public/assets/smart-plant/stack/<file> (replace in place, same names). `tags` is optional. */
export const plantDashboards = [
  { n: '01', file: 'dashboard.png', title: t('Analytics dashboard', 'Dashboard d’analyse', 'Analyse-Dashboard'), text: t('Web platform for analysing greenhouse data: it processes the data with different types of algorithms, then sends the user the statistics, detected anomalies, forecasts of plant growth and yield, and recommended actions.', 'Plateforme web d’analyse des données de la serre : elle les traite avec différents types d’algorithmes, puis envoie à l’utilisateur les statistiques, les anomalies détectées, les prévisions de croissance et de rendement des plantes, ainsi que des recommandations d’actions.', 'Webplattform zur Analyse der Gewächshausdaten: Sie verarbeitet die Daten mit verschiedenen Algorithmentypen und liefert dem Nutzer anschließend Statistiken, erkannte Anomalien, Prognosen zu Wachstum und Ertrag der Pflanzen sowie Handlungsempfehlungen.'), alt: t('Analytics dashboard showing anomaly detection on temperature and humidity', 'Dashboard d’analyse affichant la détection d’anomalies sur la température et l’humidité', 'Analyse-Dashboard mit Anomalieerkennung bei Temperatur und Luftfeuchtigkeit'),
    tags: tl(
      ['Node.js', 'React', 'Flask', 'Python', 'K-means', 'Decision trees', 'Linear regression', 'Anomaly thresholds', 'Correlation matrix', 'Standard deviation', 'Statistics'],
      ['Node.js', 'React', 'Flask', 'Python', 'K-means', 'Arbres de décision', 'Régression linéaire', 'Seuils d’anomalies', 'Matrice de corrélation', 'Écart type', 'Statistiques'],
      ['Node.js', 'React', 'Flask', 'Python', 'K-Means', 'Entscheidungsbäume', 'Lineare Regression', 'Anomalie-Schwellenwerte', 'Korrelationsmatrix', 'Standardabweichung', 'Statistik'],
    ) },
  { n: '02', file: 'affiche-temperature.png', title: t('Farmer’s app', 'Application de l’agriculteur', 'App des Landwirts'), text: t('The user’s view in the app: 24-hour temperature history per zone, with the latest measured value. If users spot an anomaly themselves, they can correct the data manually.', 'Vue de l’utilisateur dans l’application : historique de température sur 24 h par zone, avec la dernière valeur mesurée. Si l’utilisateur repère lui-même une anomalie, il peut corriger les données manuellement.', 'Ansicht des Nutzers in der App: Temperaturverlauf der letzten 24 Stunden pro Zone mit dem zuletzt gemessenen Wert. Erkennen Nutzer selbst eine Anomalie, können sie die Daten manuell korrigieren.'), alt: t('Mobile app showing the 24-hour temperature history of Zone 1', 'Application mobile affichant l’historique de température sur 24 h de la Zone 1', 'Mobile App mit dem 24-Stunden-Temperaturverlauf von Zone 1'),
    tags: tl(
      ['InfluxDB', 'Flutter', 'MQTT'],
      ['InfluxDB', 'Flutter', 'MQTT'],
      ['InfluxDB', 'Flutter', 'MQTT'],
    ) },
];

export const plantRecognition = [
  { when: t('2025', '2025', '2025'), what: t('GIZ Algerian-German cooperation · Green & Digital Economic Development programme', 'Coopération algéro-allemande GIZ · programme de développement économique vert et numérique', 'Algerisch-deutsche GIZ-Kooperation · Programm für grüne und digitale Wirtschaftsentwicklung') },
  { when: t('2025', '2025', '2025'), what: t('Selected for the Fast-Track', 'Sélectionné au Fast-Track', 'Für den Fast-Track ausgewählt') },
  { when: t('Sep 2025', 'sept. 2025', 'Sept. 2025'), what: t('Start-up Diploma', 'Diplôme Startup', 'Start-up-Diplom') },
  { when: t('28 Jan 2026', '28 janv. 2026', '28. Jan. 2026'), what: t('“Projet Innovant” label, Ministry of Startups', 'Label « Projet Innovant », ministère des Startups', '„Projet Innovant“-Label, Startup-Ministerium') },
];

export const plantTech = ['ESP32', 'Arduino', 'Raspberry Pi', 'MQTT', 'Wi-Fi', 'WebSockets', 'Python', 'Computer Vision', 'Flutter', 'Firebase', 'InfluxDB', 'Node-RED', 'React']; // TODO confirm each

/** Fill these in with REAL values. The metrics block stays hidden while every value is empty. */
export const plantMetrics: { label: ReturnType<typeof t>; value: string }[] = [
  { label: t('Sensors', 'Capteurs', 'Sensoren'), value: '' },
  { label: t('Model accuracy', 'Précision du modèle', 'Modellgenauigkeit'), value: '' },
  { label: t('Measurement frequency', 'Fréquence de mesure', 'Messfrequenz'), value: '' },
];

export const ecosystem = [
  { kind: 'product', title: t('Greenhouse control', 'Contrôle de serre', 'Gewächshaussteuerung'), desc: t('Remote control of the greenhouse, local weather monitoring and plant health', 'Contrôle à distance de la serre, météo locale et santé des plantes', 'Fernsteuerung des Gewächshauses, Überwachung des lokalen Wetters und der Pflanzengesundheit'), tags: 'Flutter · InfluxDB · Firebase', url: 'https://smart-plant-swart.vercel.app', image: 'projects/smart-plant-control' },
  { kind: 'product', title: t('Data analysis', 'Analyse de données', 'Datenanalyse'), desc: t('Plant data collection and predictive analysis of needs and growth', 'Collecte des données des plantes et analyse prédictive de leurs besoins et de leur croissance', 'Erfassung von Pflanzendaten und prädiktive Analyse von Bedarf und Wachstum'), tags: 'InfluxDB · Node.js · Data analysis', url: 'https://smart-plant-data-analyse.vercel.app', image: 'projects/smart_plant_data' },
  { kind: 'presentation', title: t('Presentation page', 'Page de présentation', 'Präsentationsseite'), desc: t('A page that presents and explains the project to visitors (not a standalone application)', 'Une page qui présente et explique le projet aux visiteurs (pas une application à part entière)', 'Eine Seite, die das Projekt Besuchern vorstellt und erklärt (keine eigenständige Anwendung)'), tags: 'React', url: 'https://smart-plant-accueil.vercel.app', image: 'projects/smart-plant-showcase' },
];
