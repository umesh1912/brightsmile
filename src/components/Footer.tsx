import { CSSProperties, useEffect, useState } from 'react';
import { CLINIC, SPECS, THEMES } from '../data';
import { HI, INK, Icon, P } from '../ui';
import { Logo } from './Header';

const colHead: CSSProperties = { fontSize: 12, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', opacity: 0.6 };
const colStyle: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 };
const w: CSSProperties = { color: '#fff' };

export default function Footer() {
  return (
    <footer style={{ background: INK, color: '#fff' }}>
      <div style={{ borderBottom: '1px solid rgba(255,255,255,.12)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(48px,6vw,80px) 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 620 }}>
            <span style={{ fontSize: 'clamp(27.2px,3.7vw,47.6px)', fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em', lineHeight: 1.02 }}>Ready for your <span style={{ color: HI }}>next visit?</span></span>
            <span style={{ fontSize: 16, opacity: 0.75 }}>New patients welcome. Most PPO plans accepted.</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#/book" style={{ display: 'inline-flex', alignItems: 'center', height: 58, padding: '0 30px', borderRadius: 999, background: HI, color: INK, fontWeight: 600, fontSize: 16 }}>Book Appointment</a>
            <a href={CLINIC.phoneHref} className="h-glass" style={{ display: 'inline-flex', alignItems: 'center', height: 58, padding: '0 28px', borderRadius: 999, border: '1px solid rgba(255,255,255,.3)', color: '#fff', fontWeight: 500, fontSize: 16 }}>{CLINIC.phone}</a>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 24px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,190px),1fr))', gap: 40 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Logo /></div>
          <span style={{ fontSize: 14, lineHeight: 1.6, opacity: 0.75 }}>General and specialty dentistry in downtown San Francisco since 2009.</span>
        </div>
        <div style={colStyle}>
          <span style={colHead}>Specialties</span>
          {SPECS.slice(0, 6).map((s) => <a key={s.id} href={s.href} style={w}>{s.name}</a>)}
          <a href="#/specialties" style={{ color: HI }}>All specialties →</a>
        </div>
        <div style={colStyle}>
          <span style={colHead}>Practice</span>
          <a href="#/about" style={w}>About Us</a><a href="#/team" style={w}>Our Team</a><a href="#/facilities" style={w}>Facilities</a>
          <a href="#/reviews" style={w}>Patient Reviews</a><a href="#/contact" style={w}>Contact</a>
        </div>
        <div style={colStyle}>
          <span style={colHead}>Patients</span>
          <a href="#/book" style={w}>Book Online</a><a href="#/contact" style={w}>New Patient Forms</a>
          <a href="#/about" style={w}>Insurance &amp; Financing</a><a href="#/contact" style={w}>Pay My Bill</a>
        </div>
        <div style={{ ...colStyle, lineHeight: 1.5 }}>
          <span style={colHead}>Visit</span>
          <span>{CLINIC.street}<br />{CLINIC.city}</span>
          <a href={CLINIC.phoneHref} style={w}>{CLINIC.phone}</a>
          <a href={'mailto:' + CLINIC.email} style={w}>{CLINIC.email}</a>
          <span style={{ opacity: 0.75 }}>Mon–Sat · 8:00 AM – 6:00 PM</span>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,.12)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '22px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, fontSize: 13, opacity: 0.75 }}>
          <span>©{new Date().getFullYear()} New Brighter Smiles. All rights reserved.</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {['Privacy Policy', 'Terms of Use', 'HIPAA Notice', 'Accessibility'].map((t) => <a key={t} href="#" style={w}>{t}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function ThemePicker({ theme, onPick }: { theme: string; onPick: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);
  return (
    <div style={{ position: 'fixed', left: 16, bottom: 16, zIndex: 70, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
      {open && (
        <div role="listbox" aria-label="Color themes" style={{ background: '#fff', borderRadius: 24, padding: 14, boxShadow: '0 20px 50px rgba(0,0,0,.2)', display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 6, width: 300, maxWidth: 'calc(100vw - 32px)' }}>
          {Object.entries(THEMES).map(([name, t]) => {
            const on = name === theme;
            return (
              <button key={name} type="button" role="option" aria-selected={on} onClick={() => { onPick(name); setOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, borderRadius: 14, cursor: 'pointer', background: on ? t.tint : '#fff', border: `1px solid ${on ? t.acc : 'rgba(0,0,0,.08)'}`, color: '#111', fontSize: 12, fontWeight: 600, textAlign: 'left' }}>
                <span style={{ display: 'flex', flex: 'none' }}>
                  <span style={{ width: 18, height: 18, borderRadius: 999, background: t.ink, border: '2px solid #fff' }} />
                  <span style={{ width: 18, height: 18, borderRadius: 999, background: t.hi, border: '2px solid #fff', marginLeft: -6 }} />
                </span>
                {name}
              </button>
            );
          })}
        </div>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Change color theme" aria-expanded={open}
        style={{ display: 'flex', alignItems: 'center', gap: 8, height: 46, padding: '0 16px 0 12px', borderRadius: 999, border: 'none', background: '#fff', color: '#111', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 10px 30px rgba(0,0,0,.18)' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d={P.palette} /><circle cx="7.5" cy="11" r="1.2" /><circle cx="10.5" cy="7.5" r="1.2" /><circle cx="15" cy="7.5" r="1.2" />
        </svg>
        Theme
      </button>
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (!show) return null;
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
      style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 70, width: 52, height: 52, borderRadius: 999, border: 'none', background: INK, color: HI, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.25)' }}>
      <Icon d={P.arrowUp} size={20} sw={2.2} />
    </button>
  );
}
