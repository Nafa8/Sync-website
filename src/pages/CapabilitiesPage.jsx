import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';
import IMAGES from '../data/images';

export default function CapabilitiesPage() {
  const { t, alignClass } = useLanguage();

  return (
    <main className={`flex-grow pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}>
      {/* Hero Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full w-fit mb-6 mx-auto">
          <span className="material-symbols-outlined text-sm">settings_suggest</span>
          <span className="text-label-md font-bold">{t('حلولنا الاستراتيجية', 'Our Capabilities')}</span>
        </div>
        <h1 className="text-headline-lg-mobile md:text-headline-xl text-primary mb-4 font-bold">{t('قدرات رقمية شاملة تحت سقف واحد', 'Comprehensive Digital Capabilities Under One Roof')}</h1>
        <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto">{t('نساعد مؤسستك على الانتقال إلى نموذج عمل رقمي متكامل، آمن، ومبني على أسس هندسية متينة.', 'We help your organization transition to an integrated, secure digital business model built on solid engineering foundations.')}</p>
      </div>

      {/* Capability 1: ERPNext */}
      <section className="bg-surface rounded-3xl p-8 md:p-12 border border-outline-variant/20 ambient-shadow-sm flex flex-col lg:flex-row items-center gap-12 mb-12 relative overflow-hidden">
        <div className="flex-1 lg:order-1">
          <div className="w-14 h-14 bg-primary text-on-primary rounded-2xl flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-2xl">account_tree</span>
          </div>
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-4 font-bold">{t('تخصيص وتطوير نظام ERPNext', 'ERPNext Customization & Development')}</h2>
          <p className="text-body-lg text-on-surface-variant mb-6 leading-relaxed">
            {t('نظام ERPNext هو واحد من أقوى الأنظمة مفتوحة المصدر لإدارة الموارد. في سينك، نتجاوز مجرد التنصيب التقليدي؛ نقوم بإعادة بناء النظام ليناسب دورتك المستندية الدقيقة.', 'ERPNext is one of the most powerful open-source resource management systems. At Sync, we go beyond traditional installation — we rebuild the system to match your precise document workflows.')}
          </p>
          <div className="space-y-4 mb-8">
            {[
              { titleAr: 'إدارة المالية والمحاسبة الذكية', titleEn: 'Smart Finance & Accounting Management', textAr: 'تخصيص الفواتير، القيود اليومية، وإصدار التقارير المالية المتوافقة مع القوانين المحلية.', textEn: 'Customizing invoices, journal entries, and generating financial reports compliant with local regulations.' },
              { titleAr: 'المستودعات وسلاسل الإمداد', titleEn: 'Warehousing & Supply Chains', textAr: 'تتبع المخزون اللحظي، التنبيه بنقاط إعادة الطلب، وتسهيل عمليات الشراء والتوريد.', textEn: 'Real-time inventory tracking, reorder point alerts, and streamlined procurement and supply operations.' },
              { titleAr: 'الموارد البشرية وكشوف المرتبات', titleEn: 'HR & Payroll', textAr: 'أتمتة الحضور والانصراف، الهياكل التنظيمية، وحساب الرواتب والبدلات.', textEn: 'Automating attendance tracking, organizational structures, and salary & allowance calculations.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">check_circle</span>
                <div>
                  <h4 className="text-base text-primary font-bold">{t(item.titleAr, item.titleEn)}</h4>
                  <p className="text-body-md text-on-surface-variant">{t(item.textAr, item.textEn)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {['Python / Frappe', 'MariaDB', 'REST API Integrations'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-surface-container-high rounded-lg text-label-md text-primary font-mono border border-outline-variant/30">{tech}</span>
            ))}
          </div>
        </div>
        <div className="flex-1 w-full lg:order-2 h-80 md:h-[400px] rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/30 relative">
          <img alt="ERPNext System Mockup" className="w-full h-full object-cover" src={IMAGES.erpnextMockup} />
        </div>
      </section>

      {/* Capability 2: Networks & Security */}
      <section className="bg-inverse-surface text-inverse-on-surface rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12 mb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-fixed-dim/5 rounded-br-full -z-0"></div>
        <div className="flex-1 z-10">
          <div className="w-14 h-14 bg-surface-tint text-on-primary rounded-2xl flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-2xl">shield</span>
          </div>
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-on-primary mb-4 font-bold">{t('هندسة الشبكات والحلول الأمنية', 'Network Engineering & Security Solutions')}</h2>
          <p className="text-body-lg text-primary-fixed-dim mb-6 leading-relaxed">
            {t('الاتصال المستقر هو عصب الشركات. نعمل في سينك على تصميم بنى تحتية شبكية عالية الأداء، وحمايتها بجدران نارية متطورة من كبرى الشركات العالمية.', 'Stable connectivity is the backbone of enterprises. At Sync, we design high-performance network infrastructure and protect it with advanced firewalls from leading global vendors.')}
          </p>
          <div className="space-y-4 mb-8">
            {[
              { titleAr: 'جدران الحماية (Fortigate Enterprise)', titleEn: 'Firewalls (Fortigate Enterprise)', textAr: 'تصميم سياسات أمان صارمة لحظر التهديدات الخارجية والتحكم بحزم البيانات الواردة والصادرة.', textEn: 'Designing strict security policies to block external threats and control incoming and outgoing data packets.' },
              { titleAr: 'أجهزة الشبكات (Cisco Switches & Routers)', titleEn: 'Network Equipment (Cisco Switches & Routers)', textAr: 'بناء شبكات داخلية معزولة (VLANs)، وموازنة الأحمال لضمان سرعة نقل البيانات محليًا.', textEn: 'Building isolated internal networks (VLANs) and load balancing to ensure fast local data transfer.' },
              { titleAr: 'الاتصال الآمن عن بعد (IPsec / SSL VPN)', titleEn: 'Secure Remote Access (IPsec / SSL VPN)', textAr: 'تمكين الموظفين والفروع الخارجية من الوصول المشفر والآمن لبيانات وأنظمة الشركة الداخلية.', textEn: 'Enabling employees and external branches to securely and encryptedly access internal company data and systems.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary-fixed-dim mt-1">check_circle</span>
                <div>
                  <h4 className="text-base text-on-primary font-bold">{t(item.titleAr, item.titleEn)}</h4>
                  <p className="text-body-md text-primary-fixed-dim">{t(item.textAr, item.textEn)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {['Cisco Enterprise', 'FortiOS Firewall', 'Vulnerability Audit'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-surface-tint/30 text-primary-fixed-dim rounded-lg text-label-md font-mono border border-surface-tint/50">{tech}</span>
            ))}
          </div>
        </div>
        <div className="flex-1 w-full h-80 md:h-[400px] rounded-2xl overflow-hidden bg-black/20 border border-surface-tint/50 z-10">
          <img alt="Data Center Firewall" className="w-full h-full object-cover" src={IMAGES.networkFirewall} />
        </div>
      </section>

      {/* Capability 3: Business Alignment */}
      <section className="bg-surface rounded-3xl p-8 md:p-12 border border-outline-variant/20 ambient-shadow-sm flex flex-col lg:flex-row items-center gap-12 mb-12 relative overflow-hidden">
        <div className="flex-1 lg:order-1">
          <div className="w-14 h-14 bg-primary text-on-primary rounded-2xl flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-2xl">architecture</span>
          </div>
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-4 font-bold">{t('تسيير ومواءمة الأعمال', 'Business Alignment')}</h2>
          <p className="text-body-lg text-on-surface-variant mb-6 leading-relaxed">
            {t('التكنولوجيا دون تنظيم تفقد قيمتها. يساعدك استشاريو سينك على مراجعة طريقة سير العمل الورقية أو التقليدية، وإعادة رسم مساراتها لتستغل قوة المنظومة الرقمية بذكاء.', 'Technology without organization loses its value. Sync consultants help you review traditional or paper-based workflows and redesign them to leverage the power of digital ecosystems intelligently.')}
          </p>
          <div className="space-y-4 mb-8">
            {[
              { titleAr: 'هندسة العمليات والسياسات الإدارية', titleEn: 'Process Engineering & Administrative Policies', textAr: 'تبسيط الإجراءات المتكررة وتقليص عدد التوقيعات والاعتمادات اللازمة لتنفيذ المهام.', textEn: 'Simplifying repetitive procedures and reducing the number of signatures and approvals needed to execute tasks.' },
              { titleAr: 'قياس مؤشرات الأداء (KPIs)', titleEn: 'Performance Indicators (KPIs)', textAr: 'تصميم لوحات تحكم (Dashboards) تفاعلية للإدارات العليا لقياس أداء المبيعات والإنتاجية لحظة بلحظة.', textEn: 'Designing interactive dashboards for senior management to measure sales and productivity performance in real-time.' },
              { titleAr: 'إدارة التغيير وتدريب الكوادر', titleEn: 'Change Management & Staff Training', textAr: 'مرافقة موظفيك في مرحلة الانتقال لضمان تقبلهم للنظام الجديد وحل أي عقبات تشغيلية تواجههم.', textEn: 'Accompanying your employees during the transition to ensure they embrace the new system and resolve any operational obstacles.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">check_circle</span>
                <div>
                  <h4 className="text-base text-primary font-bold">{t(item.titleAr, item.titleEn)}</h4>
                  <p className="text-body-md text-on-surface-variant">{t(item.textAr, item.textEn)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {['Process Audits', 'KPI Dashboards', 'Change Management'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-surface-container-high rounded-lg text-label-md text-primary font-mono border border-outline-variant/30">{tech}</span>
            ))}
          </div>
        </div>
        <div className="flex-1 w-full lg:order-2 h-80 md:h-[400px] rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/30 flex items-center justify-center">
          <img alt="Business consultation meeting" className="w-full h-full object-cover" src={IMAGES.hero} />
        </div>
      </section>

      {/* Consultation Banner */}
      <div className="mt-12">
        <ConsultationBanner
          titleAr="هل أنت مستعد لمطابقة احتياجاتك مع قدراتنا؟"
          titleEn="Ready to Match Your Needs with Our Capabilities?"
          textAr="دعنا نناقش المشاكل الفنية أو التنظيمية التي تعاني منها مؤسستك لنقدم الحل المثالي."
          textEn="Let us discuss the technical or organizational challenges your organization faces to provide the ideal solution."
          ctaAr="احجز استشارتك التقنية"
          ctaEn="Book Your Technical Consultation"
        />
      </div>
    </main>
  );
}
