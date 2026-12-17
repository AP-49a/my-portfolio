import { FadeIn } from '../components/animations/FadeIn';
import { DesignGallery } from '../components/gallery/DesignGallery';
import { SectionHeading } from '../components/ui/SectionHeading';

export function DesignSection() {
  return (
    <section
      id="design"
      aria-labelledby="design-heading"
      className="relative py-16 sm:py-28 lg:py-32"
    >
      <div className="section-container">
        <FadeIn className="mb-8 sm:mb-12 md:mb-16">
          <div id="design-heading">
            <SectionHeading
              title="BEYOND CODE."
              label="[04 — DESIGN]"
              subtitle="Technology is only one part of what I create."
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <DesignGallery />
        </FadeIn>
      </div>
    </section>
  );
}
