import { Cpu, Layers, Layout, Monitor, Shield, Sparkles } from 'lucide-react';
import { FadeIn } from '../components/animations/FadeIn';
import { SectionHeading } from '../components/ui/SectionHeading';
import { personalInfo } from '../data/personal';
import { exploringItems } from '../data/skills';
import type { ExploringItem } from '../types';

function renderTopicIcon(name: ExploringItem['iconName']) {
  const props = {
    className:
      'h-5 w-5 text-[#A0A0A0] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#D4FA52]',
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
      className="relative border-t border-[#303030]/70 bg-[#0C0C0C] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <div id="exploring-heading">
              <SectionHeading
                title="ALWAYS BUILDING."
                number="07 / LAB & INTERESTS"
                variant="metallic"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#171717] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4FA52]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4FA52]" aria-hidden="true" />
              <span>{personalInfo.exploringStatusLabel}</span>
            </div>
          </FadeIn>
        </div>

        <div className="mt-12 grid grid-cols-1 border-l border-t border-[#303030] sm:grid-cols-2 lg:grid-cols-3">
          {exploringItems.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.05}>
              <div className="group flex h-full flex-col justify-between border-b border-r border-[#303030] bg-[#0C0C0C] p-6 sm:p-7 transition-colors duration-200 hover:bg-[#141414]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#777C83]">
                    0{idx + 1}
                  </span>
                  {renderTopicIcon(item.iconName)}
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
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
