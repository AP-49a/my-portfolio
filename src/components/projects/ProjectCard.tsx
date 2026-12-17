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
          'origin-top rounded-2xl border border-[#303030] bg-[#141414] transition-colors duration-300',
          isPrimary
            ? 'p-6 sm:p-8 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.65)]'
            : 'p-5 sm:p-7 lg:p-8 bg-[#121212] shadow-[0_20px_60px_rgba(0,0,0,0.55)]'
        )}
      >
        <div
          className={cn(
            'grid grid-cols-1 gap-8 lg:items-stretch',
            isPrimary ? 'lg:grid-cols-12 lg:gap-10' : 'lg:grid-cols-12 lg:gap-8'
          )}
        >
          {/* Left Meta Column */}
          <div
            className={cn(
              'flex flex-col justify-between gap-6',
              isPrimary ? 'lg:col-span-5' : 'lg:col-span-5'
            )}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4FA52]">
                  {project.number} — {project.category}
                </span>
                {project.status && (
                  <span className="rounded-full border border-[#303030] bg-[#171717] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F5F5]">
                    {project.status}
                  </span>
                )}
              </div>

              <h3
                className={cn(
                  'mt-4 font-display font-black uppercase tracking-[-0.045em] leading-[0.92] text-[#F5F5F5]',
                  isPrimary
                    ? 'text-[clamp(2.35rem,4.4vw,4rem)]'
                    : 'text-[clamp(1.95rem,3.4vw,3rem)]'
                )}
              >
                {project.name}
              </h3>

              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A0A0A0]">
                {project.tagline}
              </p>

              <p
                className={cn(
                  'mt-5 leading-relaxed text-[#A0A0A0]',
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
                      className="rounded-md border border-[#303030] bg-[#171717] px-2.5 py-1 font-mono text-[11px] text-[#F5F5F5]/90"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Action Buttons: automatically hide unavailable URLs */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#303030]/70 pt-6">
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
              {/* Primary screenshot first on mobile so users see the main UI immediately */}
              <figure className="group relative order-1 flex flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#0C0C0C] sm:order-2 sm:col-span-7">
                <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0F0F0F]">
                  <img
                    src={project.images.primary.src}
                    alt={project.images.primary.alt}
                    width={project.images.primary.width}
                    height={project.images.primary.height}
                    loading="lazy"
                    className={cn(
                      'h-auto w-full object-contain transition-transform duration-500 ease-editorial group-hover:scale-[1.02]',
                      isPrimary ? 'max-h-[420px]' : 'max-h-[360px]'
                    )}
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-[#303030]/60 bg-[#171717]/90 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A0A0]">
                  <span>{project.images.primary.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#D4FA52]" aria-hidden="true" />
                </figcaption>
              </figure>

              {/* Left Column of Grid: Two smaller stacked screenshots */}
              <div className="order-2 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:order-1 sm:col-span-5 sm:grid-cols-1 sm:gap-4">
                {[project.images.secondaryTop, project.images.secondaryBottom].map(
                  (img) => (
                    <figure
                      key={img.src}
                      className="group relative flex flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#0C0C0C]"
                    >
                      <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#0F0F0F]">
                        <img
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          loading="lazy"
                          className="h-auto w-full object-contain transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                        />
                      </div>
                      <figcaption className="border-t border-[#303030]/60 bg-[#171717]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A0A0]">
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
