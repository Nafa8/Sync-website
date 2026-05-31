import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function ConsultationBanner({ titleAr, titleEn, textAr, textEn, ctaAr, ctaEn }) {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-secondary dark:bg-transparent text-on-secondary dark:text-on-surface rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between ambient-shadow-sm border border-transparent dark:border-[rgba(57,219,204,0.2)] dark:bg-gradient-to-r dark:from-[#0d2420] dark:to-[#0a0b10] relative overflow-hidden">
      <div className="absolute inset-0 dark:bg-gradient-to-br dark:from-[rgba(57,219,204,0.08)] dark:via-transparent dark:to-transparent pointer-events-none rounded-3xl" />
      <div className="max-w-xl relative z-10">
        <h3 className="text-headline-md mb-2 font-bold dark:text-white">{t(titleAr, titleEn)}</h3>
        <p className="text-body-md text-secondary-fixed-dim dark:text-[#39dbcc]/70">{t(textAr, textEn)}</p>
      </div>
      <Link to="/contact" className="mt-6 md:mt-0 relative z-10 bg-on-secondary dark:bg-transparent dark:border dark:border-[rgba(57,219,204,0.5)] dark:text-[#39dbcc] text-secondary hover:bg-surface hover:text-primary dark:hover:bg-[rgba(57,219,204,0.1)] px-8 py-4 rounded-full text-label-md btn-hover whitespace-nowrap transition-all">
        {t(ctaAr, ctaEn)}
      </Link>
    </div>
  );
}
