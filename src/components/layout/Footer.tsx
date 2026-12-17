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
    <footer className="border-t border-[#303030] bg-[#0C0C0C] py-12 md:py-16">
      <div className="section-container">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-black tracking-[-0.04em] text-[#F5F5F5]">
              {personalInfo.wordmark}
              <span className="text-[#D4FA52]">.</span>
            </p>
            <p className="mt-2 text-sm text-[#A0A0A0]">
              Developer. Designer. Builder.
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#777C83]">
              Kolkata, India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={personalInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm text-[#A0A0A0] transition-colors hover:text-[#D4FA52]"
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
                className="group inline-flex items-center gap-1.5 text-sm text-[#A0A0A0] transition-colors hover:text-[#D4FA52]"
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
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#303030] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#303030]/60 pt-6 text-xs text-[#777C83] sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and developed by Ankan Paul.</p>
          <p className="font-mono">
            © {CURRENT_YEAR} Ankan Paul. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
