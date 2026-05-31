import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import IMAGES from '../data/images';

export default function Header() {
  const { lang, setLang, theme, toggleTheme, t } = useLanguage();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const getActivePage = () => {
    const path = location.pathname;
    if (path === '/about') return 'about';
    if (path === '/capabilities') return 'capabilities';
    if (path === '/pillars') return 'pillars';
    if (path === '/process') return 'process';
    if (path === '/contact') return 'contact';
    return 'home';
  };

  const activePage = getActivePage();

  const getLinkClass = (pageName) => {
    const base = "text-label-md transition-colors duration-300 py-1 px-1 nav-link-underline ";
    if (activePage === pageName) {
      return base + "text-primary font-semibold active-link";
    }
    return base + "text-on-surface-variant hover:text-primary";
  };

  const getDrawerLinkClass = (pageName) => {
    const base = "flex items-center gap-4 py-3.5 px-5 rounded-2xl transition-all duration-200 ";
    if (activePage === pageName) {
      return base + "bg-secondary/8 text-secondary font-semibold";
    }
    return base + "text-on-surface-variant hover:bg-surface-container-low hover:text-primary";
  };

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // Close drawer on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      closeDrawer();
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname, closeDrawer]);

  // Close drawer on desktop resize
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e) => { if (e.matches) closeDrawer(); };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [closeDrawer]);

  const navLinks = [
    { page: 'home', to: '/', ar: 'الرئيسية', en: 'Home', icon: 'home' },
    { page: 'about', to: '/about', ar: 'عن الشركة', en: 'About', icon: 'corporate_fare' },
    { page: 'capabilities', to: '/capabilities', ar: 'القدرات', en: 'Capabilities', icon: 'settings_suggest' },
    { page: 'pillars', to: '/pillars', ar: 'الركائز', en: 'Pillars', icon: 'filter_hdr' },
    { page: 'process', to: '/process', ar: 'العملية', en: 'Process', icon: 'route' },
    { page: 'contact', to: '/contact', ar: 'اتصل بنا', en: 'Contact Us', icon: 'mail' },
  ];

  return (
    <>
      {/* Compact floating header — flush to top (ceiling), rounded bottom edges, centered with no unused sides */}
      <header className="fixed top-0 left-1/2 -translate-x-1/2 z-50 w-[92%] lg:w-[80%] max-w-[1100px] bg-surface/85 dark:bg-[rgba(10,11,16,0.80)] backdrop-blur-2xl rounded-b-2xl border-x border-b border-outline-variant/10 dark:border-[rgba(57,219,204,0.08)] ambient-shadow-sm dark:shadow-[0_4px_32px_rgba(0,0,0,0.5),0_1px_0_rgba(57,219,204,0.06)_inset] transition-all duration-300">
        <div className="flex items-center justify-between w-full h-20 lg:h-28 px-4 md:px-6 mx-auto" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {/* Brand Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img src={IMAGES.logo} alt="Sync Logo" className="h-16 lg:h-24 w-auto hover:scale-105 transition-transform duration-200 mix-blend-multiply dark:mix-blend-normal" />
          </Link>

          {/* Desktop Nav — centered */}
          <nav className="hidden lg:flex gap-6 items-center">
            {navLinks.map((link) => (
              <Link key={link.page} className={getLinkClass(link.page)} to={link.to}>
                {t(link.ar, link.en)}
              </Link>
            ))}
          </nav>

          {/* Right Side: lang toggle + theme toggle + hamburger */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors focus:outline-none cursor-pointer"
              aria-label={t('تبديل المظهر', 'Toggle Theme')}
            >
              <span className="material-symbols-outlined text-xl">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Language Toggle */}
            <div className="lang-toggle">
              <div className="lang-toggle-indicator" data-active={lang}></div>
              <span
                className={`lang-toggle-option ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >EN</span>
              <span
                className={`lang-toggle-option ${lang === 'ar' ? 'active' : ''}`}
                onClick={() => setLang('ar')}
              >AR</span>
            </div>

            {/* Mobile Hamburger */}
            <button onClick={openDrawer} className="lg:hidden text-primary p-1.5 focus:outline-none" aria-label="Toggle menu">
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        id="mobile-drawer-backdrop"
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-[99] lg:hidden transition-opacity duration-300 ${drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeDrawer}
      />

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`fixed top-0 h-full w-[85vw] max-w-[360px] bg-surface/95 backdrop-blur-xl z-[100] p-8 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 lg:hidden ${lang === 'ar'
            ? `right-0 border-l border-outline-variant/20 ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`
            : `left-0 border-r border-outline-variant/20 ${drawerOpen ? 'translate-x-0' : '-translate-x-full'}`
          }`}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-6 mb-8">
            <div className="flex items-center gap-3">
              <img src={IMAGES.logo} alt="Sync Logo" className="h-16 w-auto mix-blend-multiply dark:mix-blend-normal" />
            </div>
            <button onClick={closeDrawer} className="text-on-surface-variant hover:text-primary p-2 focus:outline-none rounded-full hover:bg-surface-container-low transition-colors">
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          {/* Drawer Links */}
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link key={link.page} className={getDrawerLinkClass(link.page)} to={link.to} onClick={closeDrawer}>
                <span className="material-symbols-outlined text-xl">{link.icon}</span>
                <span className="text-label-md flex-grow">{t(link.ar, link.en)}</span>
                <span className="material-symbols-outlined text-sm opacity-30">{lang === 'ar' ? 'chevron_left' : 'chevron_right'}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Drawer CTA */}
        <div className="border-t border-outline-variant/15 pt-6">
          <Link to="/contact" onClick={closeDrawer} className="w-full bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary py-4 rounded-2xl text-label-md btn-hover flex items-center justify-center gap-2">
            <span>{t('طلب استشارة', 'Request Consultation')}</span>
            <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </Link>
        </div>
      </div>
    </>
  );
}
