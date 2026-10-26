// Tiny production server: serves the built site and the /api/contact endpoint (Resend).
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 5000);
const TO = process.env.CONTACT_TO_EMAIL || '';
const FROM = process.env.RESEND_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';
const KEY = process.env.RESEND_API_KEY || '';

app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));

const hits = new Map();
const WINDOW = 15 * 60 * 1000;
const MAX = 5;

app.post('/api/contact', async (req, res) => {
  const b = req.body || {};
  if (typeof b.website === 'string' && b.website.trim()) return res.json({ ok: true }); // honeypot
  const s = v => (typeof v === 'string' ? v.trim() : '');
  const name = s(b.name), email = s(b.email), subject = s(b.subject).replace(/[\r\n]+/g, ' '), message = s(b.message);
  // Seul le nom est obligatoire (comme dans api/contact.js et le formulaire) ; email, objet et message sont optionnels.
  if (name.length < 2 || name.length > 120 || email.length > 254 || subject.length > 160 || message.length > 5000)
    return res.status(400).json({ error: 'Please check the form fields.' });
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const now = Date.now();
  const h = hits.get(req.ip);
  if (h && h.reset > now && h.count >= MAX) return res.status(429).json({ error: 'Too many messages. Please try again later.' });
  hits.set(req.ip, h && h.reset > now ? { count: h.count + 1, reset: h.reset } : { count: 1, reset: now + WINDOW });

  if (!KEY || !TO) { console.error('Contact not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL'); return res.status(500).json({ error: 'Message delivery is not configured yet.' }); }
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [TO], ...(validEmail ? { reply_to: email } : {}), subject: `Portfolio · ${subject || '(no subject)'}`, text: `Name: ${name}\nEmail: ${email || '(not provided)'}\nSubject: ${subject || '(none)'}\n\n${message || '(empty message)'}` }),
    });
    if (!r.ok) { console.error('Resend error', r.status, await r.text()); return res.status(502).json({ error: 'Your message could not be sent. Please try again later.' }); }
    res.json({ ok: true });
  } catch (e) { console.error(e); res.status(502).json({ error: 'Your message could not be sent. Please try again later.' }); }
});

const dist = path.join(__dirname, 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { maxAge: '1h', index: false }));
  app.get('*', (req, res) => {
    if (path.extname(req.path)) return res.status(404).end(); // missing asset: real 404 (lets the site detect absent files)
    res.sendFile(path.join(dist, 'index.html'));
  });
}
app.listen(PORT, '0.0.0.0', () => console.log(`Portfolio on :${PORT}`));
