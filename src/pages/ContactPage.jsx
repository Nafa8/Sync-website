import { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import useScrollReveal from '../hooks/useScrollReveal';

const PHONE_REGEX = /^09\d{8}$/;

export default function ContactPage({ modalsRef }) {
  const { lang, t, alignClass } = useLanguage();
  const pageRef = useRef(null);
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'info@sync.com.ly';

  useScrollReveal(pageRef, [lang]);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    company: '',
    email: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'phone') {
      value = value.replace(/\D/g, '').slice(0, 10);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.service) {
      modalsRef?.current?.showMessage(
        'تنبيه',
        'Missing Required Fields',
        'الرجاء تعبئة الحقول المطلوبة: الاسم الكامل، رقم الهاتف / واتساب، والخدمة المطلوبة.',
        'Please complete the required fields: Full Name, Phone / WhatsApp, and Service Interest.',
        'error'
      );
      return;
    }

    if (!PHONE_REGEX.test(formData.phone.trim())) {
      modalsRef?.current?.showMessage(
        'تنبيه',
        'Invalid Phone Format',
        'يرجى إدخال رقم هاتف ليبي صالح بصيغة 09xxxxxxxx (10 أرقام تبدأ بـ 09).',
        'Please enter a valid Libyan phone number in the format 09xxxxxxxx (10 digits starting with 09).',
        'error'
      );
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        company: formData.company.trim() || 'N/A',
        message: formData.message.trim() || 'Consultation request',
      };
      if (formData.email.trim()) {
        payload.email = formData.email.trim();
      }

      const response = await fetch('https://formspree.io/f/mgoqbnpv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        modalsRef?.current?.showMessage(
          'تم استلام طلبك بنجاح',
          'Request Received',
          'شكرًا لتواصلك مع سينك! نرد خلال يوم عمل واحد عبر الهاتف أو واتساب.',
          'Thank you for reaching out to Sync! We reply within 1 business day by phone or WhatsApp.',
          'success'
        );
        setFormData({ name: '', phone: '', service: '', company: '', email: '', message: '' });
      } else {
        modalsRef?.current?.showMessage(
          'خطأ في الإرسال',
          'Sending Error',
          'عذرًا، تعذر إرسال الطلب حاليًا. يمكنك مراسلتنا مباشرة عبر واتساب أو البريد الإلكتروني.',
          'Sorry, we could not send your request right now. You can reach us directly via WhatsApp or email.',
          'error'
        );
      }
    } catch {
      modalsRef?.current?.showMessage(
        'خطأ في الاتصال',
        'Connection Error',
        'تعذر الاتصال بالخادم. يرجى التحقق من اتصال الإنترنت أو التواصل معنا عبر واتساب.',
        'Could not connect to the server. Please check your internet connection or message us on WhatsApp.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main
      ref={pageRef}
      className={`flex-grow pb-16 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}
    >
      {/* Hero Header */}
      <div className="text-center mb-12 hero-fade-in-up delay-1">
        <div className="inline-flex items-center gap-2 bg-[#DFE334] text-[#181D23] px-4 py-1.5 rounded-full w-fit mb-5 mx-auto">
          <span className="material-symbols-outlined text-[16px]">contact_support</span>
          <span className="text-xs font-bold">{t('تواصل معنا', 'Contact Us')}</span>
        </div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-xl text-[var(--text-primary)] mb-4 font-bold">
          {t('احجز استشارة مجانية لتنظيم سير العمل', 'Book a Free Workflow Consultation')}
        </h1>
        <p className="text-body-md text-[var(--text-secondary)] max-w-2xl mx-auto">
          {t(
            'أرسل لنا تفاصيل سريعة عن عملك وسنتواصل معك لاقتراح أنسب خطة لنظام ERPNext أو الشبكة.',
            'Share a few quick details about your business and we will walk through the clearest ERPNext or network plan for your team.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-6 bg-[var(--bg-surface)] p-6 md:p-8 rounded-3xl border border-[var(--border-subtle)] reveal-item">
          <h2 className="font-headline text-headline-md text-[var(--text-primary)] font-bold border-b border-[var(--border-subtle)] pb-4">
            {t('معلومات الاتصال', 'Contact Details')}
          </h2>

          <div className="flex flex-col gap-5 text-sm text-[var(--text-secondary)]">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">location_on</span>
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">{t('الموقع', 'Location')}</h3>
                <p className="mt-0.5">{t('طرابلس، ليبيا', 'Tripoli, Libya')}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">mail</span>
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">{t('البريد الإلكتروني', 'Email')}</h3>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-0.5 inline-block font-mono hover:text-[var(--text-primary)] transition-colors"
                  dir="ltr"
                >
                  {contactEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">phone</span>
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">{t('الهاتف', 'Phone')}</h3>
                <a
                  href="tel:+218910209830"
                  className="mt-0.5 inline-block font-mono hover:text-[var(--text-primary)] transition-colors"
                  dir="ltr"
                >
                  +218 91 020 9830
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">schedule</span>
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">{t('ساعات العمل', 'Working Hours')}</h3>
                <p className="mt-0.5">
                  {t('الأحد – الخميس (9:00 ص – 5:00 م)', 'Sunday – Thursday (9:00 AM – 5:00 PM)')}
                </p>
              </div>
            </div>
          </div>

          {/* Brand-Aligned WhatsApp CTA */}
          <div className="border-t border-[var(--border-subtle)] pt-5">
            <a
              href="https://wa.me/218910209830"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-primary py-3.5 px-5 rounded-full text-sm font-semibold flex items-center justify-center gap-2.5"
            >
              <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.394 0 12.03c0 2.12.551 4.189 1.597 6.01L0 24l6.135-1.61a11.771 11.771 0 005.911 1.603h.005c6.638 0 12.034-5.395 12.034-12.03a11.75 11.75 0 00-3.417-8.467z" />
              </svg>
              <span>{t('تواصل عبر واتساب', 'Chat on WhatsApp')}</span>
            </a>
          </div>
        </aside>

        {/* Simplified Consultation Form */}
        <div className="lg:col-span-8 bg-[var(--bg-surface)] p-6 md:p-10 rounded-3xl border border-[var(--border-subtle)] reveal-item">
          <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-5" onSubmit={handleSubmit} noValidate>
            {/* Required: Full Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="text-sm text-[var(--text-primary)] font-semibold">
                {t('الاسم الكامل', 'Full Name')} <span className="text-[var(--error-color)]">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-body-md focus:border-[var(--text-primary)] focus:outline-none transition-colors"
                placeholder={t('أدخل اسمك الكامل', 'Enter your full name')}
                type="text"
                required
              />
            </div>

            {/* Required: Phone / WhatsApp */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-phone" className="text-sm text-[var(--text-primary)] font-semibold">
                {t('رقم الهاتف / واتساب', 'Phone / WhatsApp')} <span className="text-[var(--error-color)]">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] font-mono text-body-md focus:border-[var(--text-primary)] focus:outline-none transition-colors"
                dir="ltr"
                placeholder="09xxxxxxxx"
                type="tel"
                required
              />
            </div>

            {/* Required: Service Interest */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="contact-service" className="text-sm text-[var(--text-primary)] font-semibold">
                {t('الخدمة المطلوبة', 'Service Interest')} <span className="text-[var(--error-color)]">*</span>
              </label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-body-md focus:border-[var(--text-primary)] focus:outline-none transition-colors"
                required
              >
                <option value="">{t('اختر الخدمة المطلوبة...', 'Select a service...')}</option>
                <option value="erpnext">{t('تخصيص نظام ERPNext', 'ERPNext Customization')}</option>
                <option value="networks">{t('هندسة الشبكات والأمن السيبراني', 'Network Engineering & Security')}</option>
                <option value="alignment">{t('تنظيم ومواءمة سير العمل', 'Business Alignment & Workflows')}</option>
                <option value="other">{t('استشارة شاملة أو أخرى', 'Full Package / Other')}</option>
              </select>
            </div>

            {/* Optional: Company Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-company" className="text-sm text-[var(--text-primary)] font-semibold">
                {t('اسم الشركة (اختياري)', 'Company Name (optional)')}
              </label>
              <input
                id="contact-company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-body-md focus:border-[var(--text-primary)] focus:outline-none transition-colors"
                placeholder={t('اسم شركتك أو مشروعك', 'Your business or project name')}
                type="text"
              />
            </div>

            {/* Optional: Work Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="text-sm text-[var(--text-primary)] font-semibold">
                {t('البريد الإلكتروني (اختياري)', 'Work Email (optional)')}
              </label>
              <input
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] font-mono text-body-md focus:border-[var(--text-primary)] focus:outline-none transition-colors"
                dir="ltr"
                placeholder="name@company.ly"
                type="email"
              />
            </div>

            {/* Optional: Short Message */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="contact-message" className="text-sm text-[var(--text-primary)] font-semibold">
                {t('رسالة قصيرة (اختياري)', 'Short Message (optional)')}
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-body-md focus:border-[var(--text-primary)] focus:outline-none transition-colors resize-none"
                placeholder={t(
                  'أخبرنا باختصار عن طبيعة عملك أو التحدي الذي تريد حله...',
                  'Briefly describe your team size or what you would like to organize...'
                )}
                rows="4"
              ></textarea>
            </div>

            <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs font-medium text-[var(--text-secondary)] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[var(--text-primary)]">verified</span>
                <span>{t('نرد خلال يوم عمل واحد.', 'We reply within 1 business day.')}</span>
              </p>

              <button
                className="btn-accent py-3.5 px-8 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                type="submit"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span>{t('جاري الإرسال...', 'Sending...')}</span>
                    <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
                  </>
                ) : (
                  <>
                    <span>{t('إرسال طلب الاستشارة', 'Send Consultation Request')}</span>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
