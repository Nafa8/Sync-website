import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import IMAGES from '../data/images';

export default function Footer({ onOpenPrivacy, onOpenTerms }) {
  const { lang, t } = useLanguage();
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'info@sync.com.ly';

  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] pt-14 pb-8 transition-colors duration-150">
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-10 px-margin-mobile md:px-margin-desktop pb-10 max-w-[1440px] mx-auto"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Column 1: Brand Summary */}
        <div className="flex flex-col items-center md:items-start text-center md:text-start gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={IMAGES.logoEmblem} alt={t('شعار سينك', 'Sync Logo')} className="h-8 w-8 object-contain" />
            <span className="font-headline font-bold text-lg text-[var(--text-primary)]">
              Sync <span className="text-[var(--text-secondary)] font-normal">|</span> سينك
            </span>
          </Link>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xs">
            {t(
              'أنظمة ERPNext مخصصة، وشبكات Cisco وFortiGate مستقرة، وسير عمل رقمي واضح للشركات النامية في ليبيا.',
              'Customized ERPNext systems, reliable Cisco & FortiGate networks, and clear digital workflows for growing businesses in Libya.'
            )}
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-headline text-base font-bold text-[var(--text-primary)] mb-4">
            {t('روابط سريعة', 'Quick Links')}
          </h4>
          <ul className="flex flex-col gap-3 items-center md:items-start text-sm">
            <li>
              <Link className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors" to="/capabilities">
                {t('الحلول', 'Solutions')}
              </Link>
            </li>
            <li>
              <Link className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors" to="/process">
                {t('آلية العمل', 'Process')}
              </Link>
            </li>
            <li>
              <Link className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors" to="/about">
                {t('من نحن', 'About')}
              </Link>
            </li>
            <li>
              <Link className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors" to="/contact">
                {t('تواصل معنا', 'Contact')}
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                onClick={onOpenPrivacy}
              >
                {t('سياسة الخصوصية', 'Privacy Policy')}
              </button>
            </li>
            <li>
              <button
                type="button"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                onClick={onOpenTerms}
              >
                {t('شروط الخدمة', 'Terms of Service')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-headline text-base font-bold text-[var(--text-primary)] mb-4">
            {t('معلومات التواصل', 'Contact Info')}
          </h4>
          <div className="flex flex-col gap-3.5 text-sm text-[var(--text-secondary)] items-center md:items-start">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-[var(--text-primary)]">location_on</span>
              <span className="font-medium text-[var(--text-primary)]">{t('طرابلس، ليبيا', 'Tripoli, Libya')}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-[var(--text-primary)]">mail</span>
              <a href={`mailto:${contactEmail}`} className="hover:text-[var(--text-primary)] transition-colors font-mono" dir="ltr">
                {contactEmail}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-[var(--text-primary)]">phone</span>
              <a href="tel:+218910209830" className="hover:text-[var(--text-primary)] transition-colors font-mono" dir="ltr">
                +218 91 020 9830
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-[var(--text-primary)]">schedule</span>
              <span>{t('الأحد – الخميس (9:00 ص – 5:00 م)', 'Sunday – Thursday (9:00 AM – 5:00 PM)')}</span>
            </div>
          </div>
        </div>

        {/* Column 4: Social Media */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="font-headline text-base font-bold text-[var(--text-primary)] mb-4">
            {t('تابعنا', 'Follow Us')}
          </h4>
          <div className="flex gap-3 text-[var(--text-primary)]">
            {[
              {
                label: 'TikTok',
                path: 'M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.48a8.27 8.27 0 004.83 1.56V7.64a4.85 4.85 0 01-1.07-.95z',
              },
              {
                label: 'Instagram',
                clipRule: 'evenodd',
                fillRule: 'evenodd',
                path: 'M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z',
              },
              {
                label: 'Facebook',
                clipRule: 'evenodd',
                fillRule: 'evenodd',
                path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z',
              },
              {
                label: 'LinkedIn',
                clipRule: 'evenodd',
                fillRule: 'evenodd',
                path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
              },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="w-10 h-10 bg-[var(--bg-primary)] rounded-full flex items-center justify-center border border-[var(--border-subtle)] hover:bg-[#DFE334] hover:text-[#181D23] hover:border-[#DFE334] hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d={social.path} clipRule={social.clipRule} fillRule={social.fillRule} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center pt-6 border-t border-[var(--border-subtle)] px-margin-mobile max-w-[1440px] mx-auto">
        <p className="text-xs text-[var(--text-secondary)]">
          {t('© 2026 Sync | سينك. جميع الحقوق محفوظة.', '© 2026 Sync | سينك. All rights reserved.')}
        </p>
      </div>
    </footer>
  );
}
