// Booking rules shared by the browser and the API server, so both agree on what can be booked.
// The base weekly schedule (slotOff) is still a deterministic placeholder; replace it with the
// practice's real chair schedule. Booked slots come from the server's store.
import { DOCS, SPECS } from './data';
import type { Route } from './ui';

export const MORN = ['8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'];
export const AFT = ['1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'];
export const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const BOOKING_WINDOW_DAYS = 75;

const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const okEmail = (e: string) => /^\S+@\S+\.\S+$/.test(e);
export const pad = (n: number) => String(n).padStart(2, '0');
export const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromKey = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export const longOf = (k: string) => { const d = fromKey(k); return `${WD[d.getDay()]}, ${MO[d.getMonth()].slice(0, 3)} ${d.getDate()}`; };
export const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

export const slotOff = (key: string, doc: string | null, t: string, i: number) => {
  const d = fromKey(key);
  if (d.getDay() === 6 && AFT.includes(t) && i > 1) return true; // Saturdays close at 2 PM
  return (hash(key + (doc || '')) + i * 7) % 5 === 0;
};

/** Slots already booked, keyed `${date}|${time}|${doctorId}` (filled from the server). */
export type Taken = Set<string>;
export const takenKey = (date: string, time: string, doc: string) => `${date}|${time}|${doc}`;

/** Dentists who can take a slot: the chosen one, or for "any" every qualified dentist, minus base-schedule gaps and existing bookings. */
export const freeDoctors = (date: string, doc: string | null, spec: string | null, t: string, i: number, taken: Taken = new Set()) => {
  const pool = doc && doc !== 'any' ? DOCS.filter((d) => d.id === doc) : DOCS.filter((d) => !spec || d.specs.includes(spec));
  return pool.filter((d) => !slotOff(date, d.id, t, i) && !taken.has(takenKey(date, t, d.id))).map((d) => d.id);
};
export const slotOpen = (date: string, doc: string | null, spec: string | null, t: string, i: number, taken?: Taken) =>
  freeDoctors(date, doc, spec, t, i, taken).length > 0;

/** True when the date can be booked at all: after today, not Sunday, inside the booking window. */
export const dateBookable = (key: string, now = today()) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const d = fromKey(key);
  if (keyOf(d) !== key) return false;
  const max = new Date(now); max.setDate(max.getDate() + BOOKING_WINDOW_DAYS);
  return d > now && d.getDay() !== 0 && d <= max;
};

export const nextAvail = (doc: string, spec: string | null = null, taken?: Taken) => {
  const d = today();
  for (let n = 0; n < 30; n++) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    const k = keyOf(d);
    for (const [list] of [[MORN], [AFT]]) {
      for (let i = 0; i < list.length; i++) if (slotOpen(k, doc, spec, list[i], i, taken)) return `${longOf(k)} · ${list[i]}`;
    }
  }
  return '';
};

export const fullOf = (k: string) => fromKey(k).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

/** Appointment length in minutes, from a specialty's "60 min" / "60–90 min" label (defaults to 60). */
export const durationMin = (len: string) => { const m = /(\d+)/.exec(len); return m ? Number(m[1]) : 60; };

/** Start of an appointment as a Date in the runtime's local zone (the server runs in the clinic's zone). */
export const startOf = (date: string, time: string) => {
  const [hm, ap] = time.split(' ');
  let [h, m] = hm.split(':').map(Number);
  if (ap === 'PM' && h !== 12) h += 12;
  if (ap === 'AM' && h === 12) h = 0;
  const d = fromKey(date); d.setHours(h, m, 0, 0);
  return d;
};

export type Patient = { name: string; phone: string; email: string; dob: string; ins: string; notes: string; newPt: boolean; sms: boolean };
export type Booking = {
  step: number; spec: string | null; doc: string | null; visit: 'office' | 'video'; mOff: number;
  date: string | null; time: string | null; err: string; done: boolean; ref: string; f: Patient;
  /** Set from the server's reply after booking. */
  assignedDoc?: string; emailSent?: boolean; submitting?: boolean; website?: string;
};

export const blankBooking = (): Booking => ({
  step: 0, spec: null, doc: null, visit: 'office', mOff: 0, date: null, time: null, err: '', done: false, ref: '',
  f: { name: '', phone: '', email: '', dob: '', ins: '', notes: '', newPt: true, sms: true },
});

/** Deep links: #/book/spec/<id> jumps to step 2 with the service chosen; #/book/doc/<id> preselects the dentist. */
export const prefill = (b: Booking, r: Route): Booking => {
  if (r.page !== 'book') return b;
  if (r.id === 'spec' && SPECS.some((s) => s.id === r.arg)) return { ...b, spec: r.arg, step: 1 };
  if (r.id === 'doc' && DOCS.some((d) => d.id === r.arg)) return { ...b, doc: r.arg, step: 0 };
  return b;
};

export const validate = (b: Booking) => {
  const f = b.f;
  if (b.step === 0 && !b.spec) return 'Choose a service to continue.';
  if (b.step === 1 && !b.doc) return 'Choose a dentist, or pick “First available”.';
  if (b.step === 2 && !(b.date && b.time)) return 'Pick a date and an available time.';
  if (b.step === 3) {
    if (!f.name.trim()) return 'Please enter your full name.';
    if (f.phone.replace(/\D/g, '').length < 7) return 'Please enter a valid phone number.';
    if (!okEmail(f.email)) return 'Please enter a valid email address.';
  }
  return '';
};

export const CLINIC_TZ = 'America/Los_Angeles';

/** Google Calendar "add event" link. Times are given in the clinic's time zone. */
export const googleCalUrl = (date: string | null, time: string | null, minutes: number, title: string, location: string) => {
  if (!date || !time) return '#';
  const st = startOf(date, time);
  const en = new Date(st.getTime() + minutes * 60000);
  const f = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) +
    `&dates=${f(st)}/${f(en)}&ctz=${encodeURIComponent(CLINIC_TZ)}&location=` + encodeURIComponent(location);
};
