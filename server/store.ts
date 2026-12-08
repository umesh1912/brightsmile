import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { config } from './config';
import type { Patient } from '../src/booking';

export type BookingRecord = {
  ref: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
  spec: string;
  doc: string; // dentist actually assigned
  requestedDoc: string; // what the patient picked ('any' or a dentist id)
  visit: 'office' | 'video';
  date: string; // YYYY-MM-DD, clinic time
  time: string; // "9:30 AM"
  patient: Patient;
  emailSent: boolean;
};

export type MessageRecord = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  subj: string;
  msg: string;
  emailSent: boolean;
};

type Db = { bookings: BookingRecord[]; messages: MessageRecord[] };

// A single JSON file is plenty for one practice. Writes are atomic (temp file + rename), and the server
// is a single process, so check-then-book cannot race. Swap for a database if you run several instances.
mkdirSync(config.dataDir, { recursive: true });
const file = join(config.dataDir, 'store.json');
const db: Db = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { bookings: [], messages: [] };

const save = () => {
  const tmp = file + '.tmp';
  writeFileSync(tmp, JSON.stringify(db, null, 2));
  renameSync(tmp, file);
};

export const store = {
  takenOn: (date: string) => db.bookings.filter((b) => b.status === 'confirmed' && b.date === date),
  takenFrom: (fromDate: string) => db.bookings.filter((b) => b.status === 'confirmed' && b.date >= fromDate),
  hasRef: (ref: string) => db.bookings.some((b) => b.ref === ref),
  addBooking: (b: BookingRecord) => { db.bookings.push(b); save(); },
  addMessage: (m: MessageRecord) => { db.messages.push(m); save(); },
  update: <T extends { emailSent: boolean }>(rec: T, patch: Partial<T>) => { Object.assign(rec, patch); save(); },
};
