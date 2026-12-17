import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useState } from 'react';
import { Magnet } from '../components/animations/Magnet';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/StatusBadge';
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0C0C0C] pb-6 pt-[4.75rem] sm:pb-8 sm:pt-24"
    >
      {/* Top Technical Metadata Strip */}
      <div className="section-container relative z-20 flex flex-wrap items-start justify-between gap-2.5 sm:items-center sm:gap-3">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28, ease: HERO_EASE }}
          className="flex flex-col gap-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A0A0] sm:flex-row sm:items-center sm:text-[11px] sm:tracking-[0.18em]"
        >
          <span>{personalInfo.locationLabel}</span>
          <span className="hidden sm:inline mx-2.5 text-[#303030]" aria-hidden="true">
            /
          </span>
          <span className="text-[#F5F5F5]/80">{personalInfo.educationLabel}</span>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34, ease: HERO_EASE }}
        >
          <StatusBadge
            enabled={personalInfo.availability.enabled}
            label={personalInfo.availability.label}
            neutralLabel={personalInfo.availability.neutralLabel}
          />
        </motion.div>
      </div>

      {/* Center Display Headline + Layered Magnetic Portrait */}
      <div className="section-container relative my-auto flex flex-col items-center justify-center py-3 md:py-4">
        {/* Oversized Heading Behind Portrait */}
        <div className="relative z-10 w-full overflow-visible text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: HERO_EASE }}
          >
            <h1 className="display-heading select-none uppercase text-[clamp(3.15rem,12.5vw,12.4rem)] leading-[0.88] tracking-[-0.055em]">
              {personalInfo.heroHeadline}
            </h1>
          </motion.div>
        </div>

        {/* Center Portrait Layered in Front of Typography */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: HERO_EASE }}
          className="relative z-20 -mt-3 sm:-mt-[5.5vw] lg:-mt-[6.5vw]"
        >
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            {showRealPortrait ? (
              <img
                src={personalInfo.portrait.src}
                alt={personalInfo.portrait.alt}
                width={680}
                height={997}
                fetchPriority="high"
                decoding="async"
                onError={() => setPortraitFailed(true)}
                className="h-auto w-[clamp(165px,44vw,275px)] sm:w-[clamp(185px,19.5vw,275px)] select-none object-contain [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
              />
            ) : (
              <div
                role="img"
                aria-label="Neutral placeholder for Ankan Paul hero portrait"
                className="flex aspect-[4/5] w-[clamp(180px,26vw,310px)] flex-col items-center justify-between border border-[#303030] bg-[#141414]/90 p-4 text-center backdrop-blur-sm"
              >
                <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#777C83]">
                  <span>PORTRAIT</span>
                  <span>3:4 / WEBP</span>
                </div>

                {/* Minimal neutral architectural silhouette */}
                <svg
                  viewBox="0 0 120 140"
                  className="w-24 sm:w-28 text-[#303030]"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="60"
                    cy="44"
                    r="21"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M22 126C22 101 38 86 60 86C82 86 98 101 98 126"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="60"
                    y1="14"
                    x2="60"
                    y2="132"
                    stroke="#303030"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                </svg>

                <div className="w-full border-t border-[#303030]/70 pt-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A0A0]">
                    Replace with transparent portrait
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[9px] text-[#777C83]">
                    /images/profile/hero-portrait.webp
                  </p>
                </div>
              </div>
            )}
          </Magnet>
        </motion.div>
      </div>

      {/* Bottom Asymmetric Editorial Row */}
      <div className="section-container relative z-20 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
        {/* Bottom Left: Identity Triad & Subline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38, ease: HERO_EASE }}
          className="max-w-md"
        >
          <p className="font-display text-lg sm:text-2xl font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#F5F5F5]">
            {personalInfo.roles.map((role, idx) => (
              <span key={role} className="block">
                <span className={idx === 2 ? 'text-[#D4FA52]' : undefined}>
                  {role}
                </span>
              </span>
            ))}
          </p>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A0A0A0]">
            {personalInfo.heroSubline}
          </p>
        </motion.div>

        {/* Center Minimal Animated Scroll Indicator */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55, ease: HERO_EASE }}
          className="hidden lg:flex flex-col items-center gap-2 pb-1"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#777C83]">
            Scroll
          </span>
          <div className="relative h-10 w-px overflow-hidden bg-[#303030]">
            <span className="animate-scroll-line absolute inset-x-0 top-0 h-5 w-full bg-[#D4FA52]" />
          </div>
        </motion.div>

        {/* Bottom Right: Primary Action + Social Links */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.48, ease: HERO_EASE }}
          className="flex flex-wrap items-center gap-3 sm:gap-4"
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
              className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#303030] bg-[#171717]/80 text-[#F5F5F5] transition-colors duration-200 hover:border-[#D4FA52] hover:text-[#D4FA52]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            {personalInfo.links.linkedin ? (
              <a
                href={personalInfo.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ankan Paul on LinkedIn"
                className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#303030] bg-[#171717]/80 text-[#F5F5F5] transition-colors duration-200 hover:border-[#D4FA52] hover:text-[#D4FA52]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleUnconfiguredLinkedIn}
                aria-label="LinkedIn profile (configure URL in personal.ts)"
                title="LinkedIn URL pending configuration"
                className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#303030]/70 bg-[#171717]/50 text-[#777C83] transition-colors duration-200 hover:border-[#303030] hover:text-[#A0A0A0]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
