import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LanguageContext = createContext();

const LANG_KEY = 'sync-lang';
const THEME_KEY = 'sync-theme';

function getInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'en' || urlLang === 'ar') {
      return urlLang;
    }
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === 'en' || stored === 'ar') {
      return stored;
    }
  } catch {
    // Ignore storage/URL errors
  }
  return 'ar';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const setLang = useCallback((newLang) => {
    if (newLang === lang) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setLangState(newLang);
      try {
        localStorage.setItem(LANG_KEY, newLang);
      } catch {
        // Ignore storage errors
      }
      setTimeout(() => {
        setIsTransitioning(false);
      }, 60);
    }, 140);
  }, [lang]);

  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'light';
    } catch {
      return 'light';
    }
  });

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
  }, [lang]);

  const t = useCallback((ar, en) => {
    return lang === 'ar' ? ar : en;
  }, [lang]);

  const alignClass = useCallback((arClass = 'text-right', enClass = 'text-left') => {
    return lang === 'ar' ? arClass : enClass;
  }, [lang]);

  const dirArrow = useCallback(() => {
    return lang === 'ar' ? 'arrow_left_alt' : 'arrow_right_alt';
  }, [lang]);

  const dirChevron = useCallback(() => {
    return lang === 'ar' ? 'chevron_left' : 'chevron_right';
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, isTransitioning, theme, toggleTheme, t, alignClass, dirArrow, dirChevron }}
    >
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
