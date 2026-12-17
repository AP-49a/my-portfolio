import { FadeIn } from '../components/animations/FadeIn';
import { SectionHeading } from '../components/ui/SectionHeading';
import { experiences } from '../data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-[#303030]/70 bg-[#0C0C0C] py-16 sm:py-28 lg:py-32"
    >
      <div className="section-container">
        <FadeIn className="mb-10 sm:mb-14 md:mb-20">
          <div id="experience-heading">
            <SectionHeading
              title="BEYOND THE CLASSROOM."
              number="05 / EXPERIENCE & LEADERSHIP"
              variant="metallic"
            />
          </div>
        </FadeIn>

        <div className="border-t border-[#303030]">
          {experiences.map((entry, index) => (
            <FadeIn key={entry.id} delay={index * 0.06}>
              <article className="grid grid-cols-1 gap-4 border-b border-[#303030] py-8 sm:py-10 md:grid-cols-12 md:items-start md:gap-8">
                {/* Period & Type */}
                <div className="flex flex-col gap-1 md:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#D4FA52]">
                    {entry.period}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#777C83]">
                    {entry.type}
                  </span>
                </div>

                {/* Organization & Role */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
                    {entry.organization}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#A0A0A0]">
                    {entry.role}
                  </p>
                </div>

                {/* Description */}
                <div className="md:col-span-5">
                  <p className="text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                    {entry.description}
                  </p>
                  {entry.note && (
                    <p className="mt-2.5 font-mono text-[11px] text-[#777C83]">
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
