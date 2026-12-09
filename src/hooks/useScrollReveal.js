import { useEffect } from 'react';

/**
 * Observes `.reveal-item` elements inside `containerRef` and adds `.is-revealed`
 * once as they enter the viewport (respecting `prefers-reduced-motion`).
 */
export default function useScrollReveal(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll('.reveal-item'));
    if (items.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, ...deps]);
}
