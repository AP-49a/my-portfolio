import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { FadeIn } from '../components/animations/FadeIn';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import { useToast } from '../components/ui/toastContext';
import { personalInfo } from '../data/personal';

export function ContactSection() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!personalInfo.links.email) {
      showToast(
        'Email address not configured yet — add it in src/data/personal.ts.',
        'neutral'
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(personalInfo.links.email);
      setCopied(true);
      showToast(`Copied ${personalInfo.links.email} to clipboard`, 'accent');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.links.email}`;
    }
  };

  const handleUnconfiguredLink = (label: string, instruction: string) => {
    showToast(`${label} not configured yet — ${instruction}`, 'neutral');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[#303030] bg-[#0C0C0C] py-20 sm:py-32 lg:py-36"
    >
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A0A0A0]">
            08 / GET IN TOUCH
          </span>

          <h2
            id="contact-heading"
            className="mt-5 font-display font-black uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(3.1rem,9.5vw,8.75rem)] text-[#F5F5F5]"
          >
            LET&apos;S BUILD
            <br />
            SOMETHING<span className="text-[#D4FA52]">.</span>
          </h2>

          <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#A0A0A0]">
            Have an idea, an interesting project or an opportunity to collaborate?
            I&apos;d love to hear from you.
          </p>
        </FadeIn>

        <FadeIn delay={0.12} className="mt-12 flex flex-col gap-8">
          {/* Large Interactive Email Button */}
          <div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group flex w-full sm:inline-flex sm:w-auto max-w-full items-center gap-3.5 sm:gap-4 rounded-2xl border border-[#303030] bg-[#141414] px-4 py-4 text-left transition-all duration-200 hover:border-[#D4FA52] sm:px-8 sm:py-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D4FA52] text-[#111111]">
                {copied ? (
                  <Check className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Mail className="h-5 w-5" aria-hidden="true" />
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#A0A0A0]">
                  {personalInfo.links.email
                    ? copied
                      ? 'Copied to clipboard'
                      : 'Tap to copy email address'
                    : 'Direct Email'}
                </span>
                <span className="mt-1 block break-all font-display text-lg font-bold tracking-tight text-[#F5F5F5] group-hover:text-[#D4FA52] sm:text-3xl">
                  {personalInfo.links.email ?? 'Configure email in personal.ts'}
                </span>
              </span>

              {personalInfo.links.email && (
                <Copy
                  className="ml-1 sm:ml-2 h-4 w-4 shrink-0 text-[#777C83] transition-colors group-hover:text-[#D4FA52]"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>

          {/* Contact Method Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {personalInfo.links.email && (
              <a
                href={`mailto:${personalInfo.links.email}`}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#303030] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Mail Client</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href={personalInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#303030] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {personalInfo.links.linkedin ? (
              <a
                href={personalInfo.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#303030] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  handleUnconfiguredLink(
                    'LinkedIn URL',
                    'add it in src/data/personal.ts.'
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#303030]/70 px-5 py-2.5 text-sm font-medium text-[#777C83] transition-colors hover:border-[#303030] hover:text-[#A0A0A0]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </button>
            )}

            {personalInfo.links.resume ? (
              <a
                href={personalInfo.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#303030] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
              >
                <span>Résumé</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  handleUnconfiguredLink(
                    'Résumé PDF',
                    'place file in /public/resume/ and set link in src/data/personal.ts.'
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#303030]/70 px-5 py-2.5 text-sm font-medium text-[#777C83] transition-colors hover:border-[#303030] hover:text-[#A0A0A0]"
              >
                <span>Résumé</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
