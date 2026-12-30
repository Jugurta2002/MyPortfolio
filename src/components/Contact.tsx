import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Lock, Mail, Linkedin, Send } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { Reveal, SectionHead } from './ui';

const empty = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const { x } = useLang();
  const [form, setForm] = useState(empty);
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  useEffect(() => {
    const h = (e: Event) => setForm(f => ({ ...f, subject: (e as CustomEvent<string>).detail }));
    window.addEventListener('yb-prefill', h);
    return () => window.removeEventListener('yb-prefill', h);
  }, []);
  const set = (k: keyof typeof empty, v: string) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.name.trim().length >= 2;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    setState('sending'); setErrorText('');
    try {
      if (form.website) { setState('ok'); setForm(empty); return; }
      const { website, ...data } = form;
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: 'c71cdb10-e4bb-4535-b302-0689fd9f1e22' }),
      });
      if (!r.ok) {
        const body = await r.text().catch(() => '');
        console.error('[contact] HTTP', r.status, r.statusText, body);
        let detail = body;
        try { const j = JSON.parse(body); detail = j.error || j.message || j.detail || body; } catch { /* not JSON */ }
        detail = String(detail || '').replace(/\s+/g, ' ').trim().slice(0, 300);
        setErrorText(r.status === 429
          ? x('Too many messages. Please try again later.', 'Trop de messages. Réessayez plus tard.', 'Zu viele Nachrichten. Bitte später erneut versuchen.')
          : `${x('Error', 'Erreur', 'Fehler')} ${r.status}${detail ? ' · ' + detail : ''}`);
        setState('error');
        return;
      }
      setState('ok'); setForm(empty);
    } catch (err) {
      console.error('[contact] network error', err);
      setErrorText(`${x('Network error', 'Erreur réseau', 'Netzwerkfehler')} · ${err instanceof Error ? err.message : String(err)}`);
      setState('error');
    }
  };
  const mail = () => { window.location.href = 'mailto:' + ['jugurtamahammed', 'gmail.com'].join('@'); };

  return (
    <section id="contact" className="section relative">
      <div className="glow absolute left-0 top-10 h-[420px] w-[420px] -translate-x-1/3 opacity-70" />
      <div className="wrap relative">
        <div className="card grid overflow-hidden lg:grid-cols-[.85fr_1.15fr]">
          <Reveal className="border-b border-border p-7 sm:p-10 lg:border-b-0 lg:border-r">
            <SectionHead label={x('Contact', 'Contact', 'Kontakt')} title={x('Have something worth building?', 'Un projet qui mérite d’exister ?', 'Haben Sie ein Projekt, das es wert ist, gebaut zu werden?')} />
            <p className="-mt-6 max-w-sm text-[15px] leading-7 text-muted-foreground">{x('Tell me a little about it. I’ll get back to you as soon as I can.', 'Parlez-moi de votre projet. Je vous réponds dès que possible.', 'Erzählen Sie mir kurz davon. Ich melde mich so schnell wie möglich.')}</p>
            <p className="mt-6 flex items-center gap-2 text-sm"><span className="h-2 w-2 rounded-full bg-primary" />{x('Available for work', 'Disponible', 'Verfügbar')}</p>
            <p className="mt-4 flex max-w-xs items-start gap-2 text-xs leading-5 text-muted-foreground"><Lock size={14} className="mt-0.5 shrink-0 text-primary" />{x('For a private project, use “Demo on request” to prefill a discreet subject.', 'Pour un projet privé, utilisez « Démo sur demande » : l’objet sera prérempli de façon discrète.', 'Für ein privates Projekt nutzen Sie „Demo auf Anfrage“: der Betreff wird diskret vorausgefüllt.')}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="https://linkedin.com/in/jugurta-mahammed-607aa423b" target="_blank" rel="noreferrer" className="btn btn-ghost !px-4 !py-2.5 text-xs"><Linkedin size={14} />LinkedIn<ArrowUpRight size={12} /></a>
              <button onClick={mail} className="btn btn-ghost !px-4 !py-2.5 text-xs"><Mail size={14} />Email<ArrowUpRight size={12} /></button>
            </div>
          </Reveal>
          <form onSubmit={submit} className="space-y-4 p-7 sm:p-10" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-semibold">{x('Name', 'Nom', 'Name')}<input className="field mt-2 font-normal" value={form.name} onChange={e => set('name', e.target.value)} autoComplete="name" maxLength={120} required /></label>
              <label className="block text-xs font-semibold">{x('Email address', 'Adresse e-mail', 'E-Mail-Adresse')}<input type="email" className="field mt-2 font-normal" value={form.email} onChange={e => set('email', e.target.value)} placeholder="name@domain.com" autoComplete="email" maxLength={254} required /></label>
            </div>
            <label className="block text-xs font-semibold">{x('Subject', 'Objet', 'Betreff')}<input className="field mt-2 font-normal" value={form.subject} onChange={e => set('subject', e.target.value)} placeholder={x('A note about your project', 'Une note sur votre projet', 'Ein Hinweis zu Ihrem Projekt')} maxLength={160} required /></label>
            <label className="block text-xs font-semibold">{x('What are you working on?', 'Sur quoi travaillez-vous ?', 'Woran arbeiten Sie?')}<textarea className="field mt-2 min-h-[150px] resize-y font-normal" value={form.message} onChange={e => set('message', e.target.value)} placeholder={x('A few useful details…', 'Quelques détails utiles…', 'Ein paar nützliche Details…')} maxLength={5000} required /></label>
            <div aria-hidden className="absolute -left-[9999px]"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={e => set('website', e.target.value)} /></label></div>
            <div role="status" aria-live="polite" className="min-h-5 text-sm">
              {state === 'ok' && <span className="text-primary">{x('Message sent. Thank you!', 'Message envoyé. Merci !', 'Nachricht gesendet. Vielen Dank!')}</span>}
              {state === 'error' && <span className="text-danger">{errorText || x('Something went wrong. Please try again.', 'Une erreur est survenue. Réessayez.', 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.')}</span>}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button type="submit" disabled={!valid || state === 'sending'} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-45"><Send size={15} />{state === 'sending' ? x('Sending…', 'Envoi…', 'Senden…') : x('Send message', 'Envoyer le message', 'Nachricht senden')}</button>
              <span className="mono flex items-center gap-1.5 text-[10px] text-muted-foreground"><Lock size={11} />{x('A personal reply', 'Réponse personnelle', 'Eine persönliche Antwort')}</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
