import { ArrowUp } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export default function Footer() {
  const { x } = useLang();
  return (
    <footer className="border-t border-border">
      <div className="wrap flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg border border-primary/40 text-sm font-semibold tracking-[-.08em] text-primary">YB</span><span className="text-xs font-medium">Youghorta Bouzid Mahammed</span></div>
        <span className="mono text-[11px] text-muted-foreground">{x('Built in Algeria. Open to the world.', 'Créé en Algérie. Ouvert au monde.', 'In Algerien gebaut. Offen für die Welt.')}</span>
        <div className="flex items-center gap-4"><span className="mono text-[11px] text-muted-foreground">© 2026</span><a href="#top" className="icon-btn" aria-label={x('Back to top', 'Retour en haut', 'Nach oben')}><ArrowUp size={16} /></a></div>
      </div>
    </footer>
  );
}
