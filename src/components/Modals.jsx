import { useRef, forwardRef, useImperativeHandle } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Modals = forwardRef(function Modals(_, ref) {
  const { lang, t } = useLanguage();
  const privacyRef = useRef(null);
  const termsRef = useRef(null);
  const messageRef = useRef(null);
  const msgTitleRef = useRef(null);
  const msgTextRef = useRef(null);
  const msgIconRef = useRef(null);
  const msgIconContainerRef = useRef(null);

  useImperativeHandle(ref, () => ({
    openPrivacy: () => privacyRef.current?.showModal(),
    openTerms: () => termsRef.current?.showModal(),
    showMessage: (titleAr, titleEn, textAr, textEn, type = 'success') => {
      const title = lang === 'ar' ? titleAr : titleEn;
      const text = lang === 'ar' ? textAr : textEn;
      if (msgTitleRef.current) msgTitleRef.current.textContent = title;
      if (msgTextRef.current) msgTextRef.current.innerHTML = text.replace(/\n/g, '<br>');
      if (msgIconRef.current) {
        msgIconRef.current.textContent = type === 'error' ? 'warning' : 'check_circle';
      }
      if (msgIconContainerRef.current) {
        msgIconContainerRef.current.className = type === 'error'
          ? "w-16 h-16 rounded-full flex items-center justify-center bg-error-container text-error mb-2"
          : "w-16 h-16 rounded-full flex items-center justify-center bg-secondary/10 text-secondary mb-2";
      }
      messageRef.current?.showModal();
    }
  }));

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <>
      {/* Privacy Policy Modal */}
      <dialog ref={privacyRef} className="p-8 rounded-2xl bg-surface max-w-2xl w-full mx-auto outline-none border border-outline-variant/30 ambient-shadow-md" id="privacy-modal">
        <div className="flex justify-between items-center mb-6" dir={dir}>
          <h2 className="text-headline-md text-primary font-bold">{t('سياسة الخصوصية', 'Privacy Policy')}</h2>
          <button className="text-on-surface-variant hover:text-primary transition-colors focus:outline-none" onClick={() => privacyRef.current?.close()}>
            <span className="material-symbols-outlined text-2xl font-bold">close</span>
          </button>
        </div>
        <div className="text-body-md text-on-surface-variant space-y-4 max-h-[60vh] overflow-y-auto" dir={dir}>
          {lang === 'ar' ? (
            <>
              <p className="font-bold">نحن نقدر خصوصيتك. توضح هذه السياسة كيف نجمع ونستخدم بياناتك:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>نستخدم معلومات الاتصال لتقديم الاستشارات الفنية المطلوبة.</li>
                <li>لا نشارك معلوماتك الشخصية أو التجارية مع أي طرف ثالث دون موافقتك الصريحة.</li>
                <li>نطبق أعلى معايير الحماية لضمان أمن قواعد البيانات وقنوات الاتصال.</li>
              </ul>
            </>
          ) : (
            <>
              <p className="font-bold">We value your privacy. This policy explains how we collect and use your data:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>We use contact information to provide the requested technical consultations.</li>
                <li>We do not share your personal or business information with third parties without your explicit consent.</li>
                <li>We apply the highest protection standards to ensure database and communication security.</li>
              </ul>
            </>
          )}
        </div>
        <div className="mt-8 pt-4 border-t border-outline-variant/20">
          <button className="bg-primary text-on-primary px-6 py-2 rounded-full text-label-md btn-hover" onClick={() => privacyRef.current?.close()}>{t('إغلاق', 'Close')}</button>
        </div>
      </dialog>

      {/* Terms of Service Modal */}
      <dialog ref={termsRef} className="p-8 rounded-2xl bg-surface max-w-2xl w-full mx-auto outline-none border border-outline-variant/30 ambient-shadow-md" id="terms-modal">
        <div className="flex justify-between items-center mb-6" dir={dir}>
          <h2 className="text-headline-md text-primary font-bold">{t('شروط الخدمة', 'Terms of Service')}</h2>
          <button className="text-on-surface-variant hover:text-primary transition-colors focus:outline-none" onClick={() => termsRef.current?.close()}>
            <span className="material-symbols-outlined text-2xl font-bold">close</span>
          </button>
        </div>
        <div className="text-body-md text-on-surface-variant space-y-4 max-h-[60vh] overflow-y-auto" dir={dir}>
          {lang === 'ar' ? (
            <>
              <p className="font-bold">باستخدام خدماتنا، فإنك توافق على الشروط التالية:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>تعتبر الاستشارات المقدمة سرية تماماً ومخصصة لمصلحة مؤسستكم فقط.</li>
                <li>تخضع جميع عمليات تخصيص ERPNext ودعم الشبكات لاتفاقيات مستوى الخدمة (SLA) المتفق عليها.</li>
                <li>يتم توفير خدمات الدعم الفني بشكل مستمر بناءً على بنود خطة الاشتراك المختارة.</li>
              </ul>
            </>
          ) : (
            <>
              <p className="font-bold">By using our services, you agree to the following terms:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Consultations provided are fully confidential and intended solely for the benefit of your organization.</li>
                <li>All ERPNext customizations and network support are subject to agreed Service Level Agreements (SLA).</li>
                <li>Technical support services are provided continuously based on the terms of the chosen subscription plan.</li>
              </ul>
            </>
          )}
        </div>
        <div className="mt-8 pt-4 border-t border-outline-variant/20">
          <button className="bg-primary text-on-primary px-6 py-2 rounded-full text-label-md btn-hover" onClick={() => termsRef.current?.close()}>{t('إغلاق', 'Close')}</button>
        </div>
      </dialog>

      {/* In-Website Message Modal */}
      <dialog ref={messageRef} className="p-8 rounded-3xl bg-surface max-w-md w-full mx-auto outline-none border border-outline-variant/30 ambient-shadow-md" id="inwebsite-message-modal">
        <div className="flex flex-col items-center text-center gap-4" dir={dir}>
          <div ref={msgIconContainerRef} className="w-16 h-16 rounded-full flex items-center justify-center bg-secondary/10 text-secondary mb-2">
            <span ref={msgIconRef} className="material-symbols-outlined text-4xl font-bold">check_circle</span>
          </div>
          <h2 ref={msgTitleRef} className="text-headline-md text-primary font-bold"></h2>
          <p ref={msgTextRef} className="text-body-md text-on-surface-variant leading-relaxed px-2"></p>
          <button className="mt-4 bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary px-8 py-3.5 rounded-full text-label-md btn-hover w-full" onClick={() => messageRef.current?.close()}>{t('موافق', 'OK')}</button>
        </div>
      </dialog>
    </>
  );
});
