import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';

export default function ProcessPage() {
  const { t, alignClass } = useLanguage();

  const phases = [
    {
      labelAr: 'المرحلة الأولى', labelEn: 'Phase 01', icon: 'analytics',
      titleAr: 'التحليل الشامل والتقييم', titleEn: 'Comprehensive Analysis & Assessment',
      textAr: 'نبدأ بلقاءات مكثفة مع مدراء الأقسام لدراسة الدورة المستندية الحالية. يقوم خبراؤنا بفحص الشبكة الداخلية والأجهزة المتصلة وتقييم ثغرات الحماية، وتقديم تقرير متكامل يشرح الثغرات التقنية وخطة المعالجة.',
      textEn: "We begin with intensive meetings with department managers to study the current document workflow. Our experts examine the internal network, connected devices, and assess security vulnerabilities, delivering a comprehensive report explaining technical gaps and the remediation plan.",
      highlight: false, side: 'right'
    },
    {
      labelAr: 'المرحلة الثانية', labelEn: 'Phase 02', icon: 'settings_ethernet',
      titleAr: 'التنفيذ المخصص والربط الفني', titleEn: 'Custom Implementation & Technical Integration',
      textAr: 'نقوم بإعداد خوادمك محلياً أو سحابياً وتثبيت نظام ERPNext. يبرمج مطورونا الوحدات المخصصة وحقول البيانات المطلوبة، بالتزامن مع إعداد الشبكات وجدران الحماية للربط الآمن للموظفين والفروع وتأمين قواعد البيانات.',
      textEn: 'We set up your servers locally or in the cloud and install ERPNext. Our developers program custom modules and required data fields, while simultaneously configuring networks and firewalls for secure employee and branch connectivity and database security.',
      highlight: false, side: 'left'
    },
    {
      labelAr: 'المرحلة الثالثة', labelEn: 'Phase 03', icon: 'support_agent',
      titleAr: 'الدعم الفني المستدام', titleEn: 'Continuous Technical Support',
      textAr: 'التحول الرقمي هو شراكة دائمة. نوفر دعماً فنياً لحل أي مشاكل تشغيلية، ومراقبة دورية لسلامة الشبكات وجدران الحماية، مع أخذ نسخ احتياطية مؤتمتة من قواعد البيانات لضمان عدم ضياع أي ملف أو فاتورة.',
      textEn: 'Digital transformation is a permanent partnership. We provide technical support to resolve operational issues, periodic network and firewall health monitoring, with automated database backups to ensure no file or invoice is ever lost.',
      highlight: true, side: 'right'
    }
  ];

  return (
    <main className={`flex-grow pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}>
      {/* Hero Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full w-fit mb-6 mx-auto">
          <span className="material-symbols-outlined text-sm">route</span>
          <span className="text-label-md font-bold">{t('منهجية العمل', 'Our Process')}</span>
        </div>
        <h1 className="text-headline-lg-mobile md:text-headline-xl text-primary mb-4 font-bold">{t('منهجية منظمة لضمان تحولك الرقمي', 'A Structured Methodology for Your Digital Transformation')}</h1>
        <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto">{t('نتبع أسلوباً هندسياً دقيقاً يبدأ بفهم واقع مؤسستك وينتهي بتأمين استمرارية نموها بأمان تام وسلاسة تشغيلية.', "We follow a precise engineering approach that begins with understanding your organization's reality and ends with securing its continuous growth with complete safety and operational fluency.")}</p>
      </div>

      {/* Vertical Process Roadmap */}
      <div className="max-w-4xl mx-auto flex flex-col gap-12 relative before:content-[''] before:absolute before:top-8 before:bottom-8 before:right-6 md:before:right-1/2 before:w-0.5 before:bg-outline-variant/30">
        {phases.map((phase, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-8 relative items-start md:items-center">
            <div className={`absolute right-3 md:right-1/2 md:translate-x-1/2 w-6 h-6 rounded-full z-10 ${phase.highlight ? 'bg-primary shadow-lg' : 'bg-surface border-4 border-primary'}`}></div>
            <div className={`w-full md:w-[45%] mr-12 md:mr-0 ${phase.side === 'left' ? 'md:mr-auto' : 'md:ml-auto'} ${phase.highlight ? 'bg-primary text-on-primary ambient-shadow-md' : 'bg-surface border border-outline-variant/20 ambient-shadow-sm'} p-8 rounded-3xl flex flex-col gap-4`}>
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-label-sm font-bold ${phase.highlight ? 'bg-on-primary/10 text-on-primary' : 'bg-secondary/10 text-secondary'}`}>{t(phase.labelAr, phase.labelEn)}</span>
                <span className={`material-symbols-outlined text-2xl ${phase.highlight ? 'text-on-primary' : 'text-primary'}`}>{phase.icon}</span>
              </div>
              <h2 className={`text-headline-md font-bold ${phase.highlight ? 'text-on-primary' : 'text-primary'}`}>{t(phase.titleAr, phase.titleEn)}</h2>
              <p className={`text-body-md leading-relaxed ${phase.highlight ? 'opacity-90' : 'text-on-surface-variant'}`}>{t(phase.textAr, phase.textEn)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Consultation Banner */}
      <div className="mt-16">
        <ConsultationBanner
          titleAr="لنفهم واقعك ونبدأ المرحلة الأولى اليوم"
          titleEn="Let's Understand Your Reality and Start Phase One Today"
          textAr="احجز جلسة استشارية أولى لمراجعة آليات عمل شركتك مع استشاريينا."
          textEn="Book an initial consultation session to review your company's workflows with our consultants."
          ctaAr="ابدأ التحليل والتقييم"
          ctaEn="Start Assessment"
        />
      </div>
    </main>
  );
}
