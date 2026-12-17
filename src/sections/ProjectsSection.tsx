import { FadeIn } from '../components/animations/FadeIn';
import { ProjectStack } from '../components/projects/ProjectStack';
import { GitHubIcon } from '../components/ui/BrandIcons';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projectLinksConfig, projects } from '../data/projects';

export function ProjectsSection() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative py-16 sm:py-28 lg:py-32"
    >
      <div className="section-container">
        <FadeIn className="mb-10 sm:mb-14 md:mb-20">
          <div id="selected-work-heading">
            <SectionHeading
              title="SELECTED WORK."
              label="[02 — WORK]"
              subtitle="A collection of products built from ideas, curiosity and a desire to solve meaningful problems."
            />
          </div>
        </FadeIn>

        <ProjectStack projects={projects} />

        {/* GitHub Archive CTA */}
        <FadeIn className="mt-24 flex flex-col gap-8 sm:mt-32 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              [ARCHIVE // REPOSITORIES]
            </span>
            <h3 className="display-heading mt-4 uppercase text-[clamp(2.2rem,5.5vw,4.75rem)]">
              THERE&apos;S MORE ON GITHUB<span className="text-accent">.</span>
            </h3>
            <p className="mt-4 max-w-xl text-base sm:text-lg text-fg/65">
              Explore my other projects, experiments and open-source contributions.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href={projectLinksConfig.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              showArrow
              icon={<GitHubIcon className="h-4 w-4" />}
              className="px-6 py-3.5 text-sm"
            >
              Explore GitHub
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
