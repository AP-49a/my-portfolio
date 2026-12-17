import { ArrowUpRight } from 'lucide-react';
import { AnimatedText } from '../components/animations/AnimatedText';
import { FadeIn } from '../components/animations/FadeIn';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useToast } from '../components/ui/toastContext';
import { personalInfo } from '../data/personal';

export function AboutSection() {
  const { showToast } = useToast();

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
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-[70svh] sm:min-h-[85svh] items-center overflow-hidden bg-[#0C0C0C] py-16 sm:py-28 lg:py-32"
    >
      {/* Restrained Monochromatic Peripheral Decorative Motifs (never overlapping readable text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden xl:block"
      >
        {/* Top Left: Code Brackets Motif */}
        <div className="absolute left-10 top-20 flex flex-col gap-1 font-mono text-xs text-[#303030]">
          <span className="text-2xl font-light tracking-tighter text-[#303030]">
            {'{ / }'}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em]">
            SYNTAX · STRUCTURE
          </span>
        </div>

        {/* Top Right: Minimal Terminal Window Motif */}
        <div className="absolute right-10 top-24 w-48 rounded-lg border border-[#303030]/70 bg-[#121212]/70 p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#303030]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#303030]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#303030]" />
          </div>
          <p className="font-mono text-[10px] text-[#777C83]">$ whoami</p>
          <p className="font-mono text-[10px] text-[#A0A0A0]">ankan-paul</p>
        </div>

        {/* Bottom Left: Abstract Circuit Pattern */}
        <svg
          className="absolute bottom-16 left-10 h-28 w-44 text-[#303030]/80"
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
          <circle cx="130" cy="68" r="3" stroke="currentColor" strokeWidth="1" />
          <circle cx="152" cy="32" r="3" stroke="currentColor" strokeWidth="1" />
          <circle cx="10" cy="90" r="2.5" fill="currentColor" />
          <circle cx="10" cy="52" r="2.5" fill="currentColor" />
        </svg>

        {/* Bottom Right: Design Selection Cursor Motif */}
        <div className="absolute bottom-16 right-12 flex flex-col items-end gap-2">
          <div className="relative h-14 w-32 border border-dashed border-[#303030]/80">
            <span className="absolute -left-1 -top-1 h-2 w-2 border border-[#777C83] bg-[#0C0C0C]" />
            <span className="absolute -right-1 -top-1 h-2 w-2 border border-[#777C83] bg-[#0C0C0C]" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#777C83] bg-[#0C0C0C]" />
            <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#777C83] bg-[#0C0C0C]" />
            <span className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#777C83]">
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
                number="01 / PROFILE"
                align="center"
                variant="metallic"
              />
            </div>
          </FadeIn>

          <div className="mt-8 sm:mt-12 space-y-5 sm:space-y-7 text-left sm:text-center">
            {personalInfo.about.paragraphs.map((paragraph, index) => (
              <AnimatedText
                key={index}
                text={paragraph}
                className="text-lg sm:text-2xl md:text-[1.65rem] font-medium leading-[1.48] tracking-[-0.015em] text-[#F5F5F5]"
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
