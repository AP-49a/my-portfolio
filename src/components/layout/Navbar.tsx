import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { personalInfo } from '../../data/personal';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';
import { navigateTo } from '../../utils/router';
import { useToast } from '../ui/toastContext';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'design', label: 'Design' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

const TRACKED_SECTIONS = NAV_ITEMS.map(({ id }) => id);

interface NavbarProps {
  currentPath: string;
}

export function Navbar({ currentPath }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { showToast } = useToast();

  const isHome = currentPath === '/' || currentPath === '';
  const activeSection = useActiveSection(TRACKED_SECTIONS, isHome);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [mobileOpen]);

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigateTo('/');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }, 90);
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;
    if (window.__lenis && !prefersReducedMotion) {
      window.__lenis.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    if (!isHome) {
      navigateTo('/');
      return;
    }
    if (window.__lenis && !prefersReducedMotion) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleResumeClick = () => {
    setMobileOpen(false);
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
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          'fixed left-0 right-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-bg/95 py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="section-container flex items-center justify-between gap-4">
          {/* Left: Wordmark */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="font-display text-xl md:text-2xl font-black tracking-[-0.04em] text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-[2px]"
            aria-label="Ankan Paul — Home"
          >
            {personalInfo.wordmark}
            <span className="text-accent">.</span>
          </button>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionLink(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'group relative py-1 text-sm font-medium tracking-tight transition-colors duration-200',
                    isActive
                      ? 'text-accent'
                      : 'text-fg/65 hover:text-fg'
                  )}
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-300 ease-editorial group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 block translate-y-full text-accent transition-transform duration-300 ease-editorial group-hover:translate-y-0"
                    >
                      {item.label}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'absolute bottom-0 left-0 h-[1.5px] bg-accent transition-all duration-300',
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Resume + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleResumeClick}
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-[4px] border border-fg/20 bg-fg/[0.03] px-4 py-1.5 text-xs font-mono uppercase tracking-[0.12em] text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <span>Résumé</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-fg/20 bg-fg/[0.03] text-fg transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Accessible Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-bg px-6 pb-8 pt-24 md:hidden"
          >
            <nav aria-label="Mobile section links" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionLink(item.id);
                  }}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                  className="flex min-h-[56px] items-baseline justify-between py-3.5 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-fg transition-colors active:text-accent hover:text-accent aria-[current=location]:text-accent"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-accent">
                    [0{idx + 1}]
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-4 pt-8">
              <button
                type="button"
                onClick={handleResumeClick}
                className="inline-flex min-h-[48px] w-full items-center justify-between rounded-[4px] bg-accent px-5 py-3.5 text-sm font-semibold text-bg"
              >
                <span>Résumé</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg/55">
                {personalInfo.locationLabel}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
