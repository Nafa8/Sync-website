import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function ConsultationBanner({ titleAr, titleEn, textAr, textEn, ctaAr, ctaEn }) {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-[var(--bg-dark-card)] text-[var(--text-on-dark-card)] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[var(--border-subtle)]">
      <div className="max-w-xl">
        <h3 className="text-headline-md mb-2 font-bold text-[var(--text-on-dark-card)]">{t(titleAr, titleEn)}</h3>
        <p className="text-body-md text-[var(--text-on-dark-card-secondary)]">{t(textAr, textEn)}</p>
      </div>
      <Link
        to="/contact"
        className="btn-accent px-7 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap inline-flex items-center gap-2 shrink-0"
      >
        <span>{t(ctaAr, ctaEn)}</span>
        <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
      </Link>
    </div>
  );
}
