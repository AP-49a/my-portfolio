import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { designWorks } from '../data/designs';
import { experiences } from '../data/experience';

const designLinks = { ignitex: 'ignitex-creative', 'iei-rcciit': 'iei-poster' } as const;

export function ExperienceSection() {
  const [selected, setSelected] = useState<string | null>(experiences[0]?.id ?? null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = experiences.find((entry) => entry.id === (hovered ?? selected));
  const artwork = active && designWorks.find((work) => work.id === designLinks[active.id as keyof typeof designLinks]);

  return (
    <section id="experience" className="studio-section experience-section" aria-labelledby="experience-title">
      <div className="section-container">
        <header>
          <span className="studio-mono studio-index">04 / EXPERIENCE</span>
          <h2 id="experience-title" className="studio-display">In good<br />company<span>.</span></h2>
        </header>
        <div className="experience-index">
          {experiences.map((entry) => (
            <article key={entry.id} data-expanded={active?.id === entry.id}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(entry.id); }}
              onPointerLeave={() => setHovered(null)}
            >
              <button type="button" onClick={() => {
                setSelected((current) => current === entry.id ? null : entry.id);
                setHovered(null);
              }} aria-expanded={active?.id === entry.id} aria-controls="experience-details">
                <span>{entry.organization}</span>
                <ArrowUpRight size={23} />
              </button>
            </article>
          ))}
          <div id="experience-details" className="experience-details" aria-live="polite">
            {active && (
              <div key={active.id} className="experience-detail">
                <div>
                  <p className="studio-mono">{active.role}</p>
                  <p>{active.description}</p>
                </div>
                {artwork && <a href="#design" aria-label={`See ${artwork.title} in the gallery`}><img src={artwork.image} alt={artwork.alt} width={artwork.width} height={artwork.height} loading="lazy" /></a>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
