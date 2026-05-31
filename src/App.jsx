import { useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useOutlet } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import { Modals } from './components/Modals';
import FloatingContactButton from './components/WhatsAppButton';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import PillarsPage from './pages/PillarsPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function Layout({ modalsRef }) {
  const outlet = useOutlet();
  return (
    <div className="overflow-x-hidden text-on-surface bg-background antialiased selection:bg-secondary-container selection:text-on-secondary-container">
      <Header />
      <div className="flex flex-col pt-24 lg:pt-32">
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
        <ScrollToTop />
        <Routes>
          <Route element={<Layout modalsRef={modalsRef} />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/capabilities" element={<CapabilitiesPage />} />
            <Route path="/pillars" element={<PillarsPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage modalsRef={modalsRef} />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
