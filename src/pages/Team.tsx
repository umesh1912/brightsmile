import { DOCS, Doc, IMG } from '../data';
import { ACC, BG, Btn, Crumbs, Eyebrow, Icon, P, Photo, SUB, Split, col, h1Style, lead, pageSection, wrap, grid } from '../ui';

const chipLink = { borderRadius: 999, fontWeight: 500 } as const;

export default function Team() {
  return (
    <section data-screen-label="Team" style={pageSection}>
      <div style={{ ...wrap, ...col('clamp(48px,7vw,88px)') }}>
        <div style={{ ...grid(440, 32), alignItems: 'end' }}>
          <div style={{ ...col(18), minWidth: 0 }}>
            <Crumbs items={[['Home', '#/'], ['Our team']]} />
            <h1 style={h1Style()}><Split a="Meet the dentists" b="and specialists." /></h1>
          </div>
          <div style={col(16)}>
            <p style={lead}>Our four doctors cover general, cosmetic and specialty care between them. They review complex cases together each week, so your plan reflects more than one opinion.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {['4 doctors', '12 specialties', '6 languages spoken'].map((t) => (
                <span key={t} style={{ padding: '10px 16px', borderRadius: 999, background: '#fff', fontSize: 14, fontWeight: 600 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={col(20)}>
          {DOCS.map((d) => <DoctorRow key={d.id} d={d} />)}
        </div>

        <div style={{ ...grid(420, 'clamp(28px,5vw,56px)'), alignItems: 'center', background: 'var(--ink)', color: '#fff', borderRadius: 44, padding: 'clamp(20px,4vw,40px)' }}>
          <div style={{ height: 'clamp(260px,30vw,380px)', minWidth: 0 }}><Photo {...IMG.teamSupport} radius={30} alt="Support team" /></div>
          <div style={{ ...col(16), minWidth: 0, padding: 'clamp(4px,2vw,16px)' }}>
            <Eyebrow dark>Behind every visit</Eyebrow>
            <h2 style={{ margin: 0, fontSize: 'clamp(22.1px,2.7vw,34px)', fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em', lineHeight: 1.08 }}>Hygienists, assistants and care coordinators.</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, opacity: 0.85 }}>Our clinical support team handles cleanings, imaging and sterilization. Care coordinators check your insurance, schedule specialist visits and walk you through costs before treatment starts.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DoctorRow({ d }: { d: Doc }) {
  const fact = (k: string, v: string) => (
    <div style={{ padding: '14px 16px', borderRadius: 18, background: BG }}>
      <div style={{ fontSize: 12, color: SUB }}>{k}</div>
      <div style={{ fontSize: 16, fontWeight: 700 }}>{v}</div>
    </div>
  );
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', flexDirection: d.reverse ? 'row-reverse' : 'row', gap: 'clamp(20px,4vw,48px)', padding: 'clamp(12px,2vw,16px)', background: '#fff', borderRadius: 40, alignItems: 'stretch' }}>
      <a href={d.href} style={{ flex: '1 1 320px', minHeight: 400, display: 'block', minWidth: 0 }} aria-label={d.name}>
        <Photo src={d.img} credit={d.credit} radius={30} alt={d.name} />
      </a>
      <div style={{ flex: '1.4 1 380px', minWidth: 0, padding: 'clamp(12px,3vw,32px)', ...col(18), justifyContent: 'center' }}>
        <Eyebrow>{d.role}</Eyebrow>
        <h2 style={{ margin: 0, fontSize: 'clamp(23.8px,2.9vw,35.7px)', fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em', lineHeight: 1.05 }}>{d.name}</h2>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: SUB }}>{d.bio}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 10 }}>
          {fact('Experience', d.years + ' years')}{fact('Languages', d.lang)}{fact('In clinic', d.days)}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {d.specList.map((s) => (
            <a key={s.id} href={s.href} className="h-tint" style={{ ...chipLink, padding: '7px 13px', border: '1px solid rgba(0,0,0,.12)', fontSize: 13 }}>{s.name}</a>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <Btn href={d.book} h={50} style={{ padding: '0 24px' }}>{d.bookLabel}</Btn>
          <a href={d.href} className="h-page" style={{ display: 'inline-flex', alignItems: 'center', height: 50, padding: '0 22px', borderRadius: 999, border: '1px solid rgba(0,0,0,.16)', fontWeight: 500 }}>Full profile</a>
        </div>
      </div>
    </div>
  );
}

export function DoctorProfile({ dr }: { dr: Doc }) {
  const fact = (k: string, v: string) => (
    <div style={{ padding: 18, borderRadius: 22, background: '#fff' }}>
      <div style={{ fontSize: 13, color: SUB }}>{k}</div>
      <div style={{ fontSize: 18, fontWeight: 700 }}>{v}</div>
    </div>
  );
  return (
    <section data-screen-label="Doctor profile" style={pageSection}>
      <div style={{ ...wrap, ...col(36) }}>
        <Crumbs items={[['Home', '#/'], ['Our team', '#/team'], [dr.name]]} />
        <div style={{ ...grid(400, 'clamp(28px,5vw,64px)'), alignItems: 'start' }}>
          <div style={{ height: 'clamp(420px,52vw,600px)', minWidth: 0 }}><Photo src={dr.img} credit={dr.credit} radius={40} alt={dr.name} /></div>
          <div style={{ ...col(24), minWidth: 0 }}>
            <Eyebrow>{dr.role}</Eyebrow>
            <h1 style={h1Style('clamp(30.6px,4.2vw,54.4px)')}>{dr.name}</h1>
            <p style={lead}>{dr.bio}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 10 }}>
              {fact('Experience', dr.years + ' years')}{fact('Languages', dr.lang)}{fact('In clinic', dr.days)}
            </div>
            <div style={col(4)}>
              <span style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Education &amp; credentials</span>
              {dr.edu.map((e) => (
                <div key={e} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(0,0,0,.08)', fontSize: 15 }}>
                  <Icon d={P.cap} size={18} sw={1.8} style={{ color: ACC, flex: 'none' }} />{e}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {dr.specList.map((s) => (
                <a key={s.id} href={s.href} className="h-tint" style={{ ...chipLink, padding: '8px 14px', background: '#fff', fontSize: 14 }}>{s.name}</a>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Btn href={dr.book} style={{ padding: '0 28px' }}>{dr.bookLabel}</Btn>
              <Btn href="#/team" kind="outline">All dentists</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
