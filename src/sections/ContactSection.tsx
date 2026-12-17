import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useToast } from '../components/ui/toastContext';
import { personalInfo } from '../data/personal';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const reduced = usePrefersReducedMotion();
  const { showToast } = useToast();
  const { email, github, linkedin, resume } = personalInfo.links;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      showToast('Email address copied.');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast('Couldn’t copy the address. The email link is ready to use.', 'neutral');
    }
  };

  return (
    <section id="contact" className="studio-section studio-contact" aria-labelledby="contact-heading"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--contact-x', `${((event.clientX - box.left) / box.width - 0.5) * 18}px`);
      }}
      onPointerLeave={(event) => event.currentTarget.style.removeProperty('--contact-x')}
    >
      <div className="section-container">
        <div className="contact-meta studio-mono"><span className="studio-index">07 / CONTACT</span></div>
        <h2 id="contact-heading">Let’s make<br /><span>something.</span></h2>
        <div className="contact-actions">
          {email && <div className="contact-email">
            <a href={`mailto:${email}`}>{email}</a>
            <button type="button" className="studio-outline studio-mono" onClick={copy} data-cursor="COPY">
              {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>}
          <div className="studio-socials">
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>
            {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>}
            {resume && <a href={resume} target="_blank" rel="noopener noreferrer">Résumé <ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}
