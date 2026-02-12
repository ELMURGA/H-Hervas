import { useState, useEffect, useRef, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import translations from './i18n/translations';
import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import MenuDelDia from './components/MenuDelDia';
import MenuSection from './components/MenuSection';
import Arroces from './components/Arroces';
import Gallery from './components/Gallery';
import Celebraciones from './components/Celebraciones';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MenuPage from './components/MenuPage';
import LegalNotice from './components/LegalNotice';
import PrivacyPolicy from './components/PrivacyPolicy';
import CookiesPolicy from './components/CookiesPolicy';
import ReservationPage from './components/ReservationPage';
import AdminLogin from './components/admin/AdminLogin';
import AdminPanel from './components/admin/AdminPanel';
import ProtectedRoute from './components/admin/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import WhatsAppButton from './components/WhatsAppButton';

function HomePage({ lang, currentT }) {
  const [activeCategory, setActiveCategory] = useState('entrantes');

  return (
    <>
      <Hero currentT={currentT} />
      <Intro lang={lang} />
      <MenuDelDia lang={lang} />
      <MenuSection
        lang={lang}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        currentT={currentT}
      />
      <Arroces lang={lang} />
      <Gallery lang={lang} />
      <Celebraciones lang={lang} />
      <Reviews lang={lang} currentT={currentT} />
      <Contact currentT={currentT} />
      <Footer currentT={currentT} />
    </>
  );
}

export default function App() {
  const [lang, setLang] = useState('es');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const menuOpenRef = useRef(false);

  // Keep refs in sync to avoid re-adding the listener
  useEffect(() => { menuOpenRef.current = isMenuOpen; }, [isMenuOpen]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const isScrolled = window.scrollY > 50;
        if (scrolledRef.current !== isScrolled) {
          scrolledRef.current = isScrolled;
          setScrolled(isScrolled);
        }
        if (menuOpenRef.current) setIsMenuOpen(false);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentT = translations[lang];

  return (
    <AuthProvider>
    <Router>
      <ScrollToTop />
      <div className="font-sans text-slate-600 bg-slate-50 min-h-screen flex flex-col">
        <WhatsAppButton />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header
                  scrolled={scrolled}
                  lang={lang}
                  setLang={setLang}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                  currentT={currentT}
                />
                <HomePage lang={lang} currentT={currentT} />
              </>
            }
          />
          <Route
            path="/carta"
            element={
              <MenuPage lang={lang} setLang={setLang} currentT={currentT} />
            }
          />
          <Route
            path="/aviso-legal"
            element={
              <>
                <Header
                  scrolled={scrolled}
                  lang={lang}
                  setLang={setLang}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                  currentT={currentT}
                  forceDark
                />
                <LegalNotice currentT={currentT} />
                <Footer currentT={currentT} />
              </>
            }
          />
          <Route
            path="/privacidad"
            element={
              <>
                <Header
                  scrolled={scrolled}
                  lang={lang}
                  setLang={setLang}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                  currentT={currentT}
                  forceDark
                />
                <PrivacyPolicy currentT={currentT} />
                <Footer currentT={currentT} />
              </>
            }
          />
          <Route
            path="/cookies"
            element={
              <>
                <Header
                  scrolled={scrolled}
                  lang={lang}
                  setLang={setLang}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                  currentT={currentT}
                  forceDark
                />
                <CookiesPolicy currentT={currentT} />
                <Footer currentT={currentT} />
              </>
            }
          />
          <Route
            path="/reservas"
            element={
              <>
                <Header
                  scrolled={scrolled}
                  lang={lang}
                  setLang={setLang}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                  currentT={currentT}
                  forceDark
                />
                <ReservationPage lang={lang} currentT={currentT} />
                <Footer currentT={currentT} />
              </>
            }
          />
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/panel"
            element={
              <ProtectedRoute>
                <AdminPanel />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
    </AuthProvider>
  );
}
