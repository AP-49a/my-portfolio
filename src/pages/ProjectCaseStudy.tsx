import { ArrowLeft, ArrowUpRight, Download, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import { FadeIn } from '../components/animations/FadeIn';
import { GitHubIcon } from '../components/ui/BrandIcons';
import { Button } from '../components/ui/Button';
import { projects } from '../data/projects';
import { navigateTo } from '../utils/router';

interface ProjectCaseStudyProps {
  slug: string;
}

export default function ProjectCaseStudy({ slug }: ProjectCaseStudyProps) {
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — Case Study | Ankan Paul`;
    }
    return () => {
      document.title = 'Ankan Paul — Developer, Designer & Builder';
    };
  }, [project]);

  if (!project) {
    return (
      <main className="flex min-h-[80svh] items-center py-32">
        <div className="section-container">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            [404 // NOT FOUND]
          </span>
          <h1 className="display-heading mt-4 uppercase text-[clamp(2.5rem,7vw,5.5rem)]">
            CASE STUDY NOT FOUND.
          </h1>
          <p className="mt-4 max-w-md text-fg/65">
            The requested project case study does not exist or has been moved.
          </p>
          <div className="mt-8">
            <Button
              variant="primary"
              onClick={() => navigateTo('/')}
              icon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            >
              Return Home
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className={`studio-case studio-case-${project.id} pb-24 pt-28 sm:pt-36`}>
      <div className="section-container">
        {/* Back Link */}
        <FadeIn>
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-fg/65 transition-colors hover:text-accent"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Portfolio</span>
          </button>
        </FadeIn>

        {/* Header */}
        <FadeIn delay={0.06} className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              [{project.number} — {project.category}]
            </span>
            {project.status && (
              <span className="rounded-[3px] border border-accent/35 bg-accent/[0.08] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                {project.status}
              </span>
            )}
          </div>

          <h1 className="studio-display studio-case-title mt-4 uppercase">
            {project.name}
          </h1>

          <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-fg/60 sm:text-sm">
            {project.tagline}
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg/85 sm:text-xl">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.links.live && (
              <Button
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
              >
                Live Website
              </Button>
            )}
            {project.links.download && (
              <Button
                href={project.links.download}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                icon={<Download className="h-4 w-4" aria-hidden="true" />}
              >
                Download
              </Button>
            )}
            {project.links.repository && (
              <Button
                href={project.links.repository}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon={<GitHubIcon className="h-4 w-4" />}
              >
                GitHub Repository
              </Button>
            )}
          </div>
        </FadeIn>

        {/* Visual Showcase */}
        <FadeIn delay={0.12} className="mt-16 grid grid-cols-1 gap-5 sm:mt-20 md:grid-cols-12">
          <figure className="flex flex-col overflow-hidden rounded-[6px] bg-fg/[0.025] md:col-span-8">
            <div className="flex flex-1 items-center justify-center">
              <img
                src={project.images.primary.src}
                alt={project.images.primary.alt}
                width={project.images.primary.width}
                height={project.images.primary.height}
                className="h-auto w-full object-contain"
              />
            </div>
            <figcaption className="px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg/60">
              {project.images.primary.label}
            </figcaption>
          </figure>

          <div className="flex flex-col gap-5 md:col-span-4">
            {[project.images.secondaryTop, project.images.secondaryBottom].map(
              (img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden rounded-[6px] bg-fg/[0.025]"
                >
                  <div className="flex items-center justify-center">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                  <figcaption className="px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-fg/60">
                    {img.label}
                  </figcaption>
                </figure>
              )
            )}
          </div>
        </FadeIn>

        {/* Editorial Breakdown */}
        <div className="mt-20 grid grid-cols-1 gap-12 sm:mt-24 lg:grid-cols-12">
          <FadeIn className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                [01 — OVERVIEW]
              </h2>
              <p className="mt-3 text-base leading-relaxed text-fg/85 sm:text-lg">
                {project.caseStudy.overview}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                [02 — PROBLEM &amp; CONTEXT]
              </h2>
              <p className="mt-3 text-base leading-relaxed text-fg/65">
                {project.caseStudy.problemStatement}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                [03 — APPROACH &amp; DECISIONS]
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-accent">
                {project.caseStudy.approach.map((point, idx) => (
                  <li key={idx} className="text-base leading-relaxed text-fg/65">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="space-y-6 lg:col-span-4">
            {project.technologies.length > 0 && (
              <div className="rounded-[6px] bg-fg/[0.025] p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-fg/55">
                  Stack &amp; Primitives
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[3px] border border-fg/15 bg-fg/[0.03] px-2.5 py-1 font-mono text-xs text-fg"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-[6px] bg-fg/[0.025] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-fg/55">
                Architecture Focus
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-fg/80">
                {project.caseStudy.architectureHighlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[6px] bg-fg/[0.025] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-fg/55">
                Current Focus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-fg/65">
                {project.caseStudy.currentFocus}
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Next Project */}
        <FadeIn className="mt-24 sm:mt-28">
          <button
            type="button"
            onClick={() => navigateTo(nextProject.links.caseStudy)}
            className="group flex w-full flex-col gap-3 text-left sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-fg/55">
                Next Project — {nextProject.number}
              </span>
              <p className="display-heading mt-2 uppercase text-4xl sm:text-6xl">
                {nextProject.name}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
              <span>View Case Study</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </button>
        </FadeIn>
      </div>
    </main>
  );
}
