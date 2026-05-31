import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';
import IMAGES from '../data/images';

export default function AboutPage() {
  const { t, alignClass } = useLanguage();

  return (
    <main className={`flex-grow pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}>
      {/* Hero Banner */}
      <div className="bg-surface-container-low rounded-3xl p-8 md:p-12 mb-12 ambient-shadow-sm border border-surface-variant relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none rounded-3xl z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-secondary-container/10 blur-[100px] rounded-full"></div>
        </div>
        <div className="z-10 relative max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full w-fit mb-6">
            <span className="material-symbols-outlined text-sm">corporate_fare</span>
            <span className="text-label-md font-bold">{t('تعرف علينا', 'About Us')}</span>
          </div>
          <h1 className="text-headline-lg-mobile md:text-headline-xl text-primary mb-6 leading-tight">
            {t('من نحن؟ قصة التزامن والأمان الرقمي.', 'Who Are We? The Story of Sync and Digital Security.')}
          </h1>
          <p className="text-body-lg text-on-surface-variant leading-relaxed mb-6">
            {t(
              'سينك (Sync) هي شركة تقنية متخصصة تأسست لتلبي متطلبات التحول الرقمي المتسارع. نحن لا نقدم حلولاً برمجية جاهزة، بل نعمل كشريك استراتيجي وثيق يدرس تفاصيل عملك ويصمم لها بيئة رقمية متكاملة تضمن ترابط العمليات وحصانتها الأمنية.',
              "Sync is a specialized technology company founded to meet the demands of rapid digital transformation. We don't offer off-the-shelf software solutions — we work as a close strategic partner that studies your business details and designs an integrated digital environment ensuring operational cohesion and security."
            )}
          </p>
          <p className="text-body-md text-on-surface-variant opacity-85 leading-relaxed">
            {t(
              'نحن نؤمن بأن الأداء المؤسسي لا يرتفع إلا بانسجام البرمجيات مع آليات العمل الحقيقية واستقرار البنية الشبكية. لهذا نجمع بين خبرات تخصيص الأنظمة، هندسة الشبكات، واستشارات مواءمة الأعمال.',
              "We believe that organizational performance only improves when software harmonizes with real workflows and network infrastructure remains stable. That's why we combine systems customization expertise, network engineering, and business alignment consulting."
            )}
          </p>
        </div>
      </div>

      {/* Vision, Mission & Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { icon: 'visibility', titleAr: 'رؤيتنا', titleEn: 'Our Vision', textAr: 'أن نكون الشريك التقني الموثوق والريادي في منطقة الشرق الأوسط وشمال أفريقيا، لتمكين المؤسسات الكبيرة والمتوسطة من العمل بمرونة وأمان رقمي مطلق.', textEn: 'To be the trusted and pioneering technology partner in the MENA region, enabling large and medium enterprises to operate with flexibility and absolute digital security.' },
          { icon: 'rocket_launch', titleAr: 'رسالتنا', titleEn: 'Our Mission', textAr: 'تبسيط التعقيد التقني وتوفير حلول متناسقة تدمج الأنظمة الإدارية الذكية (ERP) مع الشبكات المؤمنة، لمساعدة الشركات على اتخاذ قرارات دقيقة وتحقيق نمو مستدام.', textEn: 'Simplifying technical complexity and providing harmonized solutions that integrate smart management systems (ERP) with secured networks, helping companies make informed decisions and achieve sustainable growth.' },
          { icon: 'handshake', titleAr: 'قيمنا', titleEn: 'Our Values', textAr: 'نلتزم بالشفافية الكاملة، والاتقان الهندسي المتفوق، والتطوير المستمر الذي يضمن وضع مصالح شركائنا وأمن بياناتهم في قمة أولوياتنا.', textEn: "We are committed to complete transparency, superior engineering excellence, and continuous development that ensures our partners' interests and data security remain our top priority." },
        ].map((item) => (
          <div key={item.icon} className="bg-surface p-8 rounded-3xl border border-outline-variant/20 ambient-shadow-sm flex flex-col gap-4">
            <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">{item.icon}</span>
            </div>
            <h2 className="text-headline-md text-primary font-bold">{t(item.titleAr, item.titleEn)}</h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed">{t(item.textAr, item.textEn)}</p>
          </div>
        ))}
      </div>

      {/* Why Sync Section */}
      <div className="bg-surface-container-low rounded-3xl p-8 md:p-12 border border-surface-variant relative overflow-hidden mb-12">
        <h2 className="text-headline-lg text-primary mb-8 font-bold">{t('لماذا شريكك الاستراتيجي هو "سينك"؟', 'Why Sync is Your Strategic Partner?')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-6">
            {[
              { num: 1, titleAr: 'تكامل هندسي وخبرة شاملة', titleEn: 'Engineering Integration & Comprehensive Expertise', textAr: 'لا نعمل في جزر منعزلة؛ مهندسونا يملكون خلفيات قوية في البرمجة وتخطيط موارد المؤسسات وإدارة البنى التحتية الأمنية، مما يمنحنا رؤية شاملة للمشاكل وحلولاً أكثر ذكاءً.', textEn: "We don't work in silos — our engineers have strong backgrounds in programming, enterprise resource planning, and security infrastructure management, giving us a comprehensive view of problems and smarter solutions." },
              { num: 2, titleAr: 'حلول مخصصة، لا قوالب جامدة', titleEn: 'Custom Solutions, Not Rigid Templates', textAr: 'نحن ندرس دورتك المستندية، وسلوك الموظفين، ومتطلبات الأمان الخاصة بقطاعك بدقة، لنبني نظاماً يتوافق معك تماماً ولا يجبرك على تغيير طريقة نجاحك المفضلة.', textEn: "We carefully study your document cycle, employee behavior, and sector-specific security requirements to build a system that fits you perfectly without forcing you to change your preferred way of success." },
              { num: 3, titleAr: 'شراكة ممتدة ودعم مستدام', titleEn: 'Extended Partnership & Sustainable Support', textAr: 'نعتبر نجاحك هو نجاحنا. لا تنتهي علاقتنا بك بمجرد إطلاق النظام أو إعداد الشبكة، بل نستمر في تقديم الدعم والمراقبة للتكيف مع نمو أعمالك ومواجهة التحديات المستقبلية.', textEn: "Your success is our success. Our relationship doesn't end after system launch or network setup — we continue providing support and monitoring to adapt to your business growth and face future challenges." },
            ].map((item) => (
              <div key={item.num} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-on-primary rounded-xl flex items-center justify-center font-bold">{item.num}</div>
                <div>
                  <h3 className="text-headline-md text-primary mb-2 font-semibold">{t(item.titleAr, item.titleEn)}</h3>
                  <p className="text-body-md text-on-surface-variant leading-relaxed">{t(item.textAr, item.textEn)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="relative min-h-[300px] rounded-2xl overflow-hidden border border-outline-variant/30">
            <img alt="Team analyzing data" className="w-full h-full object-cover" src={IMAGES.hero} />
          </div>
        </div>
      </div>

      {/* Consultation Banner */}
      <ConsultationBanner
        titleAr="تعرف على ما يمكننا تحقيقه معًا"
        titleEn="Discover What We Can Achieve Together"
        textAr="تواصل مع أحد مستشارينا لبدء استشارتك المجانية ومناقشة تفاصيل مشروعك."
        textEn="Connect with one of our consultants to start your free consultation and discuss your project details."
        ctaAr="اطلب استشارة الآن"
        ctaEn="Request Consultation Now"
      />
    </main>
  );
}
