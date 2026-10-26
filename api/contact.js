// Vercel serverless function (same behaviour as server.mjs). Env: RESEND_API_KEY, CONTACT_TO_EMAIL, RESEND_FROM_EMAIL (optional)
const hits = new Map();
const WINDOW = 15 * 60 * 1000;
const MAX = 5;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  let b;
  try { b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}; } catch { return res.status(400).json({ error: 'Invalid request body.' }); }
  if (typeof b.website === 'string' && b.website.trim()) return res.json({ ok: true });
  const s = v => (typeof v === 'string' ? v.trim() : '');
  const name = s(b.name), email = s(b.email), subject = s(b.subject).replace(/[\r\n]+/g, ' '), message = s(b.message);
  // Only the name is required; email, subject and message are optional (length caps still apply).
  if (name.length < 2 || name.length > 120 || email.length > 254 || subject.length > 160 || message.length > 5000)
    return res.status(400).json({ error: 'Please check the form fields.' });
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const h = hits.get(ip);
  if (h && h.reset > now && h.count >= MAX) return res.status(429).json({ error: 'Too many messages. Please try again later.' });
  hits.set(ip, h && h.reset > now ? { count: h.count + 1, reset: h.reset } : { count: 1, reset: now + WINDOW });

  const KEY = process.env.RESEND_API_KEY, TO = process.env.CONTACT_TO_EMAIL;
  if (!KEY || !TO) return res.status(500).json({ error: 'Message delivery is not configured yet.' });
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
        to: [TO],
        ...(validEmail ? { reply_to: email } : {}),
        subject: `Portfolio · ${subject || '(no subject)'}`,
        text: `Name: ${name}\nEmail: ${email || '(not provided)'}\nSubject: ${subject || '(none)'}\n\n${message || '(empty message)'}`,
      }),
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      console.error('[contact] Resend error', r.status, detail);
      return res.status(502).json({ error: `Your message could not be sent (Resend ${r.status}). ${detail}`.slice(0, 300) });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error('[contact] send failed', err);
    return res.status(502).json({ error: 'Your message could not be sent. Please try again later.' });
  }
}