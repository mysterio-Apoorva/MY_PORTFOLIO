import type { IncomingMessage, ServerResponse } from 'node:http';

// Vercel Serverless Function: POST /api/contact
// Validates input & forwards to Web3Forms (or Resend) using environment variables.
// Never exposes API keys to the client bundle.

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > 20_000) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function send(res: ServerResponse, code: number, obj: Record<string, unknown>) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(obj));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    return send(res, 405, { ok: false, error: 'Method not allowed' });
  }

  let payload: ContactPayload;
  try {
    payload = JSON.parse(await readBody(req)) as ContactPayload;
  } catch {
    return send(res, 400, { ok: false, error: 'Invalid JSON request body.' });
  }

  // Honeypot spam guard
  if (payload.website && payload.website.trim().length > 0) {
    return send(res, 200, { ok: true, delivered: true });
  }

  const name = (payload.name ?? '').trim();
  const email = (payload.email ?? '').trim();
  const subject = (payload.subject ?? 'Portfolio Inquiry').trim().slice(0, 120);
  const message = (payload.message ?? '').trim();

  if (name.length < 2 || name.length > 100) {
    return send(res, 400, { ok: false, error: 'Please enter your name (2–100 characters).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return send(res, 400, { ok: false, error: 'Please provide a valid email address.' });
  }
  if (message.length < 10 || message.length > 3000) {
    return send(res, 400, { ok: false, error: 'Message should be between 10 and 3000 characters.' });
  }

  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3Key) {
    try {
      const upstream = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
          from_name: 'Apoorva Portfolio',
        }),
      });
      if (!upstream.ok) {
        return send(res, 502, { ok: false, error: 'Email provider rejected the request.' });
      }
      return send(res, 200, { ok: true, delivered: true });
    } catch {
      return send(res, 502, { ok: false, error: 'Could not reach email provider.' });
    }
  }

  // Graceful fallback when no env key is configured yet
  return send(res, 200, {
    ok: true,
    delivered: false,
    note: 'Email delivery key (WEB3FORMS_ACCESS_KEY) not configured yet — opening direct mail fallback.',
  });
}
