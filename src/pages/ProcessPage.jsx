import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';
import useScrollReveal from '../hooks/useScrollReveal';

export default function ProcessPage() {
  const { lang, t, alignClass } = useLanguage();
  const pageRef = useRef(null);

  useScrollReveal(pageRef, [lang]);

  const phases = [
    {
      num: '01',
      labelAr: 'المرحلة الأولى',
      labelEn: 'Phase 01',
      icon: 'analytics',
      titleAr: 'التحليل الشامل والتقييم',
      titleEn: 'Analysis & Assessment',
      textAr:
        'نجلس معك ومع مسؤولي الأقسام لفهم دورة العمل الحالية من الفواتير والمخزون والمشتريات، ونفحص الشبكة القائمة لتحديد نقاط الضعف وخطة التنفيذ الواضحة.',
      textEn:
        'We sit down with you and your team to trace how invoices, stock, and approvals currently move, while auditing your office network to deliver a clear rollout blueprint.',
      highlight: false,
    },
    {
      num: '02',
      labelAr: 'المرحلة الثانية',
      labelEn: 'Phase 02',
      icon: 'settings_ethernet',
      titleAr: 'التنفيذ المخصص والربط الفني',
      titleEn: 'Implementation & Integration',
      textAr:
        'ننّصب نظام ERPNext على خوادمك الخاصة أو السحابية عبر Docker، ونبرمج التخصيصات المطلوبة بالتوازي مع إعداد شبكات Cisco وجدران حماية FortiGate وتدريب الموظفين.',
      textEn:
        'We deploy ERPNext on your own server or private cloud via Docker, build custom fields and reports, configure Cisco & FortiGate security, and train your staff step by step.',
      highlight: false,
    },
    {
      num: '03',
      labelAr: 'المرحلة الثالثة',
      labelEn: 'Phase 03',
      icon: 'support_agent',
      titleAr: 'الدعم الفني المستدام',
      titleEn: 'Continuous Local Support',
      textAr:
        'لا تنتهي علاقتنا بالتشغيل؛ نوفر دعمًا فنيًا محليًا من طرابلس، ومراقبة دورية للشبكة وجدار الحماية، ونسخًا احتياطية مؤتمتة تضمن حفظ بياناتك دائمًا.',
      textEn:
        'Go-live is just the beginning. We provide ongoing support from Tripoli, routine firewall and network health checks, and automated backups so your data stays safe.',
      highlight: true,
    },
  ];

  return (
    <main
      ref={pageRef}
      className={`flex-grow pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}
    >
      {/* Hero Header */}
      <div className="text-center mb-14 hero-fade-in-up delay-1">
        <div className="inline-flex items-center gap-2 bg-[#DFE334] text-[#181D23] px-4 py-1.5 rounded-full w-fit mb-5 mx-auto">
          <span className="material-symbols-outlined text-[16px]">route</span>
          <span className="text-xs font-bold">{t('آلية العمل', 'Our Process')}</span>
        </div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-xl text-[var(--text-primary)] mb-4 font-bold">
          {t('منهجية واضحة للتحول من الجداول إلى التزامن', 'A Clear Path from Scattered Sheets to Sync')}
        </h1>
        <p className="text-body-md text-[var(--text-secondary)] max-w-2xl mx-auto">
          {t(
            'خطوات هندسية عملية تضمن انتقال فريقك إلى نظام واحد مستقر وآمن دون تعطيل أعمالك اليومية.',
            'Three structured phases that move your team onto one stable, secure platform without disrupting daily operations.'
          )}
        </p>
      </div>

      {/* Process Roadmap */}
      <div className="max-w-4xl mx-auto flex flex-col gap-6 relative">
        {phases.map((phase, idx) => (
          <div
            key={phase.num}
            style={{ '--stagger': idx }}
            className={`reveal-item p-7 md:p-9 rounded-3xl border flex flex-col md:flex-row gap-6 items-start ${
              phase.highlight
                ? 'bg-[var(--bg-dark-card)] text-[var(--text-on-dark-card)] border-[var(--border-subtle)]'
                : 'architect-card bg-[var(--bg-surface)] text-[var(--text-primary)]'
            }`}
          >
            <div className="flex items-center gap-3 shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-bold text-base ${
                  phase.highlight
                    ? 'bg-[#DFE334] text-[#181D23]'
                    : 'bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                }`}
              >
                {phase.num}
              </div>
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  phase.highlight
                    ? 'bg-[var(--bg-primary)]/10 text-[#DFE334]'
                    : 'bg-[#DFE334] text-[#181D23]'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">{phase.icon}</span>
              </div>
            </div>

            <div className="flex-1">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${
                  phase.highlight
                    ? 'bg-[#DFE334] text-[#181D23]'
                    : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                }`}
              >
                {t(phase.labelAr, phase.labelEn)}
              </span>
              <h2 className="font-headline text-headline-md font-bold mb-2">
                {t(phase.titleAr, phase.titleEn)}
              </h2>
              <p
                className={`text-body-md leading-relaxed ${
                  phase.highlight ? 'text-[var(--text-on-dark-card-secondary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {t(phase.textAr, phase.textEn)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <ConsultationBanner
          titleAr="لنفهم واقعك ونبدأ المرحلة الأولى اليوم"
          titleEn="Let's Review Your Current Setup and Start Phase 01"
          textAr="احجز جلسة استشارية مجانية لمراجعة سير العمل في شركتك واقتراح أنسب نقطة انطلاق."
          textEn="Book a free consultation to walk through your workflows and map out the right starting point."
          ctaAr="احجز استشارة مجانية"
          ctaEn="Book Free Consultation"
        />
      </div>
    </main>
  );
}
