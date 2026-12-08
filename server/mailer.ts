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
    console.log(`[mail:preview] "${subject}" to ${mail.to} -> ${base}.html`);
    return true;
  }
  try {
    await transport.sendMail({ from: config.mailFrom, to: mail.to, replyTo: mail.replyTo, subject, html: mail.html, text: mail.text, attachments: mail.attachments });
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
  if (!config.mailFrom || !config.clinicEmail) console.warn('[mail] Set MAIL_FROM and CLINIC_EMAIL so emails have a sender and the clinic gets alerts.');
  try {
    await transport.verify();
    console.log(`[mail] SMTP connection to ${config.smtp.host}:${config.smtp.port} OK`);
  } catch (e) {
    console.error('[mail] SMTP connection failed:', (e as Error).message);
  }
}
