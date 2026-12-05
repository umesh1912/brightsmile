import { CSSProperties, ReactNode, useEffect, useState } from 'react';

/* ---------- tokens ---------- */
export const INK = 'var(--ink)';
export const ACC = 'var(--acc)';
export const HI = 'var(--hi)';
export const TINT = 'var(--tint)';
export const BG = 'var(--bg)';
export const SUB = 'var(--sub)';

export const wrap: CSSProperties = { maxWidth: 1280, margin: '0 auto' };
export const col = (gap: number | string): CSSProperties => ({ display: 'flex', flexDirection: 'column', gap });
export const grid = (min: number, gap: number | string = 16, fill = false): CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${fill ? 'auto-fill' : 'auto-fit'},minmax(min(100%,${min}px),1fr))`,
  gap,
});
export const iconBox = (size: number, radius: number, bg: string, fg: string): CSSProperties => ({
  width: size, height: size, flex: 'none', borderRadius: radius, background: bg, color: fg,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
});
export const pageSection: CSSProperties = { padding: 'clamp(24px,5vw,56px) 24px clamp(64px,9vw,120px)' };
export const card = (radius = 30, pad: number | string = 28): CSSProperties => ({ background: '#fff', borderRadius: radius, padding: pad });

/* ---------- hooks ---------- */
export function useWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

export type Route = { page: string; id: string | null; arg: string | null };
export const parseHash = (): Route => {
  const p = location.hash.replace(/^#\/?/, '').split('/');
  return { page: p[0] || 'home', id: p[1] || null, arg: p[2] || null };
};

export function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const on = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

/* ---------- icons ---------- */
export function Icon({ d, size = 20, sw = 1.7, style }: { d: string; size?: number; sw?: number; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
export const P = {
  check: 'M5 12.5l4.5 4.5L19 7',
  arrowUpRight: 'M7 17L17 7M8 7h9v9',
  chevronDown: 'M6 9l6 6 6-6',
  chevronLeft: 'M15 6l-6 6 6 6',
  chevronRight: 'M9 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowUp: 'M12 19V5M5 12l7-7 7 7',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21zM12 7a2.5 2.5 0 110 5 2.5 2.5 0 010-5z',
  clock: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 7v5l3 2',
  cap: 'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5',
  palette: 'M12 3a9 9 0 100 18c1 0 1.5-.8 1.5-1.5 0-.9-.7-1.2-.7-2s.6-1.5 1.5-1.5H17a4 4 0 004-4c0-4.4-4-9-9-9z',
};

/* ---------- photo (replaces the prototype's <image-slot>) ---------- */
function Credit({ text }: { text: string }) {
  const m = /^Photo by (.+) on Unsplash$/.exec(text);
  const utm = '?utm_source=new_brighter_smiles&utm_medium=referral';
  return (
    <span className="photo-credit">
      {m ? (
        <>Photo by {m[1]} on <a href={'https://unsplash.com/' + utm} target="_blank" rel="noreferrer">Unsplash</a></>
      ) : text}
    </span>
  );
}

export function Photo({ src, credit, radius = 28, alt = '', style }: {
  src: string; credit?: string; radius?: number; alt?: string; style?: CSSProperties;
}) {
  return (
    <div className="ph" style={{ position: 'relative', width: '100%', height: '100%', borderRadius: radius, overflow: 'hidden', ...style }}>
      <img src={src} alt={alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      {credit && <Credit text={credit} />}
    </div>
  );
}

/* ---------- type ---------- */
export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span style={{
      alignSelf: 'flex-start', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600,
      background: dark ? 'rgba(255,255,255,.1)' : TINT, color: dark ? HI : ACC,
    }}>{children}</span>
  );
}

export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: SUB }}>
      {items.map(([label, href], i) => (
        <span key={i}>
          {i > 0 && ' / '}
          {href ? <a href={href} style={{ color: SUB }}>{label}</a> : label}
        </span>
      ))}
    </nav>
  );
}

/** Heading whose second half is set in the accent colour (the design's replacement for italics). */
export function Split({ a, b, light }: { a: string; b?: string; light?: boolean }) {
  return <>{a}{b && <> <span style={{ color: light ? HI : ACC }}>{b}</span></>}</>;
}

export const h1Style = (size = 'clamp(34px,5.1vw,68px)'): CSSProperties => ({
  margin: 0, fontSize: size, lineHeight: 1.08, fontFamily: 'var(--display)', letterSpacing: '-0.01em', fontWeight: 700, textWrap: 'balance' as never,
});
export const h2Style = (size = 'clamp(25.5px,3.2vw,40.8px)'): CSSProperties => ({
  margin: 0, fontSize: size, lineHeight: 1.1, fontFamily: 'var(--display)', letterSpacing: '-0.01em', fontWeight: 700, textWrap: 'balance' as never,
});
export const lead: CSSProperties = { margin: 0, fontSize: 18, lineHeight: 1.65, color: SUB, textWrap: 'pretty' as never };

/* ---------- buttons ---------- */
type BtnKind = 'dark' | 'outline' | 'hi';
export function Btn({ href, kind = 'dark', h = 56, children, onClick, style, target }: {
  href?: string; kind?: BtnKind; h?: number; children: ReactNode; onClick?: () => void; style?: CSSProperties; target?: string;
}) {
  const base: CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: h,
    padding: '0 26px', borderRadius: 999, fontWeight: 500, fontSize: h >= 56 ? 16 : 15, cursor: 'pointer',
    whiteSpace: 'nowrap', border: 'none',
  };
  const kinds: Record<BtnKind, CSSProperties> = {
    dark: { background: INK, color: '#fff' },
    outline: { border: '1px solid rgba(0,0,0,.16)', background: 'transparent', color: INK, padding: '0 24px' },
    hi: { background: HI, color: INK, fontWeight: 600 },
  };
  const cls = kind === 'dark' ? 'h-dark' : kind === 'outline' ? 'h-white' : undefined;
  const s = { ...base, ...kinds[kind], ...style };
  if (href) return <a href={href} target={target} rel={target ? 'noreferrer' : undefined} className={cls} style={s}>{children}</a>;
  return <button type="button" onClick={onClick} className={cls} style={s}>{children}</button>;
}

/** Dark pill CTA with the lime arrow disc. */
export function ArrowBtn({ href, children, h = 56 }: { href: string; children: ReactNode; h?: number }) {
  const disc = h >= 56 ? 38 : 30;
  return (
    <a href={href} className="h-dark" style={{
      display: 'inline-flex', alignItems: 'center', gap: h >= 56 ? 10 : 8, height: h,
      padding: h >= 56 ? '0 10px 0 26px' : '0 8px 0 20px', borderRadius: 999, background: INK, color: '#fff',
      fontWeight: 500, fontSize: h >= 56 ? 16 : 14, whiteSpace: 'nowrap',
    }}>
      {children}
      <span style={iconBox(disc, 999, HI, INK)}><Icon d={P.arrowUpRight} size={h >= 56 ? 16 : 14} sw={2.2} /></span>
    </a>
  );
}

export function CheckDot({ bg = INK, fg = HI }: { bg?: string; fg?: string }) {
  return <span style={iconBox(26, 999, bg, fg)}><Icon d={P.check} size={13} sw={2.8} /></span>;
}

export function Stat({ value, label, hi }: { value: string; label: string; hi?: boolean }) {
  return (
    <div style={{ padding: 28, borderRadius: 28, background: hi ? HI : '#fff', color: INK }}>
      <div style={{ fontSize: 44, fontWeight: 700, fontFamily: 'var(--display)', letterSpacing: '-0.01em' }}>{value}</div>
      <div style={{ fontSize: 14, color: hi ? INK : SUB }}>{label}</div>
    </div>
  );
}
