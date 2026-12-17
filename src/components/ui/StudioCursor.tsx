import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

export function StudioCursor() {
  const pointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLSpanElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const trail = trailRef.current;
    const label = labelRef.current;
    if (!pointer || reduced || !dot || !trail || !label) return;

    let x = 0, y = 0, trailX = 0, trailY = 0;
    let frame = 0;
    let visible = false;
    const paint = () => {
      frame = 0;
      trailX += (x - trailX) * 0.48;
      trailY += (y - trailY) * 0.48;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      trail.style.transform = `translate3d(${trailX}px,${trailY}px,0)`;
      if (Math.hypot(x - trailX, y - trailY) > 0.35) frame = requestAnimationFrame(paint);
    };

    const hide = () => {
      visible = false;
      dot.dataset.visible = trail.dataset.visible = 'false';
      document.documentElement.removeAttribute('data-studio-cursor');
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) {
        hide();
        return;
      }
      const target = event.target;
      const control = target.closest<HTMLElement>('a, button, summary, [data-cursor], [role="button"]');
      const native = target.closest('input, textarea, select, [contenteditable="true"]') ||
        (!control && target.closest('p, blockquote, [data-selectable]'));
      if (native) {
        hide();
        return;
      }

      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        trailX = x;
        trailY = y;
        visible = true;
      }
      const text = control?.dataset.cursor ?? '';
      if (label.textContent !== text) label.textContent = text;
      trail.dataset.mode = text ? 'label' : control ? 'link' : 'idle';
      document.documentElement.dataset.studioCursor = 'true';
      dot.dataset.visible = trail.dataset.visible = 'true';
      if (!frame) frame = requestAnimationFrame(paint);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      cancelAnimationFrame(frame);
      hide();
    };
  }, [pointer, reduced]);

  return (
    <>
      <span ref={dotRef} className="studio-cursor-dot" aria-hidden="true" />
      <div ref={trailRef} className="studio-cursor-trail" aria-hidden="true">
        <span ref={labelRef} />
      </div>
    </>
  );
}
