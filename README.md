# Portfolio — Youghorta Bouzid Mahammed

React + Vite + TypeScript + Tailwind v4. Languages: EN / FR / DE. Express serves the build and the contact form (Resend).

## Run
    npm install
    npm run dev                  # site on :5173, API on :5000
    npm run build && npm start   # production on :5000 (Replit)
z
## Secrets
RESEND_API_KEY, CONTACT_TO_EMAIL, (optional) RESEND_FROM_EMAIL  — never in the code.

## Deploy on Vercel
Push WITHOUT node_modules/dist (.gitignore handles it; an uploaded node_modules causes "tsc: Permission denied").
Preset Vite is detected. Add the two env variables, redeploy. The form uses api/contact.js there.

## Where the content lives
src/data/projects.ts (all projects, categories, statuses) · odoo.ts · medical.ts · plant.ts · profile.ts
Themes per section: src/index.css (.scope-plant, .scope-medical, .scope-odoo).

## Images (put them in /public/assets, exact names)
Screenshots are localized: <name>_<lang>.png  (lang = en, fr, de). Missing language -> English -> French -> designed cover.

public/assets/projects/
  business-dashboard_{en,fr,de}.png      doctordz_{en,fr,de}.png
  gestion_administrative_{…}.png         logic_medicale1_{…}.png   logic_medicale2_{…}.png
  plateforme_recrutement_{…}.png         site_evenements_{…}.png   site_livraison_{…}.png
  smart-plant-control_{…}.png            smart-plant-showcase_{…}.png   smart_plant_data_{…}.png
  systeme_candidature_{…}.png
  odoo.png   (card "Systèmes de gestion · modules Odoo", not localized; odoo.jpg / odoo.webp also accepted)
public/assets/odoo/   (only en + fr; German uses en)
  avanants_{en,fr}.png  rebate-1_{en,fr}.png  dimensions-1_{en,fr}.png  costs-1_{en,fr}.png
public/assets/smart-plant/  (greenhouse photos, 3:2 landscape recommended, all the same ratio)
  prototype-main.webp (included) prototype-top.webp (included) prototype-portrait.webp prototype-dev-1.webp prototype-dev-2.webp demo.mp4 (optional)
public/cv/  cv-fr.pdf cv-en.pdf cv-de.pdf (button shows only existing files)

Your PNGs are heavy (1-2 MB each). Optional: `npm i -D sharp && npm run images -- --delete`, then set SHOT_EXT = 'webp' in src/lib/shots.ts.

## To confirm
- src/data/projects.ts: platform (kind) and tags of "agri-management"
- src/data/plant.ts: marker names/positions, tech chips, metrics (empty = hidden)
- Project URLs containing client names (sonatrach-tau, condor-zeta-liard, telecom-algerie): rename in Vercel.
