import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-[#FAF9F6] text-[#0B1020]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionReveal className="max-w-2xl mb-14 sm:mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#8B5CF6] font-semibold">
            04 · Experience
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
            Practical AI, Computer Vision &amp; Frontend Delivery.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#111318]/68 leading-relaxed">
            Industry and research-aligned internships building ML models, production eyewear vision features,
            and responsive React interfaces.
          </p>
        </SectionReveal>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Spine */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-[#8B5CF6] via-[#3B82F6]/45 to-transparent"
          />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <SectionReveal key={exp.id} delay={idx * 0.08}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 sm:left-6 top-7 -translate-x-1/2 flex items-center justify-center"
                  >
                    <span className="h-4 w-4 rounded-full bg-white border-[3px] border-[#8B5CF6] shadow-sm" />
                  </div>

                  <article className="group rounded-3xl bg-white border border-[#111318]/8 p-6 sm:p-8 shadow-sm hover:shadow-editorial hover:border-[#8B5CF6]/30 transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1020]">
                            {exp.role}
                          </h3>
                          {exp.badge && (
                            <span className="rounded-full bg-[#EEEAFE] text-[#6D28D9] px-3 py-0.5 text-xs font-medium">
                              {exp.badge}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 text-sm sm:text-base font-medium text-[#3B82F6]">
                          <Briefcase className="w-4 h-4 shrink-0" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#111318]/70 shrink-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] border border-black/8 px-3 py-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F2FF]/70 text-[#1E40AF] px-3 py-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.mode}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-sm sm:text-base text-[#111318]/78 leading-relaxed">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-black/5 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#111318]/75"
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
