import { useEffect, useState } from 'react';
import { CLINIC, DOCS, FAQS, PROCESS, SPECS, Spec } from '../data';
import { ACC, BG, Btn, CheckDot, Crumbs, HI, INK, Icon, Photo, SUB, Split, TINT, col, grid, h1Style, iconBox, lead, pageSection, wrap } from '../ui';

export function SpecCard({ s, detailed }: { s: Spec; detailed?: boolean }) {
  return (
    <a href={s.href} className="h-lift" style={{ display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: 30, overflow: 'hidden', minWidth: 0 }}>
      <div className="ph" style={{ height: detailed ? 190 : 200, position: 'relative' }}>
        <img src={s.img} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        {detailed && <span style={{ position: 'absolute', left: 16, top: 16, padding: '5px 11px', borderRadius: 999, background: 'rgba(255,255,255,.92)', fontSize: 12, fontWeight: 600, color: INK }}>{s.len}</span>}
        <span style={{ position: 'absolute', left: 16, bottom: -22, ...iconBox(52, 16, HI, INK), boxShadow: '0 8px 20px rgba(0,0,0,.12)' }}><Icon d={s.icon} size={24} /></span>
      </div>
      <div style={{ padding: '36px 22px 24px', ...col(8), flex: 1 }}>
        <span style={{ fontSize: 17, fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em' }}>{s.name}</span>
        <span style={{ fontSize: 14, lineHeight: 1.55, color: SUB }}>{s.short}</span>
        {detailed && <span style={{ marginTop: 'auto', paddingTop: 12, fontSize: 14, fontWeight: 600, color: ACC }}>View details →</span>}
      </div>
    </a>
  );
}

export default function Specialties() {
  return (
    <section data-screen-label="Specialties" style={pageSection}>
      <div style={{ ...wrap, ...col(48) }}>
        <div style={{ ...grid(440, 32), alignItems: 'end' }}>
          <div style={{ ...col(18), minWidth: 0 }}>
            <Crumbs items={[['Home', '#/'], ['Specialties']]} />
            <h1 style={h1Style('clamp(34px,5.1vw,64.6px)')}><Split a="Twelve specialties," b="one treatment plan." /></h1>
          </div>
          <p style={{ ...lead, lineHeight: 1.6 }}>Every specialist at New Brighter Smiles works from the same records and imaging. Choose a specialty to see what it treats, what’s included, how a visit works and which dentists provide it.</p>
        </div>
        <div style={grid(300, 16, true)}>
          {SPECS.map((s) => <SpecCard key={s.id} s={s} detailed />)}
        </div>
        <div style={{ background: INK, color: '#fff', borderRadius: 36, padding: 'clamp(28px,5vw,48px)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
          <div style={{ ...col(8), maxWidth: 620 }}>
            <span style={{ fontSize: 'clamp(20.4px,2.5vw,28.9px)', fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em' }}>Not sure which specialty you need?</span>
            <span style={{ fontSize: 16, opacity: 0.8 }}>Book a general exam. Your dentist will refer you within the building if you need a specialist.</span>
          </div>
          <Btn href="#/book/spec/general" kind="hi" h={54}>Book a general exam</Btn>
        </div>
      </div>
    </section>
  );
}

export function SpecialtyDetail({ sp }: { sp: Spec }) {
  const [faq, setFaq] = useState(-1);
  useEffect(() => setFaq(-1), [sp.id]);
  const idx = SPECS.indexOf(sp);
  const docs = DOCS.filter((d) => d.specs.includes(sp.id));
  const related = [1, 2, 3].map((k) => SPECS[(idx + k) % SPECS.length]);
  const book = '#/book/spec/' + sp.id;
  const fact = (k: string, v: string, tint?: boolean) => (
    <div style={{ padding: 22, borderRadius: 24, background: tint ? TINT : '#fff' }}>
      <div style={{ fontSize: 13, color: SUB }}>{k}</div>
      <div style={{ fontSize: 20, fontWeight: 700 }}>{v}</div>
    </div>
  );

  return (
    <section data-screen-label="Specialty detail" style={pageSection}>
      <div style={{ ...wrap, ...col('clamp(40px,6vw,72px)') }}>
        <div style={{ ...grid(440, 'clamp(28px,5vw,56px)'), alignItems: 'center' }}>
          <div style={{ ...col(20), minWidth: 0 }}>
            <Crumbs items={[['Home', '#/'], ['Specialties', '#/specialties'], [sp.name]]} />
            <span style={iconBox(68, 22, HI, INK)}><Icon d={sp.icon} size={32} sw={1.6} /></span>
            <h1 style={h1Style('clamp(32.3px,4.8vw,61.2px)')}>{sp.name}</h1>
            <p style={{ ...lead, fontSize: 19, lineHeight: 1.6 }}>{sp.over}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Btn href={book} style={{ padding: '0 28px' }}>Book {sp.name}</Btn>
              <Btn href={CLINIC.phoneHref} kind="outline">Call {CLINIC.phone}</Btn>
            </div>
          </div>
          <div style={{ height: 'clamp(320px,40vw,520px)', minWidth: 0 }}><Photo src={sp.imgL} credit={sp.credit} radius={40} alt={sp.name} /></div>
        </div>

        <div style={grid(220, 12)}>
          {fact('Typical visit', sp.len)}
          {fact('Specialists', docs.length + (docs.length === 1 ? ' dentist' : ' dentists'))}
          {fact('Insurance', 'Most PPO plans')}
          {fact('Financing', '0% plans available', true)}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
          <div style={{ flex: '999 1 560px', minWidth: 0, ...col(28) }}>
            <div style={grid(280, 14)}>
              <div style={{ background: '#fff', borderRadius: 30, padding: 28, ...col(14) }}>
                <span style={{ fontSize: 17, fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em' }}>Signs you may need it</span>
                {sp.signs.map((x) => (
                  <div key={x} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 15, lineHeight: 1.5 }}>
                    <span style={{ width: 8, height: 8, marginTop: 8, flex: 'none', borderRadius: 999, background: ACC }} />{x}
                  </div>
                ))}
              </div>
              <div style={{ background: '#fff', borderRadius: 30, padding: 28, ...col(14) }}>
                <span style={{ fontSize: 17, fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em' }}>What’s included</span>
                {sp.inc.map((x) => (
                  <div key={x} style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 15 }}><CheckDot />{x}</div>
                ))}
              </div>
            </div>

            <div style={col(16)}>
              <span style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em' }}>How your treatment works</span>
              <div style={grid(190, 12)}>
                {PROCESS.map((p) => (
                  <div key={p.n} style={{ padding: 22, borderRadius: 24, border: '1px solid rgba(0,0,0,.1)', ...col(10) }}>
                    <span style={{ ...iconBox(36, 999, TINT, ACC), fontWeight: 700, fontSize: 14 }}>{p.n}</span>
                    <span style={{ fontSize: 17, fontWeight: 700 }}>{p.t}</span>
                    <span style={{ fontSize: 14, lineHeight: 1.55, color: SUB }}>{p.d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={col(10)}>
              <span style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em', marginBottom: 6 }}>Common questions</span>
              {FAQS.map(([q, a], i) => {
                const open = faq === i;
                return (
                  <div key={q} style={{ background: '#fff', borderRadius: 22, overflow: 'hidden' }}>
                    <button type="button" aria-expanded={open} onClick={() => setFaq(open ? -1 : i)}
                      style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '20px 22px', border: 'none', background: 'transparent', color: INK, fontSize: 16, fontWeight: 600, textAlign: 'left', cursor: 'pointer' }}>
                      {q}<span style={{ ...iconBox(32, 999, BG, INK), fontSize: 18 }}>{open ? '−' : '+'}</span>
                    </button>
                    {open && <div style={{ padding: '0 22px 20px', fontSize: 15, lineHeight: 1.6, color: SUB }}>{a}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <aside style={{ flex: '1 1 300px', minWidth: 0, position: 'sticky', top: 104, ...col(14) }}>
            <div style={{ background: INK, color: '#fff', borderRadius: 32, padding: 26, ...col(14) }}>
              <span style={{ fontSize: 18, fontWeight: 700 }}>Provided by</span>
              {docs.map((d) => (
                <a key={d.id} href={d.href} className="h-glass" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8, borderRadius: 18, color: '#fff' }}>
                  <span className="ph" style={{ width: 52, height: 52, flex: 'none', borderRadius: 999, overflow: 'hidden' }}><img src={d.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></span>
                  <div style={{ ...col(0), minWidth: 0 }}>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>{d.name}</span>
                    <span style={{ fontSize: 13, opacity: 0.7 }}>{d.role}</span>
                  </div>
                </a>
              ))}
              <a href={book} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 52, borderRadius: 999, background: HI, color: INK, fontWeight: 600, marginTop: 6 }}>Book this treatment</a>
            </div>
            <div style={{ background: '#fff', borderRadius: 28, padding: 22, ...col(10) }}>
              <span style={{ fontSize: 15, fontWeight: 700 }}>Related specialties</span>
              {related.map((s) => (
                <a key={s.id} href={s.href} className="h-page" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8, borderRadius: 16 }}>
                  <span style={iconBox(38, 12, TINT, ACC)}><Icon d={s.icon} size={18} /></span>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{s.name}</span>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
