import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Minimal .env loader (no extra dependency). Real environment variables win over the file.
const envFile = resolve(process.cwd(), '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (!m || line.trim().startsWith('#')) continue;
    const v = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = v;
  }
}

// Bookings are in clinic time. Set before any Date is created.
process.env.TZ = process.env.CLINIC_TZ || 'America/Los_Angeles';

const env = (k: string, d = '') => (process.env[k] ?? d).trim();

export const config = {
  port: Number(env('PORT', '8787')),
  dataDir: resolve(process.cwd(), env('DATA_DIR', 'data')),
  // Render sets RENDER_EXTERNAL_URL automatically; SITE_URL (your own domain) wins when set.
  siteUrl: (env('SITE_URL') || env('RENDER_EXTERNAL_URL') || 'http://localhost:5173').replace(/\/$/, ''),
  /** Where booking and contact alerts go. */
  clinicEmail: env('CLINIC_EMAIL'),
  /** Sender shown on outgoing mail, e.g. "New Brighter Smiles <hello@newbrightersmiles.com>". Must be allowed by your SMTP provider. */
  mailFrom: env('MAIL_FROM'),
  smtp: {
    host: env('SMTP_HOST'),
    port: Number(env('SMTP_PORT', '587')),
    user: env('SMTP_USER'),
    pass: env('SMTP_PASS'),
  },
  production: env('NODE_ENV') === 'production',
};

/** Without SMTP settings, emails are written to data/outbox instead of being sent. */
export const previewMode = !config.smtp.host;
