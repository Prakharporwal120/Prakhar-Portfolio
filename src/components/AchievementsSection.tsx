import { motion, useReducedMotion } from 'framer-motion';
import { Award, Code, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

const TYPE_META: Record<
  AchievementItem['type'],
  { icon: typeof Award; badgeBg: string; gradient: string }
> = {
  Certification: {
    icon: Award,
    badgeBg: 'bg-[#EEEAFE] text-[#6D28D9]',
    gradient: 'from-[#EEEAFE]/60 via-white to-white',
  },
  Hackathon: {
    icon: Trophy,
    badgeBg: 'bg-[#E9F2FF] text-[#1D4ED8]',
    gradient: 'from-[#E9F2FF]/70 via-white to-white',
  },
  Leadership: {
    icon: Users,
    badgeBg: 'bg-[#F3F4F6] text-[#111318]',
    gradient: 'from-[#F3F4F6]/80 via-white to-white',
  },
};

export function AchievementsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#F5F4EF] to-[#FAF9F6] text-[#0B1020]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionReveal className="max-w-2xl mb-12 sm:mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#8B5CF6] font-semibold">
            07 · Credentials &amp; Hackathons
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
            Certifications &amp; Achievements.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#111318]/68 leading-relaxed">
            Verified technical certifications, student leadership credentials, and national hackathon
            participation.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const meta = TYPE_META[item.type] ?? {
              icon: Code,
              badgeBg: 'bg-[#F3F4F6] text-[#111318]',
              gradient: 'from-white to-white',
            };
            const Icon = meta.icon;

            return (
              <SectionReveal key={item.id} delay={idx * 0.05}>
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25 }}
                  className={`h-full rounded-3xl border border-[#111318]/8 bg-gradient-to-br ${meta.gradient} p-6 sm:p-7 shadow-sm hover:shadow-editorial hover:border-[#8B5CF6]/30 transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="h-10 w-10 rounded-2xl bg-white border border-black/8 shadow-sm flex items-center justify-center text-[#0B1020]">
                        <Icon className="w-5 h-5 text-[#8B5CF6]" />
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${meta.badgeBg}`}>
                        {item.type}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1020] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#3B82F6]">{item.issuer}</p>
                    <p className="mt-3 text-sm text-[#111318]/70 leading-relaxed">{item.detail}</p>
                  </div>

                  {item.date && (
                    <div className="mt-5 pt-4 border-t border-black/5">
                      <span className="text-xs font-mono text-[#111318]/55">{item.date}</span>
                    </div>
                  )}
                </motion.div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
