import { Cpu, Layers, Layout, Monitor, Shield, Sparkles } from 'lucide-react';
import { FadeIn } from '../components/animations/FadeIn';
import { SectionHeading } from '../components/ui/SectionHeading';
import { personalInfo } from '../data/personal';
import { exploringItems } from '../data/skills';
import type { ExploringItem } from '../types';

function renderTopicIcon(name: ExploringItem['iconName']) {
  const props = {
    className:
      'h-5 w-5 text-fg/55 transition-transform duration-300 group-hover:scale-110 group-hover:text-accent',
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'layers':
      return <Layers {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'monitor':
      return <Monitor {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'layout':
      return <Layout {...props} />;
  }
}

export function ExploringSection() {
  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="relative py-16 sm:py-28"
    >
      <div className="section-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <div id="exploring-heading">
              <SectionHeading
                title="ALWAYS BUILDING."
                label="[07 — LAB & INTERESTS]"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="inline-flex items-center gap-2 rounded-[4px] border border-accent/40 bg-accent/[0.08] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              <span>{personalInfo.exploringStatusLabel}</span>
            </div>
          </FadeIn>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {exploringItems.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.05}>
              <div className="group flex h-full flex-col justify-between rounded-lg bg-fg/[0.025] p-6 transition-colors duration-200 hover:bg-fg/[0.05] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-fg/45">
                    [0{idx + 1}]
                  </span>
                  {renderTopicIcon(item.iconName)}
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold tracking-tight text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/65">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
