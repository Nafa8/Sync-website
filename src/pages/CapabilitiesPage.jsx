import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';
import useScrollReveal from '../hooks/useScrollReveal';
import IMAGES from '../data/images';

export default function CapabilitiesPage() {
  const { lang, t, alignClass } = useLanguage();
  const pageRef = useRef(null);

  useScrollReveal(pageRef, [lang]);

  const pillars = [
    {
      icon: 'sync_alt',
      num: '01',
      titleAr: 'التكامل والترابط',
      titleEn: 'Integration & Connectivity',
      textAr:
        'الأنظمة المنعزلة تهدر الوقت وتسبب الأخطاء. نربط المبيعات والمخزون والمحاسبة والفروع في تدفق بيانات موحد وسهل المتابعة.',
      textEn:
        'Disconnected spreadsheets create errors and delays. We connect sales, inventory, accounting, and branch operations in one unified flow.',
    },
    {
      icon: 'security_key',
      num: '02',
      titleAr: 'الحماية والأمن السيبراني',
      titleEn: 'Cybersecurity & Protection',
      textAr:
        'الأمان ليس إضافة لاحقة، بل أساس في كل شبكة وخادم. نحمي قواعد بياناتك بجدران حماية FortiGate وصلاحيات وصول دقيقة.',
      textEn:
        'Security is built in from day one. We protect your databases and office networks with FortiGate firewalls, isolated VLANs, and strict access controls.',
    },
    {
      icon: 'speed',
      num: '03',
      titleAr: 'تحسين ومواءمة الأداء',
      titleEn: 'Workflow Alignment',
      textAr:
        'التقنية يجب أن تخدم طريقة عملك لا أن تعقّدها. نصمّم خطوات واضحة تقلل الإدخال اليدوي وتوفر وقت الموظفين يوميًا.',
      textEn:
        'Software should fit your team, not slow them down. We simplify approvals and replace repetitive manual entry with clear daily routines.',
    },
    {
      icon: 'update',
      num: '04',
      titleAr: 'الاستدامة والدعم المستمر',
      titleEn: 'Sustainability & Local Care',
      textAr:
        'مع توسّع شركتك نبقى معك لتحديث النظام وتوسيع الشبكة، مع نسخ احتياطية منتظمة ودعم فني سريع من فريقنا في طرابلس.',
      textEn:
        'As your business grows, we stay alongside you with automated backups, system upgrades, and responsive local support from our Tripoli team.',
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
          <span className="material-symbols-outlined text-[16px]">settings_suggest</span>
          <span className="text-xs font-bold">{t('الحلول والقدرات', 'Solutions & Capabilities')}</span>
        </div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-xl text-[var(--text-primary)] mb-4 font-bold">
          {t('الأنظمة والشبكات تحت سقف واحد', 'Software & Networks Under One Roof')}
        </h1>
        <p className="text-body-md text-[var(--text-secondary)] max-w-2xl mx-auto">
          {t(
            'نصمّم وننّفذ منظومة عمل واضحة تجمع بين مرونة ERPNext وأمان البنية الشبكية وتنظيم الإجراءات اليومية.',
            'We design and implement practical ecosystems combining open-source ERPNext flexibility, dependable Cisco & FortiGate security, and clear workflows.'
          )}
        </p>
      </div>

      {/* Solution 1: ERPNext */}
      <section
        style={{ '--stagger': 0 }}
        className="reveal-item architect-card bg-[var(--bg-surface)] rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 mb-8"
      >
        <div className="lg:col-span-6">
          <div className="w-12 h-12 bg-[#DFE334] text-[#181D23] rounded-2xl flex items-center justify-center mb-5">
            <span className="material-symbols-outlined text-2xl">account_tree</span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--text-primary)] mb-4 font-bold">
            {t('تخصيص وتطوير نظام ERPNext', 'ERPNext Customization & Deployment')}
          </h2>
          <p className="text-body-md text-[var(--text-secondary)] mb-6 leading-relaxed">
            {t(
              'نعدّل نظام ERPNext مفتوح المصدر ليتطابق مع دورتك المستندية الفعلية — بدون اشتراكات شهرية لكل مستخدم ومع ملكية كاملة لقاعدة بياناتك.',
              'We customize open-source ERPNext around your exact business documents and rules—with zero per-user license fees and full ownership of your database.'
            )}
          </p>
          <div className="space-y-4 mb-6">
            {[
              {
                titleAr: 'المالية والمحاسبة',
                titleEn: 'Finance & Accounting',
                textAr: 'فواتير، قيود يومية، وتقارير مالية واضحة ومتابعة مستحقات العملاء والموردين.',
                textEn: 'Clear invoicing, automated journal entries, and real-time receivables and payables tracking.',
              },
              {
                titleAr: 'المستودعات والمشتريات',
                titleEn: 'Inventory & Procurement',
                textAr: 'متابعة لحظية للكميات ونقاط إعادة الطلب وربط أوامر الشراء بالاستلام.',
                textEn: 'Live stock levels across warehouses, reorder alerts, and linked purchase-to-receipt tracking.',
              },
              {
                titleAr: 'الموارد البشرية والرواتب',
                titleEn: 'HR & Payroll',
                textAr: 'تنظيم الحضور والإجازات وكشوف المرتبات والبدلات في ملف موظف واحد.',
                textEn: 'Attendance, leave tracking, and monthly payroll calculations managed in one place.',
              },
            ].map((item) => (
              <div key={item.titleEn} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[var(--text-primary)] bg-[#DFE334] rounded-full p-0.5 text-[18px] mt-0.5 shrink-0">
                  check
                </span>
                <div>
                  <h3 className="text-base text-[var(--text-primary)] font-bold">{t(item.titleAr, item.titleEn)}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{t(item.textAr, item.textEn)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['Python / Frappe', 'MariaDB', 'Docker', 'REST API'].map((tech) => (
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
            alt={t('شاشات نظام ERPNext المخصص من سينك', 'Customized ERPNext screens across desktop and mobile')}
            className="w-full h-72 md:h-96 object-cover rounded-2xl border border-[var(--border-subtle)] block"
            src={IMAGES.erpnextMockup}
          />
        </div>
      </section>

      {/* Solution 2: Networks & Security */}
      <section
        style={{ '--stagger': 1 }}
        className="reveal-item architect-card bg-[var(--bg-dark-card)] text-[var(--text-on-dark-card)] rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 mb-8"
      >
        <div className="lg:col-span-6">
          <div className="w-12 h-12 bg-[#DFE334] text-[#181D23] rounded-2xl flex items-center justify-center mb-5">
            <span className="material-symbols-outlined text-2xl">shield</span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--text-on-dark-card)] mb-4 font-bold">
            {t('هندسة الشبكات والحلول الأمنية', 'Network Engineering & Security')}
          </h2>
          <p className="text-body-md text-[var(--text-on-dark-card-secondary)] mb-6 leading-relaxed">
            {t(
              'أي نظام إداري يحتاج شبكة مستقرة وآمنة ليعمل بثبات. نجهّز شبكات المكاتب والفروع بمعدات Cisco وجدران حماية FortiGate.',
              'Great business software needs a dependable, secure network underneath it. We design resilient office and multi-site networks using Cisco and FortiGate.'
            )}
          </p>
          <div className="space-y-4 mb-6">
            {[
              {
                titleAr: 'جدران الحماية FortiGate',
                titleEn: 'FortiGate Firewalls',
                textAr: 'حماية محيط الشبكة وتصفية حركة البيانات وحظر التهديدات الخارجية.',
                textEn: 'Perimeter threat protection, traffic inspection, and policy control across your office network.',
              },
              {
                titleAr: 'شبكات ومبدلات Cisco',
                titleEn: 'Cisco Switching & VLANs',
                textAr: 'عزل شبكات الأقسام والضيوف وموازنة خطوط الإنترنت لضمان عدم انقطاع العمل.',
                textEn: 'Segmented VLANs for staff and guests plus dual-WAN failover so operations stay online.',
              },
              {
                titleAr: 'الربط الآمن عن بُعد (VPN)',
                titleEn: 'Encrypted Site & Remote VPN',
                textAr: 'اتصال آمن ومشفر بين الفروع والموظفين وخادم النظام الداخلي.',
                textEn: 'IPsec and SSL VPN tunnels connecting branch offices and remote staff safely to internal systems.',
              },
            ].map((item) => (
              <div key={item.titleEn} className="flex items-start gap-3">
                <span className="material-symbols-outlined bg-[#DFE334] text-[#181D23] rounded-full p-0.5 text-[18px] mt-0.5 shrink-0">
                  check
                </span>
                <div>
                  <h3 className="text-base text-[var(--text-on-dark-card)] font-bold">{t(item.titleAr, item.titleEn)}</h3>
                  <p className="text-sm text-[var(--text-on-dark-card-secondary)]">{t(item.textAr, item.textEn)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['Cisco Switching', 'FortiOS Firewall', 'IPsec / SSL VPN'].map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-lg text-xs font-mono bg-[#DFE334] text-[#181D23] font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 w-full">
          <img
            alt={t('معدات شبكة منظمة وكابلات محمية داخل خزانة الخوادم', 'Structured enterprise network switch and cabling enclosure')}
            className="w-full h-72 md:h-96 object-cover rounded-2xl border border-[var(--border-subtle)] block"
            src={IMAGES.capabilityNetworkSecurity}
          />
        </div>
      </section>

      {/* Solution 3: Business Alignment & Workflow Digitization */}
      <section
        style={{ '--stagger': 2 }}
        className="reveal-item architect-card bg-[var(--bg-surface)] rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 mb-16"
      >
        <div className="lg:col-span-6">
          <div className="w-12 h-12 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-2xl flex items-center justify-center mb-5">
            <span className="material-symbols-outlined text-2xl">architecture</span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--text-primary)] mb-4 font-bold">
            {t('تسيير ومواءمة الأعمال ورقمنة سير العمل', 'Business Alignment & Workflow Digitization')}
          </h2>
          <p className="text-body-md text-[var(--text-secondary)] mb-6 leading-relaxed">
            {t(
              'نحوّل الإجراءات الورقية والمكالمات المتفرقة إلى مسار عمل رقمي واضح يربط الطلبات والاعتمادات والتقارير دون تعقيد.',
              'We help growing teams replace scattered spreadsheets, paper forms, and WhatsApp follow-ups with clear digital steps everyone understands.'
            )}
          </p>
          <div className="space-y-4 mb-6">
            {[
              {
                titleAr: 'رسم وتبسيط الإجراءات',
                titleEn: 'Workflow Mapping & Simplification',
                textAr: 'تقليص الخطوات المكررة وتحديد صلاحيات الاعتماد لكل قسم بوضوح.',
                textEn: 'Removing duplicate manual steps and defining clean approval paths across departments.',
              },
              {
                titleAr: 'لوحات متابعة وتقارير فورية',
                titleEn: 'Practical Management Dashboards',
                textAr: 'مؤشرات واضحة للمبيعات والمخزون والمصروفات دون الحاجة لتجميع ملفات إكسل أسبوعيًا.',
                textEn: 'Live visibility into sales, stock, and cash flow without weekly spreadsheet compilation.',
              },
              {
                titleAr: 'تدريب الفريق ومتابعة التبني',
                titleEn: 'Hands-On Team Onboarding',
                textAr: 'تدريب عملي للموظفين ومرافقتهم في الأسابيع الأولى لضمان سلاسة التشغيل.',
                textEn: 'Practical Arabic & English onboarding sessions so your staff feel confident from week one.',
              },
            ].map((item) => (
              <div key={item.titleEn} className="flex items-start gap-3">
                <span className="material-symbols-outlined bg-[#DFE334] text-[#181D23] rounded-full p-0.5 text-[18px] mt-0.5 shrink-0">
                  check
                </span>
                <div>
                  <h3 className="text-base text-[var(--text-primary)] font-bold">{t(item.titleAr, item.titleEn)}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{t(item.textAr, item.textEn)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['Process Audits', 'KPI Dashboards', 'Team Training'].map((tech) => (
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
            alt={t('لوحي يعرض خريطة سير العمل الرقمي المتكاملة على مكتب عمل', 'Tablet displaying connected workflow nodes on a minimalist workspace desk')}
            className="w-full h-72 md:h-96 object-cover rounded-2xl border border-[var(--border-subtle)] block"
            src={IMAGES.capabilityWorkflowDesk}
          />
        </div>
      </section>

      {/* Consolidated Section: Our 4 Strategic Pillars (#pillars) */}
      <section id="pillars" className="scroll-mt-28 pt-8 border-t border-[var(--border-subtle)] mb-14">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] px-4 py-1.5 rounded-full w-fit mb-4 mx-auto">
            <span className="material-symbols-outlined text-[16px]">filter_hdr</span>
            <span className="text-xs font-bold">{t('الركائز الأربع', 'Four Strategic Pillars')}</span>
          </div>
          <h2 className="font-headline text-headline-lg text-[var(--text-primary)] mb-3 font-bold">
            {t('المبادئ التي نبني عليها كل مشروع', 'The Four Pillars Behind Every Deployment')}
          </h2>
          <p className="text-body-md text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t(
              'نجمع بين هذه الركائز الأربع لنمنح مؤسستك نظامًا مترابطًا وآمنًا وقابلًا للتوسع بثقة.',
              'Every Sync engagement rests on four practical pillars so your software and network grow together reliably.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.num}
              style={{ '--stagger': idx }}
              className="reveal-item architect-card bg-[var(--bg-surface)] p-7 rounded-3xl flex flex-col gap-5"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#DFE334] text-[#181D23] rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
                </div>
                <span className="font-mono text-3xl font-bold text-[var(--text-secondary)] opacity-45">
                  {pillar.num}
                </span>
              </div>
              <div>
                <h3 className="font-headline text-headline-md text-[var(--text-primary)] font-bold mb-2">
                  {t(pillar.titleAr, pillar.titleEn)}
                </h3>
                <p className="text-body-md text-[var(--text-secondary)] leading-relaxed">
                  {t(pillar.textAr, pillar.textEn)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConsultationBanner
        titleAr="هل تريد معرفة الأنسب لشركتك؟"
        titleEn="Want to See Which Setup Fits Your Team Best?"
        textAr="احجز استشارة مجانية لنراجع احتياجاتك في ERPNext والشبكات ونضع خطة واضحة."
        textEn="Book a free consultation to review your ERPNext and network needs and outline a clear plan."
        ctaAr="احجز استشارة مجانية"
        ctaEn="Book Free Consultation"
      />
    </main>
  );
}
