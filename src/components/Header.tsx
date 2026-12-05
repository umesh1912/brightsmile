import { useEffect, useState } from 'react';
import { CLINIC, IC, IMG, NAV_REST, SPECS } from '../data';
import { ArrowBtn, BG, HI, INK, Icon, P, SUB, TINT, ACC, iconBox, useWidth } from '../ui';

export function Logo({ small }: { small?: boolean }) {
  return (
    <>
      <span style={iconBox(small ? 34 : 38, 999, HI, INK)}><Icon d={IC.tooth} size={small ? 18 : 20} sw={1.9} /></span>
      <span style={{ fontWeight: 700, fontSize: small ? 16 : 19, fontFamily: 'var(--display)', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>
        New Brighter Smiles<span style={{ color: ACC }}>.</span>
      </span>
    </>
  );
}

export function TopBar() {
  return (
    <div style={{ background: INK, color: '#fff', fontSize: 13 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '9px 24px', display: 'flex', flexWrap: 'wrap', gap: '6px 24px', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 20px', alignItems: 'center', opacity: 0.88 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon d={P.pin} size={14} sw={1.8} />450 Sutter St, Suite 1200, San Francisco</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon d={P.clock} size={14} sw={1.8} />Mon–Sat · 8:00 AM – 6:00 PM</span>
        </div>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 7, height: 7, borderRadius: 999, background: HI }} />
          24/7 Emergency: <a href={CLINIC.emergencyHref} style={{ color: HI, fontWeight: 600 }}>{CLINIC.emergency}</a>
        </span>
      </div>
    </div>
  );
}

export default function Header({ page, mobile }: { page: string; mobile: boolean }) {
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mSpec, setMSpec] = useState(false);
  const w = useWidth();
  const small = w < 520;
  const tiny = w < 420;

  useEffect(() => { setMega(false); setMenu(false); }, [page]);
  useEffect(() => {
    const close = () => { setMega(false); setMenu(false); };
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  const act = (on: boolean) => ({ background: on ? INK : 'transparent', color: on ? '#fff' : INK });
  const navLink = { padding: '8px 14px', borderRadius: 999 };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 60, padding: '12px 16px' }}>
      <div onMouseLeave={() => setMega(false)} style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ background: 'rgba(255,255,255,.86)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(0,0,0,.06)', borderRadius: 999, boxShadow: '0 8px 32px rgba(0,0,0,.06)' }}>
          <div style={{ height: 64, padding: small ? '0 8px 0 12px' : '0 10px 0 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: small ? 8 : 16 }}>
            <a href="#/" style={{ display: 'flex', alignItems: 'center', gap: small ? 8 : 10, minWidth: 0 }} aria-label="New Brighter Smiles home"><Logo small={small} /></a>
            {!mobile && (
              <nav aria-label="Main" style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: 14, fontWeight: 500 }}>
                <a href="#/" style={{ ...navLink, ...act(page === 'home') }}>Home</a>
                <button type="button" aria-expanded={mega} onMouseEnter={() => setMega(true)} onClick={() => setMega((m) => !m)}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, ...navLink, border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer', ...act(page === 'specialties' || mega) }}>
                  Specialties
                  <Icon d={P.chevronDown} size={12} sw={2.4} style={{ transform: mega ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
                </button>
                {NAV_REST.map(([id, label]) => (
                  <a key={id} href={'#/' + id} onMouseEnter={() => setMega(false)} style={{ ...navLink, ...act(page === id) }}>{label}</a>
                ))}
              </nav>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {!tiny && <ArrowBtn href="#/book" h={46}>{small ? 'Book' : 'Book a visit'}</ArrowBtn>}
              {mobile && (
                <button type="button" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}
                  style={{ width: 46, height: 46, borderRadius: 999, border: '1px solid rgba(0,0,0,.1)', background: '#fff', color: INK, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon d={menu ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} size={18} sw={2} />
                </button>
              )}
            </div>
          </div>
        </div>

        {!mobile && mega && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: '100%', paddingTop: 10 }}>
            <div style={{ background: '#fff', borderRadius: 32, border: '1px solid rgba(0,0,0,.06)', boxShadow: '0 24px 64px rgba(0,0,0,.14)', padding: 14, display: 'flex', gap: 14 }}>
              <div style={{ flex: 1, minWidth: 0, display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 4 }}>
                {SPECS.map((s) => (
                  <a key={s.id} href={s.href} className="h-page" style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: 12, borderRadius: 18 }}>
                    <span style={iconBox(40, 12, TINT, ACC)}><Icon d={s.icon} /></span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                      <span style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</span>
                      <span style={{ fontSize: 12, lineHeight: 1.4, color: SUB }}>{s.tiny}</span>
                    </span>
                  </a>
                ))}
              </div>
              <a href="#/specialties/emergency" style={{ width: 280, flex: 'none', borderRadius: 24, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: 300, color: '#fff', background: INK }}>
                <img src={IMG.mega.src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }} />
                <div style={{ position: 'relative', padding: 20, display: 'flex', flexDirection: 'column', gap: 8, background: 'linear-gradient(transparent,rgba(0,0,0,.55))' }}>
                  <span style={{ alignSelf: 'flex-start', padding: '4px 10px', borderRadius: 999, background: HI, color: INK, fontSize: 12, fontWeight: 700 }}>Same day</span>
                  <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>Emergency care</span>
                  <span style={{ fontSize: 13, color: '#fff' }}>Call {CLINIC.emergency}, open 24/7</span>
                </div>
              </a>
            </div>
          </div>
        )}
      </div>

      {mobile && menu && (
        <nav aria-label="Mobile" style={{ maxWidth: 1280, margin: '8px auto 0', display: 'flex', flexDirection: 'column', padding: 8, background: '#fff', borderRadius: 28, fontSize: 17, fontWeight: 500, boxShadow: '0 16px 40px rgba(0,0,0,.12)', maxHeight: 'calc(100vh - 120px)', overflow: 'auto' }}>
          <a href="#/" style={{ padding: '14px 16px', borderRadius: 18 }}>Home</a>
          <button type="button" onClick={() => setMSpec((v) => !v)} aria-expanded={mSpec}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 18, border: 'none', background: 'transparent', color: INK, fontSize: 17, fontWeight: 500, cursor: 'pointer' }}>
            Specialties<span>{mSpec ? '−' : '+'}</span>
          </button>
          {mSpec && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: 4, padding: '0 8px 8px' }}>
              {SPECS.map((s) => (
                <a key={s.id} href={s.href} style={{ padding: '10px 12px', borderRadius: 14, background: BG, fontSize: 14 }}>{s.name}</a>
              ))}
            </div>
          )}
          {NAV_REST.map(([id, label]) => (
            <a key={id} href={'#/' + id} style={{ padding: '14px 16px', borderRadius: 18 }}>{label}</a>
          ))}
          <a href="#/book" style={{ margin: '8px 8px 4px', display: 'flex', justifyContent: 'center', alignItems: 'center', height: 52, borderRadius: 999, background: INK, color: '#fff', fontSize: 16 }}>Book a visit</a>
        </nav>
      )}
    </header>
  );
}
