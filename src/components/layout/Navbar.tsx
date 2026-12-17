import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Magnet } from '../animations/Magnet';
import { personalInfo } from '../../data/personal';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';

const navigation = [
  { id: 'work', label: 'Work' },
  { id: 'design', label: 'Design' },
  { id: 'about', label: 'About' },
  { id: 'exploring', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
];
const sections = navigation.map((item) => item.id);

export function Navbar({ currentPath }: { currentPath: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isHome = currentPath === '/';
  const active = useActiveSection(sections, isHome);

  useEffect(() => {
    let previous = window.scrollY;
    const scroll = () => {
      const current = Math.max(window.scrollY, 0);
      setScrolled(current > 24);
      if (current <= 82) setHidden(false);
      else if (Math.abs(current - previous) > 3) setHidden(current > previous);
      if (current <= 82 || Math.abs(current - previous) > 3) previous = current;
    };
    const resize = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    resize.addEventListener('change', closeOnDesktop);
    return () => {
      window.removeEventListener('scroll', scroll);
      resize.removeEventListener('change', closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key !== 'Tab') return;
      const controls = [toggleRef.current, ...Array.from(menuRef.current?.querySelectorAll('a') ?? [])];
      if (event.shiftKey && document.activeElement === controls[0]) {
        event.preventDefault();
        controls.at(-1)?.focus();
      } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
        event.preventDefault();
        controls[0]?.focus();
      }
    };
    window.addEventListener('keydown', keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', keydown);
    };
  }, [open]);

  const homeLink = (id: string) => isHome ? `#${id}` : `/#${id}`;

  return (
    <header className="studio-nav" data-scrolled={scrolled || !isHome} data-hidden={hidden && !open && !reduced} data-open={open}>
      <div className="studio-nav-inner section-container">
        <a href={homeLink('hero')} className="studio-wordmark" onClick={() => setOpen(false)} aria-label="Ankan Paul home">
          ANKAN<span>.</span>
        </a>
        <nav className="studio-nav-links" aria-label="Primary navigation">
          {navigation.map(({ id, label }) => (
            <a href={homeLink(id)} key={id} aria-current={active === id ? 'location' : undefined}>
              <span className="studio-nav-roll"><span>{label}</span><span aria-hidden="true">{label}</span></span>
            </a>
          ))}
        </nav>
        {personalInfo.links.resume && (
          <Magnet className="studio-nav-resume">
            <a className="studio-outline studio-mono" href={personalInfo.links.resume} target="_blank" rel="noopener noreferrer">
              Résumé <ArrowUpRight size={14} />
            </a>
          </Magnet>
        )}
        <button
          ref={toggleRef}
          className="studio-menu-toggle"
          type="button"
          onClick={() => {
            if (open) toggleRef.current?.focus();
            setOpen(!open);
          }}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        ><span /><span /></button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-navigation"
            className="studio-mobile-menu section-container"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.36 }}
          >
            <nav aria-label="Mobile navigation">
              {navigation.map(({ id, label }, index) => (
                <motion.a
                  key={id}
                  href={homeLink(id)}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? 'location' : undefined}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : index * 0.045 }}
                >
                  <small className="studio-mono">0{index + 1}</small>{label}<ArrowUpRight size={22} aria-hidden="true" />
                </motion.a>
              ))}
            </nav>
            {personalInfo.links.resume && (
              <a className="studio-outline studio-mono" href={personalInfo.links.resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Résumé <ArrowUpRight size={14} />
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
