import { ArrowUp } from 'lucide-react';
import { KolkataClock } from '../ui/KolkataClock';
import { personalInfo } from '../../data/personal';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="studio-footer">
      <div className="section-container studio-mono">
        <a href="/#hero" className="studio-wordmark" aria-label="Ankan Paul home">ANKAN<span>.</span></a>
        <KolkataClock />
        <div className="studio-socials">
          <a href={personalInfo.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          {personalInfo.links.linkedin && <a href={personalInfo.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
        </div>
        <span>© {currentYear} Ankan Paul</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
          Back to top <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
