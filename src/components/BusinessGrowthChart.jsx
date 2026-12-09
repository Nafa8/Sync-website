import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function BusinessGrowthChart() {
  const { lang, t, theme } = useLanguage();
  const strokePathRef = useRef(null);
  const fillPathRef = useRef(null);
  const isRtl = lang === 'ar';
  const isDark = theme === 'dark';

  useEffect(() => {
    const strokePath = strokePathRef.current;
    const fillPath = fillPathRef.current;

    if (!strokePath) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      strokePath.style.strokeDasharray = 'none';
      strokePath.style.strokeDashoffset = '0';
      if (fillPath) {
        fillPath.style.clipPath = 'inset(0 0 0 0)';
      }
      return undefined;
    }

    const length = strokePath.getTotalLength();
    strokePath.style.strokeDasharray = length.toString();
    strokePath.style.strokeDashoffset = length.toString();

    strokePath.getBoundingClientRect();

    const frame = requestAnimationFrame(() => {
      strokePath.style.strokeDashoffset = '0';
      if (fillPath) {
        fillPath.style.clipPath = 'inset(0 0 0 0)';
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [lang]);

  // In RTL, mirror the curve visually so Manual Chaos sits on the start (right) and Growth rises to the end (left)
  const strokeD = isRtl
    ? 'M 770 185 C 710 180, 670 192, 620 185 S 520 175, 450 188 S 410 186, 400 182 C 330 178, 250 120, 170 68 S 70 28, 30 18'
    : 'M 30 185 C 90 180, 130 192, 180 185 S 280 175, 350 188 S 390 186, 400 182 C 470 178, 550 120, 630 68 S 730 28, 770 18';

  const fillD = isRtl
    ? `${strokeD} L 30 220 L 770 220 Z`
    : `${strokeD} L 770 220 L 30 220 Z`;

  return (
    <div className="w-full rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 md:p-6 transition-colors duration-150">
      {/* Header: Status pill stacked cleanly above heading / wrapped with gap-3 so it never collides */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="flex flex-col gap-2.5 min-w-0">
          {/* Status Pill stacked above heading */}
          <div className="inline-flex items-center gap-2 w-fit flex-wrap">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              {t('الزخم', 'Momentum')}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DFE334] text-[#181D23] ${
                isRtl ? '' : 'font-mono tracking-wide'
              }`}
            >
              {t('متسارع', 'EXPONENTIAL')}
            </span>
          </div>

          <h3 className="font-headline text-xl md:text-2xl font-bold text-[var(--text-primary)] leading-snug">
            {t('توسّع بذكاء واحترافية.', 'Scale with Intelligence.')}
          </h3>
        </div>

        <span className="font-mono text-xs px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] shrink-0">
          {t('نمو متسارع', 'ERPNext + Sync')}
        </span>
      </div>

      {/* Chart Container with generous horizontal padding so labels never clip in LTR or RTL */}
      <div className="px-2 md:px-4 pt-2 pb-1 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
        <div className="relative h-44 md:h-48">
          <svg
            className="w-full h-full"
            viewBox="0 0 800 220"
            preserveAspectRatio="xMidYMid meet"
            aria-label={t('مخطط التحول من الفوضى اليدوية إلى النمو المنظم', 'Growth trajectory from manual chaos to synced operations')}
          >
            <defs>
              <linearGradient id="syncChartStroke" x1={isRtl ? '100%' : '0%'} x2={isRtl ? '0%' : '100%'} y1="0%" y2="0%">
                <stop offset="0%" stopColor="var(--chart-muted-stroke)" stopOpacity="0.65" />
                <stop offset="45%" stopColor="var(--chart-muted-stroke)" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#DFE334" stopOpacity="1" />
                <stop offset="100%" stopColor="#DFE334" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="syncChartArea" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#DFE334" stopOpacity={isDark ? '0.22' : '0.28'} />
                <stop offset="100%" stopColor="#DFE334" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Subtle Reference Grid */}
            <g stroke="var(--grid-line)" strokeWidth="1" strokeDasharray="5 6">
              <line x1="20" y1="55" x2="780" y2="55" />
              <line x1="20" y1="115" x2="780" y2="115" />
              <line x1="20" y1="175" x2="780" y2="175" />
            </g>

            {/* Ribbon Fill */}
            <path ref={fillPathRef} className="path-fill" d={fillD} fill="url(#syncChartArea)" />

            {/* Ribbon Stroke */}
            <path
              ref={strokePathRef}
              className="path-draw"
              d={strokeD}
              fill="none"
              stroke="url(#syncChartStroke)"
              strokeLinecap="round"
              strokeWidth="6"
            />

            {/* Inflection Marker */}
            <g transform="translate(400, 182)">
              <circle r="14" fill="#DFE334" opacity="0.24" />
              <circle r="7" fill="#DFE334" stroke="#181D23" strokeWidth="2.5" />
            </g>
          </svg>
        </div>

        {/* RTL-safe Axis Legend Bar (prevents SVG text clipping on Arabic glyphs) */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-t border-[var(--border-subtle)] text-xs"
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <span className="text-[var(--text-secondary)] font-medium">
            {t('عشوائية يدوية', 'Manual Chaos')}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[var(--text-primary)]">
            <span className="w-2 h-2 rounded-full bg-[#DFE334] border border-[#181D23]/40"></span>
            <span>ERPNext · {t('تكامل الأنظمة', 'System Integration')}</span>
          </span>
          <span className="font-semibold text-[var(--text-primary)] bg-[#DFE334] text-[#181D23] px-2.5 py-0.5 rounded-full">
            {t('نمو متسارع', 'Synced Growth')}
          </span>
        </div>
      </div>
    </div>
  );
}
