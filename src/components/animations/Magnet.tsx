import { useRef } from 'react';
import type { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

export function Magnet({ children, strength = 9, className }: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const inner = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  return (
    <div className={className}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse' || !inner.current) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / strength;
        const y = (event.clientY - rect.top - rect.height / 2) / strength;
        inner.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      }}
      onPointerLeave={() => {
        if (inner.current) inner.current.style.transform = '';
      }}
    >
      <div className="studio-magnet" ref={inner}>{children}</div>
    </div>
  );
}
