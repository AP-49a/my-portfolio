import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

const DEFAULT_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 20,
  className,
}: FadeInProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: DEFAULT_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
