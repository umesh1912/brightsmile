import { useEffect, useRef, useState } from 'react';
import { DEFAULT_THEME, THEMES, docById, specById } from './data';
import { blankBooking, prefill } from './booking';
import { useRoute, useWidth } from './ui';
import Header, { TopBar } from './components/Header';
import Footer, { BackToTop, ThemePicker } from './components/Footer';
import Home from './pages/Home';
import Specialties, { SpecialtyDetail } from './pages/Specialties';
import { About, Facilities } from './pages/Practice';
import Team, { DoctorProfile } from './pages/Team';
import { Contact, Reviews } from './pages/Contact';
import Book from './pages/Book';

/** Site-level toggles (the "Tweaks" panel in the design prototype). */
const CONFIG = { showTopBar: true, showFloatingCards: true };
const MOBILE_BREAKPOINT = 1080;
const THEME_KEY = 'northgate-theme';
const KNOWN = ['home', 'specialties', 'about', 'team', 'facilities', 'reviews', 'contact', 'book'];

const readTheme = () => {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t && THEMES[t]) return t;
  } catch { /* storage unavailable */ }
  return DEFAULT_THEME;
};

export default function App() {
  const route = useRoute();
  const mobile = useWidth() < MOBILE_BREAKPOINT;
  const [theme, setTheme] = useState(readTheme);
  const [booking, setBooking] = useState(() => prefill(blankBooking(), route));

  // Apply theme tokens as CSS custom properties on <html>.
  useEffect(() => {
    const st = document.documentElement.style;
    Object.entries(THEMES[theme]).forEach(([k, v]) => st.setProperty('--' + k, v));
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
  }, [theme]);

  // Booking deep links (#/book/spec/<id>, #/book/doc/<id>) prefill the wizard; state persists across pages otherwise.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (route.page === 'book' && route.id) setBooking((b) => prefill(b.done ? blankBooking() : b, route));
  }, [route]);

  const page = KNOWN.includes(route.page) ? route.page : 'home';
  const sp = page === 'specialties' ? specById(route.id) : undefined;
  const dr = page === 'team' ? docById(route.id) : undefined;

  useEffect(() => {
    const name = sp?.name || dr?.name || (page === 'home' ? '' : page[0].toUpperCase() + page.slice(1));
    document.title = (name ? name + ' · ' : '') + 'Northgate Dental Specialists';
  }, [page, sp, dr]);

  let content;
  switch (page) {
    case 'specialties': content = sp ? <SpecialtyDetail sp={sp} /> : <Specialties />; break;
    case 'about': content = <About />; break;
    case 'team': content = dr ? <DoctorProfile dr={dr} /> : <Team />; break;
    case 'facilities': content = <Facilities />; break;
    case 'reviews': content = <Reviews />; break;
    case 'contact': content = <Contact />; break;
    case 'book': content = <Book b={booking} setBooking={setBooking} />; break;
    default: content = <Home showFloat={CONFIG.showFloatingCards} />;
  }

  return (
    <>
      {CONFIG.showTopBar && <TopBar />}
      <Header page={page} mobile={mobile} />
      <main>{content}</main>
      <Footer />
      <ThemePicker theme={theme} onPick={setTheme} />
      <BackToTop />
    </>
  );
}
