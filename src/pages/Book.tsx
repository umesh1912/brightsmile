import { CSSProperties, Dispatch, SetStateAction, useEffect, useState } from 'react';
import { api } from '../api';
import { CLINIC, DOCS, IC, SPECS, specById, docById } from '../data';
import {
  AFT, BOOKING_WINDOW_DAYS, Booking, MO, MORN, Patient, blankBooking, googleCalUrl, keyOf, longOf,
  Taken, durationMin, nextAvail, slotOpen, takenKey, today, validate,
} from '../booking';
import { ACC, BG, Crumbs, HI, INK, Icon, P, SUB, Split, TINT, col, grid, h1Style, iconBox, wrap } from '../ui';

const BD = 'rgba(0,0,0,.12)';
const sel = (on: boolean): CSSProperties => ({ background: on ? INK : '#fff', border: `1px solid ${on ? 'transparent' : BD}`, color: on ? '#fff' : INK });
const stepTitle: CSSProperties = { fontSize: 22 };
const label: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 500 };
const STEPS = ['Service', 'Dentist', 'Date & time', 'Details', 'Confirm'];

function Segmented({ options, value, onChange }: { options: [string, string][]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 999, background: BG }}>
      {options.map(([v, l]) => {
        const on = v === value;
        return (
          <button key={v} type="button" role="radio" aria-checked={on} onClick={() => onChange(v)}
            style={{ height: 38, padding: '0 16px', borderRadius: 999, border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer', background: on ? INK : 'transparent', color: on ? '#fff' : INK }}>{l}</button>
        );
      })}
    </div>
  );
}

export default function Book({ b, setBooking }: { b: Booking; setBooking: Dispatch<SetStateAction<Booking>> }) {
  const f = b.f;
  const setB = (p: Partial<Booking> | ((B: Booking) => Partial<Booking>)) =>
    setBooking((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p), err: '' }));
  const setF = (k: keyof Patient) => (e: { target: { value: string; checked?: boolean; type?: string } }) => {
    const v = e.target.type === 'checkbox' ? !!e.target.checked : e.target.value;
    setBooking((s) => ({ ...s, err: '', f: { ...s.f, [k]: v } }));
  };

  const specName = specById(b.spec)?.name || '';
  const docName = b.assignedDoc || (b.doc === 'any' ? 'First available' : docById(b.doc)?.name || '');
  const when = b.date && b.time ? `${longOf(b.date)} at ${b.time}` : '';
  const visitLbl = b.visit === 'video' ? 'Video consult' : 'In clinic';
  const sumRows = [
    { k: 'Service', v: specName }, { k: 'Visit type', v: visitLbl }, { k: 'Dentist', v: docName },
    { k: 'Date & time', v: when }, { k: 'Patient', v: `${f.name}${f.newPt ? ' · New patient' : ''}` },
  ];

  const next = async () => {
    if (b.submitting) return;
    const err = validate(b);
    if (err) return setBooking((s) => ({ ...s, err }));
    if (b.step < 4) return setB({ step: b.step + 1 });
    setB({ submitting: true });
    const r = await api<{ ref: string; doc: string; emailSent: boolean }>('appointments', {
      spec: b.spec, doc: b.doc, visit: b.visit, date: b.date, time: b.time, f: b.f, website: b.website,
    });
    if (r.ok) return setBooking((s) => ({ ...s, submitting: false, done: true, ref: r.ref, assignedDoc: r.doc, emailSent: r.emailSent, err: '' }));
    // Someone else took the slot: send them back to pick another time.
    if (r.code === 'SLOT_TAKEN') return setBooking((s) => ({ ...s, submitting: false, step: 2, time: null, err: r.error }));
    setBooking((s) => ({ ...s, submitting: false, err: r.error }));
  };

  return (
    <section data-screen-label="Booking" style={{ padding: 'clamp(24px,5vw,56px) 16px clamp(64px,9vw,120px)' }}>
      <div style={{ ...wrap, ...col(32) }}>
        <div style={{ ...col(14), padding: '0 8px' }}>
          <Crumbs items={[['Home', '#/'], ['Book an appointment']]} />
          <h1 style={h1Style()}><Split a="Book your visit" b="in about a minute." /></h1>
        </div>

        {b.done ? <Done b={b} sumRows={sumRows} specName={specName} onReset={() => setBooking(blankBooking())} /> : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ flex: '999 1 600px', minWidth: 0, background: '#fff', borderRadius: 36, boxShadow: '0 24px 64px rgba(0,0,0,.06)', overflow: 'hidden' }}>
              <div style={{ height: 4, background: BG }}><div style={{ height: '100%', width: (b.step / 4) * 100 + '%', background: ACC, transition: 'width .3s' }} /></div>
              <ol style={{ display: 'flex', gap: 6, padding: '18px 20px 0', margin: 0, listStyle: 'none', overflowX: 'auto' }}>
                {STEPS.map((l, i) => {
                  const done = i < b.step, cur = i === b.step;
                  return (
                    <li key={l}>
                      <button type="button" onClick={() => done && setB({ step: i })} aria-current={cur ? 'step' : undefined} disabled={!done && !cur}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 'none', padding: '6px 14px 6px 6px', borderRadius: 999, border: 'none', cursor: done ? 'pointer' : 'default', background: cur ? TINT : 'transparent' }}>
                        <span style={{ ...iconBox(28, 999, done ? INK : cur ? HI : BG, done ? HI : INK), fontSize: 13, fontWeight: 700 }}>{done ? '✓' : i + 1}</span>
                        <span style={{ fontSize: 13, fontWeight: cur ? 700 : 500, color: INK, opacity: cur || done ? 1 : 0.6, whiteSpace: 'nowrap' }}>{l}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div style={{ padding: 'clamp(20px,4vw,36px)', minHeight: 420, ...col(22) }}>
                {b.step === 0 && <StepService b={b} setB={setB} />}
                {b.step === 1 && <StepDentist b={b} setB={setB} />}
                {b.step === 2 && <StepWhen b={b} setB={setB} />}
                {b.step === 3 && (
                  <>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <span className="heading" style={stepTitle}>Your details</span>
                      <Segmented options={[['new', 'New patient'], ['ret', 'Returning']]} value={f.newPt ? 'new' : 'ret'}
                        onChange={(v) => setBooking((s) => ({ ...s, f: { ...s.f, newPt: v === 'new' } }))} />
                    </div>
                    <div style={grid(240, 16)}>
                      <label style={label}>Full name *<input className="field" autoComplete="name" value={f.name} onChange={setF('name')} placeholder="Jane Doe" /></label>
                      <label style={label}>Date of birth<input className="field" type="date" autoComplete="bday" value={f.dob} onChange={setF('dob')} /></label>
                      <label style={label}>Mobile phone *<input className="field" type="tel" autoComplete="tel" value={f.phone} onChange={setF('phone')} placeholder="(415) 555-0100" /></label>
                      <label style={label}>Email *<input className="field" type="email" autoComplete="email" value={f.email} onChange={setF('email')} placeholder="jane@email.com" /></label>
                      <label style={label}>Insurance
                        <select className="field" value={f.ins} onChange={setF('ins')}>
                          <option value="">No insurance / self-pay</option>
                          {['Delta Dental', 'Cigna', 'MetLife', 'Aetna', 'Other PPO'].map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </label>
                    </div>
                    <label style={label}>Anything we should know?<textarea className="field" rows={3} value={f.notes} onChange={setF('notes')} placeholder="Symptoms, concerns, accessibility needs" /></label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, cursor: 'pointer' }}>
                      <input type="checkbox" checked={f.sms} onChange={setF('sms')} style={{ width: 18, height: 18 }} />Send me text reminders before my visit
                    </label>
                  </>
                )}
                {b.step === 4 && (
                  <>
                    <span className="heading" style={stepTitle}>Review and confirm</span>
                    <div style={grid(220, 10)}>
                      {sumRows.map((r) => (
                        <div key={r.k} style={{ padding: 18, ...col(4), borderRadius: 20, background: BG }}>
                          <span style={{ fontSize: 12, color: SUB }}>{r.k}</span><span style={{ fontSize: 15, fontWeight: 600 }}>{r.v}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ ...col(8), padding: 18, borderRadius: 20, border: '1px solid rgba(0,0,0,.1)', fontSize: 14, lineHeight: 1.55, color: SUB }}>
                      <span><strong style={{ color: INK }}>Location:</strong> {CLINIC.street}, {CLINIC.city}. Please arrive 10 minutes early.</span>
                      <span><strong style={{ color: INK }}>Cancellation:</strong> Free up to 24 hours before your visit.</span>
                    </div>
                  </>
                )}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={b.website ?? ''}
                  onChange={(e) => setBooking((s) => ({ ...s, website: e.target.value }))} style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
                {b.err && <span role="alert" style={{ fontSize: 14, color: '#C2410C', fontWeight: 500 }}>{b.err}</span>}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '18px 24px', borderTop: '1px solid rgba(0,0,0,.06)' }}>
                <div>{b.step > 0 && (
                  <button type="button" onClick={() => setB((B) => ({ step: Math.max(0, B.step - 1) }))} style={{ height: 50, padding: '0 22px', borderRadius: 999, border: '1px solid rgba(0,0,0,.16)', background: '#fff', color: INK, fontSize: 15, fontWeight: 500, cursor: 'pointer' }}>Back</button>
                )}</div>
                <button type="button" onClick={next} disabled={b.submitting} aria-busy={b.submitting} className="h-dark" style={{ opacity: b.submitting ? 0.7 : 1, cursor: b.submitting ? 'wait' : 'pointer', height: 50, padding: '0 28px', borderRadius: 999, border: 'none', background: INK, color: '#fff', fontSize: 15, fontWeight: 500 }}>
                  {b.step === 4 ? (b.submitting ? 'Booking…' : 'Confirm appointment') : 'Continue'}
                </button>
              </div>
            </div>

            <aside style={{ flex: '1 1 300px', minWidth: 0, position: 'sticky', top: 104, ...col(14) }}>
              <div style={{ background: INK, color: '#fff', borderRadius: 32, padding: 26, ...col(4) }}>
                <span style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Your appointment</span>
                {([[0, 'Service', specName], [0, 'Visit type', visitLbl], [1, 'Dentist', docName], [2, 'Date & time', when], [3, 'Patient', f.name]] as [number, string, string][]).map(([st, k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, padding: '12px 0', borderTop: '1px solid rgba(255,255,255,.12)' }}>
                    <div style={{ ...col(2), minWidth: 0 }}>
                      <span style={{ fontSize: 12, opacity: 0.6 }}>{k}</span>
                      <span style={{ fontSize: 15, fontWeight: 500, opacity: v ? 1 : 0.5 }}>{v || 'Not selected yet'}</span>
                    </div>
                    {!!v && b.step > st && (
                      <button type="button" onClick={() => setB({ step: st })} style={{ border: 'none', background: 'transparent', color: HI, fontSize: 13, fontWeight: 600, cursor: 'pointer', padding: 0 }}>Edit</button>
                    )}
                  </div>
                ))}
              </div>
              <div style={{ background: '#fff', borderRadius: 28, padding: 22, ...col(10) }}>
                <span style={{ fontSize: 15, fontWeight: 700 }}>Prefer to call?</span>
                <span style={{ fontSize: 14, color: SUB, lineHeight: 1.5 }}>Our front desk can book for you Mon–Sat, 8 AM – 6 PM.</span>
                <a href={CLINIC.phoneHref} style={{ fontWeight: 600, color: ACC }}>{CLINIC.phone}</a>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

type StepProps = { b: Booking; setB: (p: Partial<Booking> | ((B: Booking) => Partial<Booking>)) => void };

function StepService({ b, setB }: StepProps) {
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <span className="heading" style={stepTitle}>What do you need help with?</span>
        <Segmented options={[['office', 'In clinic'], ['video', 'Video consult']]} value={b.visit} onChange={(v) => setB({ visit: v as Booking['visit'] })} />
      </div>
      {b.spec === 'emergency' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px', borderRadius: 20, background: '#FFF1E6', color: '#7C2D12' }}>
          <span style={{ fontSize: 14, fontWeight: 500 }}>In severe pain or bleeding? Call now and we’ll see you today.</span>
          <a href={CLINIC.emergencyHref} style={{ padding: '10px 16px', borderRadius: 999, background: '#7C2D12', color: '#fff', fontSize: 14, fontWeight: 600 }}>{CLINIC.emergency}</a>
        </div>
      )}
      <div style={grid(210, 10, true)}>
        {SPECS.map((s) => {
          const on = b.spec === s.id;
          return (
            <button key={s.id} type="button" aria-pressed={on}
              onClick={() => setB((B) => ({
                spec: s.id,
                // keep a chosen dentist only if they provide the new service
                doc: B.doc && B.doc !== 'any' && !docById(B.doc)!.specs.includes(s.id) ? null : B.doc,
                step: 1,
              }))}
              style={{ display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', padding: 14, borderRadius: 20, cursor: 'pointer', ...sel(on) }}>
              <span style={iconBox(40, 12, on ? HI : TINT, on ? INK : ACC)}><Icon d={s.icon} /></span>
              <span style={col(2)}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</span>
                <span style={{ fontSize: 12, opacity: 0.7 }}>{s.len}</span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function StepDentist({ b, setB }: StepProps) {
  const list = [
    { id: 'any', name: 'First available', role: 'Earliest opening with any qualified dentist', img: '' },
    ...DOCS.filter((d) => !b.spec || d.specs.includes(b.spec)),
  ];
  return (
    <>
      <span className="heading" style={stepTitle}>Choose your dentist</span>
      <div style={grid(280, 10, true)}>
        {list.map((d) => {
          const on = b.doc === d.id;
          return (
            <button key={d.id} type="button" aria-pressed={on} onClick={() => setB({ doc: d.id, time: null, step: 2 })}
              style={{ display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left', padding: 14, borderRadius: 22, cursor: 'pointer', ...sel(on) }}>
              {d.img
                ? <span className="ph" style={{ width: 56, height: 56, flex: 'none', borderRadius: 999, overflow: 'hidden' }}><img src={d.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></span>
                : <span style={iconBox(56, 999, HI, INK)}><Icon d={IC.bolt} size={24} sw={1.8} /></span>}
              <span style={{ ...col(3), minWidth: 0 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{d.name}</span>
                <span style={{ fontSize: 13, opacity: 0.75 }}>{d.role}</span>
                <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.9 }}>Next: {nextAvail(d.id, b.spec)}</span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function StepWhen({ b, setB }: StepProps) {
  const T = today();
  const base = new Date(T.getFullYear(), T.getMonth() + b.mOff, 1);
  const max = new Date(T); max.setDate(max.getDate() + BOOKING_WINDOW_DAYS);
  const maxM = (max.getFullYear() - T.getFullYear()) * 12 + max.getMonth() - T.getMonth();
  const dim = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  const navBtn = (dis: boolean): CSSProperties => ({ width: 38, height: 38, borderRadius: 999, border: '1px solid rgba(0,0,0,.14)', background: '#fff', color: INK, cursor: dis ? 'default' : 'pointer', opacity: dis ? 0.35 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' });
  const [taken, setTaken] = useState<{ date: string; set: Taken } | null>(null);
  useEffect(() => {
    if (!b.date) return;
    let live = true;
    api<{ taken: { time: string; doc: string }[] }>('availability?date=' + b.date).then((r) => {
      if (live) setTaken({ date: b.date!, set: new Set(r.ok ? r.taken.map((x) => takenKey(b.date!, x.time, x.doc)) : []) });
    });
    return () => { live = false; };
  }, [b.date]);
  const loading = !!b.date && taken?.date !== b.date;
  const slotBtns = (arr: string[]) => arr.map((t, i) => {
    const off = !b.date || loading || !slotOpen(b.date, b.doc, b.spec, t, i, taken?.set);
    return (
      <button key={t} type="button" disabled={off} aria-pressed={b.time === t} onClick={() => !off && setB({ time: t })}
        style={{ height: 44, borderRadius: 999, fontSize: 14, fontWeight: 500, cursor: off ? 'not-allowed' : 'pointer', opacity: off ? 0.35 : 1, textDecoration: off ? 'line-through' : 'none', ...sel(b.time === t) }}>{t}</button>
    );
  });
  const slotHead: CSSProperties = { fontSize: 12, fontWeight: 600, color: SUB, textTransform: 'uppercase', letterSpacing: '.06em' };
  const slotGrid: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(92px,1fr))', gap: 8 };

  return (
    <>
      <span className="heading" style={stepTitle}>Pick a date and time</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 300px', minWidth: 0, padding: 18, borderRadius: 26, border: '1px solid rgba(0,0,0,.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <button type="button" aria-label="Previous month" disabled={b.mOff <= 0} onClick={() => setB((B) => ({ mOff: Math.max(0, B.mOff - 1) }))} style={navBtn(b.mOff <= 0)}><Icon d={P.chevronLeft} size={16} sw={2} /></button>
            <span style={{ fontSize: 16, fontWeight: 700 }} aria-live="polite">{MO[base.getMonth()]} {base.getFullYear()}</span>
            <button type="button" aria-label="Next month" disabled={b.mOff >= maxM} onClick={() => setB((B) => ({ mOff: Math.min(maxM, B.mOff + 1) }))} style={navBtn(b.mOff >= maxM)}><Icon d={P.chevronRight} size={16} sw={2} /></button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))', gap: 4, textAlign: 'center', fontSize: 12, opacity: 0.55, marginBottom: 6 }}>
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d}>{d}</span>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))', gap: 4 }}>
            {Array.from({ length: base.getDay() }, (_, i) => <span key={'e' + i} />)}
            {Array.from({ length: dim }, (_, i) => {
              const n = i + 1;
              const d = new Date(base.getFullYear(), base.getMonth(), n);
              const k = keyOf(d);
              const dis = d <= T || d.getDay() === 0 || d > max;
              const on = b.date === k;
              return (
                <button key={k} type="button" disabled={dis} aria-pressed={on} aria-label={longOf(k)} onClick={() => !dis && setB({ date: k, time: null })}
                  style={{ aspectRatio: '1', borderRadius: 999, border: 'none', fontSize: 14, fontWeight: on ? 700 : 500, cursor: dis ? 'default' : 'pointer', background: on ? INK : dis ? 'transparent' : BG, color: on ? '#fff' : INK, opacity: dis ? 0.3 : 1 }}>{n}</button>
              );
            })}
          </div>
        </div>
        <div style={{ flex: '1 1 260px', minWidth: 0, ...col(14) }}>
          {!b.date ? (
            <div style={{ padding: 28, borderRadius: 24, background: BG, fontSize: 15, color: SUB, textAlign: 'center' }}>Select a date to see available times.</div>
          ) : (
            <>
              <span style={{ fontSize: 16, fontWeight: 700 }}>{longOf(b.date)}{loading && <span style={{ fontWeight: 400, color: SUB, fontSize: 14 }}> · checking availability…</span>}</span>
              <span style={slotHead}>Morning</span>
              <div style={slotGrid}>{slotBtns(MORN)}</div>
              <span style={slotHead}>Afternoon</span>
              <div style={slotGrid}>{slotBtns(AFT)}</div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function Done({ b, sumRows, specName, onReset }: { b: Booking; sumRows: { k: string; v: string }[]; specName: string; onReset: () => void }) {
  const gcal = googleCalUrl(b.date, b.time, durationMin(specById(b.spec)?.len || ''), `${specName} – New Brighter Smiles`, b.visit === 'video' ? 'Video consult' : `New Brighter Smiles, ${CLINIC.street}, ${CLINIC.city}`);
  return (
    <div style={{ background: '#fff', borderRadius: 40, padding: 'clamp(32px,6vw,72px) clamp(20px,5vw,64px)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 18, maxWidth: 820, width: '100%', margin: '0 auto' }}>
      <div style={iconBox(80, 999, HI, INK)}><Icon d={P.check} size={36} sw={2.4} /></div>
      <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: ACC }}>BOOKING {b.ref}</span>
      <h2 className="heading" style={{ margin: 0, fontSize: 'clamp(23.8px,3.4vw,37.4px)' }}>You’re booked, {b.f.name.trim().split(' ')[0]}.</h2>
      <div style={{ width: '100%', ...grid(200, 10), textAlign: 'left', marginTop: 8 }}>
        {sumRows.map((r) => (
          <div key={r.k} style={{ padding: 16, ...col(4), borderRadius: 20, background: BG }}>
            <span style={{ fontSize: 12, color: SUB }}>{r.k}</span><span style={{ fontSize: 15, fontWeight: 600 }}>{r.v}</span>
          </div>
        ))}
      </div>
      {b.emailSent ? (
        <span style={{ fontSize: 14, color: SUB }}>We’ve emailed your confirmation and a calendar invite to <strong style={{ color: INK }}>{b.f.email}</strong>. Can’t find it? Check your spam folder.</span>
      ) : (
        <span role="status" style={{ fontSize: 14, color: '#7C2D12', background: '#FFF1E6', padding: '12px 16px', borderRadius: 16 }}>
          Your appointment is booked, but we couldn’t send the confirmation email. Please note your reference <strong>{b.ref}</strong>; our front desk will contact you, or call {CLINIC.phone}.
        </span>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
        <a href={gcal} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 50, padding: '0 22px', borderRadius: 999, background: INK, color: '#fff', fontWeight: 500 }}>Add to Google Calendar</a>
        <button type="button" onClick={onReset} style={{ height: 50, padding: '0 22px', borderRadius: 999, border: '1px solid rgba(0,0,0,.16)', background: '#fff', color: INK, fontSize: 15, fontWeight: 500, cursor: 'pointer' }}>Book another</button>
        <a href="#/" style={{ display: 'inline-flex', alignItems: 'center', height: 50, padding: '0 22px', borderRadius: 999, fontWeight: 500 }}>Back to home</a>
      </div>
    </div>
  );
}
