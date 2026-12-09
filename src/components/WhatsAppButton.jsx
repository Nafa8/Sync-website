import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingContactButton() {
  const { lang, t } = useLanguage();

  return (
    <Link
      id="floating-contact-widget"
      to="/contact"
      className={`fixed bottom-6 z-30 btn-accent p-3.5 rounded-full shadow-lg border border-[#181D23]/15 flex items-center justify-center ${
        lang === 'ar' ? 'left-6' : 'right-6'
      }`}
      aria-label={t('احجز استشارة مجانية', 'Book Free Consultation')}
    >
      <span className="material-symbols-outlined text-[26px]">chat</span>
    </Link>
  );
}
