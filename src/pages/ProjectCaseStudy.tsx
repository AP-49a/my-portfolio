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
      <main className="flex min-h-[80svh] items-center bg-[#0C0C0C] py-32">
        <div className="section-container">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4FA52]">
            404 / NOT FOUND
          </span>
          <h1 className="display-heading mt-4 uppercase text-[clamp(2.5rem,7vw,5.5rem)]">
            CASE STUDY NOT FOUND.
          </h1>
          <p className="mt-4 max-w-md text-[#A0A0A0]">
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
    <main className="bg-[#0C0C0C] pb-24 pt-28 sm:pt-36">
      <div className="section-container">
        {/* Back Link */}
        <FadeIn>
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A0A0A0] transition-colors hover:text-[#D4FA52]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Portfolio</span>
          </button>
        </FadeIn>

        {/* Header */}
        <FadeIn delay={0.06} className="mt-8 border-b border-[#303030] pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4FA52]">
              {project.number} — {project.category}
            </span>
            {project.status && (
              <span className="rounded-full border border-[#303030] bg-[#171717] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F5F5]">
                {project.status}
              </span>
            )}
          </div>

          <h1 className="display-heading mt-4 uppercase text-[clamp(3rem,9vw,7.5rem)]">
            {project.name}
          </h1>

          <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#A0A0A0] sm:text-sm">
            {project.tagline}
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#F5F5F5]/90 sm:text-xl">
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
        <FadeIn delay={0.12} className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          <figure className="flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#141414] md:col-span-8">
            <div className="flex flex-1 items-center justify-center bg-[#0F0F0F]">
              <img
                src={project.images.primary.src}
                alt={project.images.primary.alt}
                width={project.images.primary.width}
                height={project.images.primary.height}
                className="h-auto w-full object-contain"
              />
            </div>
            <figcaption className="border-t border-[#303030]/70 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A0A0A0]">
              {project.images.primary.label}
            </figcaption>
          </figure>

          <div className="flex flex-col gap-5 md:col-span-4">
            {[project.images.secondaryTop, project.images.secondaryBottom].map(
              (img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden rounded-2xl border border-[#303030] bg-[#141414]"
                >
                  <div className="flex items-center justify-center bg-[#0F0F0F]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                  <figcaption className="border-t border-[#303030]/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A0A0]">
                    {img.label}
                  </figcaption>
                </figure>
              )
            )}
          </div>
        </FadeIn>

        {/* Editorial Breakdown */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#303030] pt-12 lg:grid-cols-12">
          <FadeIn className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4FA52]">
                01 / Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#F5F5F5]/90 sm:text-lg">
                {project.caseStudy.overview}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4FA52]">
                02 / Problem &amp; Context
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A0A0A0]">
                {project.caseStudy.problemStatement}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4FA52]">
                03 / Approach &amp; Decisions
              </h2>
              <ul className="mt-4 space-y-3 border-l border-[#303030] pl-5">
                {project.caseStudy.approach.map((point, idx) => (
                  <li key={idx} className="text-base leading-relaxed text-[#A0A0A0]">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="space-y-8 lg:col-span-4">
            {project.technologies.length > 0 && (
              <div className="rounded-2xl border border-[#303030] bg-[#141414] p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                  Stack &amp; Primitives
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[#303030] bg-[#171717] px-2.5 py-1 font-mono text-xs text-[#F5F5F5]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-[#303030] bg-[#141414] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                Architecture Focus
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#F5F5F5]/85">
                {project.caseStudy.architectureHighlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-[#D4FA52]" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#303030] bg-[#141414] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                Current Focus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0]">
                {project.caseStudy.currentFocus}
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Next Project */}
        <FadeIn className="mt-20 border-t border-[#303030] pt-12">
          <button
            type="button"
            onClick={() => navigateTo(nextProject.links.caseStudy)}
            className="group flex w-full flex-col gap-3 text-left sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A0A0A0]">
                Next Project — {nextProject.number}
              </span>
              <p className="display-heading mt-2 uppercase text-4xl sm:text-6xl">
                {nextProject.name}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#D4FA52]">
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
