import { useState } from 'react';
import { CLINIC, RATING_BARS, TESTI } from '../data';
import { okEmail } from '../booking';
import { api } from '../api';
import { ACC, HI, INK, Icon, P, SUB, Split, TINT, Crumbs, col, grid, h1Style, iconBox, pageSection, wrap } from '../ui';

export function Reviews() {
  return (
    <section data-screen-label="Reviews" style={pageSection}>
      <div style={{ ...wrap, ...col(48) }}>
        <div style={{ ...col(18), maxWidth: 780 }}>
          <Crumbs items={[['Home', '#/'], ['Reviews']]} />
          <h1 style={h1Style()}><Split a="What our patients" b="say." /></h1>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 300px', background: HI, color: INK, borderRadius: 32, padding: 32, ...col(18), position: 'sticky', top: 104 }}>
            <div className="heading" style={{ fontSize: 61 }}>4.9</div>
            <div style={{ fontSize: 15, fontWeight: 500 }}>★★★★★ · 1,240 Google reviews</div>
            <div style={col(8)}>
              {RATING_BARS.map(([s, w]) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                  <span style={{ width: 24 }}>{s}★</span>
                  <div style={{ flex: 1, height: 8, borderRadius: 999, background: 'rgba(0,0,0,.12)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: w, background: INK, borderRadius: 999 }} />
                  </div>
                  <span style={{ width: 34, textAlign: 'right' }}>{w}</span>
                </div>
              ))}
            </div>
            <a href="#/book" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 50, borderRadius: 999, background: INK, color: '#fff', fontWeight: 500 }}>Book your visit</a>
          </div>
          <div style={{ flex: '999 1 560px', minWidth: 0, ...grid(300, 14, true) }}>
            {TESTI.map((r) => (
              <figure key={r.n} style={{ margin: 0, background: '#fff', borderRadius: 28, padding: 26, ...col(18) }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: ACC, letterSpacing: 2 }} aria-label="5 stars">★★★★★</span>
                  <span style={{ padding: '4px 10px', borderRadius: 999, background: TINT, color: ACC, fontSize: 12, fontWeight: 600 }}>{r.tag}</span>
                </div>
                <blockquote style={{ margin: 0, fontSize: 17, lineHeight: 1.55, textWrap: 'pretty' as never }}>“{r.q}”</blockquote>
                <figcaption style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto' }}>
                  <span style={{ ...iconBox(40, 999, INK, HI), fontWeight: 700 }}>{r.i}</span>
                  <div style={col(0)}>
                    <span style={{ fontWeight: 600, fontSize: 15 }}>{r.n}</span>
                    <span style={{ fontSize: 13, color: SUB }}>{r.d}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const blankContact = { name: '', phone: '', email: '', subj: 'General question', msg: '' };
const label = { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 500 } as const;

export function Contact() {
  const [c, setC] = useState(blankContact);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const [forwarded, setForwarded] = useState(true);
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState('');
  const set = (k: keyof typeof blankContact) => (e: { target: { value: string } }) => {
    setC((s) => ({ ...s, [k]: e.target.value }));
    setErr('');
  };
  const send = async () => {
    if (sending) return;
    if (!c.name.trim()) return setErr('Please enter your name.');
    if (!okEmail(c.email)) return setErr('Please enter a valid email address.');
    if (!c.msg.trim()) return setErr('Please enter a message.');
    setSending(true);
    const r = await api<{ emailSent: boolean }>('contact', { ...c, website });
    setSending(false);
    if (!r.ok) return setErr(r.error);
    setForwarded(r.emailSent);
    setSent(true);
  };

  return (
    <section data-screen-label="Contact" style={pageSection}>
      <div style={{ ...wrap, ...col(48) }}>
        <div style={{ ...col(18), maxWidth: 780 }}>
          <Crumbs items={[['Home', '#/'], ['Contact']]} />
          <h1 style={h1Style()}><Split a="Visit us in" b="Union Square." /></h1>
        </div>
        <div style={grid(440, 16)}>
          <div style={{ ...col(16), minWidth: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16 }}>
              <div style={{ ...col(10), padding: 24, borderRadius: 28, background: '#fff' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: ACC }}>Address</span>
                <span style={{ fontSize: 15, lineHeight: 1.5 }}>{CLINIC.street}<br />{CLINIC.city}</span>
                <a href="https://www.google.com/maps/search/?api=1&query=450+Sutter+St+San+Francisco+CA+94108" target="_blank" rel="noreferrer" style={{ fontSize: 14, fontWeight: 600, color: ACC }}>Get directions →</a>
              </div>
              <div style={{ ...col(10), padding: 24, borderRadius: 28, background: '#fff' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: ACC }}>Phone &amp; email</span>
                <a href={CLINIC.phoneHref} style={{ fontSize: 15 }}>{CLINIC.phone}</a>
                <span style={{ fontSize: 15 }}>Emergency: <a href={CLINIC.emergencyHref} style={{ fontWeight: 600, color: ACC }}>{CLINIC.emergency}</a></span>
                <a href={'mailto:' + CLINIC.email} style={{ fontSize: 15, color: ACC }}>{CLINIC.email}</a>
              </div>
            </div>
            <div style={{ ...col(12), padding: 24, borderRadius: 28, background: '#fff' }}>
              <span style={{ fontSize: 15, fontWeight: 700 }}>Hours</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 24px', fontSize: 15 }}>
                <span>Mon – Thu</span><span>8:00 AM – 6:00 PM</span>
                <span>Friday</span><span>8:00 AM – 5:00 PM</span>
                <span>Saturday</span><span>9:00 AM – 2:00 PM</span>
                <span>Sunday</span><span style={{ color: SUB }}>Closed · emergency line open</span>
              </div>
            </div>
            <div style={{ flex: 1, minHeight: 300, borderRadius: 28, overflow: 'hidden' }}>
              <iframe title="Map to New Brighter Smiles" loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4135%2C37.7865%2C-122.4035%2C37.7920&layer=mapnik&marker=37.78935%2C-122.40855"
                style={{ width: '100%', height: '100%', minHeight: 300, border: 0, display: 'block', filter: 'grayscale(.4)' }} />
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 28, padding: 'clamp(24px,4vw,40px)', ...col(16), minWidth: 0 }}>
            {!sent ? (
              <>
                <div style={col(4)}>
                  <span className="heading" style={{ fontSize: 22 }}>Send us a message</span>
                  <span style={{ fontSize: 14, color: SUB }}>Our front desk replies within one business day.</span>
                </div>
                <div style={grid(200, 16)}>
                  <label style={label}>Full name<input className="field" autoComplete="name" value={c.name} onChange={set('name')} /></label>
                  <label style={label}>Phone<input className="field" type="tel" autoComplete="tel" value={c.phone} onChange={set('phone')} /></label>
                </div>
                <label style={label}>Email<input className="field" type="email" autoComplete="email" value={c.email} onChange={set('email')} /></label>
                <label style={label}>Subject
                  <select className="field" value={c.subj} onChange={set('subj')}>
                    <option>General question</option><option>Insurance &amp; billing</option><option>Treatment question</option><option>Records request</option>
                  </select>
                </label>
                <label style={label}>Message<textarea className="field" rows={5} value={c.msg} onChange={set('msg')} /></label>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)}
                  style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
                {err && <span role="alert" style={{ fontSize: 13, color: '#C2410C' }}>{err}</span>}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 12, color: SUB, maxWidth: 300 }}>Please don’t include detailed medical information. For urgent issues, call our emergency line.</span>
                  <button type="button" onClick={send} disabled={sending} aria-busy={sending} className="h-dark" style={{ opacity: sending ? 0.7 : 1, cursor: sending ? 'wait' : 'pointer', height: 50, padding: '0 26px', borderRadius: 999, border: 'none', background: INK, color: '#fff', fontSize: 15, fontWeight: 500 }}>{sending ? 'Sending…' : 'Send Message'}</button>
                </div>
              </>
            ) : (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 12, padding: '32px 0' }}>
                <div style={iconBox(64, 999, HI, INK)}><Icon d={P.check} size={28} sw={2.4} /></div>
                <span style={{ fontSize: 24, fontWeight: 700 }}>Message sent</span>
                <span style={{ fontSize: 14, color: SUB }}>Thanks, {c.name.trim().split(' ')[0]}. We’ll reply to {c.email} within one business day{forwarded ? ', and we’ve emailed you a copy of your message' : ''}.</span>
                <button type="button" onClick={() => { setSent(false); setC(blankContact); }} style={{ marginTop: 8, height: 44, padding: '0 20px', borderRadius: 999, border: '1px solid rgba(0,0,0,.16)', background: '#fff', color: INK, fontSize: 14, cursor: 'pointer' }}>Send another</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
