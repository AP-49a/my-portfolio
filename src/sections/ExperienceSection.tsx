import { FadeIn } from '../components/animations/FadeIn';
import { SectionHeading } from '../components/ui/SectionHeading';
import { experiences } from '../data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-16 sm:py-28 lg:py-32"
    >
      <div className="section-container">
        <FadeIn className="mb-10 sm:mb-14 md:mb-20">
          <div id="experience-heading">
            <SectionHeading
              title="BEYOND THE CLASSROOM."
              label="[05 — EXPERIENCE & LEADERSHIP]"
            />
          </div>
        </FadeIn>

        <div className="space-y-10 sm:space-y-14">
          {experiences.map((entry, index) => (
            <FadeIn key={entry.id} delay={index * 0.06}>
              <article className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start md:gap-8">
                {/* Period & Type */}
                <div className="flex flex-col gap-1 md:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    {entry.period}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg/45">
                    {entry.type}
                  </span>
                </div>

                {/* Organization & Role */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
                    {entry.organization}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-fg/60">
                    {entry.role}
                  </p>
                </div>

                {/* Description */}
                <div className="md:col-span-5">
                  <p className="text-sm sm:text-base leading-relaxed text-fg/65">
                    {entry.description}
                  </p>
                  {entry.note && (
                    <p className="mt-2.5 font-mono text-[11px] text-fg/45">
                      Note: {entry.note}
                    </p>
                  )}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
