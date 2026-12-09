import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Modals = forwardRef(function Modals(_, ref) {
  const { lang, t } = useLanguage();
  const [activeModal, setActiveModal] = useState(null); // 'privacy' | 'terms' | 'message' | null
  const [messagePayload, setMessagePayload] = useState({
    titleAr: '',
    titleEn: '',
    textAr: '',
    textEn: '',
    type: 'success',
  });

  const closeModal = () => setActiveModal(null);

  useImperativeHandle(ref, () => ({
    openPrivacy: () => setActiveModal('privacy'),
    openTerms: () => setActiveModal('terms'),
    showMessage: (titleAr, titleEn, textAr, textEn, type = 'success') => {
      setMessagePayload({ titleAr, titleEn, textAr, textEn, type });
      setActiveModal('message');
    },
  }));

  // Lock document.body scroll while any modal is open and support Escape key closing
  useEffect(() => {
    if (!activeModal) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal]);

  if (!activeModal) return null;

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'info@sync.com.ly';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#181D23]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      dir={dir}
      onClick={closeModal}
    >
      {activeModal === 'privacy' && (
        <div
          id="privacy-modal"
          className="w-full max-w-2xl rounded-3xl bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 md:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6 border-b border-[var(--border-subtle)] pb-4">
            <h2 className="text-headline-md font-bold text-[var(--text-primary)]">
              {t('سياسة الخصوصية', 'Privacy Policy')}
            </h2>
            <button
              type="button"
              onClick={closeModal}
              aria-label={t('إغلاق', 'Close')}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          <div className="text-body-md text-[var(--text-secondary)] space-y-4 max-h-[60vh] overflow-y-auto pe-1">
            {lang === 'ar' ? (
              <>
                <p className="font-semibold text-[var(--text-primary)]">
                  نلتزم في Sync | سينك بحماية خصوصية بيانات شركتك ومعلومات التواصل الخاصة بك:
                </p>
                <ul className="list-disc pr-6 space-y-2">
                  <li>نستخدم معلومات الاتصال التي ترسلها فقط للتواصل معك وتقديم الاستشارة التقنية المطلوبة.</li>
                  <li>لا نشارك بياناتك الشخصية أو التجارية مع أي طرف ثالث دون موافقتك الصريحة.</li>
                  <li>تظل قواعد بيانات أنظمة ERPNext تحت ملكيتك وتحكمك الكامل، ونطبق معايير صارمة لتأمين قنوات الاتصال.</li>
                  <li>
                    لأي استفسار حول الخصوصية أو حذف البيانات، تواصل معنا على{' '}
                    <span dir="ltr" className="font-mono text-[var(--text-primary)]">{contactEmail}</span>.
                  </li>
                </ul>
              </>
            ) : (
              <>
                <p className="font-semibold text-[var(--text-primary)]">
                  At Sync | سينك, we take the privacy of your business and contact details seriously:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>We use your submitted contact details solely to respond to your inquiry and deliver requested consultations.</li>
                  <li>We never sell or share your personal or business information with third parties without explicit consent.</li>
                  <li>Your ERPNext databases remain 100% under your ownership, protected by strict network and transport security practices.</li>
                  <li>
                    For privacy or data requests, reach us anytime at{' '}
                    <span dir="ltr" className="font-mono text-[var(--text-primary)]">{contactEmail}</span>.
                  </li>
                </ul>
              </>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex justify-end">
            <button
              type="button"
              onClick={closeModal}
              className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
            >
              {t('إغلاق', 'Close')}
            </button>
          </div>
        </div>
      )}

      {activeModal === 'terms' && (
        <div
          id="terms-modal"
          className="w-full max-w-2xl rounded-3xl bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 md:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6 border-b border-[var(--border-subtle)] pb-4">
            <h2 className="text-headline-md font-bold text-[var(--text-primary)]">
              {t('شروط الخدمة', 'Terms of Service')}
            </h2>
            <button
              type="button"
              onClick={closeModal}
              aria-label={t('إغلاق', 'Close')}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          <div className="text-body-md text-[var(--text-secondary)] space-y-4 max-h-[60vh] overflow-y-auto pe-1">
            {lang === 'ar' ? (
              <>
                <p className="font-semibold text-[var(--text-primary)]">
                  باستخدام خدمات Sync | سينك، تنطبق الشروط التالية:
                </p>
                <ul className="list-disc pr-6 space-y-2">
                  <li>تُعامل جميع الجلسات الاستشارية وبيانات سير العمل بسرية تامة ومخصصة لمصلحة مؤسستك.</li>
                  <li>تخضع مشاريع تخصيص ERPNext وهندسة الشبكات لنطاق العمل وجداول التسليم واتفاقيات مستوى الخدمة المتفق عليها.</li>
                  <li>يتم توفير خدمات الدعم الفني والتحديثات الدورية وفق خطة الرعاية المختارة لمؤسستك.</li>
                </ul>
              </>
            ) : (
              <>
                <p className="font-semibold text-[var(--text-primary)]">
                  By working with Sync | سينك, the following terms apply:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All workflow consultations and operational reviews are held in strict confidence for your organization.</li>
                  <li>ERPNext customization, hosting, and network engineering deliverables are governed by agreed project scopes and SLAs.</li>
                  <li>Ongoing technical support and security monitoring are delivered according to your selected support plan.</li>
                </ul>
              </>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex justify-end">
            <button
              type="button"
              onClick={closeModal}
              className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
            >
              {t('إغلاق', 'Close')}
            </button>
          </div>
        </div>
      )}

      {activeModal === 'message' && (
        <div
          id="inwebsite-message-modal"
          className="w-full max-w-md rounded-3xl bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 md:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col items-center text-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                messagePayload.type === 'error'
                  ? 'bg-[var(--error-bg)] text-[var(--error-color)]'
                  : 'bg-[#DFE334] text-[#181D23]'
              }`}
            >
              <span className="material-symbols-outlined text-3xl font-bold">
                {messagePayload.type === 'error' ? 'warning' : 'check_circle'}
              </span>
            </div>
            <h2 className="text-headline-md font-bold text-[var(--text-primary)]">
              {t(messagePayload.titleAr, messagePayload.titleEn)}
            </h2>
            <p className="text-body-md text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
              {t(messagePayload.textAr, messagePayload.textEn)}
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-2 w-full btn-accent py-3 rounded-full text-sm font-semibold cursor-pointer"
            >
              {t('موافق', 'OK')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
});
