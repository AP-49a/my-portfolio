import { FadeIn } from '../components/animations/FadeIn';
import { SectionHeading } from '../components/ui/SectionHeading';
import { capabilities } from '../data/skills';

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative py-16 sm:py-28 lg:py-32"
    >
      <div className="section-container">
        <FadeIn className="mb-10 sm:mb-14 md:mb-20">
          <div id="capabilities-heading">
            <SectionHeading
              title="WHAT I DO."
              label="[03 — CAPABILITIES]"
            />
          </div>
        </FadeIn>

        <div className="space-y-12 sm:space-y-16">
          {capabilities.map((cap, index) => (
            <FadeIn key={cap.number} delay={index * 0.06}>
              <div className="group grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start md:gap-8">
                {/* Oversized Number */}
                <div className="md:col-span-2">
                  <span className="font-display text-4xl font-black tracking-[-0.04em] text-accent-ink/80 transition-colors group-hover:text-accent-ink sm:text-5xl">
                    {cap.number}
                  </span>
                </div>

                {/* Title */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-fg sm:text-3xl">
                    {cap.title}
                  </h3>
                </div>

                {/* Description & Technology Labels */}
                <div className="md:col-span-6">
                  <p className="text-base leading-relaxed text-fg/65 sm:text-[17px]">
                    {cap.description}
                  </p>

                  {cap.technologies && cap.technologies.length > 0 && (
                    <div className="mt-5">
                      {cap.toolsLabel && (
                        <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg/45">
                          {cap.toolsLabel}:
                        </span>
                      )}
                      <ul
                        aria-label={`${cap.title} technologies`}
                        className="mt-2 flex flex-wrap gap-2"
                      >
                        {cap.technologies.map((item) => (
                          <li
                            key={item}
                            className="rounded-[3px] border border-fg/15 bg-fg/[0.025] px-3 py-1 font-mono text-xs text-fg/85"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
