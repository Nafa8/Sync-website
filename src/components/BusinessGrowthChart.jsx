import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function BusinessGrowthChart() {
  const { lang, t, theme } = useLanguage();
  const strokePathRef = useRef(null);
  const fillPathRef = useRef(null);
  const [glowActive, setGlowActive] = useState(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    const strokePath = strokePathRef.current;
    const fillPath = fillPathRef.current;

    if (!strokePath) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      strokePath.style.strokeDasharray = 'none';
      strokePath.style.strokeDashoffset = '0';
      if (fillPath) {
        fillPath.style.clipPath = 'inset(0 0 0 0)';
      }
      return;
    }

    const length = strokePath.getTotalLength();
    strokePath.style.strokeDasharray = length.toString();
    strokePath.style.strokeDashoffset = length.toString();

    // Trigger reflow to ensure the transition is applied correctly
    strokePath.getBoundingClientRect();

    const animFrameStroke = requestAnimationFrame(() => {
      strokePath.style.strokeDashoffset = '0';
    });

    const animFrameFill = requestAnimationFrame(() => {
      if (fillPath) {
        fillPath.style.clipPath = 'inset(0 0 0 0)';
      }
    });

    // Add energy glow after draw animation completes
    const timer = setTimeout(() => {
      setGlowActive(true);
    }, 2000);

    return () => {
      cancelAnimationFrame(animFrameStroke);
      cancelAnimationFrame(animFrameFill);
      clearTimeout(timer);
    };
  }, []);

  // Theme-aware colors
  const colors = isDark
    ? {
        bg: 'from-[#0c0d14] to-[#111219]',
        border: 'border-[#1e2030]/80',
        shadow: 'shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]',
        titleColor: 'text-white',
        subtitleColor: 'text-slate-400',
        accentColor: 'text-lime-400',
        accentFill: '#a3e635',
        labelColor: 'text-slate-500',
        quoteColor: 'text-slate-400',
        divider: 'border-slate-800/60',
        dotBg1: 'bg-slate-700',
        dotBg2: 'bg-slate-600',
        dotBg3: 'bg-lime-500',
        dotBorder: 'border-[#0c0d14]',
        // SVG fills
        svgTitleFill: '#ffffff',
        svgSubtitleFill: '#a3e635',
        svgAnnotationFill: '#ffffff',
        svgAnnotationSubFill: '#94a3b8',
        svgLabelFill: '#64748b',
        pingFill: '#a3e635',
        dotFill: '#a3e635',
        dotStroke: '#0c0d14',
      }
    : {
        bg: 'from-white to-slate-50/80',
        border: 'border-slate-200/60',
        shadow: 'shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]',
        titleColor: 'text-slate-900',
        subtitleColor: 'text-slate-400',
        accentColor: 'text-lime-600',
        accentFill: '#65a30d',
        labelColor: 'text-slate-400',
        quoteColor: 'text-slate-500',
        divider: 'border-slate-200',
        dotBg1: 'bg-slate-200',
        dotBg2: 'bg-slate-300',
        dotBg3: 'bg-lime-400',
        dotBorder: 'border-white',
        // SVG fills
        svgTitleFill: '#0f172a',
        svgSubtitleFill: '#65a30d',
        svgAnnotationFill: '#0f172a',
        svgAnnotationSubFill: '#475569',
        svgLabelFill: '#94a3b8',
        pingFill: '#84cc16',
        dotFill: '#84cc16',
        dotStroke: '#ffffff',
      };

  return (
    <div className="w-full max-w-[680px]">
      <div className={`bg-gradient-to-br ${colors.bg} rounded-[32px] md:rounded-[40px] p-6 md:p-12 ${colors.shadow} border ${colors.border}`}>
        {/* Header */}
        <div className="flex justify-between items-end mb-10 md:mb-14" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="chart-fade-up chart-delay-1">
            <div className="w-12 h-1 bg-lime-500 mb-4 md:mb-6"></div>
            <h2 className={`${colors.titleColor} text-3xl md:text-[38px] font-bold tracking-tight leading-tight`}>
              {t(
                <>توسّع بذكاء<br />واحترافية.</>,
                <>Scale with<br />Intelligence.</>
              )}
            </h2>
          </div>
          <div className={lang === 'ar' ? 'text-left' : 'text-right'}>
            <p className={`${colors.subtitleColor} text-xs md:text-sm uppercase tracking-widest font-extrabold mb-1.5 chart-fade-up chart-delay-2`}>
              {t('الزخم', 'Momentum')}
            </p>
            <div className="chart-fade-up chart-delay-3">
              <p className={`${colors.accentColor} text-xl md:text-3xl font-extrabold font-mono pulse-text`}>
                {t('متسارع', 'EXPONENTIAL')}
              </p>
            </div>
          </div>
        </div>

        {/* Chart Area — Taller for readability */}
        <div className="relative h-48 md:h-64">
          {/* Growth label at top right */}
          <div className="absolute right-8 top-0 chart-fade-up chart-delay-4">
            <span className={`text-xs md:text-sm font-bold ${colors.accentColor} uppercase tracking-wider`}>
              {t('نمو متسارع وأتمتة', 'Exponential Scaling')}
            </span>
          </div>

          <svg className="w-full h-full" viewBox="0 0 800 280" preserveAspectRatio="xMidYMid meet" dir="ltr">
            <defs>
              <linearGradient id="chartGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="var(--stop-1)" stopOpacity="1" />
                <stop offset="40%" stopColor="var(--stop-2)" stopOpacity="1" />
                <stop offset="50%" stopColor="var(--stop-3)" stopOpacity="1" />
                <stop offset="100%" stopColor="var(--stop-4)" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="areaGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="var(--stop-fill-top)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--stop-fill-bottom)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Grid Background Lines */}
            <g stroke="var(--grid-color)" strokeWidth="1" strokeDasharray="6 8" opacity="0.4">
              <line x1="0" y1="70" x2="800" y2="70" />
              <line x1="0" y1="140" x2="800" y2="140" />
              <line x1="0" y1="210" x2="800" y2="210" />
            </g>

            {/* The Ribbon Fill */}
            <path
              className="wave-path path-fill"
              ref={fillPathRef}
              d="M 0 200
                 C 50 195, 70 205, 100 200
                 S 150 190, 200 205
                 S 250 210, 300 200
                 S 350 195, 400 200
                 C 450 205, 500 160, 550 110
                 S 650 30, 800 15
                 L 800 280 L 0 280 Z"
              fill="url(#areaGrad)"
            />

            {/* The Ribbon Stroke */}
            <path
              className={`wave-path-stroke path-draw ${glowActive ? 'energy-flow' : ''}`}
              ref={strokePathRef}
              d="M 0 200
                 C 50 195, 70 205, 100 200
                 S 150 190, 200 205
                 S 250 210, 300 200
                 S 350 195, 400 200
                 C 450 205, 500 160, 550 110
                 S 650 30, 800 15"
              fill="none"
              stroke="url(#chartGrad)"
              strokeLinecap="round"
              strokeWidth="8"
            />

            {/* Annotation: ERPNext Inflection Point */}
            <g transform="translate(400, 200)">
              <g className="svg-float">
                {/* Radar ping */}
                <circle fill={colors.pingFill} r="16" opacity="0.2" className="animate-ping" />
                <circle fill={colors.dotFill} r="7" stroke={colors.dotStroke} strokeWidth="2" />

                {/* ERPNext label — large and bold */}
                <text textAnchor="middle" y="-30" fontFamily="inherit">
                  <tspan
                    x="0"
                    fontSize="28"
                    fontWeight="900"
                    fill={colors.svgAnnotationFill}
                    letterSpacing="-0.5"
                  >
                    ERPNext
                  </tspan>
                </text>

                {/* System Integration subtitle — prominent */}
                <text textAnchor="middle" y="38" fontFamily="inherit">
                  <tspan
                    x="0"
                    fontSize="18"
                    fontWeight="700"
                    fill={colors.svgAnnotationSubFill}
                    letterSpacing="0.5"
                  >
                    {t('تكامل الأنظمة', 'System Integration')}
                  </tspan>
                </text>
              </g>
            </g>

            {/* Struggle zone label — bottom left */}
            <text
              x="60"
              y="260"
              fontSize="14"
              fontWeight="700"
              fill={colors.svgLabelFill}
              letterSpacing="1.5"
              textTransform="uppercase"
            >
              {t('عشوائية يدوية', 'MANUAL CHAOS')}
            </text>

            {/* Growth zone label — top right */}
            <text
              x="620"
              y="55"
              fontSize="14"
              fontWeight="700"
              fill={colors.svgSubtitleFill}
              letterSpacing="1.5"
            >
              {t('نمو أسي', 'GROWTH')}
            </text>
          </svg>
        </div>

        {/* Bottom bar */}
        <div className={`mt-10 md:mt-14 pt-6 md:pt-8 border-t ${colors.divider} flex items-center justify-between chart-fade-up chart-delay-4`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="flex -space-x-2 rtl:space-x-reverse">
            <div className={`w-8 h-8 rounded-full ${colors.dotBg1} border-2 ${colors.dotBorder} hover-glow relative cursor-pointer`}></div>
            <div className={`w-8 h-8 rounded-full ${colors.dotBg2} border-2 ${colors.dotBorder} hover-glow relative cursor-pointer`}></div>
            <div className={`w-8 h-8 rounded-full ${colors.dotBg3} border-2 ${colors.dotBorder} hover-glow relative cursor-pointer`}></div>
          </div>
          <p className={`${colors.quoteColor} text-sm md:text-base font-medium italic`}>
            {t('"أصبح نمونا متوقعاً ومستقراً."', '"Growth became predictable overnight."')}
          </p>
        </div>
      </div>
    </div>
  );
}
