import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const BASE_URL = 'https://sync.com.ly';
const OG_IMAGE = `${BASE_URL}/images/og-sync-banner.jpg`;

const ROUTE_SEO = {
  '/': {
    ar: {
      title: 'Sync | سينك — أنظمة ERPNext والشبكات والتحول الرقمي في ليبيا',
      description:
        'تصمّم سينك أنظمة ERPNext مخصصة، وشبكات Cisco وFortiGate آمنة، وسير عمل رقمي واضح للشركات النامية في ليبيا — بدون اشتراكات لكل مستخدم وبملكية كاملة للبيانات.',
    },
    en: {
      title: 'Sync | سينك — Customized ERPNext, Networks & Digital Workflows in Libya',
      description:
        'Sync builds customized ERPNext systems, reliable Cisco & FortiGate networks, and clear digital workflows for growing businesses in Libya—with zero per-user fees and 100% data sovereignty.',
    },
  },
  '/capabilities': {
    ar: {
      title: 'الحلول والركائز | Sync | سينك — ERPNext وهندسة الشبكات',
      description:
        'حلول سينك المتكاملة: تخصيص نظام ERPNext، هندسة الشبكات وجدران الحماية Cisco وFortiGate، ومواءمة سير العمل والركائز الاستراتيجية الأربع.',
    },
    en: {
      title: 'Solutions & Pillars | Sync | سينك — ERPNext, Networks & Workflow Alignment',
      description:
        'Explore Sync capabilities: tailored ERPNext customization, Cisco & FortiGate network security, workflow digitization, and our four strategic pillars.',
    },
  },
  '/process': {
    ar: {
      title: 'آلية العمل | Sync | سينك — ثلاث خطوات واضحة للتحول الرقمي',
      description:
        'كيف نعمل في سينك: التحليل والتقييم، التنفيذ والربط الفني، والدعم الفني المستدام في طرابلس، ليبيا.',
    },
    en: {
      title: 'Our Process | Sync | سينك — Three Clear Steps from Spreadsheets to Sync',
      description:
        'See how Sync takes growing Libyan businesses from scattered spreadsheets to a unified ERPNext and secure network environment in three clear phases.',
    },
  },
  '/about': {
    ar: {
      title: 'من نحن | Sync | سينك — شريكك التقني في طرابلس، ليبيا',
      description:
        'تعرّف على سينك (Sync): فريق هندسي في طرابلس يجمع بين البرمجة وتخصيص ERPNext وهندسة الشبكات لحماية واستقرار أعمالك.',
    },
    en: {
      title: 'About Us | Sync | سينك — Your Systems Architect Partner in Tripoli, Libya',
      description:
        'Meet Sync: a Tripoli-based engineering team uniting ERPNext customization, Cisco & FortiGate networking, and practical workflow consulting.',
    },
  },
  '/contact': {
    ar: {
      title: 'تواصل معنا | Sync | سينك — احجز استشارة مجانية',
      description:
        'احجز استشارة مجانية لتنظيم سير عمل شركتك مع فريق سينك في طرابلس، ليبيا. نرد خلال يوم عمل واحد.',
    },
    en: {
      title: 'Contact Us | Sync | سينك — Book a Free Workflow Consultation',
      description:
        'Book a free workflow consultation with Sync in Tripoli, Libya. Contact us by form, WhatsApp, phone (+218 91 020 9830), or info@sync.com.ly.',
    },
  },
};

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href, hreflang = null) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SEOHead() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_SEO[normalizedPath] || ROUTE_SEO['/'];
    const current = meta[lang] || meta.ar;
    const canonicalUrl = normalizedPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${normalizedPath}`;

    document.title = current.title;
    upsertMeta('name', 'description', current.description);
    upsertMeta('name', 'robots', 'index, follow');

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', `${canonicalUrl}?lang=en`, 'en');
    upsertLink('alternate', `${canonicalUrl}?lang=ar`, 'ar-LY');
    upsertLink('alternate', canonicalUrl, 'x-default');

    upsertMeta('property', 'og:title', current.title);
    upsertMeta('property', 'og:description', current.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', OG_IMAGE);
    upsertMeta('property', 'og:locale', lang === 'ar' ? 'ar_LY' : 'en_US');

    upsertMeta('name', 'twitter:title', current.title);
    upsertMeta('name', 'twitter:description', current.description);
    upsertMeta('name', 'twitter:image', OG_IMAGE);
  }, [pathname, lang]);

  return null;
}
