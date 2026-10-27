import { useEffect } from 'react';
import { Route, Switch, useLocation } from 'wouter';
import { Analytics } from '@vercel/analytics/react';
import { LangProvider, useLang } from '@/lib/i18n';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import SmartPlantPage from '@/pages/SmartPlantPage';

function Meta() {
  const { lang } = useLang();
  useEffect(() => {
    const d = lang === 'fr'
      ? 'Spécialiste IoT et systèmes intelligents, ingénieur logiciel : des produits connectés, du capteur au tableau de bord.'
      : lang === 'de'
        ? 'Spezialist für IoT und intelligente Systeme, Softwareingenieur: vernetzte Produkte, vom Sensor bis zum Dashboard.'
        : 'IoT and intelligent systems specialist and software engineer building connected products, from sensor to dashboard.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', d);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', d);
  }, [lang]);
  return null;
}

/** Scroll to the hash after a route change (e.g. /smart-plant -> /#projects) and to the top on page switch. */
function ScrollManager() {
  const [loc] = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    window.setTimeout(() => (id ? document.getElementById(id)?.scrollIntoView() : window.scrollTo(0, 0)), 30);
  }, [loc]);
  return null;
}

function NotFound() {
  const { x } = useLang();
  return <div className="wrap grid min-h-[60vh] place-items-center pt-24 text-center"><div><p className="eyebrow">404</p><h1 className="section-title mt-4">{x('Page not found', 'Page introuvable', 'Seite nicht gefunden')}</h1><a href="/" className="btn btn-primary mt-8">{x('Back home', 'Retour à l’accueil', 'Zur Startseite')}</a></div></div>;
}

export default function App() {
  return (
    <LangProvider>
      <Meta /><ScrollManager />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/smart-plant" component={SmartPlantPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <Analytics />
    </LangProvider>
  );
}
