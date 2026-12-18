import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowUpRight, Download, ExternalLink } from 'lucide-react';
import type { Project } from '../../types';
import { cn } from '../../utils/cn';
import { navigateTo } from '../../utils/router';
import { GitHubIcon } from '../ui/BrandIcons';
import { Button } from '../ui/Button';

interface ProjectCardProps {
  project: Project;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  enableStacking: boolean;
}

export function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  enableStacking,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  const isPrimary = project.emphasis === 'primary';

  return (
    <div
      className={cn(
        enableStacking ? 'lg:sticky' : 'relative',
        'w-full'
      )}
      style={
        enableStacking
          ? { top: `calc(84px + ${index * 20}px)` }
          : undefined
      }
    >
      <motion.article
        style={enableStacking ? { scale } : undefined}
        className={cn(
          'relative origin-top rounded-[6px] bg-bg',
          isPrimary
            ? 'p-6 sm:p-8 lg:p-10'
            : 'p-5 sm:p-7 lg:p-8'
        )}
      >
        {/* Subtle surface wash inside card without shadows or glass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[6px] bg-fg/[0.025]"
        />

        <div
          className={cn(
            'relative z-10 grid grid-cols-1 gap-8 lg:items-stretch',
            isPrimary ? 'lg:grid-cols-12 lg:gap-10' : 'lg:grid-cols-12 lg:gap-8'
          )}
        >
          {/* Left Meta Column */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl font-black leading-none tracking-[-0.04em] text-accent-ink">
                    {project.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg/55">
                    // {project.category}
                  </span>
                </div>

                {project.status && (
                  <span className="rounded-[3px] border border-accent/35 bg-accent/[0.08] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-ink">
                    {project.status}
                  </span>
                )}
              </div>

              <h3
                className={cn(
                  'mt-4 font-display font-black uppercase tracking-[-0.045em] leading-[0.92] text-fg',
                  isPrimary
                    ? 'text-[clamp(2.35rem,4.4vw,4rem)]'
                    : 'text-[clamp(1.95rem,3.4vw,3rem)]'
                )}
              >
                {project.name}
              </h3>

              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-fg/55">
                {project.tagline}
              </p>

              <p
                className={cn(
                  'mt-5 leading-relaxed text-fg/70',
                  isPrimary ? 'text-base md:text-[17px]' : 'text-sm md:text-base'
                )}
              >
                {project.description}
              </p>

              {project.technologies.length > 0 && (
                <ul
                  aria-label={`${project.name} technologies`}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[3px] border border-fg/15 bg-fg/[0.03] px-2.5 py-1 font-mono text-[11px] text-fg/85"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Action Buttons: automatically hide unavailable URLs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.links.live && (
                <Button
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  icon={<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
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
                  icon={<Download className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Download
                </Button>
              )}

              <Button
                href={project.links.caseStudy}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(project.links.caseStudy);
                }}
                variant={project.links.live || project.links.download ? 'secondary' : 'primary'}
                showArrow
              >
                Case Study
              </Button>

              {project.links.repository && (
                <Button
                  href={project.links.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  icon={<GitHubIcon className="h-3.5 w-3.5" />}
                >
                  GitHub
                </Button>
              )}
            </div>
          </div>

          {/* Right Three-Image Composition */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4 h-full">
              {/* Primary screenshot first on mobile */}
              <figure className="group/img relative order-1 flex flex-col overflow-hidden rounded-[4px] bg-bg sm:order-2 sm:col-span-7">
                <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                  <img
                    src={project.images.primary.src}
                    alt={project.images.primary.alt}
                    width={project.images.primary.width}
                    height={project.images.primary.height}
                    loading="lazy"
                    className={cn(
                      'h-auto w-full object-contain transition-transform duration-500 ease-editorial group-hover/img:scale-[1.025]',
                      isPrimary ? 'max-h-[420px]' : 'max-h-[360px]'
                    )}
                  />
                </div>
                <figcaption className="flex items-center justify-between px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg/60">
                  <span>{project.images.primary.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-accent-ink" aria-hidden="true" />
                </figcaption>
              </figure>

              {/* Left Column of Grid: Two smaller stacked screenshots */}
              <div className="order-2 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:order-1 sm:col-span-5 sm:grid-cols-1 sm:gap-4">
                {[project.images.secondaryTop, project.images.secondaryBottom].map(
                  (img) => (
                    <figure
                      key={img.src}
                      className="group/img relative flex flex-col overflow-hidden rounded-[4px] bg-bg"
                    >
                      <div className="flex flex-1 items-center justify-center overflow-hidden">
                        <img
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          loading="lazy"
                          className="h-auto w-full object-contain transition-transform duration-500 ease-editorial group-hover/img:scale-[1.025]"
                        />
                      </div>
                      <figcaption className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-fg/60">
                        {img.label}
                      </figcaption>
                    </figure>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
