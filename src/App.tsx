import { MotionConfig } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { SmoothScroll } from './components/animations/SmoothScroll';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CustomCursor } from './components/ui/CustomCursor';
import { ToastProvider } from './components/ui/Toast';
import { AboutSection } from './sections/AboutSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { ContactSection } from './sections/ContactSection';
import { DesignSection } from './sections/DesignSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ExploringSection } from './sections/ExploringSection';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { usePathname } from './utils/router';

const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'));

export function App() {
  const pathname = usePathname();
  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <SmoothScroll>
          <div className="min-h-[100svh] bg-[#0C0C0C] text-[#F5F5F5]">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#D4FA52] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#111111]"
            >
              Skip to main content
            </a>

            <CustomCursor />
            <Navbar currentPath={pathname} />

            {projectMatch ? (
              <div id="main-content">
                <Suspense
                  fallback={
                    <div className="flex min-h-[70svh] items-center justify-center bg-[#0C0C0C] font-mono text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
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
                <MarqueeSection />
                <AboutSection />
                <ProjectsSection />
                <div className="bg-[#0C0C0C]">
                  <CapabilitiesSection />
                </div>
                <DesignSection />
                <ExperienceSection />
                <AchievementsSection />
                <ExploringSection />
                <ContactSection />
              </main>
            )}

            <Footer />
          </div>
        </SmoothScroll>
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
