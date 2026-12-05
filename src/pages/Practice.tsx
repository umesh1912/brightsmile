import { AMEN, FAC, IMG, STERIL, TIMELINE, VALUES } from '../data';
import { ACC, Btn, CheckDot, Crumbs, Eyebrow, HI, INK, Icon, Photo, SUB, Split, Stat, TINT, card, col, grid, h1Style, h2Style, iconBox, lead, pageSection, wrap } from '../ui';

export function About() {
  return (
    <section data-screen-label="About" style={pageSection}>
      <div style={{ ...wrap, ...col('clamp(56px,8vw,104px)') }}>
        <div style={col(28)}>
          <div style={{ ...grid(440, 32), alignItems: 'end' }}>
            <div style={{ ...col(18), minWidth: 0 }}>
              <Crumbs items={[['Home', '#/'], ['About us']]} />
              <h1 style={h1Style()}><Split a="A multi-specialty practice" b="built around the patient." /></h1>
            </div>
            <p style={lead}>Since 2009, New Brighter Smiles has brought general dentists and board-certified specialists together in one Union Square building, so patients get complete care without being sent across town.</p>
          </div>
          <div style={{ height: 'clamp(300px,44vw,580px)' }}><Photo {...IMG.aboutWide} radius={40} alt="New Brighter Smiles clinic interior" /></div>
        </div>

        <div style={{ ...grid(440, 'clamp(32px,5vw,64px)'), alignItems: 'center' }}>
          <div style={{ ...col(20), minWidth: 0 }}>
            <Eyebrow>Our story</Eyebrow>
            <h2 style={h2Style()}>One building, one record, one plan.</h2>
            <p style={{ ...lead, fontSize: 17, lineHeight: 1.7 }}>New Brighter Smiles opened in 2009 with a simple idea: patients shouldn’t have to travel between offices to get complete care. Our general dentists and board-certified specialists share one building, one set of records and one treatment plan.</p>
            <p style={{ ...lead, fontSize: 17, lineHeight: 1.7 }}>That means fewer referrals, fewer repeat X-rays and a care team that already knows your history when you walk in.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gridTemplateRows: '240px 240px', gap: 14, minWidth: 0 }}>
            <div style={{ gridRow: 'span 2', minWidth: 0 }}><Photo {...IMG.about1} alt="Reception" /></div>
            <div style={{ minWidth: 0 }}><Photo {...IMG.about2} alt="Treatment room" /></div>
            <div style={{ minWidth: 0 }}><Photo {...IMG.about3} alt="Team at work" /></div>
          </div>
        </div>

        <div style={grid(220, 14)}>
          <Stat value="2009" label="Founded in Union Square" />
          <Stat value="12" label="Specialties under one roof" />
          <Stat value="14" label="Private treatment rooms" />
          <Stat value="4.9" label="From 1,240 Google reviews" hi />
        </div>

        <div style={col(28)}>
          <div style={{ ...col(14), maxWidth: 720 }}>
            <Eyebrow>What we believe</Eyebrow>
            <h2 style={h2Style()}>Four principles behind every visit.</h2>
          </div>
          <div style={grid(250, 14)}>
            {VALUES.map((v) => (
              <div key={v.t} style={{ ...card(30), ...col(14) }}>
                <span style={iconBox(52, 16, INK, HI)}><Icon d={v.icon} size={24} sw={1.8} /></span>
                <span style={{ fontSize: 19, fontWeight: 700 }}>{v.t}</span>
                <span style={{ fontSize: 15, lineHeight: 1.6, color: SUB }}>{v.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: INK, color: '#fff', borderRadius: 44, padding: 'clamp(32px,6vw,72px)', ...col(36) }}>
          <div style={col(14)}>
            <Eyebrow dark>Our journey</Eyebrow>
            <h2 style={h2Style()}>How the practice grew.</h2>
          </div>
          <div style={grid(190, 0)}>
            {TIMELINE.map((t) => (
              <div key={t.y} style={{ ...col(10), padding: '20px 18px 20px 0', borderTop: '2px solid rgba(255,255,255,.18)' }}>
                <span style={{ width: 12, height: 12, borderRadius: 999, background: HI, marginTop: -27 }} />
                <span style={{ fontSize: 27, fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em', color: HI }}>{t.y}</span>
                <span style={{ fontSize: 15, lineHeight: 1.55, opacity: 0.85 }}>{t.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={grid(300, 14)}>
          {[['In-network PPO', 'Delta Dental, Cigna, MetLife, Aetna and more'], ['Flexible financing', 'CareCredit and 0% in-house plans'], ['ADA member practice', 'California Dental Association']].map(([t, d]) => (
            <div key={t} style={{ ...card(30), ...col(10) }}>
              <span style={{ fontSize: 19, fontWeight: 700 }}>{t}</span>
              <span style={{ fontSize: 15, color: SUB }}>{d}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20, padding: 'clamp(28px,4vw,40px)', borderRadius: 36, background: TINT }}>
          <span style={{ fontSize: 'clamp(20.4px,2.5vw,28.9px)', fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em' }}>Meet the people behind the care.</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Btn href="#/team" h={52} style={{ padding: '0 24px' }}>Our team</Btn>
            <Btn href="#/facilities" kind="outline" h={52}>Facilities</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Facilities() {
  return (
    <section data-screen-label="Facilities" style={pageSection}>
      <div style={{ ...wrap, ...col('clamp(48px,7vw,96px)') }}>
        <div style={{ ...grid(440, 32), alignItems: 'end' }}>
          <div style={{ ...col(18), minWidth: 0 }}>
            <Crumbs items={[['Home', '#/'], ['Facilities']]} />
            <h1 style={h1Style()}><Split a="Equipped for diagnosis, surgery" b="and same-day restorations." /></h1>
          </div>
          <p style={lead}>Our 12th-floor practice was designed around specialist care: imaging, surgery and a dental lab sit a few steps from every treatment room.</p>
        </div>

        <div style={col(20)}>
          {FAC.map((f) => (
            <div key={f.num} style={{ display: 'flex', flexWrap: 'wrap', flexDirection: f.reverse ? 'row-reverse' : 'row', gap: 'clamp(20px,4vw,48px)', padding: 'clamp(12px,2vw,16px)', background: '#fff', borderRadius: 40, alignItems: 'stretch' }}>
              <div style={{ flex: '1.2 1 360px', minHeight: 340, minWidth: 0 }}><Photo src={f.img} credit={f.credit} radius={30} alt={f.name} /></div>
              <div style={{ flex: '1 1 340px', minWidth: 0, padding: 'clamp(12px,3vw,32px)', ...col(16), justifyContent: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: ACC }}>{f.num}</span>
                <h2 style={{ margin: 0, fontSize: 'clamp(22.1px,2.5vw,32.3px)', fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em', lineHeight: 1.08 }}>{f.name}</h2>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: SUB }}>{f.desc}</p>
                <div style={col(10)}>
                  {f.feats.map((x) => (
                    <div key={x} style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 15, fontWeight: 500 }}><CheckDot bg={HI} fg={INK} />{x}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: INK, color: '#fff', borderRadius: 44, padding: 'clamp(32px,6vw,64px)', ...col(32) }}>
          <div style={{ ...col(14), maxWidth: 720 }}>
            <Eyebrow dark>Infection control</Eyebrow>
            <h2 style={h2Style('clamp(23.8px,3.1vw,37.4px)')}>How every instrument is cleaned.</h2>
          </div>
          <div style={grid(210, 14)}>
            {STERIL.map((s) => (
              <div key={s.n} style={{ padding: 22, borderRadius: 26, background: 'rgba(255,255,255,.06)', ...col(10) }}>
                <span style={{ fontSize: 28, fontWeight: 700, color: HI }}>{s.n}</span>
                <span style={{ fontSize: 17, fontWeight: 700 }}>{s.t}</span>
                <span style={{ fontSize: 14, lineHeight: 1.55, opacity: 0.8 }}>{s.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={col(28)}>
          <h2 style={h2Style('clamp(23.8px,3.1vw,37.4px)')}><Split a="Comfort" b="built in." /></h2>
          <div style={grid(200, 12)}>
            {AMEN.map((a) => (
              <div key={a.t} style={{ padding: 22, borderRadius: 26, background: '#fff', ...col(12) }}>
                <span style={iconBox(44, 14, TINT, ACC)}><Icon d={a.icon} sw={1.8} /></span>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{a.t}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={grid(300, 14)}>
          {[
            ['Getting here', 'Powell Street BART and Muni are a short walk away. Elevators to the 12th floor are on the Sutter Street side of the lobby.'],
            ['Parking', 'Public garages are nearby on Sutter and Stockton. Ask the front desk about validation.'],
            ['Accessibility', 'Step-free access throughout, with wide doorways and an accessible restroom.'],
          ].map(([t, d]) => (
            <div key={t} style={{ padding: 28, borderRadius: 30, background: TINT, ...col(8) }}>
              <span style={{ fontSize: 18, fontWeight: 700 }}>{t}</span>
              <span style={{ fontSize: 15, lineHeight: 1.6, color: SUB }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
