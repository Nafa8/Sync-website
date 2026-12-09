import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';
import BusinessGrowthChart from '../components/BusinessGrowthChart';
import WorkflowConnector from '../components/WorkflowConnector';
import useScrollReveal from '../hooks/useScrollReveal';
import IMAGES from '../data/images';

export default function HomePage() {
  const { lang, t, alignClass, dirArrow } = useLanguage();
  const pageRef = useRef(null);

  useScrollReveal(pageRef, [lang]);

  const valueProps = [
    {
      icon: 'payments',
      titleAr: 'بدون اشتراكات شهرية لكل مستخدم',
      titleEn: 'Zero Per-User License Fees',
      subAr: 'ERPNext مفتوح المصدر',
      subEn: 'Open-Source ERPNext',
    },
    {
      icon: 'dns',
      titleAr: 'ملكية كاملة لبياناتك',
      titleEn: '100% Data Sovereignty',
      subAr: 'استضافة خاصة / Docker',
      subEn: 'Self-hosted / Docker',
    },
    {
      icon: 'hub',
      titleAr: 'الأنظمة والشبكات تحت سقف واحد',
      titleEn: 'Software + Network Under One Roof',
      subAr: 'ERPNext + Cisco / FortiGate',
      subEn: 'ERPNext + Cisco / FortiGate',
    },
    {
      icon: 'support_agent',
      titleAr: 'دعم فني محلي في طرابلس',
      titleEn: 'Local Tripoli Support',
      subAr: 'الأحد – الخميس، 9:00 – 17:00',
      subEn: 'Sun–Thu, 9:00–17:00',
    },
  ];

  const deployments = [
    {
      nameAr: 'شركة أم للعمارة والبناء',
      nameEn: 'AAM for Architecture and Construction',
      logo: IMAGES.clientAam,
      logoAltAr: 'شعار شركة أم للعمارة والبناء',
      logoAltEn: 'AAM for Architecture and Construction logo',
      scopeTags: ['ERPNext', 'Network Infrastructure'],
      scopeLabelAr: 'تخصيص ERPNext والبنية الشبكية',
      scopeLabelEn: 'ERPNext Implementation & Network Infrastructure',
      impactAr:
        'توحيد تتبع المشاريع والمشتريات والحسابات في نظام واحد مع ربط شبكي آمن بين فرق المكتب والمواقع.',
      impactEn:
        'Unified project tracking, procurement, and accounting in a single system with secure network connectivity across office and site teams.',
    },
    {
      nameAr: 'كافي Z',
      nameEn: 'CAFE Z',
      logo: IMAGES.clientCafeZ,
      logoAltAr: 'شعار كافي Z',
      logoAltEn: 'CAFE Z logo',
      scopeTags: ['ERPNext', 'Network Infrastructure'],
      scopeLabelAr: 'نظام المبيعات والمخزون واستقرار الشبكة',
      scopeLabelEn: 'POS, Inventory ERPNext & Network Stability',
      impactAr:
        'ربط نقاط البيع والمخزون والمشتريات اليومية في لوحة واحدة مدعومة بشبكة محلية مستقرة ومحمية لسرعة الخدمة.',
      impactEn:
        'Connected daily point-of-sale, inventory, and supplier purchasing in one system backed by a reliable, protected local network.',
    },
  ];

  return (
    <div ref={pageRef}>
      {/* Hero Section */}
      <main className="pb-14 lg:pb-20 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-4 lg:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12 w-full">
          {/* Left/Start Text Column */}
          <div className={`lg:col-span-7 flex flex-col gap-6 items-start ${alignClass('text-right', 'text-left')}`}>
            <div className="hero-fade-in-up delay-1 inline-flex items-center gap-2 bg-[#DFE334] text-[#181D23] px-3.5 py-1.5 rounded-full w-fit">
              <span className="material-symbols-outlined text-[16px]">hub</span>
              <span className="text-xs font-bold">
                {t('أنظمة ERPNext والشبكات في ليبيا', 'ERPNext & Networks in Libya')}
              </span>
            </div>

            <h1 className="hero-fade-in-up delay-2 font-headline text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] text-[var(--text-primary)] leading-[1.16] font-bold">
              {t(
                'كل شيء يخدم في مكان واحد. اترك فوضى الجداول خلفك.',
                'Leave messy spreadsheets behind. Run your whole business in one system.'
              )}
            </h1>

            <p className="hero-fade-in-up delay-3 text-body-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              {t(
                'تصمّم سينك أنظمة ERPNext مخصصة، وشبكات آمنة ومستقرة، وسير عمل رقمي واضح للشركات النامية في ليبيا — لتبقى عملياتك منظمة وآمنة وتحت ملكيتك الكاملة.',
                'Sync builds customized ERPNext systems, reliable Cisco & FortiGate networks, and clear digital workflows for growing businesses in Libya—so your operations stay organized, secure, and fully yours.'
              )}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-fade-in-up delay-4 flex flex-wrap gap-3.5 pt-1">
              <Link
                to="/contact"
                className="btn-accent px-7 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>{t('احجز استشارة مجانية لتنظيم سير العمل', 'Book a Free Workflow Consultation')}</span>
                <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
              </Link>
              <Link
                to="/capabilities"
                className="btn-secondary px-7 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>{t('استكشف الحلول', 'Explore Solutions')}</span>
                <span className="material-symbols-outlined text-[18px]">{dirArrow()}</span>
              </Link>
            </div>

            {/* Chaos-to-Sync Inline SVG Workflow Connector */}
            <WorkflowConnector />
          </div>

          {/* Right/End Visual Column: Hero ERP Dashboard + Fixed Growth Chart */}
          <div className="lg:col-span-5 flex flex-col gap-5 hero-fade-in-up delay-5">
            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <img
                src={IMAGES.heroDashboard}
                alt={t(
                  'لوحة تحكم نظام ERPNext لإدارة المبيعات والحسابات والمخزون من سينك',
                  'Sync customized ERPNext dashboard displaying sales, active accounts, and operations metrics'
                )}
                className="w-full h-56 sm:h-64 lg:h-[260px] object-cover block"
              />
            </div>

            <BusinessGrowthChart />
          </div>
        </div>

        {/* 4-Item Value Prop Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 pt-8 border-t border-[var(--border-subtle)]">
          {valueProps.map((prop, idx) => (
            <div
              key={prop.icon}
              style={{ '--stagger': idx }}
              className="reveal-item architect-card bg-[var(--bg-surface)] rounded-2xl p-5 flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#DFE334] text-[#181D23] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">{prop.icon}</span>
              </div>
              <div className={alignClass('text-right', 'text-left')}>
                <h2 className="font-headline text-sm font-bold text-[var(--text-primary)] leading-snug">
                  {t(prop.titleAr, prop.titleEn)}
                </h2>
                <p className="font-mono text-xs text-[var(--text-secondary)] mt-1">
                  {t(prop.subAr, prop.subEn)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Selected Client Deployments (Replaces duplicated client logo marquee) */}
      <section className="py-16 px-margin-mobile md:px-margin-desktop bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="max-w-[1440px] mx-auto">
          <div className={`mb-10 ${alignClass('text-right', 'text-left')}`}>
            <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[#DFE334] text-[#181D23] font-semibold">
              {t('تطبيقات فعلية', 'Client Work')}
            </span>
            <h2 className="font-headline text-headline-lg text-[var(--text-primary)] font-bold mt-4">
              {t('نماذج من أعمالنا', 'Selected Client Deployments')}
            </h2>
            <p className="text-body-md text-[var(--text-secondary)] mt-2 max-w-2xl">
              {t(
                'أنظمة وبنى شبكية تم تنفيذها لشركات ومشاريع محلية لتنظيم العمل اليومي وربط الأقسام.',
                'Practical ERPNext and network deployments built for local businesses to streamline daily operations.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deployments.map((client, idx) => (
              <article
                key={client.nameEn}
                style={{ '--stagger': idx }}
                className={`reveal-item architect-card bg-[var(--bg-primary)] rounded-2xl p-6 md:p-8 flex flex-col gap-5 ${alignClass('text-right', 'text-left')}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-white border border-[var(--border-subtle)] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src={client.logo}
                        alt={t(client.logoAltAr, client.logoAltEn)}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-headline text-lg font-bold text-[var(--text-primary)]">
                        {t(client.nameAr, client.nameEn)}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">
                        {t(client.scopeLabelAr, client.scopeLabelEn)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    {t('نطاق العمل:', 'Scope:')}
                  </span>
                  {client.scopeTags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <span className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                    {t('الأثر التشغيلي', 'Business Impact')}
                  </span>
                  <p className="text-body-md text-[var(--text-primary)] leading-relaxed">
                    {t(client.impactAr, client.impactEn)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Bento Grid */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-[var(--bg-primary)]" id="capabilities-section">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-headline text-headline-lg text-[var(--text-primary)] mb-3 font-bold">
              {t('حلول عملية مصممة لطريقة عملك', 'Practical Solutions Built Around Your Business')}
            </h2>
            <p className="text-body-md text-[var(--text-secondary)] max-w-2xl mx-auto">
              {t(
                'نجمع بين تخصيص البرمجيات، واستقرار الشبكات، وتنظيم خطوات العمل اليومية تحت سقف واحد.',
                'We bring software customization, dependable networking, and everyday workflow clarity together under one roof.'
              )}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {/* ERPNext Card */}
            <div
              style={{ '--stagger': 0 }}
              className={`reveal-item architect-card w-full bg-[var(--bg-surface)] rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 ${alignClass('text-right', 'text-left')}`}
            >
              <div className="lg:col-span-6">
                <div className="w-12 h-12 bg-[#DFE334] text-[#181D23] rounded-2xl flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-2xl">account_tree</span>
                </div>
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--text-primary)] mb-3 font-bold">
                  {t('تخصيص نظام ERPNext', 'ERPNext Customization')}
                </h3>
                <p className="text-body-md text-[var(--text-secondary)] mb-6 leading-relaxed">
                  {t(
                    'نبني لك نظام ERPNext مخصصًا يتطابق مع آليات عملك، ليربط المبيعات والحسابات والموارد البشرية والمستودعات في شاشة واحدة — بدون رسوم شهرية لكل مستخدم.',
                    'We tailor open-source ERPNext to fit how your team actually works—connecting sales, accounting, HR, and inventory in one place with zero per-user license fees.'
                  )}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {['Python / Frappe', 'MariaDB', 'Docker'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 bg-[var(--bg-primary)] rounded-lg text-xs text-[var(--text-primary)] font-mono border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6 w-full">
                <img
                  alt={t('واجهة نظام ERPNext المخصص عبر الأجهزة', 'Customized ERPNext interface mockup across laptop, monitor, and phone')}
                  className="w-full h-64 md:h-80 object-cover rounded-2xl border border-[var(--border-subtle)] block"
                  src={IMAGES.erpnextMockup}
                />
              </div>
            </div>

            {/* 2-Column Bento Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Network Engineering & Security Dark Card */}
              <div
                style={{ '--stagger': 1 }}
                className={`reveal-item architect-card bg-[var(--bg-dark-card)] text-[var(--text-on-dark-card)] rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-6 ${alignClass('text-right', 'text-left')}`}
              >
                <div>
                  <div className="w-12 h-12 bg-[#DFE334] text-[#181D23] rounded-2xl flex items-center justify-center mb-5">
                    <span className="material-symbols-outlined text-2xl">router</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-[var(--text-on-dark-card)] mb-3 font-bold">
                    {t('هندسة الشبكات والأمن السيبراني', 'Network Engineering & Security')}
                  </h3>
                  <p className="text-body-md text-[var(--text-on-dark-card-secondary)] mb-5 leading-relaxed">
                    {t(
                      'نؤسس شبكات داخلية مستقرة باستخدام أجهزة Cisco ونحميها بجدران حماية FortiGate واتصالات VPN مشفرة لضمان استمرار عملك وأمان بياناتك.',
                      'We engineer stable office and multi-branch networks with Cisco hardware and FortiGate firewalls so your systems stay fast, reachable, and protected.'
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Cisco', 'FortiGate', 'IPsec VPN'].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md font-mono text-xs bg-[#DFE334] text-[#181D23] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <img
                  alt={t('وحدة شبكة احترافية وكابلات منظمة لحماية البيانات', 'Managed network switch and structured cabling rack by Sync')}
                  className="w-full h-48 object-cover rounded-2xl border border-[var(--border-subtle)] block"
                  src={IMAGES.capabilityNetworkSecurity}
                />
              </div>

              {/* Business Alignment & Workflow Digitization Card */}
              <div
                style={{ '--stagger': 2 }}
                className={`reveal-item architect-card bg-[var(--bg-surface)] rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-6 ${alignClass('text-right', 'text-left')}`}
              >
                <div>
                  <div className="w-12 h-12 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-2xl flex items-center justify-center mb-5">
                    <span className="material-symbols-outlined text-2xl">architecture</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-[var(--text-primary)] mb-3 font-bold">
                    {t('تسيير ومواءمة الأعمال والرقمنة', 'Business Alignment & Workflow Digitization')}
                  </h3>
                  <p className="text-body-md text-[var(--text-secondary)] mb-5 leading-relaxed">
                    {t(
                      'لا نكتفي بتثبيت البرنامج؛ نراجع معك دورة المستندات والموافقات اليومية ونعيد ترتيبها رقميًا حتى يفهمها فريقك ويستخدمها بسهولة من اليوم الأول.',
                      'We do not just install software—we review your daily approvals, invoices, and handoffs and turn them into clear digital steps your team actually uses.'
                    )}
                  </p>
                  <Link
                    to="/capabilities"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:underline"
                  >
                    <span>{t('استكشف كافة الحلول والركائز', 'Explore all solutions & pillars')}</span>
                    <span className="material-symbols-outlined text-[18px]">{dirArrow()}</span>
                  </Link>
                </div>
                <img
                  alt={t('جهاز لوحي يعرض مخطط سير عمل رقمي مترابط', 'Tablet on a clean desk displaying a 5-node digital workflow diagram')}
                  className="w-full h-48 object-cover rounded-2xl border border-[var(--border-subtle)] block"
                  src={IMAGES.capabilityWorkflowDesk}
                />
              </div>
            </div>

            {/* Consultation Banner */}
            <div style={{ '--stagger': 3 }} className="reveal-item mt-2">
              <ConsultationBanner
                titleAr="جاهز لتنظيم عمل شركتك في نظام واحد؟"
                titleEn="Ready to Bring Your Operations Into One System?"
                textAr="احجز جلسة مجانية لمراجعة طريقة عملك الحالية واقتراح أنسب خطة تنفيذ لفريقك."
                textEn="Book a free session to review your current workflows and map out a clear rollout plan for your team."
                ctaAr="احجز استشارة مجانية"
                ctaEn="Book a Free Consultation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 px-margin-mobile md:px-margin-desktop bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] w-full">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-headline-lg text-[var(--text-primary)] mb-3 font-bold">
              {t('التقنيات التي نعتمد عليها', 'Core Technology Stack')}
            </h2>
            <p className="text-body-md text-[var(--text-secondary)] max-w-2xl mx-auto">
              {t(
                'منظومة تقنية مفتوحة وموثوقة تمنحك السرعة والأمان دون قيود احتكارية.',
                'Proven open-source and enterprise technologies chosen for reliability, security, and full ownership.'
              )}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: 'code_blocks', name: 'Frappe Framework', tag: 'Python' },
              { icon: 'enterprise', name: 'ERPNext System', tag: 'Open Source' },
              { icon: 'router', name: 'Cisco Networking', tag: 'VLAN / Routing' },
              { icon: 'security', name: 'FortiGate Firewall', tag: 'Perimeter' },
              { icon: 'storage', name: 'MariaDB', tag: 'Database' },
              { icon: 'view_in_ar', name: 'Docker', tag: 'Self-Hosted' },
            ].map((tech, i) => (
              <div
                key={tech.name}
                style={{ '--stagger': i }}
                className="reveal-item architect-card bg-[var(--bg-primary)] rounded-2xl p-5 flex flex-col items-center gap-3 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)]">
                  <span className="material-symbols-outlined text-2xl">{tech.icon}</span>
                </div>
                <span className="text-sm font-semibold text-[var(--text-primary)]">{tech.name}</span>
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">{tech.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process Preview */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-[var(--bg-primary)] w-full">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-headline text-headline-lg text-[var(--text-primary)] mb-3 font-bold">
              {t('كيف ننتقل معك من الفوضى إلى التزامن', 'How We Take You From Chaos to Sync')}
            </h2>
            <p className="text-body-md text-[var(--text-secondary)] max-w-2xl mx-auto">
              {t(
                'ثلاث مراحل واضحة تضمن انتقال فريقك بسلاسة دون تعطيل العمل اليومي.',
                'Three clear phases designed to move your team smoothly without interrupting daily operations.'
              )}
            </p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${alignClass('text-right', 'text-left')}`}>
            {[
              {
                num: '01',
                titleAr: 'التحليل والتقييم',
                titleEn: 'Analysis & Assessment',
                textAr: 'نفهم دورة عملك الحالية، والملفات أو الجداول التي تستخدمها، وحالة الشبكة والأمان.',
                textEn: 'We map your current workflows, spreadsheets, and network setup to spot gaps and bottlenecks.',
                highlight: false,
              },
              {
                num: '02',
                titleAr: 'التنفيذ والربط',
                titleEn: 'Implementation & Integration',
                textAr: 'نخصّص ERPNext على خادمك الخاص، ونجهّز الشبكة وجدار الحماية، وندرّب الموظفين.',
                textEn: 'We tailor ERPNext on your infrastructure, configure Cisco & FortiGate security, and train your staff.',
                highlight: false,
              },
              {
                num: '03',
                titleAr: 'الدعم الفني المستدام',
                titleEn: 'Continuous Support',
                textAr: 'نبقى بجانبك بدعم فني محلي في طرابلس، ونسخ احتياطية آلية، ومراقبة مستمرة للاستقرار.',
                textEn: 'Ongoing local support in Tripoli, automated backups, and proactive monitoring as your business grows.',
                highlight: true,
              },
            ].map((phase, idx) => (
              <div
                key={phase.num}
                style={{ '--stagger': idx }}
                className={`reveal-item p-7 rounded-3xl flex flex-col gap-4 border ${
                  phase.highlight
                    ? 'bg-[var(--bg-dark-card)] text-[var(--text-on-dark-card)] border-[var(--border-subtle)]'
                    : 'architect-card bg-[var(--bg-surface)] text-[var(--text-primary)]'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-mono font-bold text-sm ${
                    phase.highlight
                      ? 'bg-[#DFE334] text-[#181D23]'
                      : 'bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {phase.num}
                </div>
                <h3 className="font-headline text-headline-md font-bold">
                  {t(phase.titleAr, phase.titleEn)}
                </h3>
                <p
                  className={`text-body-md leading-relaxed ${
                    phase.highlight ? 'text-[var(--text-on-dark-card-secondary)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {t(phase.textAr, phase.textEn)}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:underline"
            >
              <span>{t('عرض تفاصيل آلية العمل بالكامل', 'See full process details')}</span>
              <span className="material-symbols-outlined text-[18px]">{dirArrow()}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
