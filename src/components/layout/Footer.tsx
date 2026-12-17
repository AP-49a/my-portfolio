import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../../data/personal';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleBackToTop = () => {
    if (window.__lenis && !prefersReducedMotion) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer className="py-12 md:py-16">
      <div className="section-container">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-black tracking-[-0.04em] text-fg">
              {personalInfo.wordmark}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-2 text-sm text-fg/65">
              Developer. Designer. <span className="text-accent">Builder.</span>
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-fg/45">
              Kolkata, India · 22.5726° N, 88.3639° E
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={personalInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-fg/65 transition-colors hover:text-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {personalInfo.links.linkedin && (
              <a
                href={personalInfo.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-fg/65 transition-colors hover:text-accent"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-fg/20 bg-fg/[0.025] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 text-xs text-fg/45 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and developed by Ankan Paul.</p>
          <p className="font-mono">
            © {CURRENT_YEAR} Ankan Paul. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
