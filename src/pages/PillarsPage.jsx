import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';

export default function PillarsPage() {
  const { t, alignClass } = useLanguage();

  const pillars = [
    { icon: 'sync_alt', num: '01', titleAr: 'التكامل والترابط', titleEn: 'Integration & Connectivity', textAr: 'نؤمن بأن الأنظمة المنعزلة تهدر الوقت وتسبب الأخطاء الإدارية. ركيزتنا الأولى هي إرساء مبدأ "التزامن" (Sync)؛ ربط أنظمة المؤسسة المالية والإدارية ببعضها البعض، ومزامنة الفروع المختلفة لتدفق البيانات بشكل موحد وبلا انقطاع.', textEn: 'We believe isolated systems waste time and cause administrative errors. Our first pillar is establishing the principle of "Sync" — connecting financial and administrative systems together and synchronizing different branches for unified, uninterrupted data flow.' },
    { icon: 'security_key', num: '02', titleAr: 'الحماية والأمن السيبراني', titleEn: 'Cybersecurity & Protection', textAr: 'المنظومة الرقمية القوية هي منظومة محصنة. الأمان ليس ميزة إضافية، بل هو حجر أساس نضعه في كل سلك وشاشة. نطبق أعلى بروتوكولات الأمان لحماية قواعد البيانات من الاختراق، وحماية الشبكات بجدران حماية ومراقبة لحظر الهجمات.', textEn: 'A strong digital system is a fortified one. Security is not an add-on but a cornerstone embedded in every wire and screen. We apply the highest security protocols to protect databases from breaches and shield networks with firewalls and monitoring to block attacks.' },
    { icon: 'speed', num: '03', titleAr: 'تحسين ومواءمة الأداء', titleEn: 'Performance Optimization', textAr: 'التقنية تخدم الأعمال وليس العكس. مواءمة التقنية مع سياسات شركتك توفر على الموظفين ساعات العمل اليدوية وتعزز قدرتهم على الإنتاج. نركز على جعل تجربة استخدام الأنظمة واضحة، سريعة، وموجهة لتحقيق الكفاءة القصوى.', textEn: 'Technology serves business, not the other way around. Aligning technology with your company policies saves employees hours of manual work and enhances their productivity. We focus on making system usage clear, fast, and directed toward maximum efficiency.' },
    { icon: 'update', num: '04', titleAr: 'الاستدامة والدعم المستمر', titleEn: 'Sustainability & Continuous Support', textAr: 'الشريك الاستراتيجي يرافقك طوال الطريق. عندما ينمو شريكنا وتتغير احتياجاته، نكون مستعدين دائمًا لتحديث وترقية البنية التحتية، وتوفير الدعم الفني السريع لحل المشاكل التقنية في أي وقت لضمان سير أعمالك بلا انقطاع.', textEn: "A strategic partner accompanies you all the way. When our partner grows and their needs change, we're always ready to update and upgrade infrastructure, providing rapid technical support to solve problems anytime and ensure your business runs without interruption." },
  ];

  return (
    <main className={`flex-grow pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}>
      {/* Hero Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full w-fit mb-6 mx-auto">
          <span className="material-symbols-outlined text-sm">filter_hdr</span>
          <span className="text-label-md font-bold">{t('الركائز الأساسية', 'Our Pillars')}</span>
        </div>
        <h1 className="text-headline-lg-mobile md:text-headline-xl text-primary mb-4 font-bold">{t('الركائز الاستراتيجية التي نرتكز عليها', 'The Strategic Pillars We Stand On')}</h1>
        <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto">{t('تعتمد سينك في بناء علاقاتها وتصميم منظوماتها على أربعة ركائز متكاملة تضمن نجاح شريكنا التجاري واستقرار عملياته.', "Sync builds its relationships and systems on four integrated pillars that ensure our business partner's success and operational stability.")}</p>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {pillars.map((pillar) => (
          <div key={pillar.num} className="bg-surface p-8 md:p-10 rounded-3xl border border-outline-variant/20 ambient-shadow-sm flex flex-col gap-6 relative overflow-hidden group hover:ambient-shadow-md transition-shadow">
            <div className="absolute -top-[10%] -left-[10%] w-24 h-24 bg-secondary/5 rounded-full z-0 group-hover:scale-150 transition-transform duration-300"></div>
            <div className="z-10 flex items-center justify-between">
              <div className="w-14 h-14 bg-primary text-on-primary rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
              </div>
              <span className="text-headline-xl text-5xl opacity-10 text-primary font-bold">{pillar.num}</span>
            </div>
            <div className="z-10">
              <h2 className="text-headline-md text-primary font-bold mb-3">{t(pillar.titleAr, pillar.titleEn)}</h2>
              <p className="text-body-md text-on-surface-variant leading-relaxed">{t(pillar.textAr, pillar.textEn)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Vision Banner */}
      <div className="bg-surface-container-low rounded-3xl p-8 md:p-12 border border-surface-variant text-center mb-12">
        <h3 className="text-headline-lg text-primary mb-4 font-bold">{t('نهجنا يضمن الاستمرارية والنمو المتزن', 'Our Approach Ensures Continuity and Balanced Growth')}</h3>
        <p className="text-body-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
          {t(
            'إن التقاء هذه الركائز الأربعة في نهج سينك هو ما يجعلنا مختلفين. نحن لا نبني نظامًا معزولاً أو نقوم بتوصيل كابلات شبكة فحسب؛ بل نصنع أساساً رقمياً متماسكاً يدفع مؤسستك نحو المستقبل بأمان مطلق وثقة عالية.',
            "The convergence of these four pillars in Sync's approach is what makes us different. We don't just build isolated systems or connect network cables — we create a cohesive digital foundation that propels your organization toward the future with absolute security and high confidence."
          )}
        </p>
      </div>

      {/* Consultation Banner */}
      <ConsultationBanner
        titleAr="ابدأ بتطبيق الركائز الأربعة في أعمالك"
        titleEn="Start Applying the Four Pillars in Your Business"
        textAr="تحدث مع خبرائنا اليوم لتحديد ركائز التطوير المطلوبة لمؤسستك."
        textEn="Talk to our experts today to identify the development pillars needed for your organization."
        ctaAr="تواصل معنا لبدء الدراسة"
        ctaEn="Contact Sync"
      />
    </main>
  );
}
