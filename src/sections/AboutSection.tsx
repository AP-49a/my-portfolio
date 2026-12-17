import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/personal';

export function AboutSection() {
  return (
    <section id="about" className="studio-section about-section" aria-labelledby="about-title">
      <div className="section-container">
        <div className="about-editorial">
          <div>
            <span className="studio-mono studio-index">03 / ABOUT</span>
            <h2 className="studio-display" id="about-title">Curious by nature.<br /><em>Creative by choice.</em></h2>
            <p className="about-copy">I study IT at RCCIIT in Kolkata and build web apps, desktop tools, and visual identities.</p>
            {personalInfo.links.resume && <a className="studio-outline studio-mono" href={personalInfo.links.resume} target="_blank" rel="noopener noreferrer">View résumé <ArrowUpRight size={14} /></a>}
          </div>
          {personalInfo.portrait.available && (
            <figure className="about-portrait">
              <img src={personalInfo.portrait.src} alt={personalInfo.portrait.alt} width={680} height={997} loading="lazy" decoding="async" />
              <figcaption className="studio-mono">Ankan Paul / Kolkata</figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
