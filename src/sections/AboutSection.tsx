import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/personal';

export function AboutSection() {
  const [givenName, ...remainingName] = personalInfo.name.split(' ');

  return (
    <section id="about" className="studio-section about-section" aria-labelledby="about-title">
      <div className="section-container">
        <div className="about-profile">
          <div className="about-intro">
            <p className="studio-mono studio-index">About</p>
            <h2 id="about-title">{givenName}{' '}<span>{remainingName.join(' ')}</span></h2>
          </div>
          <div className="about-details">
            <p className="about-lead">I study IT at RCCIIT in Kolkata.</p>
            <p className="about-copy">I build web apps and desktop tools, and design visual identities.</p>
            {personalInfo.links.resume && (
              <a className="about-resume studio-mono" href={personalInfo.links.resume} target="_blank" rel="noopener noreferrer">
                View résumé <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
