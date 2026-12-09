import { useLanguage } from '../context/LanguageContext';

export default function WorkflowConnector() {
  const { lang, t } = useLanguage();
  const isRtl = lang === 'ar';

  const nodes = [
    { id: 'crm', ar: 'العملاء', en: 'CRM', icon: 'groups' },
    { id: 'sales', ar: 'المبيعات', en: 'Sales', icon: 'point_of_sale' },
    { id: 'procurement', ar: 'المشتريات', en: 'Procurement', icon: 'shopping_bag' },
    { id: 'inventory', ar: 'المخزون', en: 'Inventory', icon: 'inventory_2' },
    { id: 'sync', ar: 'سينك', en: 'Sync', icon: 'sync', highlight: true },
  ];

  // Path coordinates adapt cleanly to LTR vs RTL
  const pathD = isRtl ? 'M 640 24 L 80 24' : 'M 80 24 L 640 24';

  return (
    <div
      className="w-full rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 md:p-5 hero-fade-in-up delay-4"
      aria-label={t('مسار ربط العمليات: العملاء، المبيعات، المشتريات، المخزون، سينك', 'Workflow pipeline: CRM, Sales, Procurement, Inventory, Sync')}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-semibold text-[var(--text-secondary)]">
          {t('من الجداول المتفرقة إلى تدفق واحد مترابط', 'From scattered sheets to one connected flow')}
        </span>
        <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#DFE334] text-[#181D23]">
          {t('5 مراحل متصلة', '5-Node Flow')}
        </span>
      </div>

      {/* Desktop / Tablet Horizontal SVG Connector */}
      <div className="relative hidden sm:block">
        <svg
          className="w-full h-12 block"
          viewBox="0 0 720 48"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Base subtle track */}
          <path
            d={pathD}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Animated 700ms draw-in stroke */}
          <path
            d={pathD}
            fill="none"
            stroke="#DFE334"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="workflow-path-draw"
          />
          {/* Subtle Sync Lime pulse traveling along the path */}
          <circle
            r="5"
            fill="#DFE334"
            stroke="#181D23"
            strokeWidth="1.5"
            className="workflow-pulse-dot"
            style={{ offsetPath: `path("${pathD}")` }}
          />
        </svg>

        <div className="grid grid-cols-5 gap-2 -mt-12 relative z-10" dir={isRtl ? 'rtl' : 'ltr'}>
          {nodes.map((node) => (
            <div key={node.id} className="flex flex-col items-center gap-2 text-center">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors duration-200 ${
                  node.highlight
                    ? 'bg-[#DFE334] text-[#181D23] border-[#181D23]/20 shadow-sm'
                    : 'bg-[var(--bg-primary)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{node.icon}</span>
              </div>
              <span
                className={`text-xs font-semibold ${
                  node.highlight ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {t(node.ar, node.en)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Compact Connected Pills */}
      <div className="flex sm:hidden flex-wrap items-center gap-1.5" dir={isRtl ? 'rtl' : 'ltr'}>
        {nodes.map((node, index) => (
          <div key={node.id} className="inline-flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
                node.highlight
                  ? 'bg-[#DFE334] text-[#181D23] border-[#181D23]/20'
                  : 'bg-[var(--bg-primary)] text-[var(--text-primary)] border-[var(--border-subtle)]'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">{node.icon}</span>
              <span>{t(node.ar, node.en)}</span>
            </span>
            {index < nodes.length - 1 && (
              <span className="material-symbols-outlined text-[14px] text-[var(--text-secondary)]">
                {isRtl ? 'arrow_back' : 'arrow_forward'}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
