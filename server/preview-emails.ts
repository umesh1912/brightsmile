// npm run email:preview  ->  writes sample versions of every email to email-previews/
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { bookingClinicAlert, bookingConfirmation, contactAcknowledgement, contactClinicAlert, type BookingEmailData } from './emails';
import { googleCalUrl } from '../src/booking';

const out = join(process.cwd(), 'email-previews');
mkdirSync(out, { recursive: true });
const siteUrl = 'https://newbrightersmiles.com';

const booking: BookingEmailData = {
  ref: 'NBS-4F2A9C', firstName: 'Jane', patientName: 'Jane Doe', email: 'jane@example.com', phone: '(415) 555-0100',
  dob: '1990-04-12', insurance: 'Delta Dental', notes: 'Sensitive lower left molar for about two weeks.\nPrefers morning appointments.',
  newPatient: true, smsReminders: true, service: 'Dental Implants', serviceLength: '60 min consult',
  dentist: 'Dr. Priya Raman, DDS, MS', requestedAny: false, visit: 'office',
  dateLong: 'Tuesday, December 15, 2026', time: '9:30 AM',
  gcalUrl: googleCalUrl('2026-12-15', '9:30 AM', 60, 'Dental Implants – New Brighter Smiles', '450 Sutter St, Suite 1200, San Francisco, CA 94108'),
  siteUrl,
};
const contact = {
  id: 'MSG-1A2B3C4D', name: 'Jane Doe', firstName: 'Jane', email: 'jane@example.com', phone: '(415) 555-0100',
  subj: 'Insurance & billing', msg: 'Hi, do you accept Delta Dental PPO for implant consultations?\nThanks!', siteUrl,
};

const files: [string, { subject: string; html: string; text: string }][] = [
  ['1-patient-booking-confirmation', bookingConfirmation(booking)],
  ['2-clinic-new-booking-alert', bookingClinicAlert(booking)],
  ['3-patient-contact-acknowledgement', contactAcknowledgement(contact)],
  ['4-clinic-contact-message', contactClinicAlert(contact)],
];
for (const [name, m] of files) {
  writeFileSync(join(out, name + '.html'), m.html);
  writeFileSync(join(out, name + '.txt'), `Subject: ${m.subject}\n\n${m.text}`);
  console.log(`${name}.html  —  "${m.subject}"`);
}
