import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, Code, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

const TYPE_META: Record<AchievementItem['type'], { icon: typeof Award; badgeBg: string }> = {
  Certification: {
    icon: Award,
    badgeBg: 'bg-[#E51924]/15 border border-[#E51924]/30 text-[#FF858B]',
  },
  Hackathon: {
    icon: Trophy,
    badgeBg: 'bg-white/10 border border-white/15 text-white',
  },
  Leadership: {
    icon: Users,
    badgeBg: 'bg-white/[0.06] border border-white/12 text-white/85',
  },
  'Extra-Curricular': {
    icon: Trophy,
    badgeBg: 'bg-[#E51924]/15 border border-[#E51924]/30 text-[#FF858B]',
  },
};

interface AchievementsSectionProps {
  onOpenPage?: () => void;
}

export function AchievementsSection({ onOpenPage }: AchievementsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-28 bg-[#0B0B0E] text-white border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal className="max-w-2xl mb-12 sm:mb-14">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
              07 · Credentials &amp; Hackathons
            </span>
            {onOpenPage && (
              <button
                type="button"
                onClick={onOpenPage}
                className="inline-flex items-center gap-1 text-xs font-mono text-white/55 hover:text-[#EF232E] transition-colors"
              >
                <span>Open Achievements Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
            Certifications &amp; Achievements.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/68 leading-relaxed">
            Verified technical certifications, student leadership credentials, and national hackathon
            participation.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const meta = TYPE_META[item.type] ?? {
              icon: Code,
              badgeBg: 'bg-white/10 text-white',
            };
            const Icon = meta.icon;

            return (
              <SectionReveal key={item.id} delay={idx * 0.05}>
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-3xl border border-white/10 bg-[#121217] p-6 sm:p-7 shadow-xl hover:border-[#E51924]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="h-10 w-10 rounded-2xl bg-[#E51924]/15 border border-[#E51924]/25 flex items-center justify-center text-[#EF232E]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${meta.badgeBg}`}>
                        {item.type}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#EF232E]">{item.issuer}</p>
                    <p className="mt-3 text-sm text-white/70 leading-relaxed">{item.detail}</p>
                  </div>

                  {item.date && (
                    <div className="mt-5 pt-4 border-t border-white/8">
                      <span className="text-xs font-mono text-white/50">{item.date}</span>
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
