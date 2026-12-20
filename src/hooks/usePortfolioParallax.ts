import { useEffect } from 'react';
import { usePrefersReducedMotion } from './useReducedMotion';

export function usePortfolioParallax(pathname: string) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const background = document.querySelector<HTMLElement>('.studio-ambient');
    const layers = Array.from(document.querySelectorAll<HTMLElement>('.project-interfaces, .about-intro'), (element) => ({
      element,
      anchor: element.closest('.project-showcase, .about-section') ?? element,
      offset: 0,
    }));
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      if (!height) return;

      for (const layer of layers) {
        const bounds = layer.anchor.getBoundingClientRect();
        const center = bounds.top + bounds.height / 2;
        layer.offset = Math.max(-1, Math.min(1, center * 2 / height - 1));
      }

      background?.style.setProperty('--parallax-offset', String(Math.min(1, Math.max(0, window.scrollY / height))));
      for (const { element, offset } of layers) {
        element.style.setProperty('--parallax-offset', String(offset));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      background?.style.removeProperty('--parallax-offset');
      for (const { element } of layers) element.style.removeProperty('--parallax-offset');
    };
  }, [pathname, reduced]);
}
