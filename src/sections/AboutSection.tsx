import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { AnimatedText } from '../components/animations/AnimatedText';
import { FadeIn } from '../components/animations/FadeIn';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CrosshairMark } from '../components/ui/TechnicalMarks';
import { useToast } from '../components/ui/toastContext';
import { personalInfo } from '../data/personal';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { showToast } = useToast();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const handleResumeClick = () => {
    if (personalInfo.links.resume) {
      window.open(personalInfo.links.resume, '_blank', 'noopener,noreferrer');
      return;
    }
    showToast(
      'Résumé PDF not uploaded yet — place file in /public/resume/ and configure personal.ts.',
      'neutral'
    );
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-[70svh] sm:min-h-[85svh] items-center overflow-hidden py-16 sm:py-28 lg:py-32"
    >
      {/* Subtle Oversized Background Index with Parallax */}
      <motion.span
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: watermarkY }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[clamp(10rem,28vw,24rem)] font-black leading-none tracking-[-0.06em] text-fg/[0.025]"
      >
        01
      </motion.span>

      {/* Restrained Monochromatic Peripheral Technical Motifs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden xl:block"
      >
        {/* Top Left: Code Brackets Motif */}
        <div className="absolute left-10 top-20 flex flex-col gap-1 font-mono text-xs text-fg/25">
          <div className="flex items-center gap-2">
            <CrosshairMark className="text-accent/50" />
            <span className="text-2xl font-light tracking-tighter text-fg/30">
              {'{ / }'}
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em]">
            SYNTAX · STRUCTURE
          </span>
        </div>

        {/* Top Right: Minimal Terminal Window Motif */}
        <div className="absolute right-10 top-24 w-48 rounded-[4px] border border-fg/15 bg-fg/[0.02] p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-accent/70" />
            <span className="h-1.5 w-1.5 bg-fg/25" />
            <span className="h-1.5 w-1.5 bg-fg/25" />
          </div>
          <p className="font-mono text-[10px] text-fg/45">$ whoami</p>
          <p className="font-mono text-[10px] text-fg/75">ankan-paul</p>
        </div>

        {/* Bottom Left: Abstract Circuit Pattern */}
        <svg
          className="absolute bottom-16 left-10 h-28 w-44 text-fg/20"
          viewBox="0 0 180 110"
          fill="none"
        >
          <path
            d="M10 90 H58 L76 68 H130"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M10 52 H44 L62 32 H152"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="130" cy="68" r="3" stroke="#A78BFA" strokeWidth="1" />
          <circle cx="152" cy="32" r="3" stroke="currentColor" strokeWidth="1" />
          <circle cx="10" cy="90" r="2.5" fill="currentColor" />
          <circle cx="10" cy="52" r="2.5" fill="currentColor" />
        </svg>

        {/* Bottom Right: Design Selection Cursor Motif */}
        <div className="absolute bottom-16 right-12 flex flex-col items-end gap-2">
          <div className="relative h-14 w-32 border border-dashed border-fg/20">
            <span className="absolute -left-1 -top-1 h-2 w-2 border border-accent bg-bg" />
            <span className="absolute -right-1 -top-1 h-2 w-2 border border-fg/50 bg-bg" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-fg/50 bg-bg" />
            <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-accent bg-bg" />
            <span className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.16em] text-fg/45">
              GRID · 12 COL
            </span>
          </div>
        </div>
      </div>

      <div className="section-container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <div id="about-heading">
              <SectionHeading
                title="ABOUT ME."
                label="[01 — ABOUT]"
                align="center"
              />
            </div>
          </FadeIn>

          <div className="mt-8 sm:mt-12 space-y-5 sm:space-y-7 text-left sm:text-center">
            {personalInfo.about.paragraphs.map((paragraph, index) => (
              <AnimatedText
                key={index}
                text={paragraph}
                className="text-lg sm:text-2xl md:text-[1.65rem] font-medium leading-[1.48] tracking-[-0.015em] text-fg"
              />
            ))}
          </div>

          <FadeIn delay={0.15} className="mt-12 flex justify-center">
            <Button
              variant="secondary"
              onClick={handleResumeClick}
              icon={
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              }
            >
              View Résumé
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
