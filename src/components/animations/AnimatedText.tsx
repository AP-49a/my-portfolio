import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

interface AnimatedWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedWord({ word, progress, range }: AnimatedWordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block mr-[0.28em]">
      <motion.span style={{ opacity }}>{word}</motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <p className={cn(className)}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={cn(className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = start + 1 / words.length;
          return (
            <AnimatedWord
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </span>
    </p>
  );
}
