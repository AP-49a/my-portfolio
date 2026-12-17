import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { FadeIn } from '../components/animations/FadeIn';
import { SectionHeading } from '../components/ui/SectionHeading';
import { achievements, education } from '../data/achievements';

export function AchievementsSection() {
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="studio-section education-section relative"
    >
      <div className="section-container">
        <FadeIn className="mb-10 sm:mb-14 md:mb-20">
          <div id="achievements-heading">
            <SectionHeading
              title="The journey."
              label="06 / EDUCATION & ACHIEVEMENTS"
              headingClassName="studio-display"
            />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Education Block */}
          <FadeIn className="lg:col-span-5">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-accent">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-extrabold text-fg sm:text-3xl">
              {education.institution}
            </h3>

            <p className="mt-3 text-base font-medium text-fg/90">
              {education.degree}
            </p>

            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.12em] text-fg/55">
              {education.affiliation} · {education.location}
            </p>
          </FadeIn>

          {/* Achievements List */}
          <div className="lg:col-span-7">
            <div className="space-y-8 sm:space-y-10">
              {achievements.map((item, index) => (
                <FadeIn key={item.id} delay={index * 0.05}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="max-w-xl">
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg/55">
                        <Award
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item.category}</span>
                      </div>
                      <h4 className="mt-2 font-display text-lg font-bold text-fg sm:text-xl">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-fg/65">
                        {item.description}
                      </p>
                    </div>

                    {(item.certificateImage || item.verificationUrl) && (
                      <div className="flex shrink-0 items-center gap-2 pt-1">
                        {item.certificateImage && (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewImage({
                                src: item.certificateImage!,
                                title: item.title,
                              })
                            }
                            className="rounded-[4px] border border-fg/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-fg transition-colors hover:border-accent hover:text-accent"
                          >
                            Certificate
                          </button>
                        )}
                        {item.verificationUrl && (
                          <a
                            href={item.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-[4px] border border-fg/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-fg transition-colors hover:border-accent hover:text-accent"
                          >
                            <span>Verify</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Optional Certificate Preview Modal */}
      {previewImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewImage.title} certificate`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/95 p-6"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="max-w-3xl rounded-[6px] border border-fg/20 bg-bg p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewImage.src}
              alt={`${previewImage.title} certificate`}
              className="max-h-[75vh] w-auto rounded-[4px] object-contain"
            />
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-fg">
                {previewImage.title}
              </p>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="rounded-[4px] border border-fg/20 px-3 py-1 font-mono text-xs text-fg hover:border-accent hover:text-accent"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
