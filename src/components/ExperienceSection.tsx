import { ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

interface ExperienceSectionProps {
  onOpenPage?: () => void;
}

export function ExperienceSection({ onOpenPage }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-[#08080A] text-white border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal className="max-w-2xl mb-14 sm:mb-16">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
              04 · Experience
            </span>
            {onOpenPage && (
              <button
                type="button"
                onClick={onOpenPage}
                className="inline-flex items-center gap-1 text-xs font-mono text-white/55 hover:text-[#EF232E] transition-colors"
              >
                <span>Open Experience Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
            Practical AI, Computer Vision &amp; Frontend Delivery.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/68 leading-relaxed">
            Industry and research-aligned internships building ML models, production eyewear vision features,
            and responsive React interfaces.
          </p>
        </SectionReveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-[#E51924] via-[#E51924]/40 to-transparent"
          />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <SectionReveal key={exp.id} delay={idx * 0.08}>
                <div className="relative pl-12 sm:pl-16">
                  <div
                    aria-hidden="true"
                    className="absolute left-4 sm:left-6 top-7 -translate-x-1/2 flex items-center justify-center"
                  >
                    <span className="h-4 w-4 rounded-full bg-[#08080A] border-[3px] border-[#E51924] shadow-sm" />
                  </div>

                  <article className="group rounded-3xl bg-[#121217] border border-white/10 p-6 sm:p-8 shadow-xl hover:border-[#E51924]/40 transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                            {exp.role}
                          </h3>
                          {exp.badge && (
                            <span className="rounded-full bg-[#E51924]/15 border border-[#E51924]/30 text-[#FF6B73] px-3 py-0.5 text-xs font-medium">
                              {exp.badge}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 text-sm sm:text-base font-medium text-[#EF232E]">
                          <Briefcase className="w-4 h-4 shrink-0" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/75 shrink-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3 py-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#EF232E]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E51924]/12 border border-[#E51924]/25 text-[#FF858B] px-3 py-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.mode}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-sm sm:text-base text-white/78 leading-relaxed">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E51924] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-white/8 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-white/[0.06] border border-white/8 px-2.5 py-1 text-xs font-medium text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
