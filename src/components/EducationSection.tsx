import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 bg-[#08080A] text-white border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
            06 · Education
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-[1.12]">
            Academic Foundation.
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, index) => (
            <SectionReveal key={edu.id} delay={index * 0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-[#121217] p-6 sm:p-8 shadow-xl hover:border-[#E51924]/40 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="h-10 w-10 rounded-2xl bg-[#E51924]/15 border border-[#E51924]/25 flex items-center justify-center text-[#EF232E]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-mono text-white/75">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#EF232E]">{edu.institution}</p>
                  <p className="mt-3 text-sm text-white/70 leading-relaxed">{edu.focus}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/8 flex items-center gap-1.5 text-xs text-white/60">
                  <MapPin className="w-3.5 h-3.5 text-[#EF232E]" />
                  <span>{edu.location}</span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
