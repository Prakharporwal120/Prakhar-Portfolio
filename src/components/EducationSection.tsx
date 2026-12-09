import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-28 bg-white text-[#0B1020]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionReveal className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#3B82F6] font-semibold">
            06 · Education
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-[1.12]">
            Academic Foundation.
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, index) => (
            <SectionReveal key={edu.id} delay={index * 0.08}>
              <div className="h-full rounded-3xl border border-[#111318]/8 bg-[#FAF9F6] p-6 sm:p-8 shadow-sm hover:shadow-editorial hover:border-[#3B82F6]/30 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="h-10 w-10 rounded-2xl bg-white border border-black/6 flex items-center justify-center text-[#3B82F6] shadow-sm">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="rounded-full bg-white border border-black/8 px-3 py-1 text-xs font-mono text-[#111318]/75">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B1020] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#8B5CF6]">{edu.institution}</p>
                  <p className="mt-3 text-sm text-[#111318]/72 leading-relaxed">{edu.focus}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-black/5 flex items-center gap-1.5 text-xs text-[#111318]/60">
                  <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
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
