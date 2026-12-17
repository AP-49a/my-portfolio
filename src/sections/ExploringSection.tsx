import { ArrowUpRight, Cpu, Layers, Layout, Monitor, Shield, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';
import { labEntries } from '../data/lab';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const icons = { layers: Layers, shield: Shield, cpu: Cpu, monitor: Monitor, sparkles: Sparkles, layout: Layout };

export function ExploringSection() {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const entry = labEntries.find((item) => item.id === hovered);
  const Icon = entry ? icons[entry.iconName] : null;

  return (
    <section id="exploring" className="studio-section lab-section" aria-labelledby="lab-heading">
      <div className="section-container">
        <header className="lab-header">
          <div><span className="studio-mono studio-index">04 / EXPERIMENTS</span>
            <h2 id="lab-heading" className="studio-display">The Lab<span>.</span></h2>
          </div>
          <p>A working index of the ideas, tools and systems I’m exploring.</p>
        </header>
        <div className="lab-table">
          <div className="lab-columns studio-mono" aria-hidden="true"><span>Index</span><span>Experiment</span><span>Category</span><span>Status</span><span /></div>
          {labEntries.map((item, index) => (
            <div className="lab-entry" key={item.id}>
              <button
                type="button"
                className="lab-row"
                aria-expanded={selected === item.id}
                aria-controls={`lab-${item.id}`}
                onClick={() => setSelected((current) => current === item.id ? null : item.id)}
                onPointerMove={(event) => {
                  if (reduced || event.pointerType !== 'mouse' || !preview.current || window.innerWidth < 880) return;
                  if (hovered !== item.id) setHovered(item.id);
                  const x = Math.min(event.clientX + 25, window.innerWidth - 252);
                  const y = Math.min(event.clientY + 18, window.innerHeight - 185);
                  preview.current.style.transform = `translate3d(${x}px,${y}px,0)`;
                }}
                onPointerLeave={() => setHovered(null)}
              >
                <span className="studio-mono">{String(index + 1).padStart(2, '0')}</span>
                <strong>{item.title}</strong>
                <span className="studio-mono lab-category">{item.category}</span>
                <span className="studio-mono lab-status"><i />{item.status}</span>
                <ArrowUpRight size={18} />
              </button>
              <p className="lab-inline-preview" id={`lab-${item.id}`} hidden={selected !== item.id}>{item.subtitle}</p>
            </div>
          ))}
        </div>
        <div ref={preview} className="lab-floating-preview" data-visible={!!entry} aria-hidden="true">
          {entry && Icon && <><Icon size={25} strokeWidth={1.4} /><strong>{entry.category}</strong><span>{entry.subtitle}</span></>}
        </div>
      </div>
    </section>
  );
}
