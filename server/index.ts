import { config, previewMode } from './config'; // must be first: loads .env and sets the clinic time zone
import { existsSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { join, resolve } from 'node:path';
import express, { NextFunction, Request, Response } from 'express';
import { CLINIC, DOCS, SPECS, docById, specById } from '../src/data';
import {
  AFT, MORN, dateBookable, durationMin, freeDoctors, fullOf, googleCalUrl, keyOf, longOf, nextAvail, okEmail,
  startOf, takenKey, today,
} from '../src/booking';
import { store, type BookingRecord } from './store';
import { send, verifyMailer } from './mailer';
import { bookingClinicAlert, bookingConfirmation, contactAcknowledgement, contactClinicAlert, type BookingEmailData } from './emails';
import { icsInvite } from './ics';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));

/* ---------- helpers ---------- */

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const fail = (res: Response, status: number, error: string, extra: object = {}) => res.status(status).json({ ok: false, error, ...extra });

// Small in-memory rate limiter: N requests per window per IP and route.
const hits = new Map<string, number[]>();
const limit = (max: number, windowMs: number) => (req: Request, res: Response, next: NextFunction) => {
  const key = req.path + '|' + req.ip;
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length >= max) return fail(res, 429, 'Too many requests. Please wait a few minutes and try again, or call us.');
  list.push(now);
  hits.set(key, list);
  next();
};

const takenSet = (bookings: BookingRecord[]) => new Set(bookings.map((b) => takenKey(b.date, b.time, b.doc)));
const slotIndex = (time: string) => {
  const m = MORN.indexOf(time);
  if (m >= 0) return m;
  return AFT.indexOf(time);
};
const newRef = () => {
  let ref;
  do ref = 'NBS-' + randomBytes(4).toString('hex').slice(0, 6).toUpperCase();
  while (store.hasRef(ref));
  return ref;
};

/* ---------- routes ---------- */

app.get('/api/health', (_req, res) => res.json({
  ok: true,
  emailMode: previewMode ? 'preview' : 'smtp', // 'preview' = emails are NOT being sent (SMTP_HOST missing)
  clinicEmailSet: !!config.clinicEmail,
  mailFromSet: !!config.mailFrom,
}));

/** Booked slots on one date, so the calendar can grey them out. */
app.get('/api/availability', (req, res) => {
  const date = str(req.query.date, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail(res, 400, 'Invalid date.');
  res.json({ ok: true, date, taken: store.takenOn(date).map((b) => ({ time: b.time, doc: b.doc })) });
});

/** Next open slot for the home page card, taking real bookings into account. */
app.get('/api/next-available', (req, res) => {
  const doc = str(req.query.doc, 20) || 'any';
  res.json({ ok: true, next: nextAvail(doc, null, takenSet(store.takenFrom(keyOf(today())))) });
});

app.post('/api/appointments', limit(8, 10 * 60_000), async (req, res) => {
  const b = req.body ?? {};
  if (str(b.website, 200)) return res.json({ ok: true, ref: 'NBS-000000', doc: '', emailSent: true }); // honeypot: bots fill hidden fields

  const spec = specById(str(b.spec, 30));
  const requestedDoc = str(b.doc, 30);
  const visit = b.visit === 'video' ? 'video' : 'office';
  const date = str(b.date, 10);
  const time = str(b.time, 10);
  const f = b.f ?? {};
  const patient = {
    name: str(f.name, 120),
    phone: str(f.phone, 40),
    email: str(f.email, 160),
    dob: str(f.dob, 10),
    ins: str(f.ins, 40),
    notes: str(f.notes, 2000),
    newPt: f.newPt !== false,
    sms: f.sms === true,
  };

  if (!spec) return fail(res, 400, 'Please choose a service.');
  if (requestedDoc !== 'any') {
    const d = docById(requestedDoc);
    if (!d) return fail(res, 400, 'Please choose a dentist.');
    if (!d.specs.includes(spec.id)) return fail(res, 400, `${d.name} does not provide ${spec.name}. Please choose another dentist.`);
  }
  if (!dateBookable(date)) return fail(res, 400, 'That date can’t be booked. Please pick another day.');
  const i = slotIndex(time);
  if (i < 0) return fail(res, 400, 'Please pick an available time.');
  if (!patient.name) return fail(res, 400, 'Please enter your full name.');
  if (patient.phone.replace(/\D/g, '').length < 7) return fail(res, 400, 'Please enter a valid phone number.');
  if (!okEmail(patient.email)) return fail(res, 400, 'Please enter a valid email address.');
  if (patient.dob && !/^\d{4}-\d{2}-\d{2}$/.test(patient.dob)) patient.dob = '';
  if (patient.ins && !['Delta Dental', 'Cigna', 'MetLife', 'Aetna', 'Other PPO'].includes(patient.ins)) patient.ins = 'Other PPO';

  // Check-and-book happens synchronously, so two people can never get the same slot.
  const free = freeDoctors(date, requestedDoc, spec.id, time, i, takenSet(store.takenOn(date)));
  if (!free.length) return fail(res, 409, 'Sorry, that time was just taken. Please pick another time.', { code: 'SLOT_TAKEN' });
  const doc = docById(free[0])!;

  const rec: BookingRecord = {
    ref: newRef(), createdAt: new Date().toISOString(), status: 'confirmed',
    spec: spec.id, doc: doc.id, requestedDoc, visit, date, time, patient, emailSent: false,
  };
  store.addBooking(rec);

  const minutes = durationMin(spec.len);
  const location = visit === 'video' ? 'Video consult (link to follow by email)' : `New Brighter Smiles, ${CLINIC.street}, ${CLINIC.city}`;
  const data: BookingEmailData = {
    ref: rec.ref, firstName: patient.name.split(/\s+/)[0], patientName: patient.name, email: patient.email, phone: patient.phone,
    dob: patient.dob, insurance: patient.ins, notes: patient.notes, newPatient: patient.newPt, smsReminders: patient.sms,
    service: spec.name, serviceLength: spec.len, dentist: doc.name, requestedAny: requestedDoc === 'any', visit,
    dateLong: fullOf(date), time,
    gcalUrl: googleCalUrl(date, time, minutes, `${spec.name} – New Brighter Smiles`, location),
    siteUrl: config.siteUrl,
  };
  const ics = icsInvite({
    uid: `${rec.ref}@newbrightersmiles.com`, start: startOf(date, time), minutes,
    title: `${spec.name} – New Brighter Smiles`,
    description: `Booking ${rec.ref} with ${doc.name}. To reschedule call ${CLINIC.phone}.`,
    location, organizerEmail: CLINIC.email,
  });

  const patientMail = bookingConfirmation(data);
  const clinicMail = bookingClinicAlert(data);
  const [emailSent] = await Promise.all([
    send({ to: patient.email, replyTo: config.clinicEmail || CLINIC.email, ...patientMail, attachments: [{ filename: 'appointment.ics', content: ics, contentType: 'text/calendar; charset=utf-8; method=PUBLISH' }] }),
    config.clinicEmail || previewMode ? send({ to: config.clinicEmail || '(clinic inbox)', replyTo: patient.email, ...clinicMail }) : Promise.resolve(false),
  ]);
  store.update(rec, { emailSent });

  res.json({ ok: true, ref: rec.ref, doc: doc.name, date: longOf(date), time, emailSent });
});

app.post('/api/contact', limit(5, 10 * 60_000), async (req, res) => {
  const b = req.body ?? {};
  if (str(b.website, 200)) return res.json({ ok: true, emailSent: true });
  const m = {
    name: str(b.name, 120), phone: str(b.phone, 40), email: str(b.email, 160),
    subj: str(b.subj, 60) || 'General question', msg: str(b.msg, 4000),
  };
  if (!m.name) return fail(res, 400, 'Please enter your name.');
  if (!okEmail(m.email)) return fail(res, 400, 'Please enter a valid email address.');
  if (!m.msg) return fail(res, 400, 'Please enter a message.');
  if (!['General question', 'Insurance & billing', 'Treatment question', 'Records request'].includes(m.subj)) m.subj = 'General question';

  const rec = { id: 'MSG-' + randomBytes(4).toString('hex').toUpperCase(), createdAt: new Date().toISOString(), ...m, emailSent: false };
  store.addMessage(rec);

  const data = { ...m, id: rec.id, firstName: m.name.split(/\s+/)[0], siteUrl: config.siteUrl };
  const [toClinic] = await Promise.all([
    config.clinicEmail || previewMode ? send({ to: config.clinicEmail || '(clinic inbox)', replyTo: m.email, ...contactClinicAlert(data) }) : Promise.resolve(false),
    send({ to: m.email, replyTo: config.clinicEmail || CLINIC.email, ...contactAcknowledgement(data) }),
  ]);
  store.update(rec, { emailSent: toClinic });

  // The message is saved either way; tell the visitor honestly if it could not be forwarded.
  res.json({ ok: true, emailSent: toClinic });
});

app.use('/api', (_req, res) => fail(res, 404, 'Not found.'));

/* ---------- static site (production) ---------- */

const dist = resolve(process.cwd(), 'dist');
if (existsSync(dist)) {
  app.use(express.static(dist, { index: 'index.html', maxAge: '1h' }));
  app.get('*', (_req, res) => res.sendFile(join(dist, 'index.html')));
}

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  fail(res, 400, 'Something went wrong with that request. Please try again or call us.');
});

app.listen(config.port, () => {
  console.log(`New Brighter Smiles API on http://localhost:${config.port}  (${SPECS.length} specialties, ${DOCS.length} dentists, TZ ${process.env.TZ})`);
  void verifyMailer();
});
