// Content and theme data, ported from the Claude Design prototype (Northgate Dental v4, rebranded as New Brighter Smiles).

const U = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?fm=jpg&q=80&w=${w}&auto=format&fit=crop`;

export type Theme = { ink: string; acc: string; hi: string; tint: string; bg: string; sub: string };

export const THEMES: Record<string, Theme> = {
  'Teal & Lime': { ink: '#10282B', acc: '#1F5C57', hi: '#D9F26B', tint: '#DDEFE9', bg: '#F4F2EC', sub: '#4E5F60' },
  'Ocean Blue': { ink: '#0B1F3A', acc: '#1D4ED8', hi: '#93C5FD', tint: '#E0EAFF', bg: '#F3F6FB', sub: '#475569' },
  'Fresh Mint': { ink: '#062925', acc: '#0F766E', hi: '#5EEAD4', tint: '#D5F5EF', bg: '#F2FAF8', sub: '#3F5A56' },
  Lavender: { ink: '#1E1B3A', acc: '#5B4BC4', hi: '#C4B5FD', tint: '#ECE8FF', bg: '#F6F4FB', sub: '#55526B' },
  Coral: { ink: '#2A1414', acc: '#C2410C', hi: '#FDBA74', tint: '#FDE8DC', bg: '#FBF5F1', sub: '#6B524A' },
  Forest: { ink: '#13261A', acc: '#2F6B3A', hi: '#BEF264', tint: '#E3F0DF', bg: '#F4F5EE', sub: '#4F5D52' },
  Rose: { ink: '#2B1020', acc: '#BE185D', hi: '#F9A8D4', tint: '#FBE4EF', bg: '#FBF4F7', sub: '#6B4B5C' },
  'Midnight Gold': { ink: '#111827', acc: '#92400E', hi: '#FACC15', tint: '#FEF3C7', bg: '#F7F6F2', sub: '#4B5563' },
  'Plum & Peach': { ink: '#2E1A35', acc: '#7E3A8C', hi: '#FDBA8C', tint: '#F3E6F5', bg: '#FAF5F7', sub: '#5F4E63' },
  'Clinical Cyan': { ink: '#0F2742', acc: '#0E7490', hi: '#67E8F9', tint: '#DFF3F7', bg: '#F5F9FB', sub: '#475B6B' },
};
export const DEFAULT_THEME = 'Teal & Lime';

export const IC = {
  tooth: 'M7 3C5 3 3 4.5 3 8c0 3 1.5 5 2 8 .4 2.5 1 5 2.5 5S9 18 12 18s2.5 3 4.5 3 2.1-2.5 2.5-5c.5-3 2-5 2-8 0-3.5-2-5-4-5s-3 1-5 1-3-1-5-1z',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  braces: 'M7 8h10a4 4 0 010 8H7a4 4 0 010-8zM3 12h18M8 8v8M12 8v8M16 8v8',
  aligner: 'M3 9c0 6 4 11 9 11s9-5 9-11M3 9h18M6 9c0 4.5 2.7 8 6 8s6-3.5 6-8',
  smile: 'M12 3a9 9 0 110 18 9 9 0 010-18zM8.5 14a4 4 0 007 0M9 9.5h.01M15 9.5h.01',
  drop: 'M12 3c3 4 6 7 6 11a6 6 0 01-12 0c0-4 3-7 6-11z',
  pulse: 'M3 12h4l3-7 4 14 3-7h4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 9v6M9 12h6',
  implant: 'M8 3h8l-1 4H9zM9 10h6M9.5 13h5M10 16h4M11 19h2M12 7v14',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',
  sun: 'M12 8a4 4 0 110 8 4 4 0 010-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  building: 'M4 21V5l8-3 8 3v16M9 21v-4h6v4M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01',
  clock: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 7v5l3 2',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z',
  check: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  card: 'M3 6h18v13H3zM3 10h18M7 15h4',
  book: 'M4 4h10a4 4 0 014 4v12H8a4 4 0 01-4-4zM4 16a4 4 0 014-4h10',
  wifi: 'M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5h.01',
  head: 'M4 15v-3a8 8 0 0116 0v3M4 15h3v5H4zM17 15h3v5h-3z',
  tv: 'M3 5h18v12H3zM8 21h8M12 17v4',
  blanket: 'M4 6h16v12H4zM4 10h16M4 14h16',
  access: 'M12 4a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM6 9h12M12 9v5l-3 6M12 14l3 6',
  car: 'M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 13h.01M17 13h.01',
};

export type Spec = {
  id: string; name: string; icon: string; tiny: string; short: string; len: string; over: string;
  inc: string[]; signs: string[]; img: string; imgL: string; credit: string; href: string;
};

type SpecRow = [string, string, keyof typeof IC, string, string, string, string, string[], string[], string, string];

const SPEC_ROWS: SpecRow[] = [
  ['general', 'General Dentistry', 'tooth', 'Checkups, cleanings & fillings', 'Exams, cleanings, fillings and preventive care for the whole family.', '60 min first visit', 'Your general dentist coordinates all of your care at New Brighter Smiles, from routine checkups to referrals within our own building. New patients start with a full exam, digital X-rays and a cleaning.', ['Comprehensive exam & digital X-rays', 'Professional cleaning & polish', 'Tooth-colored fillings', 'Oral cancer screening'], ['More than six months since your last checkup', 'Sensitivity to hot or cold', 'Bleeding when you brush'], '1606811971618-4486d14f3f99', 'Caroline LM'],
  ['cosmetic', 'Cosmetic Dentistry', 'sparkle', 'Veneers, bonding & smile design', 'Porcelain veneers, bonding and digital smile design.', '45 min consult', 'Cosmetic treatment starts with a digital smile design so you can preview results before any work begins. Most plans combine whitening, bonding and porcelain veneers.', ['Digital smile design preview', 'Porcelain veneers', 'Composite bonding', 'Gum contouring'], ['Stained or discolored teeth', 'Chipped or uneven edges', 'Gaps between front teeth'], '1769559893692-c6d0623bf8e4', 'Kamal Hoseinianzade'],
  ['ortho', 'Orthodontics', 'braces', 'Braces for all ages', 'Traditional and ceramic braces for children, teens and adults.', '45 min consult', 'Our board-certified orthodontist treats bite and alignment problems at any age. Treatment plans are built from a 3D scan, with check-ins every 6 to 8 weeks.', ['Metal and ceramic braces', 'Early treatment for children', 'Retainers', '3D bite analysis'], ['Crowded or crooked teeth', 'Overbite, underbite or crossbite', 'Jaw clicking or uneven wear'], '1777446899714-c26de766dffd', 'Harold Hisona'],
  ['invisalign', 'Invisalign', 'aligner', 'Clear aligner therapy', 'Clear aligner therapy planned with 3D intraoral scans.', '30 min scan', 'Invisalign uses a series of clear, removable aligners. We scan your teeth in minutes, show you a simulation of the final result and fit your first trays within two weeks.', ['3D scan & treatment simulation', 'Custom aligner series', 'Attachments & refinements', 'Retainers after treatment'], ['Mild to moderate crowding', 'Small gaps between teeth', 'Teeth shifting after earlier braces'], '1777793636393-a0fec488f3fb', 'Harold Hisona'],
  ['pedo', 'Pediatric Dentistry', 'smile', 'Care for kids & teens', 'Gentle care from the first tooth through adolescence.', '30 min visit', 'Children are seen in our separate pediatric wing by staff trained to keep visits calm and short. We recommend a first visit by age one.', ['First-tooth visits', 'Sealants & fluoride', 'Cavity treatment', 'Sports mouthguards'], ['Your child’s first tooth has appeared', 'White or brown spots on teeth', 'Thumb-sucking past age four'], '1777446523856-e7acffa844a7', 'Harold Hisona'],
  ['perio', 'Periodontics', 'drop', 'Gum health & grafting', 'Gum disease treatment, deep cleaning and gum grafting.', '60 min visit', 'Periodontal care treats the gums and bone that support your teeth. Early gum disease is often reversible with deep cleaning and a maintenance schedule.', ['Periodontal charting', 'Scaling & root planing', 'Gum grafting', 'Periodontal maintenance'], ['Red, swollen or bleeding gums', 'Persistent bad breath', 'Gums pulling away from teeth'], '1698749778813-ad5f2814e50f', 'Katarzyna Zygnerska'],
  ['endo', 'Endodontics', 'pulse', 'Root canal therapy', 'Root canal therapy using surgical microscopes and rotary instruments.', '60–90 min', 'Root canal treatment removes infection from inside the tooth so it can be kept. Most treatments are finished in a single visit under local anesthetic.', ['Root canal therapy', 'Retreatment', 'Cracked tooth diagnosis', 'Apicoectomy'], ['Lingering pain after hot or cold', 'Pain when biting', 'A darkened tooth or swelling nearby'], '1588776814546-1ffcf47267a5', 'Jonathan Borba'],
  ['surgery', 'Oral & Maxillofacial Surgery', 'shield', 'Extractions & wisdom teeth', 'Extractions, wisdom teeth removal and bone grafting.', '45 min consult', 'Oral surgery is performed in our dedicated surgical suites with IV or oral sedation available. A 3D CBCT scan is taken before every procedure.', ['Wisdom teeth removal', 'Simple & surgical extractions', 'Bone & sinus grafting', 'IV sedation'], ['Impacted or painful wisdom teeth', 'A tooth that cannot be repaired', 'Bone loss before an implant'], '1588776814546-daab30f310ce', 'Jonathan Borba'],
  ['implants', 'Dental Implants', 'implant', 'Single to full-arch', 'Single-tooth to full-arch implant restorations, guided by 3D CBCT.', '60 min consult', 'Implants replace missing teeth with a titanium post and a custom crown. Placement and the final crown are both handled in-house, so one team sees you from start to finish.', ['3D-guided implant placement', 'Single-tooth implants', 'Implant bridges', 'Full-arch restorations'], ['One or more missing teeth', 'Loose or uncomfortable dentures', 'A tooth that needs extraction'], '1593022356769-11f762e25ed9', 'Jonathan Borba'],
  ['prostho', 'Prosthodontics', 'crown', 'Crowns, bridges & dentures', 'Crowns, bridges and dentures, with same-day CEREC crowns.', '60–90 min', 'Prosthodontics restores damaged or missing teeth. Our in-house lab designs and mills most crowns while you wait.', ['Same-day crowns', 'Bridges', 'Complete & partial dentures', 'Inlays & onlays'], ['Large old fillings or cracked teeth', 'Missing teeth you want replaced', 'Worn teeth from grinding'], '1771442873038-dda05b6ca447', 'Katarzyna Zygnerska'],
  ['whitening', 'Teeth Whitening', 'sun', 'In-office & take-home', 'In-office whitening in one visit, or custom take-home trays.', '90 min', 'Professional whitening lifts stains several shades more than store-bought kits. We check for sensitivity and existing restorations first.', ['In-office whitening', 'Custom take-home trays', 'Sensitivity care', 'Touch-up gel'], ['Coffee, tea or wine stains', 'Yellowing with age', 'An upcoming event'], '1564420228450-d9a5bc8d6565', 'Candid'],
  ['emergency', 'Emergency Dental Care', 'bolt', 'Same-day, 24/7 line', 'Same-day visits for pain, swelling, trauma and broken teeth.', 'Same day', 'If you are in pain or have broken a tooth, call our emergency line. We hold open appointments every day and can usually see you within hours.', ['Toothache & swelling', 'Broken or knocked-out teeth', 'Lost fillings & crowns', 'After-hours phone line'], ['Severe toothache or swelling', 'A knocked-out or broken tooth', 'Bleeding that won’t stop'], '1598256989800-fe5f95da9787', 'Atikah Akhtar'],
];

export const SPECS: Spec[] = SPEC_ROWS.map(([id, name, ic, tiny, short, len, over, inc, signs, p, a]) => ({
  id, name, icon: IC[ic], tiny, short, len, over, inc, signs,
  img: U(p, 700), imgL: U(p, 1400), credit: `Photo by ${a} on Unsplash`, href: '#/specialties/' + id,
}));

export const specById = (id: string | null) => SPECS.find((s) => s.id === id);

export type Doc = {
  id: string; name: string; short: string; role: string; years: number; lang: string; days: string;
  bio: string; edu: string[]; specs: string[]; img: string; credit: string;
  href: string; book: string; bookLabel: string; reverse: boolean; specList: Spec[];
};

export const DOCS: Doc[] = [
  { id: 'marsh', name: 'Dr. Elena Marsh, DDS', short: 'Dr. Marsh', role: 'Founder · General & Cosmetic', years: 18, lang: 'English, Spanish', days: 'Mon – Fri', bio: 'Dr. Marsh founded New Brighter Smiles in 2009. She leads general and cosmetic care and coordinates treatment plans across the specialist team.', edu: ['DDS, UCSF School of Dentistry', 'Member, American Academy of Cosmetic Dentistry'], specs: ['general', 'cosmetic', 'pedo', 'whitening', 'emergency', 'prostho'], img: U('1594824476967-48c8b964273f', 900), credit: 'Photo by Ocho Artex Media on Unsplash' },
  { id: 'chen', name: 'Dr. Marcus Chen, DMD, MS', short: 'Dr. Chen', role: 'Orthodontics & Invisalign', years: 12, lang: 'English, Mandarin', days: 'Tue – Sat', bio: 'Dr. Chen treats children, teens and adults with braces and clear aligners. He plans every case from a 3D scan and shows patients a simulation before treatment begins.', edu: ['DMD, Harvard School of Dental Medicine', 'Board-certified, American Board of Orthodontics'], specs: ['ortho', 'invisalign', 'pedo'], img: U('1612349317150-e413f6a5b16d', 900), credit: 'Photo by Usman Yousaf on Unsplash' },
  { id: 'raman', name: 'Dr. Priya Raman, DDS, MS', short: 'Dr. Raman', role: 'Periodontics & Implants', years: 14, lang: 'English, Tamil, Hindi', days: 'Mon – Thu', bio: 'Dr. Raman treats gum disease and places and restores dental implants, with a particular focus on bone grafting and full-arch cases.', edu: ['DDS & MS, University of Michigan', 'Diplomate, American Board of Periodontology'], specs: ['perio', 'implants', 'prostho', 'general'], img: U('1659353888906-adb3e0041693', 900), credit: 'Photo by Fotos on Unsplash' },
  { id: 'okafor', name: 'Dr. James Okafor, DDS, MD', short: 'Dr. Okafor', role: 'Oral Surgery & Endodontics', years: 15, lang: 'English, Yoruba', days: 'Mon, Wed – Sat', bio: 'Dr. Okafor is trained in both dentistry and medicine. He performs extractions, wisdom teeth removal, bone grafting and root canal therapy, with IV sedation when needed.', edu: ['DDS & MD, Columbia University', 'Board-certified oral & maxillofacial surgeon'], specs: ['surgery', 'endo', 'implants', 'emergency'], img: U('1622253692010-333f2da6031d', 900), credit: 'Photo by Bruno Rodrigues on Unsplash' },
].map((d, i) => ({
  ...d,
  href: '#/team/' + d.id,
  book: '#/book/doc/' + d.id,
  bookLabel: 'Book with ' + d.short,
  reverse: i % 2 === 1,
  specList: d.specs.map((id) => specById(id)!),
}));

export const docById = (id: string | null) => DOCS.find((d) => d.id === id);

export const FAC = (
  [
    ['1588776814546-1ffcf47267a5', 'Jonathan Borba', '3D CBCT & Digital X-ray', 'Low-dose imaging for implant planning, root canals and airway assessment.', ['Low-dose 3D and 2D imaging', 'Implant and nerve mapping', 'Scans reviewed with you on screen']],
    ['1629909613654-28e377c37b09', 'Benyamin Bohlouli', 'Surgical Suites & Sedation', 'Two dedicated surgical rooms with IV and oral sedation, monitored by certified staff.', ['IV and oral sedation', 'Continuous vital-sign monitoring', 'Private recovery area']],
    ['1777446899714-c26de766dffd', 'Harold Hisona', 'In-house Dental Lab', 'Crowns and onlays designed and milled on-site in a single visit.', ['Same-day crowns and onlays', 'Digital impressions, no putty', 'Shade-matched on site']],
    ['1616391182219-e080b4d1043a', 'Sam Moghadam', 'Private Treatment Rooms', 'Fourteen enclosed operatories with ceiling-mounted screens and noise-cancelling headphones.', ['Enclosed, private rooms', 'Ceiling-mounted screens', 'Noise-cancelling headphones']],
    ['1606811856475-5e6fcdc6e509', 'Caroline LM', 'Central Sterilization', 'Hospital-grade autoclaves with logged, CDC-compliant instrument tracking.', ['Hospital-grade autoclaves', 'Logged instrument tracking', 'CDC-compliant protocols']],
    ['1704455306251-b4634215d98f', 'Kari Bjorn Photography', 'Pediatric Wing', 'A separate, quieter area with child-sized chairs and a family waiting room.', ['Child-sized chairs', 'Separate family waiting room', 'Quieter, calmer space']],
  ] as [string, string, string, string, string[]][]
).map(([p, a, name, desc, feats], i) => ({
  img: U(p, 1200), credit: `Photo by ${a} on Unsplash`, name, desc, feats,
  num: String(i + 1).padStart(2, '0'), reverse: i % 2 === 1,
}));

export const TESTI = [
  { q: 'I had two implants and a bone graft done here without ever being sent to another office. Dr. Raman explained every step and the recovery was easier than I expected.', n: 'Daniel R.', d: 'Dental implant patient', tag: 'Implants' },
  { q: 'My son used to dread the dentist. The pediatric team is patient and gentle, and now he actually asks when his next cleaning is.', n: 'Maria L.', d: 'Parent, pediatric patient', tag: 'Pediatric' },
  { q: 'Cracked a molar on a Saturday morning and was seen within two hours. Same-day crown, no temporary. Remarkable.', n: 'Kevin T.', d: 'Emergency care patient', tag: 'Emergency' },
  { q: 'Dr. Chen finished my Invisalign treatment two months ahead of schedule. The check-ins were quick and always on time.', n: 'Aisha K.', d: 'Invisalign patient', tag: 'Invisalign' },
  { q: 'Clear pricing, they handled my insurance paperwork, and the front desk remembered my name. That is rare.', n: 'Robert M.', d: 'Patient since 2014', tag: 'General' },
].map((t) => ({ ...t, i: t.n[0] }));

export const RATING_BARS = [['5', '92%'], ['4', '6%'], ['3', '1%'], ['2', '0%'], ['1', '1%']];

export const FAQS: [string, string][] = [
  ['Is this covered by my insurance?', 'We are in-network with most PPO plans, including Delta Dental, Cigna, MetLife and Aetna. We check your benefits before treatment and give you a written estimate.'],
  ['Do I need a referral?', 'No. All of our specialists work in the same building, so you can book directly or your general dentist here will coordinate it for you.'],
  ['How soon can I be seen?', 'Most new patients are seen within a week. Emergency appointments are held open every day.'],
];

const nTD = (rows: string[][]) => rows.map(([n, t, d]) => ({ n, t, d }));
const iTD = (rows: [string, string, string][]) => rows.map(([icon, t, d]) => ({ icon, t, d }));

export const PROCESS = nTD([
  ['01', 'Book online', 'Pick a time that suits you. We confirm by text and email.'],
  ['02', 'Exam & imaging', 'Your dentist examines you and takes any X-rays or scans needed.'],
  ['03', 'Your plan', 'You get a written plan with costs and an insurance estimate.'],
  ['04', 'Treatment & follow-up', 'Treatment happens here, with follow-ups booked before you leave.'],
]);
export const WHYS = iTD([
  [IC.building, 'One building', 'Specialists, imaging and lab on a single floor.'],
  [IC.crown, 'Same-day crowns', 'Designed and milled while you wait.'],
  [IC.heart, 'Sedation available', 'IV and oral sedation for anxious patients.'],
  [IC.clock, 'Saturday hours', 'Open 9 AM – 2 PM, plus a 24/7 emergency line.'],
]);
export const VALUES = iTD([
  [IC.building, 'One team, one plan', 'Every specialist works from the same records, so nothing is lost between referrals.'],
  [IC.card, 'Clear costs up front', 'You get a written estimate with insurance applied before treatment starts.'],
  [IC.heart, 'Comfort first', 'Sedation options, private rooms and short wait times.'],
  [IC.book, 'Evidence-based care', 'We recommend treatment only when the clinical evidence supports it.'],
]);
export const TIMELINE = [
  ['2009', 'Opened on Sutter Street with general and cosmetic care.'],
  ['2012', 'Orthodontics and Invisalign join the practice.'],
  ['2015', 'Two surgical suites added for oral surgery and implants.'],
  ['2018', 'In-house lab opens for same-day crowns.'],
  ['2021', 'Pediatric wing opens.'],
  ['2024', '3D CBCT imaging installed.'],
].map(([y, d]) => ({ y, d }));
export const STERIL = nTD([
  ['01', 'Pre-clean', 'Instruments are scrubbed and ultrasonically cleaned.'],
  ['02', 'Package', 'Each set is sealed in a dated, tracked pouch.'],
  ['03', 'Sterilize', 'Hospital-grade autoclaves run validated cycles.'],
  ['04', 'Log & store', 'Every cycle is logged before instruments reach a room.'],
]);
export const AMEN = [
  [IC.head, 'Noise-cancelling headphones'], [IC.tv, 'Ceiling-mounted screens'], [IC.blanket, 'Warm blankets'],
  [IC.wifi, 'Free Wi-Fi'], [IC.access, 'Step-free access'], [IC.car, 'Nearby garages'],
].map(([icon, t]) => ({ icon, t }));
export const GALLERY = [
  ['1489278353717-f64c6ee8a4d2', 'Cosmetic dentistry', 'cosmetic', 'Lesly Juarez'],
  ['1777793636393-a0fec488f3fb', 'Invisalign', 'invisalign', 'Harold Hisona'],
  ['1593022356769-11f762e25ed9', 'Dental implants', 'implants', 'Jonathan Borba'],
  ['1564420228450-d9a5bc8d6565', 'Teeth whitening', 'whitening', 'Candid'],
].map(([p, t, id, a]) => ({ img: U(p, 800), t, href: '#/specialties/' + id, credit: `Photo by ${a} on Unsplash` }));

export const NAV_REST = [['about', 'About'], ['team', 'Team'], ['facilities', 'Facilities'], ['contact', 'Contact']];

export const IMG = {
  hero: { src: U('1777331903190-341a3dd0441b', 1600), credit: 'Photo by Harold Hisona on Unsplash' },
  why1: { src: U('1606811971618-4486d14f3f99', 900), credit: 'Photo by Caroline LM on Unsplash' },
  why2: { src: U('1489278353717-f64c6ee8a4d2', 900), credit: 'Photo by Lesly Juarez on Unsplash' },
  mega: { src: U('1598256989800-fe5f95da9787', 700), credit: 'Photo by Atikah Akhtar on Unsplash' },
  aboutWide: { src: U('1629909613654-28e377c37b09', 2000), credit: 'Photo by Benyamin Bohlouli on Unsplash' },
  about1: { src: U('1762625570087-6d98fca29531', 1000), credit: 'Photo by Amy Vosters on Unsplash' },
  about2: { src: U('1598256989800-fe5f95da9787', 800), credit: 'Photo by Atikah Akhtar on Unsplash' },
  about3: { src: U('1588776814546-daab30f310ce', 800), credit: 'Photo by Jonathan Borba on Unsplash' },
  teamSupport: { src: U('1606811841689-23dfddce3e95', 1000), credit: 'Photo by Caroline LM on Unsplash' },
};

export const CLINIC = {
  phone: '(415) 555-0142',
  phoneHref: 'tel:4155550142',
  emergency: '(415) 555-0199',
  emergencyHref: 'tel:4155550199',
  email: 'hello@newbrightersmiles.com',
  street: '450 Sutter St, Suite 1200',
  city: 'San Francisco, CA 94108',
};
