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
    if (path === '/capabilities') return 'capabilities';
    if (path === '/process') return 'process';
    if (path === '/about') return 'about';
    if (path === '/contact') return 'contact';
    return 'home';
  };

  const activePage = getActivePage();

  const getLinkClass = (pageName) => {
    const base = 'text-sm font-medium py-1 px-1 nav-link-underline ';
    if (activePage === pageName) {
      return `${base} text-[var(--text-primary)] font-semibold active-link`;
    }
    return `${base} text-[var(--text-secondary)] hover:text-[var(--text-primary)]`;
  };

  const getDrawerLinkClass = (pageName) => {
    const base = 'flex items-center gap-3.5 py-3.5 px-4 rounded-2xl transition-colors duration-150 ';
    if (activePage === pageName) {
      return `${base} bg-[#DFE334] text-[#181D23] font-semibold`;
    }
    return `${base} text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]`;
  };

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    const timer = setTimeout(() => {
      closeDrawer();
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname, closeDrawer]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e) => {
      if (e.matches) closeDrawer();
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [closeDrawer]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  const navLinks = [
    { page: 'capabilities', to: '/capabilities', ar: 'الحلول', en: 'Solutions', icon: 'settings_suggest' },
    { page: 'process', to: '/process', ar: 'آلية العمل', en: 'Process', icon: 'route' },
    { page: 'about', to: '/about', ar: 'من نحن', en: 'About', icon: 'corporate_fare' },
    { page: 'contact', to: '/contact', ar: 'تواصل معنا', en: 'Contact', icon: 'mail' },
  ];

  return (
    <>
      {/* Floating Pill Sticky Header — z-40 (below modals at z-60) */}
      <header className="site-header fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[94%] lg:w-[88%] max-w-[1180px] rounded-full border backdrop-blur-md">
        <div
          className="flex items-center justify-between w-full h-16 lg:h-[72px] px-4 md:px-6 mx-auto"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          {/* Brand Logo Lockup: Flat Emblem + Bilingual Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 focus:outline-none">
            <img
              src={IMAGES.logoEmblem}
              alt={t('شعار سينك', 'Sync Logo')}
              className="h-8 w-8 lg:h-9 lg:w-9 object-contain shrink-0"
            />
            <span className="font-headline font-bold text-base lg:text-lg text-[var(--text-primary)] whitespace-nowrap">
              Sync <span className="text-[var(--text-secondary)] font-normal mx-0.5">|</span> سينك
            </span>
          </Link>

          {/* Desktop Nav — 4 Focused Links */}
          <nav className="hidden lg:flex gap-7 items-center" aria-label={t('التنقل الرئيسي', 'Main Navigation')}>
            {navLinks.map((link) => (
              <Link key={link.page} className={getLinkClass(link.page)} to={link.to}>
                {t(link.ar, link.en)}
              </Link>
            ))}
          </nav>

          {/* Actions: Theme + Language + Primary CTA Pill + Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors duration-150 focus:outline-none cursor-pointer"
              aria-label={t('تبديل المظهر', 'Toggle Theme')}
            >
              <span className="material-symbols-outlined text-[20px]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Language Toggle */}
            <div className="lang-toggle" role="group" aria-label={t('تبديل اللغة', 'Language Switcher')}>
              <div className="lang-toggle-indicator" data-active={lang}></div>
              <button
                type="button"
                className={`lang-toggle-option ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-toggle-option ${lang === 'ar' ? 'active' : ''}`}
                onClick={() => setLang('ar')}
              >
                AR
              </button>
            </div>

            {/* Primary Header CTA Pill */}
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-1.5 btn-accent px-4 py-2 rounded-full text-xs xl:text-sm font-semibold whitespace-nowrap ms-1"
            >
              <span>{t('استشارة مجانية', 'Free Consultation')}</span>
              <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={openDrawer}
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors duration-150 focus:outline-none cursor-pointer"
              aria-label={t('فتح القائمة', 'Open menu')}
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        id="mobile-drawer-backdrop"
        className={`fixed inset-0 bg-[#181D23]/50 backdrop-blur-sm z-50 lg:hidden transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
      />

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`fixed top-0 h-full w-[85vw] max-w-[360px] bg-[var(--bg-primary)] text-[var(--text-primary)] z-50 p-6 shadow-2xl flex flex-col justify-between transform transition-transform duration-200 lg:hidden ${
          lang === 'ar'
            ? `right-0 border-l border-[var(--border-subtle)] ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`
            : `left-0 border-r border-[var(--border-subtle)] ${drawerOpen ? 'translate-x-0' : '-translate-x-full'}`
        }`}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-5 mb-6">
            <Link to="/" onClick={closeDrawer} className="flex items-center gap-2.5">
              <img src={IMAGES.logoEmblem} alt={t('شعار سينك', 'Sync Logo')} className="h-8 w-8 object-contain" />
              <span className="font-headline font-bold text-base text-[var(--text-primary)]">
                Sync <span className="text-[var(--text-secondary)] font-normal">|</span> سينك
              </span>
            </Link>
            <button
              type="button"
              onClick={closeDrawer}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-2 rounded-full hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
              aria-label={t('إغلاق القائمة', 'Close menu')}
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link key={link.page} className={getDrawerLinkClass(link.page)} to={link.to} onClick={closeDrawer}>
                <span className="material-symbols-outlined text-xl">{link.icon}</span>
                <span className="text-sm font-medium flex-grow">{t(link.ar, link.en)}</span>
                <span className="material-symbols-outlined text-sm opacity-50">
                  {lang === 'ar' ? 'chevron_left' : 'chevron_right'}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-5">
          <Link
            to="/contact"
            onClick={closeDrawer}
            className="w-full btn-accent py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
          >
            <span>{t('استشارة مجانية', 'Free Consultation')}</span>
            <span className="material-symbols-outlined text-base">arrow_outward</span>
          </Link>
        </div>
      </div>
    </>
  );
}
