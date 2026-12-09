import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import ConsultationBanner from '../components/ConsultationBanner';
import useScrollReveal from '../hooks/useScrollReveal';
import IMAGES from '../data/images';

export default function AboutPage() {
  const { lang, t, alignClass } = useLanguage();
  const pageRef = useRef(null);

  useScrollReveal(pageRef, [lang]);

  return (
    <main
      ref={pageRef}
      className={`flex-grow pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto w-full pt-6 ${alignClass('text-right', 'text-left')}`}
    >
      {/* Editorial Intro + Clean Brand Banner */}
      <section className="bg-[var(--bg-surface)] rounded-3xl p-6 md:p-10 mb-12 border border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hero-fade-in-up delay-1">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 bg-[#DFE334] text-[#181D23] px-4 py-1.5 rounded-full w-fit mb-5">
            <span className="material-symbols-outlined text-[16px]">corporate_fare</span>
            <span className="text-xs font-bold">{t('من نحن', 'About Sync')}</span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-xl text-[var(--text-primary)] mb-5 leading-tight font-bold">
            {t(
              'فريق هندسي في طرابلس يربط الأنظمة بالشبكات دون تعقيد.',
              'A Tripoli Engineering Team Connecting Software and Networks Without the Clutter.'
            )}
          </h1>
          <p className="text-body-lg text-[var(--text-secondary)] leading-relaxed mb-4">
            {t(
              'تأسست سينك (Sync) لمساعدة الشركات النامية والصغيرة والمتوسطة في ليبيا على الانتقال من الملفات المبعثرة والحلول المنفصلة إلى بيئة رقمية موحدة ومحمية.',
              'Sync was built to help growing businesses in Libya move away from scattered spreadsheets and disconnected vendors toward one dependable, self-owned digital environment.'
            )}
          </p>
          <p className="text-body-md text-[var(--text-secondary)] leading-relaxed">
            {t(
              'نجمع بين تخصيص أنظمة ERPNext مفتوحة المصدر، وهندسة شبكات Cisco وFortiGate، وتنظيم سير العمل اليومي — ليعمل فريقك على نظام يملكه بالكامل ويفهمه بسهولة.',
              'We bring together open-source ERPNext customization, Cisco & FortiGate network engineering, and everyday workflow design—so your team runs on systems you fully own.'
            )}
          </p>
        </div>

        <div className="lg:col-span-6">
          <img
            src={IMAGES.ogBanner}
            alt={t(
              'هوية سينك البصرية — أنظمة ERPNext وهندسة الشبكات والأمن الرقمي',
              'Sync | سينك brand banner highlighting ERPNext, Networks, and Security'
            )}
            className="w-full h-64 sm:h-80 object-cover rounded-2xl border border-[var(--border-subtle)] block"
          />
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            icon: 'visibility',
            titleAr: 'رؤيتنا',
            titleEn: 'Our Vision',
            textAr:
              'أن تمتلك كل شركة طموحة في ليبيا بنية رقمية واضحة ومستقلة، تجمع بين كفاءة البرمجيات المفتوحة وأمان الشبكات الاحترافية.',
            textEn:
              'To help ambitious businesses across Libya run on clear, independent digital infrastructure that pairs open-source software freedom with solid network security.',
          },
          {
            icon: 'rocket_launch',
            titleAr: 'رسالتنا',
            titleEn: 'Our Mission',
            textAr:
              'إزالة التعقيد التقني عبر بناء أنظمة ERPNext مخصصة وشبكات مستقرة تمنح الإدارة رؤية دقيقة وتخفف العبء اليدوي عن الفريق.',
            textEn:
              'Removing technical friction by tailoring ERPNext systems and reliable office networks that give owners clarity and save teams hours every week.',
          },
          {
            icon: 'handshake',
            titleAr: 'قيمنا',
            titleEn: 'Our Values',
            textAr:
              'الوضوح في التواصل، والملكية الكاملة لبيانات العميل دون قيود اشتراكات، والالتزام بالدعم المحلي السريع.',
            textEn:
              'Plain-spoken honesty, 100% client data ownership with zero vendor lock-in, and responsive engineering support right here in Tripoli.',
          },
        ].map((item, idx) => (
          <div
            key={item.icon}
            style={{ '--stagger': idx }}
            className="reveal-item architect-card bg-[var(--bg-surface)] p-7 rounded-3xl flex flex-col gap-4"
          >
            <div className="w-12 h-12 bg-[#DFE334] text-[#181D23] rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">{item.icon}</span>
            </div>
            <h2 className="font-headline text-headline-md text-[var(--text-primary)] font-bold">
              {t(item.titleAr, item.titleEn)}
            </h2>
            <p className="text-body-md text-[var(--text-secondary)] leading-relaxed">
              {t(item.textAr, item.textEn)}
            </p>
          </div>
        ))}
      </section>

      {/* Why Sync Section (Clean layout without oversized logo) */}
      <section
        style={{ '--stagger': 1 }}
        className="reveal-item bg-[var(--bg-surface)] rounded-3xl p-6 md:p-10 border border-[var(--border-subtle)] mb-12"
      >
        <h2 className="font-headline text-headline-lg text-[var(--text-primary)] mb-8 font-bold">
          {t('لماذا يختار أصحاب الأعمال العمل مع سينك؟', 'Why Growing Teams Choose Sync')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              titleAr: 'مسؤولية واحدة للنظام والشبكة',
              titleEn: 'One Team for Software & Network',
              textAr:
                'بدل توزيع المشاكل بين مبرمج ومهندس شبكات، يتولى فريقنا المنظومة كاملة من الخادم والـ Docker حتى الجدار الناري.',
              textEn:
                'No finger-pointing between software and IT vendors—our engineers own the stack from Frappe and MariaDB down to Cisco and FortiGate.',
            },
            {
              num: '02',
              titleAr: 'تفصيل على مقاس عملك',
              titleEn: 'Built Around Your Workflow',
              textAr:
                'ندرس دورتك المستندية الحالية ونبني حقول وتقارير ERPNext التي يحتاجها فريقك فعلًا دون حشو أو تعقيد.',
              textEn:
                'We map your real invoices, approvals, and stock movement so the system matches how your business runs instead of forcing rigid templates.',
            },
            {
              num: '03',
              titleAr: 'تواجد محلي ودعم مستمر',
              titleEn: 'Local Tripoli Presence',
              textAr:
                'نعمل من طرابلس طوال أيام الأسبوع (الأحد – الخميس) لتقديم التدريب الميداني، والصيانة، والنسخ الاحتياطي المضمون.',
              textEn:
                'Based in Tripoli (Sun–Thu, 9:00 AM – 5:00 PM) for on-site setup, hands-on staff training, and dependable ongoing care.',
            },
          ].map((item) => (
            <div
              key={item.num}
              className="bg-[var(--bg-primary)] rounded-2xl p-6 border border-[var(--border-subtle)] flex flex-col gap-3"
            >
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#DFE334] text-[#181D23] w-fit">
                {item.num}
              </span>
              <h3 className="font-headline text-lg text-[var(--text-primary)] font-bold">
                {t(item.titleAr, item.titleEn)}
              </h3>
              <p className="text-body-md text-[var(--text-secondary)] leading-relaxed">
                {t(item.textAr, item.textEn)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ConsultationBanner
        titleAr="لنتحدث عن احتياجات شركتك"
        titleEn="Let's Talk About Your Business Setup"
        textAr="احجز جلسة مجانية لمناقشة نظام ERPNext أو تطوير شبكتك الحالية مع فريقنا في طرابلس."
        textEn="Book a free session to discuss ERPNext customization or network upgrades with our Tripoli team."
        ctaAr="احجز استشارة مجانية"
        ctaEn="Book Free Consultation"
      />
    </main>
  );
}
