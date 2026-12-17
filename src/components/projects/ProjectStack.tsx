import { useScroll } from 'framer-motion';
import { useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import type { Project } from '../../types';
import { ProjectCard } from './ProjectCard';

interface ProjectStackProps {
  projects: Project[];
}

export function ProjectStack({ projects }: ProjectStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const prefersReducedMotion = usePrefersReducedMotion();

  const enableStacking = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div
      ref={containerRef}
      className={
        enableStacking
          ? 'relative flex flex-col gap-16 lg:pb-24'
          : 'relative flex flex-col gap-8'
      }
    >
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          totalCards={projects.length}
          progress={scrollYProgress}
          enableStacking={enableStacking}
        />
      ))}
    </div>
  );
}
