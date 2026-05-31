import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';
import IMAGES from '../data/images';
import BusinessGrowthChart from '../components/BusinessGrowthChart';

export default function HomePage() {
  const { t, alignClass, dirArrow } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <main className="flex-grow pb-16 lg:pb-24 px-margin-mobile md:px-margin-desktop max-w-[1600px] mx-auto w-full pt-4 lg:pt-10 relative">
        {/* Background decorative gradient blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-secondary-container/20 blur-[120px] rounded-full"></div>
          <div className="absolute top-[30%] -right-[10%] w-[45%] h-[45%] bg-primary-fixed-dim/15 blur-[100px] rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 w-full">
          {/* Text Column */}
          <div className={`flex-[1.15] z-10 flex flex-col gap-6 items-start ${alignClass('text-right', 'text-left')}`}>
            <div className="hero-fade-in-up delay-1 inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full w-fit">
              <span className="material-symbols-outlined text-sm">hub</span>
              <span className="text-label-md font-bold">{t('شريك استراتيجي', 'Strategic Partner')}</span>
            </div>
            
            <h1 className="hero-fade-in-up delay-2 text-headline-lg-mobile md:text-[48px] lg:text-[58px] xl:text-[66px] text-primary leading-[1.12] font-bold tracking-tight">
              {t(
                <>
                  شريكك الاستراتيجي{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-secondary-fixed-dim">
                    لإدارة رقمية متكاملة
                  </span>.
                </>,
                <>
                  Your Strategic Partner for{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-secondary-fixed-dim">
                    Integrated Digital Management
                  </span>.
                </>
              )}
            </h1>
            
            <p className="hero-fade-in-up delay-3 text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              {t(
                'سينك (Sync) هي شريكك الاستراتيجي المتكامل لتسيير وإدارة العمليات الرقمية. نؤمن بأن استقرار ونمو المشاريع والمؤسسات المتوسطة والكبيرة يعتمد بشكل أساسي على تكامل أنظمتها، واستقرار شبكاتها، وتأمين بنيتها التحتية ضد المخاطر السيبرانية.',
                'Sync is your comprehensive strategic partner for managing digital operations. We believe that the stability and growth of medium and large enterprises fundamentally depends on the integration of their systems, the stability of their networks, and securing their infrastructure against cyber threats.'
              )}
            </p>
            
            <div className="hero-fade-in-up delay-4 flex flex-wrap gap-4 mt-2">
              <Link to="/contact" className="bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary px-8 py-4 rounded-full text-label-md btn-hover flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
                <span>{t('ابدأ التحول الرقمي', 'Start Digital Transformation')}</span>
                <span className="material-symbols-outlined">arrow_outward</span>
              </Link>
              <Link to="/about" className="bg-surface text-primary border border-outline-variant px-8 py-4 rounded-full text-label-md btn-hover flex items-center gap-2 hover:bg-surface-container-low transition-colors">
                <span>{t('تعرف علينا', 'About Us')}</span>
              </Link>
            </div>
            
            {/* Trust Metrics */}
            <div className="hero-fade-in-up delay-5 flex flex-wrap gap-8 mt-6 pt-6 border-t border-outline-variant/30 w-full">
              <div className="flex-1 min-w-[120px]">
                <div className="text-[32px] md:text-[38px] text-primary font-bold tracking-tight">99.9%</div>
                <div className="text-label-sm text-on-surface-variant uppercase tracking-wider mt-1">{t('استقرار الأنظمة', 'System Uptime')}</div>
              </div>
              <div className="flex-1 min-w-[120px]">
                <div className="text-[32px] md:text-[38px] text-primary font-bold tracking-tight">24/7</div>
                <div className="text-label-sm text-on-surface-variant uppercase tracking-wider mt-1">{t('دعم فني', 'Technical Support')}</div>
              </div>
              <div className="flex-1 min-w-[120px]">
                <div className="text-[32px] md:text-[38px] text-primary font-bold tracking-tight">100+</div>
                <div className="text-label-sm text-on-surface-variant uppercase tracking-wider mt-1">{t('ربط رقمي', 'Integrations')}</div>
              </div>
            </div>
          </div>

          {/* 3D Animated Chart Column */}
          <div className="flex-grow lg:flex-[0.9] w-full z-10 relative hero-fade-in-up delay-6 flex justify-center lg:justify-end">
            <BusinessGrowthChart />
          </div>
        </div>
      </main>

      {/* Client Logos */}
      <section className="py-16 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-y border-outline-variant/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto text-center">
          <h2 className="text-label-md text-on-surface-variant mb-6 uppercase tracking-wider">{t('شركاء النجاح', 'Trusted By')}</h2>
          <div dir="ltr">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 items-center opacity-60 grayscale mix-blend-multiply">
              {IMAGES.clients.map((url, idx) => (
                <img key={idx} alt={`Client Logo ${idx + 1}`} className="h-10 md:h-12 object-contain" src={url} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section (Bento Grid) */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-highest/20" id="capabilities-section">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-headline-lg text-primary mb-4 font-bold">{t('حلولنا الاستراتيجية', 'Core Capabilities')}</h2>
            <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto">{t('نصمم ونبني منظومات تقنية متكاملة لربط مفاصل شركتك وتأمينها بكفاءة.', 'We design and build integrated technical ecosystems to connect and secure your enterprise operations.')}</p>
          </div>

          <div className="flex flex-col gap-gutter">
            {/* ERPNext Card */}
            <div className={`w-full bg-surface rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-14 ambient-shadow-sm border border-outline-variant/15 group hover:ambient-shadow-md transition-shadow relative overflow-hidden card-lift ${alignClass('text-right', 'text-left')}`}>
              <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-container/10 rounded-bl-full -z-0"></div>
              <div className="flex-1 z-10 relative">
                <div className="w-14 h-14 bg-primary text-on-primary rounded-2xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-2xl">account_tree</span>
                </div>
                <h3 className="text-headline-lg text-primary mb-4 font-bold">{t('تخصيص نظام ERPNext', 'ERPNext Customization')}</h3>
                <p className="text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                  {t(
                    'نبني لك نظام تخطيط موارد مخصص بالكامل ERPNext يتطابق مع آليات عملك، ويسهل إدارة المبيعات، الحسابات، الموارد البشرية، والمستودعات في شاشة واحدة.',
                    'We build a fully customized ERPNext resource planning system that matches your workflows, streamlining sales, accounting, HR, and inventory management in one interface.'
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Frappe', 'Python', 'MariaDB'].map((tech) => (
                    <span key={tech} className="px-4 py-2 bg-surface-container-high rounded-lg text-label-md text-primary font-mono border border-outline-variant/30">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full z-10 relative h-64 md:h-80 rounded-2xl overflow-hidden bg-surface-container flex items-center justify-center border border-outline-variant/30">
                <img alt="ERPNext mockup interfaces" className="w-full h-full object-cover" src={IMAGES.erpnextMockup} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-2">
              {/* Networks Card */}
              <div className={`bg-inverse-surface text-inverse-on-surface rounded-3xl p-8 flex flex-col justify-between ambient-shadow-sm group hover:ambient-shadow-md transition-shadow relative overflow-hidden ${alignClass('text-right', 'text-left')}`}>
                <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-black/40 to-transparent z-0"></div>
                <div className="z-10 relative">
                  <div className="w-14 h-14 bg-surface-tint text-on-primary rounded-2xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl">router</span>
                  </div>
                  <h3 className="text-headline-md text-on-primary mb-3 font-bold">{t('الشبكات والأمن', 'Networks & Security')}</h3>
                  <p className="text-body-md text-primary-fixed-dim mb-6 leading-relaxed">
                    {t(
                      'نضمن استقرار اتصالات شركتك، ونبني شبكات داخلية معقدة ومحمية بـجدران حماية متقدمة، لضمان استقرار العمليات وحفظ سرية المعلومات.',
                      'We ensure your company\'s connectivity stability and build complex internal networks protected by advanced firewalls, guaranteeing operational stability and information confidentiality.'
                    )}
                  </p>
                </div>
                <div className="z-10 relative mt-auto pt-8">
                  <img alt="Enterprise router and firewalls" className="w-full h-32 object-cover rounded-xl border border-surface-tint/50" src={IMAGES.networkFirewall} />
                </div>
              </div>

              {/* Business Alignment Card */}
              <div className={`bg-surface rounded-3xl p-8 flex flex-col justify-between ambient-shadow-sm border border-outline-variant/15 group hover:ambient-shadow-md transition-shadow card-lift ${alignClass('text-right', 'text-left')}`}>
                <div>
                  <div className="w-14 h-14 bg-surface-container-high text-on-surface rounded-2xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl">architecture</span>
                  </div>
                  <h3 className="text-headline-md text-primary mb-3 font-bold">{t('تسيير ومواءمة الأعمال', 'Business Alignment')}</h3>
                  <p className="text-body-md text-on-surface-variant leading-relaxed">
                    {t(
                      'لا نقوم بتنصيب البرامج فحسب، بل نقوم بمواءمة آليات العمل والسياسات الداخلية لشركتك لتتكامل مع التحول الرقمي وتضمن تحقيق أعلى أداء للموظفين.',
                      'We don\'t just install software — we align your workflows and internal policies with digital transformation to ensure maximum employee performance.'
                    )}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-primary text-label-md cursor-pointer group-hover:gap-4 transition-all w-fit">
                  <Link to="/capabilities" className="flex items-center gap-2">
                    <span>{t('اكتشف المزيد', 'Discover More')}</span>
                    <span className="material-symbols-outlined text-sm">{dirArrow()}</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* CTA Banner */}
            <div className={`mt-4 ${alignClass('text-right', 'text-left')}`}>
              <ConsultationBanner
                titleAr="جاهز لتطوير وتأمين مؤسستك؟"
                titleEn="Ready to Develop and Secure Your Organization?"
                textAr="تواصل مع فريق الاستشاريين لدينا الآن لبناء خطتك المخصصة."
                textEn="Connect with our consulting team now to build your custom plan."
                ctaAr="تواصل معنا الآن"
                ctaEn="Contact Us Now"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface w-full">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-headline-lg text-primary mb-4 font-bold">{t('بيئة العمل والتقنيات', 'Technologies')}</h2>
            <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto">{t('نعتمد على بيئات برمجية وأمنية معتمدة عالميًا لضمان قوة واستقرار الحلول.', 'We rely on globally certified software and security environments to ensure robust and stable solutions.')}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { icon: 'code_blocks', name: 'Frappe Framework' },
              { icon: 'enterprise', name: 'ERPNext System' },
              { icon: 'router', name: 'Cisco Solutions' },
              { icon: 'security', name: 'Fortigate Firewall' },
              { icon: 'terminal', name: 'Python Programming' },
              { icon: 'view_in_ar', name: 'Docker Containers' },
            ].map((tech, i) => (
              <div key={i} className="flex flex-col items-center gap-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary hover:bg-secondary/10 transition-colors duration-200">
                  {tech.img ? (
                    <img alt={`${tech.name} Logo`} className="w-10 h-10 object-contain" src={tech.img} />
                  ) : (
                    <span className="material-symbols-outlined text-3xl">{tech.icon}</span>
                  )}
                </div>
                <span className="text-label-md text-on-surface font-semibold">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low w-full">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-headline-lg text-primary mb-4 font-bold">{t('منهجية العمل', 'Core Process')}</h2>
            <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto">{t('خطوات مدروسة تضمن نجاح عملية التحول الرقمي وحماية مؤسستك.', 'Carefully planned steps that ensure the success of digital transformation and the protection of your organization.')}</p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-3 gap-gutter ${alignClass('text-right', 'text-left')}`}>
            {[
              { num: '01', titleAr: 'التحليل والتقييم', titleEn: 'Analysis & Assessment', textAr: 'ندرس بنية الأنظمة والشبكات الحالية لشركتك، ونحدد الفجوات الأمنية ومواطن عدم الكفاءة.', textEn: "We study your company's current systems and network architecture, identifying security gaps and inefficiencies.", highlight: false },
              { num: '02', titleAr: 'التنفيذ والربط', titleEn: 'Implementation & Integration', textAr: 'نقوم بتخصيص ERPNext، وإعداد الشبكات وتجربة جدران الحماية للتأكد من استقرارية الحلول.', textEn: 'We customize ERPNext, configure networks, and test firewalls to ensure solution stability.', highlight: false },
              { num: '03', titleAr: 'الدعم الفني المستدام', titleEn: 'Continuous Care', textAr: 'نوفر حماية ومراقبة مستمرة للشبكات، ودعم فني دوري لتحديث البرمجيات ومجابهة الثغرات الرقمية أولاً بأول.', textEn: 'We provide continuous network protection and monitoring, with periodic technical support to update software and address vulnerabilities proactively.', highlight: true },
            ].map((phase) => (
              <div key={phase.num} className={`p-8 rounded-3xl flex flex-col gap-4 ${phase.highlight ? 'bg-primary text-on-primary ambient-shadow-md' : 'bg-surface border border-outline-variant/20 ambient-shadow-sm'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${phase.highlight ? 'bg-on-primary/10 text-on-primary' : 'bg-primary/5 text-primary'}`}>{phase.num}</div>
                <h3 className={`text-headline-md font-bold ${phase.highlight ? '' : 'text-primary'}`}>{t(phase.titleAr, phase.titleEn)}</h3>
                <p className={`text-body-md leading-relaxed ${phase.highlight ? 'opacity-90' : 'text-on-surface-variant'}`}>{t(phase.textAr, phase.textEn)}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/process" className="inline-flex items-center gap-2 text-secondary hover:text-primary text-label-md font-semibold">
              <span>{t('تفاصيل العملية بالكامل', 'Full Process Details')}</span>
              <span className="material-symbols-outlined">{dirArrow()}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
