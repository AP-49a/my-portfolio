import { MotionConfig } from 'framer-motion';
import { Suspense, lazy, useEffect } from 'react';
import { PointerRipples } from './components/animations/PointerRipples';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { StudioCursor } from './components/ui/StudioCursor';
import { ToastProvider } from './components/ui/Toast';
import { usePortfolioParallax } from './hooks/usePortfolioParallax';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { DesignSection } from './sections/DesignSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { usePathname } from './utils/router';

const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'));

export function App() {
  const pathname = usePathname();
  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  usePortfolioParallax(pathname);

  useEffect(() => {
    if (pathname !== '/' || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div className="isolate min-h-[100svh] bg-bg text-fg">
          <div className="studio-ambient" aria-hidden="true" />
          <PointerRipples />
          <StudioCursor />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-[4px] focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-pearl"
          >
            Skip to main content
          </a>

          <Navbar currentPath={pathname} />

          {projectMatch ? (
            <div id="main-content">
              <Suspense
                fallback={
                  <div className="flex min-h-[70svh] items-center justify-center bg-bg font-mono text-xs uppercase tracking-[0.16em] text-fg/65">
                    Loading case study...
                  </div>
                }
              >
                <ProjectCaseStudy slug={projectMatch[1]} />
              </Suspense>
            </div>
          ) : (
            <main id="main-content">
              <HeroSection />
              <ProjectsSection />
              <DesignSection />
              <AboutSection />
              <ExperienceSection />
              <ContactSection />
            </main>
          )}

          <Footer />
        </div>
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
