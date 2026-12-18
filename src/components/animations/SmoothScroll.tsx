import Lenis from 'lenis';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useIsTouchDevice } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

interface SmoothScrollProps {
  children: ReactNode;
}

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useEffect(() => {
    if (prefersReducedMotion || isTouch) return;

    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.72,
      autoRaf: true,
    });

    window.__lenis = lenis;

    const syncScrollLock = () => {
      if (document.body.style.overflow === 'hidden') lenis.stop();
      else lenis.start();
    };
    const bodyObserver = new MutationObserver(syncScrollLock);
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    syncScrollLock();

    const reset = () => lenis.reset();
    const onAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href]');
      if (anchor?.hash && anchor.origin === window.location.origin && anchor.pathname === window.location.pathname) reset();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || lenis.isScrolling !== 'smooth') return;
      if (['Tab', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) reset();
    };
    window.addEventListener('popstate', reset);
    window.addEventListener('click', onAnchor);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      bodyObserver.disconnect();
      window.removeEventListener('popstate', reset);
      window.removeEventListener('click', onAnchor);
      window.removeEventListener('keydown', onKeyDown);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, [prefersReducedMotion, isTouch]);

  return <>{children}</>;
}
