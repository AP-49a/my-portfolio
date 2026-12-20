import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { KolkataClock } from '../components/ui/KolkataClock';
import { ToolOrbit } from '../components/ui/ToolOrbit';
import { personalInfo } from '../data/personal';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const MODES = [
  { label: 'Developer', value: -1 },
  { label: 'Original', value: 0 },
  { label: 'Designer', value: 1 },
] as const;

export function HeroSection() {
  const stage = useRef<HTMLElement>(null);
  const designerLabel = useRef<HTMLSpanElement>(null);
  const modeRef = useRef(0);
  const target = useRef(0);
  const current = useRef(0);
  const frame = useRef(0);
  const [mode, setMode] = useState<number>(0);
  const [bengali, setBengali] = useState<boolean | null>(null);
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
        if (reduced || event.pointerType !== 'mouse') return;
        const label = designerLabel.current;
        if (label) {
          const { left, right, top, bottom } = label.getBoundingClientRect();
          const dx = Math.max(left - event.clientX, event.clientX - right, 0);
          const dy = Math.max(top - event.clientY, event.clientY - bottom, 0);
          const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / 112);
          label.style.setProperty('--designer-proximity', `${Math.round(proximity * 100)}%`);
        }
        if (event.target instanceof Element && event.target.closest('a,button')) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        moveTo(Math.sign(x) * Math.max(0, (Math.abs(x) - 0.15) / 0.85));
      }}
      onPointerLeave={() => {
        designerLabel.current?.style.removeProperty('--designer-proximity');
        moveTo(modeRef.current);
      }}
    >
      <div className="hero-sheet" aria-hidden="true" />
      <div className="hero-top studio-mono">
        <span>IT Undergraduate / RCCIIT</span>
        <KolkataClock />
      </div>

      <motion.h1 id="hero-name" aria-label={personalInfo.name} className="hero-name" style={reduced ? undefined : { x: titleX }}>
        <button type="button" className="hero-name-swap" data-bengali={bengali ?? 'preview'}
          aria-label="Ankan, toggle Bengali spelling" aria-pressed={bengali === true}
          onClick={() => setBengali((current) => !current)}
          onBlur={() => setBengali((current) => current === false ? null : current)}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setBengali((current) => current === false ? null : current);
          }}
        >
          <span>Ankan</span><span aria-hidden="true" lang="bn">অঙ্কন</span>
        </button>{' '}<span>Paul</span>
      </motion.h1>

      <div className="hero-discipline hero-discipline-dev">
        <span>Developer</span>
        <div className="hero-annotations-dev studio-mono" aria-hidden="true">
          <code>const build = () =&gt; iterate();</code>
          <span>TYPE / FUNCTION / FORM</span>
        </div>
      </div>
      <div className="hero-discipline hero-discipline-design">
        <span ref={designerLabel}>Designer</span>
        <svg viewBox="12 8 270 142" className="hero-annotations-design" aria-hidden="true" fill="none">
          <path d="M20 132C60 9 153 166 273 30" stroke="currentColor" vectorEffect="non-scaling-stroke" />
          <path d="M20 132L58 15M273 30L212 107M34 34H246V142H34Z" stroke="currentColor" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
          <path d="M17 129h6v6h-6zM55 12h6v6h-6zM270 27h6v6h-6zM209 104h6v6h-6z" fill="currentColor" />
        </svg>
      </div>

      <motion.div
        className="hero-portrait-scene"
        style={reduced ? undefined : { y: portraitY }}
      >
        <ToolOrbit>
          {personalInfo.portrait.available && !portraitFailed && (
            <div className="hero-portrait" style={{ '--portrait-image': `url("${personalInfo.portrait.src}")` } as CSSProperties}>
              <img src={personalInfo.portrait.src} alt={personalInfo.portrait.alt} width={680} height={997} fetchPriority="high" onError={() => setPortraitFailed(true)} />
              <div className="hero-halftone" aria-hidden="true" />
              <div className="hero-pixel-grid" aria-hidden="true" />
            </div>
          )}
        </ToolOrbit>
      </motion.div>

      <motion.div className="hero-bottom" style={reduced ? undefined : { opacity: supportOpacity }}>
        <div className="hero-intro">
          <strong>Hey, I’m Ankan.</strong>
          <p>I build software and design visuals.</p>
        </div>
        <a className="hero-scroll studio-mono" href="#work"><ArrowDown size={15} /> <span>Selected work</span></a>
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
