import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useIsTouchDevice } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  disabled?: boolean;
  className?: string;
}

export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  disabled = false,
  className,
}: MagnetProps) {
  const magnetRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDisabled = disabled || isTouch || prefersReducedMotion;

  useEffect(() => {
    if (isDisabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      const node = magnetRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = Math.abs(centerX - event.clientX);
      const distY = Math.abs(centerY - event.clientY);

      if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
        setIsActive(true);
        const offsetX = (event.clientX - centerX) / strength;
        const offsetY = (event.clientY - centerY) / strength;
        setPosition({ x: offsetX, y: offsetY });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setIsActive(false);
      setPosition({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDisabled, padding, strength]);

  const activeOffset = isDisabled ? { x: 0, y: 0 } : position;
  const activeState = !isDisabled && isActive;

  return (
    <div ref={magnetRef} className={className}>
      <div
        style={{
          transform: `translate3d(${activeOffset.x}px, ${activeOffset.y}px, 0)`,
          transition: activeState ? activeTransition : inactiveTransition,
          willChange: isDisabled ? 'auto' : 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
