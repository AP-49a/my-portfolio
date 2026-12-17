import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { KolkataClock } from '../components/ui/KolkataClock';
import { personalInfo } from '../data/personal';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const MODES = [
  { label: 'Developer', value: -1 },
  { label: 'Original', value: 0 },
  { label: 'Designer', value: 1 },
] as const;

export function HeroSection() {
  const stage = useRef<HTMLElement>(null);
  const modeRef = useRef(0);
  const target = useRef(0);
  const current = useRef(0);
  const frame = useRef(0);
  const [mode, setMode] = useState<number>(0);
  const [bengali, setBengali] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const titleX = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const supportOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const moveTo = (value: number) => {
    target.current = value;
    const paint = () => {
      frame.current = 0;
      const remaining = target.current - current.current;
      current.current = reduced || Math.abs(remaining) < 0.003
        ? target.current : current.current + remaining * 0.16;
      stage.current?.style.setProperty('--developer', String(Math.max(0, -current.current)));
      stage.current?.style.setProperty('--designer', String(Math.max(0, current.current)));
      if (current.current !== target.current) frame.current = requestAnimationFrame(paint);
    };
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <section
      id="hero"
      ref={stage}
      className="editorial-hero"
      aria-labelledby="hero-name"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse' || event.target instanceof Element && event.target.closest('a,button')) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        moveTo(Math.sign(x) * Math.max(0, (Math.abs(x) - 0.15) / 0.85));
      }}
      onPointerLeave={() => moveTo(modeRef.current)}
    >
      <div className="hero-sheet" aria-hidden="true" />
      <div className="hero-top studio-mono">
        <span>IT Undergraduate / RCCIIT</span>
        <KolkataClock />
      </div>

      <motion.h1 id="hero-name" aria-label={personalInfo.name} className="hero-name" style={reduced ? undefined : { x: titleX }}>
        <button type="button" className="hero-name-swap" data-bengali={bengali}
          aria-label="Ankan, show Bengali spelling" aria-pressed={bengali}
          onClick={() => setBengali((current) => !current)}
        >
          <span>Ankan</span><span aria-hidden="true" lang="bn">অঙ্কন</span>
        </button>{' '}<span>Paul</span>
      </motion.h1>

      <div className="hero-discipline hero-discipline-dev">
        <span className="studio-mono">01 / ENGINEERING</span>
        <span>Developer</span>
      </div>
      <div className="hero-discipline hero-discipline-design">
        <span className="studio-mono">02 / VISUAL PRACTICE</span>
        <span>Designer</span>
      </div>

      <motion.div
        className="hero-portrait"
        style={{
          '--portrait-image': `url("${personalInfo.portrait.src}")`,
          ...(reduced ? {} : { y: portraitY }),
        } as CSSProperties}
      >
        {personalInfo.portrait.available && !portraitFailed && (
          <>
            <img src={personalInfo.portrait.src} alt={personalInfo.portrait.alt} width={680} height={997} fetchPriority="high" onError={() => setPortraitFailed(true)} />
            <div className="hero-halftone" aria-hidden="true" />
            <div className="hero-pixel-grid" aria-hidden="true" />
          </>
        )}
      </motion.div>

      <div className="hero-annotations-dev studio-mono" aria-hidden="true">
        <span>const build = () =&gt; iterate();</span><span>TYPE / FUNCTION / FORM</span>
      </div>
      <svg viewBox="0 0 300 170" className="hero-annotations-design" aria-hidden="true" fill="none">
        <path d="M20 132C60 9 153 166 273 30" stroke="currentColor" />
        <path d="M20 132L58 15M273 30L212 107M34 34H246V142H34Z" stroke="currentColor" strokeDasharray="3 5" />
        <path d="M17 129h6v6h-6zM55 12h6v6h-6zM270 27h6v6h-6zM209 104h6v6h-6z" fill="currentColor" />
      </svg>

      <motion.div className="hero-bottom" style={reduced ? undefined : { opacity: supportOpacity }}>
        <div className="hero-intro">
          <strong>Hey, I’m Ankan.</strong>
          <p>I build software, design visuals<br className="hidden sm:block" /> and experiment with technology.</p>
        </div>
        <a className="hero-scroll studio-mono" href="#work"><ArrowDown size={15} /> <span>Selected work</span></a>
        <div className="studio-socials">
          <a href={personalInfo.links.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
          {personalInfo.links.linkedin && <a href={personalInfo.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a>}
        </div>
      </motion.div>
      <div className="hero-switch studio-mono" role="group" aria-label="Portrait mode">
        {MODES.map(({ label, value }) => (
          <button type="button" key={label} aria-pressed={mode === value} onClick={() => {
            modeRef.current = value;
            setMode(value);
            moveTo(value);
          }}>{label}</button>
        ))}
      </div>
    </section>
  );
}
