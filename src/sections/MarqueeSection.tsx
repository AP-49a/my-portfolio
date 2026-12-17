import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { marqueeRowOne, marqueeRowTwo } from '../data/projects';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import type { MarqueeTile } from '../types';

function MarqueeCard({ tile }: { tile: MarqueeTile }) {
  return (
    <figure className="group relative w-[78vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-[16px] border border-[#303030] bg-[#141414] sm:w-[340px] sm:max-w-none lg:w-[420px]">
      <div className="flex aspect-[420/270] w-full items-center justify-center overflow-hidden bg-[#111111]">
        <img
          src={tile.src}
          alt={tile.alt}
          width={tile.width}
          height={tile.height}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-2 border-t border-[#303030]/70 bg-[#171717]/95 px-3.5 py-2">
        <span className="truncate text-xs font-medium text-[#F5F5F5]">
          {tile.title}
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A0A0]">
          {tile.category}
        </span>
      </figcaption>
    </figure>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktopOrTablet = useMediaQuery('(min-width: 768px)');
  const prefersReducedMotion = usePrefersReducedMotion();

  const animateOnScroll = isDesktopOrTablet && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // First row moves right, second row moves left
  const rowOneX = useTransform(scrollYProgress, [0, 1], ['-16%', '2%']);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ['2%', '-16%']);

  const duplicatedRowOne = [...marqueeRowOne, ...marqueeRowOne];
  const duplicatedRowTwo = [...marqueeRowTwo, ...marqueeRowTwo];

  return (
    <section
      ref={sectionRef}
      aria-label="Visual portfolio showcase strip"
      className="relative overflow-hidden border-y border-[#303030]/70 bg-[#0C0C0C] py-12 sm:py-16 lg:py-20"
    >
      <div className="section-container mb-6 sm:mb-8 flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#A0A0A0]">
          VISUAL INDEX — INTERFACES &amp; DESIGN STUDIES
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#777C83] sm:hidden">
          SWIPE →
        </span>
        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#777C83]">
          SCROLL TO EXPLORE
        </span>
      </div>

      <div className="flex flex-col gap-4 sm:gap-5">
        {/* Row 1 -> moves right on scroll */}
        <motion.div
          style={animateOnScroll ? { x: rowOneX } : undefined}
          className={
            animateOnScroll
              ? 'flex gap-4 sm:gap-5 will-change-transform'
              : 'flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          }
        >
          {(animateOnScroll ? duplicatedRowOne : marqueeRowOne).map((tile, idx) => (
            <MarqueeCard key={`${tile.id}-r1-${idx}`} tile={tile} />
          ))}
        </motion.div>

        {/* Row 2 -> moves left on scroll */}
        <motion.div
          style={animateOnScroll ? { x: rowTwoX } : undefined}
          className={
            animateOnScroll
              ? 'flex gap-4 sm:gap-5 will-change-transform'
              : 'flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          }
        >
          {(animateOnScroll ? duplicatedRowTwo : marqueeRowTwo).map((tile, idx) => (
            <MarqueeCard key={`${tile.id}-r2-${idx}`} tile={tile} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
