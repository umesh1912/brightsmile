import { useEffect, useRef, useState } from 'react';
import { DOCS, GALLERY, IMG, SPECS, TESTI, WHYS, specById } from '../data';
import { nextAvail } from '../booking';
import { api } from '../api';
import { ACC, ArrowBtn, Btn, HI, INK, Icon, P, Photo, SUB, Split, TINT, Eyebrow, col, grid, h1Style, h2Style, iconBox, wrap } from '../ui';
import { SpecCard } from './Specialties';

const SECTION_Y = 'clamp(64px,9vw,120px)';

export default function Home({ showFloat = true }: { showFloat?: boolean }) {
  return (
    <>
      <Hero showFloat={showFloat} />
      <section style={{ padding: `${SECTION_Y} 24px` }}>
        <div style={{ ...wrap, ...col(40) }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
            <div style={{ ...col(16), maxWidth: 720 }}>
              <Eyebrow>Specialties</Eyebrow>
              <h2 style={h2Style('clamp(27.2px,3.7vw,47.6px)')}><Split a="Every dental specialty," b="coordinated by one team." /></h2>
            </div>
            <Btn href="#/specialties" kind="outline" h={48}>All 12 specialties →</Btn>
          </div>
          <div style={grid(300, 16, true)}>
            {SPECS.slice(0, 6).map((s) => <SpecCard key={s.id} s={s} />)}
          </div>
        </div>
      </section>

      <section style={{ padding: `0 24px ${SECTION_Y}` }}>
        <div style={{ ...wrap, ...grid(440, 'clamp(32px,5vw,72px)'), alignItems: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 14, minWidth: 0 }}>
            <div style={{ height: 'clamp(300px,36vw,460px)', minWidth: 0 }}><Photo {...IMG.why1} alt="Dentist examining a patient" /></div>
            <div style={{ height: 'clamp(300px,36vw,460px)', marginTop: 48, minWidth: 0 }}><Photo {...IMG.why2} alt="Smiling patient" /></div>
          </div>
          <div style={{ ...col(22), minWidth: 0 }}>
            <Eyebrow>Why New Brighter Smiles</Eyebrow>
            <h2 style={h2Style('clamp(27.2px,3.6vw,44.2px)')}><Split a="Fewer referrals." b="Faster treatment." /></h2>
            <div style={grid(220, 12)}>
              {WHYS.map((w) => (
                <div key={w.t} style={{ ...col(10), padding: 20, borderRadius: 24, background: '#fff' }}>
                  <span style={iconBox(44, 14, TINT, ACC)}><Icon d={w.icon} sw={1.8} /></span>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>{w.t}</span>
                  <span style={{ fontSize: 14, lineHeight: 1.5, color: SUB }}>{w.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '0 16px' }}>
        <div style={{ maxWidth: 1312, margin: '0 auto', background: INK, color: '#fff', borderRadius: 44, padding: 'clamp(36px,6vw,72px) clamp(24px,5vw,64px)', ...grid(200, 28) }}>
          {[['17', 'Years serving the Bay Area'], ['12', 'Specialties in one building'], ['14', 'Private treatment rooms'], ['4.9', 'Average from 1,240 reviews']].map(([v, l]) => (
            <div key={l}>
              <div className="heading" style={{ fontSize: 'clamp(37.4px,4.2vw,54.4px)', color: HI }}>{v}</div>
              <div style={{ fontSize: 15, opacity: 0.8 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: `${SECTION_Y} 24px` }}>
        <div style={{ ...wrap, ...col(40) }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
            <h2 style={h2Style('clamp(27.2px,3.7vw,47.6px)')}><Split a="Meet the dentists" b="and specialists." /></h2>
            <Btn href="#/team" kind="outline" h={48}>Full team →</Btn>
          </div>
          <div style={grid(260, 16, true)}>
            {DOCS.map((d) => (
              <a key={d.id} href={d.href} style={{ ...col(14), minWidth: 0 }}>
                <div style={{ height: 340 }}><Photo src={d.img} credit={d.credit} radius={32} alt={d.name} /></div>
                <div style={{ ...col(3), padding: '0 6px' }}>
                  <span className="heading" style={{ fontSize: 16 }}>{d.name}</span>
                  <span style={{ fontSize: 14, color: ACC, fontWeight: 500 }}>{d.role}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: `0 24px ${SECTION_Y}` }}>
        <div style={{ ...wrap, ...col(28) }}>
          <h2 style={h2Style('clamp(23.8px,3.1vw,37.4px)')}><Split a="Treatments planned and finished" b="in-house." /></h2>
          <div style={grid(240, 14)}>
            {GALLERY.map((g) => (
              <a key={g.t} href={g.href} className="h-zoom ph" style={{ position: 'relative', height: 320, borderRadius: 28, overflow: 'hidden', display: 'block', minWidth: 0 }}>
                <img src={g.img} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <span style={{ position: 'absolute', left: 14, bottom: 14, padding: '8px 14px', borderRadius: 999, background: 'rgba(255,255,255,.92)', fontSize: 14, fontWeight: 600, color: INK }}>{g.t}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}

const FEATURED = ['cosmetic', 'invisalign', 'implants', 'whitening', 'ortho', 'pedo'].map((id) => specById(id)!);
const SLIDE_MS = 5500;

function Hero({ showFloat }: { showFloat: boolean }) {
  const [next, setNext] = useState(() => nextAvail('any'));
  useEffect(() => { api<{ next: string }>('next-available').then((r) => { if (r.ok && r.next) setNext(r.next); }); }, []);
  const check = (t: string) => (
    <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Icon d={P.check} size={18} sw={2.2} style={{ color: ACC }} />{t}
    </span>
  );
  return (
    <section data-screen-label="Home hero" style={{ padding: 'clamp(16px,4vw,40px) 24px clamp(56px,7vw,96px)' }}>
      <div className="hero-grid" style={wrap}>
        <div style={{ ...col(26), minWidth: 0 }}>
          <span style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px 6px 6px', borderRadius: 999, background: '#fff', fontSize: 13, fontWeight: 500 }}>
            <span style={{ padding: '3px 10px', borderRadius: 999, background: HI, color: INK, fontWeight: 600 }}>New</span>Accepting new patients
          </span>
          <h1 style={h1Style()}>
            <Split a="Specialist dental care," b="all under one roof." />
          </h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: SUB, maxWidth: 520, textWrap: 'pretty' as never }}>
            General, cosmetic and specialty dentistry in downtown San Francisco. Board-certified specialists, same-day emergency visits and most PPO plans accepted.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <ArrowBtn href="#/book">Book an Appointment</ArrowBtn>
            <Btn href="#/specialties" kind="outline">Explore specialties</Btn>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 22px', fontSize: 14, fontWeight: 500 }}>
            {['Board-certified specialists', 'Same-day emergencies', 'Most PPO plans'].map(check)}
          </div>
        </div>
        <div className="hero-media">
          <SpecialtyCarousel />
          {showFloat && (
            <div className="next-card">
              <span style={{ fontSize: 12, opacity: 0.75, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 7, height: 7, borderRadius: 999, background: HI }} />Next available
              </span>
              <span className="heading" style={{ fontSize: 20, lineHeight: 1.2 }}>{next}</span>
              <a href="#/book" style={{ display: 'inline-flex', justifyContent: 'center', height: 40, alignItems: 'center', borderRadius: 999, background: HI, color: INK, fontSize: 14, fontWeight: 600 }}>Reserve a slot</a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SpecialtyCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = FEATURED.length;
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const k = (i + n) % n;
    el.scrollTo({ left: k * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    setCur(k);
  };
  const onScroll = () => {
    const el = track.current;
    if (el) setCur(Math.round(el.scrollLeft / el.clientWidth));
  };
  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(cur + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [cur, paused]);

  const s = FEATURED[cur];
  const round = { width: 46, height: 46, borderRadius: 999, border: '1px solid rgba(255,255,255,.35)', background: 'rgba(255,255,255,.14)', backdropFilter: 'blur(8px)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' } as const;

  return (
    <div className="hero-car" role="region" aria-roledescription="carousel" aria-label="Our specialties"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); }}>
      <div ref={track} className="hero-track" onScroll={onScroll}>
        {FEATURED.map((f, i) => (
          <a key={f.id} href={f.href} className="hero-slide ph" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${f.name}`} tabIndex={i === cur ? 0 : -1}>
            <img src={f.imgL} alt="" loading={i ? 'lazy' : 'eager'} />
            <span className="hero-shade" />
            <span className="hero-cap">
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={iconBox(48, 15, HI, INK)}><Icon d={f.icon} size={24} /></span>
                <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.04em', opacity: 0.85 }}>{f.len}</span>
              </span>
              <span className="heading" style={{ fontSize: 'clamp(28px,3vw,40px)', lineHeight: 1.1, color: '#fff' }}>{f.name}</span>
              <span style={{ fontSize: 16, lineHeight: 1.5, maxWidth: 400, opacity: 0.92 }}>{f.short}</span>
              <span style={{ alignSelf: 'flex-start', marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 8, height: 40, padding: '0 16px', borderRadius: 999, background: '#fff', color: INK, fontSize: 14, fontWeight: 600 }}>
                Explore treatment <Icon d={P.arrowUpRight} size={14} sw={2.2} />
              </span>
            </span>
          </a>
        ))}
      </div>

      <div className="hero-segs" role="tablist" aria-label="Choose a specialty">
        {FEATURED.map((f, i) => (
          <button key={f.id} type="button" role="tab" aria-selected={i === cur} aria-label={f.name} onClick={() => go(i)} className="hero-seg">
            <span className={i === cur ? 'fill run' : 'fill'} key={i === cur ? 'run' + cur : 'idle'}
              style={{ width: i < cur ? '100%' : i === cur ? undefined : '0%', animationPlayState: paused ? 'paused' : 'running', animationDuration: SLIDE_MS + 'ms' }} />
          </button>
        ))}
      </div>
      <span className="hero-count" aria-live="polite"><b>{String(cur + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}<span className="nm"> · {s.name}</span></span>

      <div className="hero-nav">
        <button type="button" aria-label="Previous specialty" onClick={() => go(cur - 1)} style={round}><Icon d={P.arrowLeft} size={18} sw={2} /></button>
        <button type="button" aria-label="Next specialty" onClick={() => go(cur + 1)} style={{ ...round, background: HI, color: INK, border: 'none' }}><Icon d={P.arrowRight} size={18} sw={2} /></button>
      </div>
      <span className="photo-credit hero-credit">{s.credit}</span>
    </div>
  );
}

function Testimonials() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => (x + 1) % TESTI.length), 8000);
    return () => clearInterval(id);
  }, [t]);
  const cur = TESTI[t];
  const navBtn = { width: 52, height: 52, borderRadius: 999, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <section style={{ padding: `0 16px ${SECTION_Y}` }}>
      <div style={{ maxWidth: 1312, margin: '0 auto', background: HI, color: INK, borderRadius: 44, padding: 'clamp(40px,7vw,88px) clamp(24px,5vw,72px)' }}>
        <div style={{ maxWidth: 1000, ...col(32) }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>★★★★★ 4.9 average from 1,240 Google reviews</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" onClick={() => setT((x) => (x + TESTI.length - 1) % TESTI.length)} aria-label="Previous review" style={{ ...navBtn, border: '1px solid rgba(0,0,0,.25)', background: 'transparent', color: INK }}><Icon d={P.arrowLeft} size={18} sw={2} /></button>
              <button type="button" onClick={() => setT((x) => (x + 1) % TESTI.length)} aria-label="Next review" style={{ ...navBtn, border: 'none', background: INK, color: HI }}><Icon d={P.arrowRight} size={18} sw={2} /></button>
            </div>
          </div>
          <blockquote aria-live="polite" style={{ margin: 0, fontSize: 'clamp(26px,3.6vw,44px)', lineHeight: 1.18, letterSpacing: '-0.03em', fontWeight: 500, minHeight: '3.6em', textWrap: 'pretty' as never }}>“{cur.q}”</blockquote>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, paddingTop: 24, borderTop: '1px solid rgba(0,0,0,.15)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ ...iconBox(48, 999, INK, HI), fontWeight: 700, fontSize: 18 }}>{cur.i}</span>
              <div style={col(0)}><span style={{ fontWeight: 600 }}>{cur.n}</span><span style={{ fontSize: 14, opacity: 0.75 }}>{cur.d}</span></div>
            </div>
            <a href="#/reviews" style={{ fontWeight: 600, textDecoration: 'underline', color: INK }}>Read all reviews</a>
          </div>
        </div>
      </div>
    </section>
  );
}
