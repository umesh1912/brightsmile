// Builds an .ics calendar invite (works with Apple Calendar, Outlook and Google).
const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const escText = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

export function icsInvite(o: { uid: string; start: Date; minutes: number; title: string; description: string; location: string; organizerEmail?: string }) {
  const end = new Date(o.start.getTime() + o.minutes * 60000);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//New Brighter Smiles//Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${o.uid}`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(o.start)}`,
    `DTEND:${utc(end)}`,
    `SUMMARY:${escText(o.title)}`,
    `DESCRIPTION:${escText(o.description)}`,
    `LOCATION:${escText(o.location)}`,
    ...(o.organizerEmail ? [`ORGANIZER;CN=New Brighter Smiles:mailto:${o.organizerEmail}`] : []),
    'BEGIN:VALARM',
    'TRIGGER:-PT24H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Dental appointment tomorrow',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n') + '\r\n';
}
