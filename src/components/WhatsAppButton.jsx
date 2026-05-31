import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingContactButton() {
  const { lang, t } = useLanguage();

  return (
    <Link
      id="floating-contact-widget"
      to="/contact"
      className={`fixed bottom-6 z-50 bg-primary text-on-primary p-4 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-secondary hover:text-on-secondary ambient-shadow-md border border-outline-variant/20 ${lang === 'ar' ? 'left-6' : 'right-6'}`}
      aria-label={t('طلب استشارة', 'Contact Us')}
    >
      <span className="material-symbols-outlined text-3xl">chat</span>
    </Link>
  );
}
