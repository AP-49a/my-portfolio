import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

const MIN_INTERVAL_MS = 65;
const MIN_DISTANCE_PX = 24;

export function PointerRipples() {
  const layerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const layer = layerRef.current;
    if (prefersReducedMotion || !layer) return;

    let lastRipple: { x: number; y: number; time: number } | undefined;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;

      const { clientX: x, clientY: y, timeStamp: time } = event;
      if (
        lastRipple &&
        (time - lastRipple.time < MIN_INTERVAL_MS ||
          Math.hypot(x - lastRipple.x, y - lastRipple.y) < MIN_DISTANCE_PX)
      ) {
        return;
      }

      const ripple = document.createElement('span');
      ripple.className = 'pointer-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
      layer.append(ripple);
      lastRipple = { x, y, time };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      layer.replaceChildren();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    />
  );
}
