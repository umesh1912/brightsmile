# New Brighter Smiles — website

React 18 + TypeScript + Vite site, built from the Claude Design handoff "Northgate Dental v4" and rebranded as New Brighter Smiles.

Typography: headings in Playfair Display (`--display`), body text in Source Sans 3 (`--body`, the current Google Fonts name for Source Sans Pro). Both are set in `src/styles.css` and loaded in `index.html`.

All headings (h1, h2 and `.heading` titles) share one style taken from the newbrightersmiles.com tagline ("HeadingAlpha"): Playfair Display, weight 600 (semi-bold), line-height 1.25, normal letter-spacing, with h1 at 62px on desktop. It is controlled by the `--h-*` variables at the top of `src/styles.css`.

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck + production build to dist/ (static, relative paths)
```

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
- Booking availability is simulated and confirmations are not sent anywhere — wire `next()` in `pages/Book.tsx` to a scheduling backend.
- The contact form does not submit anywhere — see the TODO in `pages/Contact.tsx`.
- Doctor photos are Unsplash stock models, not real staff. Doctor languages/years (except Dr. Marsh's 18), the About timeline and values,
  facility amenities/transit notes, "signs you may need it" lists and the rating breakdown are invented.
- Phone numbers use the fictional 555 range, and the San Francisco address, hours, doctors and reviews all come from the prototype. Replace them with New Brighter Smiles' real details (they live in `src/data.ts`, plus a few strings in the pages).
