import { useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useOutlet } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import { Modals } from './components/Modals';
import FloatingContactButton from './components/WhatsAppButton';
import PageTransition from './components/PageTransition';
import SEOHead from './components/SEOHead';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function Layout({ modalsRef }) {
  const outlet = useOutlet();
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden text-[var(--text-primary)] bg-[var(--bg-primary)] antialiased">
      <Header />
      <div className="flex flex-col flex-grow pt-24 lg:pt-28">
        <PageTransition>
          {outlet}
        </PageTransition>
        <Footer
          onOpenPrivacy={() => modalsRef.current?.openPrivacy()}
          onOpenTerms={() => modalsRef.current?.openTerms()}
        />
      </div>
      <Modals ref={modalsRef} />
      <FloatingContactButton />
    </div>
  );
}

export default function App() {
  const modalsRef = useRef(null);

  return (
    <LanguageProvider>
      <BrowserRouter>
        <SEOHead />
        <ScrollToTop />
        <Routes>
          <Route element={<Layout modalsRef={modalsRef} />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/capabilities" element={<CapabilitiesPage />} />
            <Route path="/solutions" element={<Navigate to="/capabilities" replace />} />
            <Route path="/pillars" element={<Navigate to="/capabilities#pillars" replace />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage modalsRef={modalsRef} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
