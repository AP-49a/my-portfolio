import { motion } from 'framer-motion';
import { ArrowUpRight, LockKeyhole, PanelsTopLeft } from 'lucide-react';
import { useState } from 'react';
import { FadeIn } from '../components/animations/FadeIn';
import { projectLinksConfig, projects } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import type { Project, ProjectImage } from '../types';
import { navigateTo } from '../utils/router';

function ProjectFrame({ image, className }: { image: ProjectImage; className?: string }) {
  return (
    <figure className={`project-frame ${className ?? ''}`}>
      <div className="project-frame-bar" aria-hidden="true"><i /><i /><i /></div>
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
    </figure>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  if (project.id === 'mimir' || project.id === 'orca') {
    const vault = project.id === 'mimir';
    const images = vault
      ? [project.images.primary, project.images.secondaryTop]
      : [project.images.primary, project.images.secondaryTop, project.images.secondaryBottom];
    return (
      <>
        <div className="project-preview-controls studio-mono" aria-label={vault ? 'Vault preview' : 'Browser preview'}>
          {vault ? (
            <button type="button" onClick={() => setActive(1 - active)} aria-pressed={active === 1}>
              <LockKeyhole size={14} /> {active === 0 ? 'Preview vault' : 'Show unlock screen'}
            </button>
          ) : (
            <>{['Browser', 'Memory', 'Tabs'].map((label, index) => (
              <button type="button" aria-pressed={active === index} key={label} onClick={() => setActive(index)}>
                {label}
              </button>
            ))}</>
          )}
        </div>
        <div className="project-preview-stack">
          {images.map((image, index) => (
            <div key={image.src} className="project-preview-slide" data-active={active === index} aria-hidden={active !== index}>
              <ProjectFrame image={image} />
            </div>
          ))}
        </div>
      </>
    );
  }
  return (
    <div className="project-interfaces">
      <ProjectFrame image={project.images.secondaryTop} className="project-frame-main" />
      <SecondaryProjectFrame image={project.id === 'eduvia' ? project.images.secondaryBottom : project.images.primary} />
    </div>
  );
}

function SecondaryProjectFrame({ image }: { image: ProjectImage }) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      className="project-frame-layer"
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}
    >
      <ProjectFrame image={image} className="project-frame-offset" />
    </motion.div>
  );
}

function ProjectShowcase({ project }: { project: Project }) {
  return (
    <article className={`project-showcase project-${project.id}`}>
      <div className="project-info">
        <p className="studio-mono project-label"><span>{project.number}</span> {project.category}</p>
        <h3 className="project-title">{project.name}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-description">{project.description}</p>
        {project.status && <p className="studio-mono project-status">{project.status}</p>}
        {project.technologies.length > 0 && (
          <ul className="studio-mono project-tech" aria-label={`${project.name} technologies`}>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        <div className="project-actions studio-mono">
          <a href={project.links.caseStudy} data-cursor="VIEW PROJECT" onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigateTo(project.links.caseStudy);
          }}>Case study <ArrowUpRight size={15} /></a>
          {project.links.live && <a href={project.links.live} target="_blank" rel="noopener noreferrer">Live site <ArrowUpRight size={15} /></a>}
          {project.links.repository && <a href={project.links.repository} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>}
          {project.links.download && <a href={project.links.download} target="_blank" rel="noopener noreferrer">Download <ArrowUpRight size={15} /></a>}
        </div>
      </div>
      <div className="project-media"><ProjectMedia project={project} /></div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="studio-section work-section" aria-labelledby="work-title">
      <div className="section-container">
        <header className="work-header">
          <span className="studio-mono studio-index">01 / SOFTWARE</span>
          <h2 id="work-title" className="studio-display">Selected work<span>.</span></h2>
          <p>Products I’ve built across education, workforce tools, security and the web.</p>
        </header>
        <div className="flagship-list">
          {projects.slice(0, 2).map((project) => <FadeIn key={project.id} duration={0.7}><ProjectShowcase project={project} /></FadeIn>)}
        </div>
        <div className="compact-projects">
          {projects.slice(2).map((project) => <FadeIn key={project.id} duration={0.7}><ProjectShowcase project={project} /></FadeIn>)}
        </div>
        <a className="studio-outline studio-mono work-archive" href={projectLinksConfig.githubProfile} target="_blank" rel="noopener noreferrer">
          <PanelsTopLeft size={15} /> More projects on GitHub <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
