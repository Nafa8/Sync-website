import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LanguageContext = createContext();

const LANG_KEY = 'sync-lang';

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem(LANG_KEY) || 'ar';
    } catch {
      return 'ar';
    }
  });

  const [isTransitioning, setIsTransitioning] = useState(false);

  const setLang = useCallback((newLang) => {
    if (newLang === lang) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setLangState(newLang);
      try {
        localStorage.setItem(LANG_KEY, newLang);
      } catch { /* ignore */ }
      setTimeout(() => {
        setIsTransitioning(false);
      }, 80);
    }, 200);
  }, [lang]);

  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem('sync-theme') || 'light';
    } catch {
      return 'light';
    }
  });

  const toggleTheme = useCallback(() => {
    setThemeState(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('sync-theme', next);
      } catch { /* ignore */ }
      return next;
    });
  }, []);

  // Update HTML class list when theme changes
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  // Update <html> dir and lang attributes when language changes
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
  }, [lang]);

  // Helper: pick correct text based on current language
  const t = useCallback((ar, en) => {
    return lang === 'ar' ? ar : en;
  }, [lang]);

  // Helper: get text alignment class
  const alignClass = useCallback((arClass = 'text-right', enClass = 'text-left') => {
    return lang === 'ar' ? arClass : enClass;
  }, [lang]);

  // Helper: get direction-aware arrow icon name
  const dirArrow = useCallback(() => {
    return lang === 'ar' ? 'arrow_left_alt' : 'arrow_right_alt';
  }, [lang]);

  // Helper: get direction-aware chevron icon name
  const dirChevron = useCallback(() => {
    return lang === 'ar' ? 'chevron_left' : 'chevron_right';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, isTransitioning, theme, toggleTheme, t, alignClass, dirArrow, dirChevron }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
