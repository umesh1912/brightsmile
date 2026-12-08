# New Brighter Smiles — website

React 18 + TypeScript + Vite site, built from the Claude Design handoff "Northgate Dental v4" and rebranded as New Brighter Smiles.

Typography: headings in Playfair Display (`--display`), body text in Source Sans 3 (`--body`, the current Google Fonts name for Source Sans Pro). Both are set in `src/styles.css` and loaded in `index.html`.

All headings (h1, h2 and `.heading` titles) share one style taken from the newbrightersmiles.com tagline ("HeadingAlpha"): Playfair Display, weight 600 (semi-bold), line-height 1.25, normal letter-spacing, with h1 at 62px on desktop. It is controlled by the `--h-*` variables at the top of `src/styles.css`.

```bash
npm install
cp .env.example .env   # then fill in your SMTP details (see below)
npm run dev            # website on http://localhost:5173 + API on :8787
npm run build          # typecheck, build the site to dist/ and the server to dist-server/
npm start              # production: one Node process serves the site and the API
npm run email:preview  # writes sample versions of every email to email-previews/
```

## Booking and contact forms (server)

The site has a small Node/Express API in `server/`:

| Endpoint | What it does |
|---|---|
| `POST /api/appointments` | Validates the booking, refuses times that are already taken (and assigns a real dentist for "first available"), saves it, emails the patient a confirmation with an `.ics` calendar invite, and emails the clinic an alert. |
| `GET /api/availability?date=YYYY-MM-DD` | Booked slots for a day, so the calendar greys them out. |
| `GET /api/next-available` | Next open slot for the home page card. |
| `POST /api/contact` | Validates and saves the message, emails it to the clinic (reply goes straight to the sender) and sends the sender an acknowledgement. |

Spam protection: hidden honeypot field plus per-IP rate limits. Every visitor-supplied value is HTML-escaped in emails.

**Emails** are sent over SMTP, so any provider works (GoDaddy/Microsoft 365, Google Workspace, SendGrid, …). Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` and `CLINIC_EMAIL` in `.env`. With no `SMTP_HOST`, emails are written to `data/outbox/` instead of being sent, which is handy for testing. If sending fails, the booking or message is still saved and the visitor is told to expect a call.

Templates live in `server/emails.ts`: patient booking confirmation, clinic booking alert, patient contact acknowledgement, clinic contact message.

**Data** is stored in `data/store.json` (bookings and messages). Back this file up. It's fine for one practice on one server; move to a database if you ever run several server instances.

**Hosting:** this needs a host that runs Node 20+. Static-only hosting (including GoDaddy's website builder or basic shared hosting) cannot run the API.

### Deploying on Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/umesh1912/brightsmile)

> Don't create a **Static Site** for this repo: a static site has no server, so booking and contact forms fail with "We couldn't reach our booking system". It must be a **Web Service**, which the Blueprint creates.

`render.yaml` is a Render Blueprint that sets everything up: build/start commands, health check, a 1 GB persistent disk for `data/`, and the environment variables.

1. Click **Deploy to Render** above (or on render.com: **New → Blueprint**, connect GitHub and pick this repository).
2. Fill in the values Render asks for: `CLINIC_EMAIL`, `MAIL_FROM`, `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` (and `SITE_URL` once you have a custom domain; leave it empty to use the `onrender.com` address).
3. Click **Apply**. Every push to `main` redeploys automatically.
4. Check `https://<your-service>.onrender.com/api/health` shows `"emailMode":"smtp"`, then make a test booking.

It uses the **Starter** (paid) plan on purpose: Render's free plan blocks outgoing SMTP (ports 25/465/587) and can't attach a disk, so emails would fail and bookings would be wiped on every deploy. Use SMTP port **587** or **465**; port 25 is blocked on all Render plans.

**Custom domain:** in the service's **Settings → Custom Domains**, add `newbrightersmiles.com` and `www.newbrightersmiles.com`, then create the DNS records Render shows you at your domain registrar (e.g. GoDaddy DNS). Render issues the HTTPS certificate automatically. Then set `SITE_URL=https://newbrightersmiles.com`.

## Structure
- `src/data.ts` — all content: 10 colour themes, icons, 12 specialties, 4 doctors, facilities, reviews, timeline, image URLs, clinic contact details.
- `src/booking.ts` — booking wizard logic (validation, deep-link prefill, simulated availability, Google Calendar link).
- `src/ui.tsx` — design tokens (CSS variables), layout helpers, `Photo` (with Unsplash credit), buttons, hash router hook.
- `src/components/` — header with specialties mega-menu + mobile menu, footer, theme picker, back-to-top.
- `src/pages/` — Home, Specialties (+ detail), About, Facilities, Team (+ doctor profile), Reviews, Contact, Book.

Routes use the hash, as in the prototype: `#/`, `#/specialties[/<id>]`, `#/about`, `#/team[/<id>]`, `#/facilities`,
`#/reviews`, `#/contact`, `#/book`, `#/book/spec/<id>`, `#/book/doc/<id>`.

Themes switch at runtime by setting CSS custom properties on `<html>`; the choice is remembered in `localStorage`.
Site toggles (top bar, floating "next available" card) are in `CONFIG` in `src/App.tsx`.

## Placeholder content to replace before launch
- The base weekly schedule (`slotOff` in `src/booking.ts`) is a placeholder pattern; replace it with each dentist's real hours. Real bookings are already enforced on top of it.
- Text-message reminders are not sent automatically; the patient's preference is included in the clinic alert.
- Video consults: the clinic sends the video link manually (the alert flags it).
- Doctor photos are Unsplash stock models, not real staff. Doctor languages/years (except Dr. Marsh's 18), the About timeline and values,
  facility amenities/transit notes, "signs you may need it" lists and the rating breakdown are invented.
- Phone numbers use the fictional 555 range, and the San Francisco address, hours, doctors and reviews all come from the prototype. Replace them with New Brighter Smiles' real details (they live in `src/data.ts`, plus a few strings in the pages).
