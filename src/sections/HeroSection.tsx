import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useState } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/StatusBadge';
import { CrosshairMark } from '../components/ui/TechnicalMarks';
import { ToolOrbit } from '../components/ui/ToolOrbit';
import { useToast } from '../components/ui/toastContext';
import { personalInfo } from '../data/personal';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const HERO_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { showToast } = useToast();
  const [portraitFailed, setPortraitFailed] = useState(false);

  const showRealPortrait = personalInfo.portrait.available && !portraitFailed;

  const handleExploreClick = () => {
    const workEl = document.getElementById('work');
    if (!workEl) return;
    if (window.__lenis && !prefersReducedMotion) {
      window.__lenis.scrollTo(workEl, { offset: -72 });
    } else {
      workEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleUnconfiguredLinkedIn = () => {
    showToast(
      'LinkedIn URL not configured yet — add it in src/data/personal.ts.',
      'neutral'
    );
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-6 pt-[4.75rem] sm:pb-8 sm:pt-24"
    >
      {/* Subtle Technical Grid Background */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_88%)]"
      />

      {/* Minimal Architectural Registration Marks & Coordinates in Empty Spaces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <CrosshairMark className="absolute left-6 top-28 text-fg/25" />
        <CrosshairMark className="absolute right-6 top-28 text-accent/55" />
        <CrosshairMark className="absolute bottom-10 left-6 text-fg/25" />
        <span className="absolute bottom-10 right-8 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/35">
          22.5726° N // 88.3639° E
        </span>
      </div>

      {/* Top Technical Metadata Strip */}
      <div className="section-container relative z-20 flex flex-wrap items-start justify-between gap-2.5 sm:items-center sm:gap-3">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: HERO_EASE }}
          className="flex flex-col gap-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg/60 sm:flex-row sm:items-center sm:text-[11px] sm:tracking-[0.18em]"
        >
          <span>[00 — STUDIO // LAB]</span>
          <span className="hidden sm:inline mx-2.5 text-fg/25" aria-hidden="true">
            /
          </span>
          <span>{personalInfo.locationLabel}</span>
          <span className="hidden md:inline mx-2.5 text-fg/25" aria-hidden="true">
            /
          </span>
          <span className="hidden md:inline text-fg/80">
            {personalInfo.educationLabel}
          </span>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: HERO_EASE }}
        >
          <StatusBadge
            enabled={personalInfo.availability.enabled}
            label={personalInfo.availability.label}
            neutralLabel={personalInfo.availability.neutralLabel}
          />
        </motion.div>
      </div>

      {/* Main Split Hero: Left Bold Solid Frost White Typography + Right Static Portrait with Tool Orbit */}
      <div className="section-container relative z-10 my-auto py-4 sm:py-6">
        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Oversized Solid Frost White Heading + Roles + Primary CTA */}
          <div className="relative z-10 text-left lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: HERO_EASE }}
            >
              <h1 className="display-heading select-none font-black uppercase text-[clamp(3.35rem,11.2vw,7.75rem)] leading-[0.88] tracking-[-0.055em] text-fg">
                HI, I&apos;M
                <br />
                ANKAN<span className="text-accent">.</span>
              </h1>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: HERO_EASE }}
              className="mt-6 sm:mt-8 max-w-lg"
            >
              <p className="font-display text-lg sm:text-2xl font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-fg">
                {personalInfo.roles.map((role, idx) => (
                  <span
                    key={role}
                    className={
                      idx === 2
                        ? 'inline-block text-accent'
                        : 'mr-2.5 inline-block'
                    }
                  >
                    {role}
                  </span>
                ))}
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-fg/65">
                {personalInfo.heroSubline}
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: HERO_EASE }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Button
                variant="primary"
                onClick={handleExploreClick}
                icon={
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                }
              >
                Explore My Work
              </Button>

              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ankan Paul on GitHub"
                  className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-[4px] border border-fg/20 bg-fg/[0.025] text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>

                {personalInfo.links.linkedin ? (
                  <a
                    href={personalInfo.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ankan Paul on LinkedIn"
                    className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-[4px] border border-fg/20 bg-fg/[0.025] text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleUnconfiguredLinkedIn}
                    aria-label="LinkedIn profile (configure URL in personal.ts)"
                    title="LinkedIn URL pending configuration"
                    className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-[4px] border border-fg/15 bg-fg/[0.02] text-fg/45 transition-colors duration-200 hover:border-fg/30 hover:text-fg/70"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Larger Static Portrait Layered with Architectural Watermark + Tool Orbit */}
          <div className="relative z-20 flex justify-center lg:col-span-5 lg:justify-end">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 select-none font-display text-[11rem] font-black leading-none tracking-[-0.06em] text-fg/[0.03] lg:block"
            >
              01
            </span>
            <ToolOrbit>
              {showRealPortrait ? (
                <img
                  src={personalInfo.portrait.src}
                  alt={personalInfo.portrait.alt}
                  width={680}
                  height={997}
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="h-auto w-[clamp(190px,46vw,230px)] sm:w-[250px] lg:w-[clamp(245px,21vw,310px)] select-none object-contain [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Neutral placeholder for Ankan Paul hero portrait"
                  className="flex aspect-[4/5] w-[clamp(180px,44vw,240px)] flex-col items-center justify-between border border-fg/20 bg-fg/[0.03] p-4 text-center"
                >
                  <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-fg/45">
                    <span>PORTRAIT</span>
                    <span>3:4 / WEBP</span>
                  </div>
                  <div className="w-full pt-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg/65">
                      Replace with transparent portrait
                    </p>
                  </div>
                </div>
              )}
            </ToolOrbit>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Animated Scroll Indicator */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4, ease: HERO_EASE }}
        className="hidden lg:flex flex-col items-center gap-1.5"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-fg/45">
          Scroll
        </span>
        <div className="relative h-8 w-px overflow-hidden bg-fg/15">
          <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 w-full bg-accent" />
        </div>
      </motion.div>
    </section>
  );
}
