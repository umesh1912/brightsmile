import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import nodemailer from 'nodemailer';
import { config, previewMode } from './config';

export type Mail = {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: { filename: string; content: string; contentType: string }[];
};

const transport = previewMode
  ? null
  : nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined,
    });

const outbox = join(config.dataDir, 'outbox');

/** Sends one email. In preview mode (no SMTP configured) it writes the email to data/outbox/ instead. */
export async function send(mail: Mail): Promise<boolean> {
  const subject = mail.subject.replace(/[\r\n]+/g, ' ');
  if (!transport) {
    mkdirSync(outbox, { recursive: true });
    const base = join(outbox, `${new Date().toISOString().replace(/[:.]/g, '-')}-${subject.replace(/[^a-z0-9]+/gi, '-').slice(0, 60)}`);
    writeFileSync(base + '.html', mail.html);
    writeFileSync(base + '.txt', `To: ${mail.to}\nReply-To: ${mail.replyTo ?? ''}\nSubject: ${subject}\n\n${mail.text}`);
    for (const a of mail.attachments ?? []) writeFileSync(base + '-' + a.filename, a.content);
    console.log(`[mail:preview] NOT SENT (no SMTP_HOST): "${subject}" to ${mail.to} -> ${base}.html`);
    // Locally this counts as success so the forms can be tested. In production nothing was delivered,
    // so report it honestly: the visitor is told the email could not be sent.
    return !config.production;
  }
  try {
    const info = await transport.sendMail({ from: config.mailFrom || config.smtp.user, to: mail.to, replyTo: mail.replyTo, subject, html: mail.html, text: mail.text, attachments: mail.attachments });
    if (info.rejected?.length) {
      console.error(`[mail] server rejected "${subject}" for ${info.rejected.join(', ')}: ${info.response}`);
      return false;
    }
    // "Accepted" means your email provider took the message. If it still doesn't arrive, check spam and
    // the SMTP_USER mailbox for a bounce ("undeliverable") message.
    console.log(`[mail] sent "${subject}" to ${mail.to} via ${config.smtp.host} -> ${info.response}`);
    return true;
  } catch (e) {
    console.error(`[mail] failed to send "${subject}" to ${mail.to}:`, (e as Error).message);
    return false;
  }
}

export async function verifyMailer() {
  if (!transport) {
    console.warn('[mail] SMTP_HOST is not set: emails will be saved to data/outbox/ instead of being sent.');
    return;
  }
  if (!config.clinicEmail) console.warn('[mail] CLINIC_EMAIL is not set: the clinic will not receive booking/contact alerts.');
  if (!config.mailFrom) console.warn(`[mail] MAIL_FROM is not set: sending as ${config.smtp.user}.`);
  const fromAddr = (/<([^>]+)>/.exec(config.mailFrom)?.[1] ?? config.mailFrom).trim().toLowerCase();
  if (fromAddr && config.smtp.user && fromAddr !== config.smtp.user.toLowerCase())
    console.warn(`[mail] MAIL_FROM (${fromAddr}) differs from SMTP_USER (${config.smtp.user}). Many providers (Microsoft 365, Gmail, GoDaddy) reject or rewrite mail from an address the account doesn't own. If emails don't arrive, set MAIL_FROM to "New Brighter Smiles <${config.smtp.user}>".`);
  try {
    await transport.verify();
    console.log(`[mail] SMTP connection to ${config.smtp.host}:${config.smtp.port} OK`);
  } catch (e) {
    console.error('[mail] SMTP connection failed:', (e as Error).message);
  }
}
