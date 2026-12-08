// Email templates. Table layout with inline styles so they render in Gmail, Outlook and Apple Mail.
// Every value that comes from a visitor goes through esc() before it reaches HTML.
import { CLINIC, THEMES, DEFAULT_THEME } from '../src/data';

const T = THEMES[DEFAULT_THEME];
const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";
const SANS = "'Source Sans 3', 'Source Sans Pro', 'Segoe UI', Helvetica, Arial, sans-serif";
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${CLINIC.street}, ${CLINIC.city}`);

export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const nl2br = (s: string) => esc(s).replace(/\r?\n/g, '<br>');

type Row = [string, string];

function layout(o: { preheader: string; body: string; siteUrl: string; footerNote?: string }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<title>New Brighter Smiles</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet">
<style>
  @media (max-width:620px){ .wrap{width:100%!important} .pad{padding-left:22px!important;padding-right:22px!important} .stack td{display:block!important;width:100%!important} .h1{font-size:28px!important} }
  a{color:${T.acc}}
</style></head>
<body style="margin:0;padding:0;background:${T.bg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(o.preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${T.bg};">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;">
    <tr><td class="pad" style="background:${T.ink};border-radius:24px 24px 0 0;padding:26px 36px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="width:40px;height:40px;background:${T.hi};border-radius:20px;text-align:center;vertical-align:middle;font-size:20px;line-height:40px;">&#129463;</td>
        <td style="padding-left:12px;font-family:${SERIF};font-size:21px;font-weight:600;color:#ffffff;">New Brighter Smiles<span style="color:${T.hi}">.</span></td>
      </tr></table>
    </td></tr>
    <tr><td class="pad" style="background:#ffffff;padding:36px 36px 30px;font-family:${SANS};font-size:16px;line-height:1.6;color:${T.ink};">
      ${o.body}
    </td></tr>
    <tr><td class="pad" style="background:${T.tint};border-radius:0 0 24px 24px;padding:24px 36px;font-family:${SANS};font-size:13px;line-height:1.6;color:${T.sub};">
      <strong style="color:${T.ink}">New Brighter Smiles</strong><br>
      ${esc(CLINIC.street)}, ${esc(CLINIC.city)} · <a href="${MAPS}" style="color:${T.acc}">Directions</a><br>
      Front desk ${esc(CLINIC.phone)} · 24/7 emergency line ${esc(CLINIC.emergency)}<br>
      <a href="mailto:${CLINIC.email}" style="color:${T.acc}">${esc(CLINIC.email)}</a> · <a href="${esc(o.siteUrl)}" style="color:${T.acc}">${esc(o.siteUrl.replace(/^https?:\/\//, ''))}</a>
      ${o.footerNote ? `<br><br><span style="font-size:12px">${o.footerNote}</span>` : ''}
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

const h1 = (t: string) => `<h1 class="h1" style="margin:0 0 10px;font-family:${SERIF};font-size:32px;line-height:1.2;font-weight:600;color:${T.ink};">${t}</h1>`;
const h2 = (t: string) => `<h2 style="margin:28px 0 10px;font-family:${SERIF};font-size:20px;line-height:1.3;font-weight:600;color:${T.ink};">${t}</h2>`;
const p = (t: string, extra = '') => `<p style="margin:0 0 14px;${extra}">${t}</p>`;
const badge = (t: string) => `<span style="display:inline-block;padding:5px 12px;border-radius:99px;background:${T.hi};color:${T.ink};font-size:12px;font-weight:600;letter-spacing:.06em;">${t}</span>`;
const button = (href: string, label: string, primary = true) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:13px 22px;border-radius:99px;font-family:${SANS};font-size:15px;font-weight:600;text-decoration:none;${primary ? `background:${T.ink};color:#ffffff;` : `background:#ffffff;color:${T.ink};border:1px solid #d5d9d6;`}">${label}</a>`;
const table = (rows: Row[]) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;background:${T.bg};border-radius:16px;margin:18px 0 6px;">
${rows.map(([k, v], i) => `<tr><td style="padding:12px 18px;${i ? 'border-top:1px solid #e6e3da;' : ''}font-size:13px;color:${T.sub};width:38%;vertical-align:top;">${esc(k)}</td><td style="padding:12px 18px;${i ? 'border-top:1px solid #e6e3da;' : ''}font-size:15px;font-weight:600;color:${T.ink};vertical-align:top;">${v}</td></tr>`).join('\n')}
</table>`;
const textRows = (rows: [string, string][]) => rows.map(([k, v]) => `${k}: ${v}`).join('\n');

/* ---------------- Booking ---------------- */

export type BookingEmailData = {
  ref: string;
  firstName: string;
  patientName: string;
  email: string;
  phone: string;
  dob: string;
  insurance: string;
  notes: string;
  newPatient: boolean;
  smsReminders: boolean;
  service: string;
  serviceLength: string;
  dentist: string;
  requestedAny: boolean;
  visit: 'office' | 'video';
  dateLong: string; // "Monday, December 8, 2026"
  time: string;
  gcalUrl: string;
  siteUrl: string;
};

export function bookingConfirmation(d: BookingEmailData) {
  const video = d.visit === 'video';
  const where = video ? 'Video consult' : `${esc(CLINIC.street)}<br>${esc(CLINIC.city)}`;
  const rows: Row[] = [
    ['Service', esc(d.service)],
    ['Dentist', esc(d.dentist)],
    ['Date', esc(d.dateLong)],
    ['Time', `${esc(d.time)} <span style="font-weight:400;color:${T.sub}">(Pacific)</span>`],
    ['Typical length', esc(d.serviceLength)],
    ['Where', where],
  ];
  const body = `
${badge('CONFIRMED · ' + esc(d.ref))}
<div style="height:16px"></div>
${h1(`You’re booked, ${esc(d.firstName)}.`)}
${p(`Thanks for choosing New Brighter Smiles. Here are the details of your appointment${d.newPatient ? '. We look forward to meeting you' : ''}.`, `color:${T.sub}`)}
${table(rows)}
<div style="height:14px"></div>
${button(d.gcalUrl, 'Add to Google Calendar')}${video ? '' : button(MAPS, 'Get directions', false)}
${p(`<span style="font-size:13px;color:${T.sub}">Using Apple Calendar or Outlook? Open the attached <strong>appointment.ics</strong> file.</span>`)}
${h2('Before your visit')}
<table role="presentation" cellpadding="0" cellspacing="0" width="100%">
${(video
    ? [
        'A team member will email you a secure video link before your consult.',
        'Find a quiet, well-lit spot and test your camera and microphone.',
        'Have a list of your medications and any recent dental X-rays handy.',
      ]
    : [
        'Please arrive 10 minutes early to check in.',
        'Bring a photo ID and your insurance card' + (d.insurance ? ` (${esc(d.insurance)})` : '') + '.',
        d.newPatient ? 'Bring a list of your current medications and any recent X-rays from a previous dentist.' : 'Let us know if your medications or health history have changed.',
      ]
  ).map((t) => `<tr><td style="width:26px;vertical-align:top;padding:3px 0;"><span style="display:inline-block;width:18px;height:18px;border-radius:9px;background:${T.tint};color:${T.acc};font-size:12px;line-height:18px;text-align:center;font-weight:700;">&#10003;</span></td><td style="padding:2px 0 8px;font-size:15px;">${t}</td></tr>`).join('')}
</table>
${h2('Need to change something?')}
${p(`Rescheduling or cancelling is free up to 24 hours before your visit. Call us on <a href="tel:${CLINIC.phoneHref.replace('tel:', '')}" style="color:${T.acc};font-weight:600">${esc(CLINIC.phone)}</a> or reply to this email and quote <strong>${esc(d.ref)}</strong>.`)}
${p(`In severe pain, swelling or bleeding before then? Call our 24/7 emergency line on <a href="${CLINIC.emergencyHref}" style="color:${T.acc};font-weight:600">${esc(CLINIC.emergency)}</a>.`, `font-size:14px;color:${T.sub}`)}
`;
  const text = `You're booked, ${d.firstName}.

Booking reference: ${d.ref}

${textRows([
    ['Service', d.service],
    ['Dentist', d.dentist],
    ['Date', d.dateLong],
    ['Time', d.time + ' (Pacific)'],
    ['Typical length', d.serviceLength],
    ['Where', video ? 'Video consult (we will email you a link)' : `${CLINIC.street}, ${CLINIC.city}`],
  ])}

Add to Google Calendar: ${d.gcalUrl}
(Apple Calendar / Outlook: open the attached appointment.ics)

Before your visit
${video ? '- We will email you a secure video link before your consult.' : '- Please arrive 10 minutes early.\n- Bring a photo ID and your insurance card.'}

Need to change something? Rescheduling or cancelling is free up to 24 hours before your visit.
Call ${CLINIC.phone} or reply to this email and quote ${d.ref}.
24/7 emergency line: ${CLINIC.emergency}

New Brighter Smiles · ${CLINIC.street}, ${CLINIC.city}`;
  return {
    subject: `Appointment confirmed: ${d.service}, ${d.dateLong} at ${d.time}`,
    html: layout({ preheader: `Your ${d.service} appointment on ${d.dateLong} at ${d.time} is confirmed. Ref ${d.ref}.`, body, siteUrl: d.siteUrl, footerNote: 'You received this email because an appointment was booked with this address on our website.' }),
    text,
  };
}

export function bookingClinicAlert(d: BookingEmailData) {
  const rows: Row[] = [
    ['Reference', `<strong>${esc(d.ref)}</strong>`],
    ['Service', esc(d.service)],
    ['Dentist', esc(d.dentist) + (d.requestedAny ? ` <span style="font-weight:400;color:${T.sub}">(patient chose “first available”)</span>` : '')],
    ['When', `${esc(d.dateLong)}, ${esc(d.time)}`],
    ['Visit type', d.visit === 'video' ? '<strong>Video consult: send the patient a link</strong>' : 'In clinic'],
    ['Patient', `${esc(d.patientName)} · ${d.newPatient ? 'New patient' : 'Returning'}`],
    ['Phone', `<a href="tel:${esc(d.phone.replace(/[^\d+]/g, ''))}" style="color:${T.acc}">${esc(d.phone)}</a>`],
    ['Email', `<a href="mailto:${esc(d.email)}" style="color:${T.acc}">${esc(d.email)}</a>`],
    ['Date of birth', esc(d.dob || 'Not given')],
    ['Insurance', esc(d.insurance || 'No insurance / self-pay')],
    ['Text reminders', d.smsReminders ? 'Yes, wants text reminders' : 'No'],
    ['Notes', d.notes ? nl2br(d.notes) : `<span style="font-weight:400;color:${T.sub}">None</span>`],
  ];
  const body = `
${badge('NEW BOOKING')}
<div style="height:16px"></div>
${h1(`${esc(d.patientName)}, ${esc(d.dateLong)} at ${esc(d.time)}`)}
${p(`Booked online. The patient has been sent a confirmation email. Reply to this email to reach them directly.`, `color:${T.sub}`)}
${table(rows)}
`;
  const text = `New booking ${d.ref}

${textRows([
    ['Service', d.service],
    ['Dentist', d.dentist + (d.requestedAny ? ' (first available)' : '')],
    ['When', `${d.dateLong}, ${d.time}`],
    ['Visit type', d.visit === 'video' ? 'Video consult (send link)' : 'In clinic'],
    ['Patient', `${d.patientName} (${d.newPatient ? 'new' : 'returning'})`],
    ['Phone', d.phone],
    ['Email', d.email],
    ['Date of birth', d.dob || 'Not given'],
    ['Insurance', d.insurance || 'No insurance / self-pay'],
    ['Text reminders', d.smsReminders ? 'Yes' : 'No'],
    ['Notes', d.notes || 'None'],
  ])}`;
  return {
    subject: `New booking ${d.ref}: ${d.patientName}, ${d.service}, ${d.dateLong} ${d.time}`,
    html: layout({ preheader: `${d.patientName} booked ${d.service} for ${d.dateLong} at ${d.time}.`, body, siteUrl: d.siteUrl }),
    text,
  };
}

/* ---------------- Contact form ---------------- */

export type ContactEmailData = { id: string; name: string; firstName: string; email: string; phone: string; subj: string; msg: string; siteUrl: string };

export function contactAcknowledgement(d: ContactEmailData) {
  const body = `
${h1(`Thanks, ${esc(d.firstName)}. We’ve got your message.`)}
${p(`Our front desk replies within one business day, usually sooner. Here’s a copy of what you sent:`, `color:${T.sub}`)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0 22px;"><tr>
  <td style="border-left:4px solid ${T.hi};background:${T.bg};border-radius:0 14px 14px 0;padding:16px 20px;">
    <div style="font-size:13px;color:${T.sub};margin-bottom:6px;">${esc(d.subj)}</div>
    <div style="font-size:15px;">${nl2br(d.msg)}</div>
  </td></tr></table>
${p('Want to book now instead of waiting?')}
${button(d.siteUrl + '/#/book', 'Book an appointment')}${button(d.siteUrl + '/#/specialties', 'Explore specialties', false)}
${p(`For anything urgent, such as severe pain, swelling or a broken tooth, please call our 24/7 emergency line on <a href="${CLINIC.emergencyHref}" style="color:${T.acc};font-weight:600">${esc(CLINIC.emergency)}</a> rather than waiting for a reply.`, `margin-top:12px;font-size:14px;color:${T.sub}`)}
`;
  const text = `Thanks, ${d.firstName}. We've got your message.

Our front desk replies within one business day. A copy of what you sent:

Subject: ${d.subj}
${d.msg}

Book online: ${d.siteUrl}/#/book
Urgent? Call our 24/7 emergency line: ${CLINIC.emergency}

New Brighter Smiles · ${CLINIC.street}, ${CLINIC.city} · ${CLINIC.phone}`;
  return {
    subject: 'We’ve received your message – New Brighter Smiles',
    html: layout({ preheader: 'Thanks for getting in touch. Our front desk replies within one business day.', body, siteUrl: d.siteUrl, footerNote: 'You received this email because this address was used on our website’s contact form.' }),
    text,
  };
}

export function contactClinicAlert(d: ContactEmailData) {
  const body = `
${badge('WEBSITE MESSAGE')}
<div style="height:16px"></div>
${h1(esc(d.subj))}
${p(`From ${esc(d.name)}. Reply to this email to answer them directly.`, `color:${T.sub}`)}
${table([
    ['Name', esc(d.name)],
    ['Email', `<a href="mailto:${esc(d.email)}" style="color:${T.acc}">${esc(d.email)}</a>`],
    ['Phone', d.phone ? esc(d.phone) : `<span style="font-weight:400;color:${T.sub}">Not given</span>`],
    ['Topic', esc(d.subj)],
  ])}
<div style="margin-top:16px;padding:18px 20px;border-radius:14px;border:1px solid #e6e3da;font-size:15px;">${nl2br(d.msg)}</div>
`;
  const text = `Website message (${d.subj})

From: ${d.name} <${d.email}>
Phone: ${d.phone || 'Not given'}

${d.msg}`;
  return {
    subject: `Website message: ${d.subj} – ${d.name}`,
    html: layout({ preheader: `${d.name}: ${d.msg.slice(0, 90)}`, body, siteUrl: d.siteUrl }),
    text,
  };
}
