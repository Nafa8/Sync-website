import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const PHONE_REGEX = /^09\d{8}$/;

export default function ContactPage({ modalsRef }) {
  const { t, alignClass } = useLanguage();
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "synctechnology01@gmail.com";
  const [formData, setFormData] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'phone') {
      value = value.replace(/\D/g, '').slice(0, 10);
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.service || !formData.message.trim()) {
      modalsRef?.current?.showMessage(
        'تنبيه', 'Warning',
        'الرجاء ملء جميع الحقول المطلوبة المميزة بعلامة (*).',
        'Please fill in all required fields marked with (*).',
        'error'
      );
      return;
    }

    // Validate phone number format: 09xxxxxxxx
    if (!PHONE_REGEX.test(formData.phone.trim())) {
      modalsRef?.current?.showMessage(
        'تنبيه', 'Warning',
        'يرجى إدخال رقم هاتف صالح بصيغة 09xxxxxxxx (10 أرقام تبدأ بـ 09).',
        'Please enter a valid phone number in the format 09xxxxxxxx (10 digits starting with 09).',
        'error'
      );
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mgoqbnpv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company || 'N/A',
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        }),
      });

      if (response.ok) {
        modalsRef?.current?.showMessage(
          'تم الإرسال بنجاح', 'Sent Successfully',
          'شكرًا لتواصلك معنا! تم إرسال طلب الاستشارة الخاص بك بنجاح، وسيتصل بك أحد خبرائنا قريبًا.',
          'Thank you for reaching out! Your consultation request has been successfully sent. One of our experts will contact you shortly.',
          'success'
        );
        setFormData({ name: '', company: '', email: '', phone: '', service: '', message: '' });
      } else {
        const errorData = await response.json().catch(() => null);
        console.error('Formspree error:', errorData);
        modalsRef?.current?.showMessage(
          'خطأ في الإرسال', 'Sending Error',
          'عذرًا، حدث خطأ أثناء إرسال طلبك. يرجى المحاولة مرة أخرى أو الاتصال بنا عبر واتساب مباشرة.',
          'Sorry, an error occurred while sending your request. Please try again or contact us via WhatsApp directly.',
          'error'
        );
      }
    } catch (error) {
      console.error('Network error:', error);
      modalsRef?.current?.showMessage(
        'خطأ في الاتصال', 'Connection Error',
        'تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.',
        'Could not connect to the server. Please check your internet connection and try again.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className={`flex-grow pb-8 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}>
      {/* Hero Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full w-fit mb-6 mx-auto">
          <span className="material-symbols-outlined text-sm">contact_support</span>
          <span className="text-label-md font-bold">{t('تواصل معنا', 'Contact Us')}</span>
        </div>
        <h1 className="text-headline-lg-mobile md:text-headline-xl text-primary mb-4 font-bold">{t('اطلب استشارتك المجانية الآن', 'Request Your Free Consultation Now')}</h1>
        <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto">{t('دعنا نناقش كيف يمكن لـ سينك مزامنة عمليات مؤسستك وتأمين بنيتها التحتية.', "Let us discuss how Sync can synchronize your organization's operations and secure its infrastructure.")}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Contact Details Sidebar */}
        <div className="flex flex-col gap-8 bg-surface-container-low p-8 rounded-3xl border border-surface-variant/50">
          <h3 className="text-headline-md text-primary font-bold border-b border-outline-variant/30 pb-4">{t('معلومات الاتصال', 'Contact Details')}</h3>
          <div className="flex flex-col gap-6 text-body-md text-on-surface-variant">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <h4 className="font-semibold text-primary">{t('الموقع الجغرافي', 'Address')}</h4>
                <p className="text-sm">{t('طرابلس، ليبيا', 'Tripoli, Libya')}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <h4 className="font-semibold text-primary">{t('البريد الإلكتروني', 'Email')}</h4>
                <a href={`mailto:${contactEmail}`} className="text-sm hover:text-secondary transition-colors" dir="ltr">{contactEmail}</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <div>
                <h4 className="font-semibold text-primary">{t('ساعات العمل', 'Working Hours')}</h4>
                <p className="text-sm">{t('الأحد - الخميس (9:00 ص - 5:00 م)', 'Sunday - Thursday (9:00 AM - 5:00 PM)')}</p>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div className="border-t border-outline-variant/30 pt-6 mt-2">
            <a href="https://wa.me/218910209830" target="_blank" rel="noopener noreferrer" className="w-full bg-[#25D366] text-white py-4 rounded-full text-label-md btn-hover flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.394 0 12.03c0 2.12.551 4.189 1.597 6.01L0 24l6.135-1.61a11.771 11.771 0 005.911 1.603h.005c6.638 0 12.034-5.395 12.034-12.03a11.75 11.75 0 00-3.417-8.467z"></path></svg>
              <span>{t('تواصل عبر واتساب', 'Chat on WhatsApp')}</span>
            </a>
          </div>
        </div>

        {/* Consultation Form */}
        <div className="lg:col-span-2 bg-surface p-8 md:p-12 rounded-3xl ambient-shadow-md border border-outline-variant/20">
          <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label className="text-label-md text-primary font-bold"><span>{t('الاسم الكامل', 'Full Name')}</span> <span className="text-error">*</span></label>
              <input name="name" value={formData.name} onChange={handleChange} className="w-full p-4 rounded-xl border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-background text-body-md transition-all outline-none" placeholder={t('أدخل اسمك الكامل', 'Enter your full name')} type="text" required />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-md text-primary font-bold">{t('اسم الشركة', 'Company Name')}</label>
              <input name="company" value={formData.company} onChange={handleChange} className="w-full p-4 rounded-xl border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-background text-body-md transition-all outline-none" placeholder={t('اسم مؤسستك أو شركتك', 'Your organization or company name')} type="text" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-md text-primary font-bold"><span>{t('البريد الإلكتروني للعمل', 'Work Email')}</span> <span className="text-error">*</span></label>
              <input name="email" value={formData.email} onChange={handleChange} className="w-full p-4 rounded-xl border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-background text-body-md transition-all outline-none" dir="ltr" placeholder="email@company.com" type="email" required />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-md text-primary font-bold"><span>{t('رقم الهاتف', 'Phone Number')}</span> <span className="text-error">*</span></label>
              <input name="phone" value={formData.phone} onChange={handleChange} className="w-full p-4 rounded-xl border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-background text-body-md transition-all outline-none" dir="ltr" placeholder="09xxxxxxxx" type="tel" required />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-label-md text-primary font-bold"><span>{t('الخدمة المطلوبة', 'Service Interest')}</span> <span className="text-error">*</span></label>
              <select name="service" value={formData.service} onChange={handleChange} className="w-full p-4 rounded-xl border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-background text-body-md transition-all outline-none appearance-none" required>
                <option value="">{t('اختر الخدمة المطلوبة...', 'Select the required service...')}</option>
                <option value="erpnext">{t('تخصيص نظام ERPNext', 'ERPNext Customization')}</option>
                <option value="networks">{t('الشبكات والأمان', 'Networks & Security')}</option>
                <option value="alignment">{t('تسيير ومواءمة الأعمال', 'Business Alignment')}</option>
                <option value="other">{t('استشارة عامة أو أخرى', 'Other / General Consultation')}</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-label-md text-primary font-bold"><span>{t('تفاصيل الطلب', 'Message Details')}</span> <span className="text-error">*</span></label>
              <textarea name="message" value={formData.message} onChange={handleChange} className="w-full p-4 rounded-xl border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary bg-background text-body-md transition-all outline-none resize-none" placeholder={t('اشرح لنا طبيعة المشكلة أو ما ترغب في إنجازه...', "Describe the problem or what you'd like to achieve...")} rows="5" required></textarea>
            </div>

            <div className="md:col-span-2 mt-4">
              <button className="w-full bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary py-4 rounded-full text-label-md btn-hover flex items-center justify-center gap-2" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <span>{t('جاري إرسال الطلب...', 'Sending...')}</span>
                    <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                  </>
                ) : (
                  <>
                    <span>{t('إرسال طلب الاستشارة', 'Send Consultation Request')}</span>
                    <span className="material-symbols-outlined">send</span>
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

