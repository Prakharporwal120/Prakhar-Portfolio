import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

const CATEGORY_ICONS: Record<string, typeof Brain> = {
  'ai-ml': Brain,
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const shouldReduceMotion = useReducedMotion();

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-white text-[#0B1020]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <SectionReveal className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#3B82F6] font-semibold">
              03 · Technical Capabilities
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
              Tools &amp; Technologies I Build With.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#111318]/68 leading-relaxed">
              Organized across modeling, inference, APIs, persistence, and responsive user interfaces.
            </p>
          </SectionReveal>

          {/* Interactive Category Filter */}
          <SectionReveal delay={0.08}>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === 'all'
                    ? 'bg-[#0B1020] text-white shadow-sm'
                    : 'bg-[#F3F4F6] text-[#111318]/70 hover:bg-[#EEEAFE] hover:text-[#0B1020]'
                }`}
              >
                All Domains
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#8B5CF6] text-white shadow-sm'
                      : 'bg-[#F3F4F6] text-[#111318]/70 hover:bg-[#EEEAFE] hover:text-[#0B1020]'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const isAI = category.id === 'ai-ml';
            return (
              <SectionReveal
                key={category.id}
                delay={index * 0.05}
                className={isAI && activeCategory === 'all' ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-3xl border border-[#111318]/8 bg-[#F9FAFB] p-6 sm:p-7 shadow-sm hover:shadow-editorial hover:border-[#8B5CF6]/25 transition-all duration-300 relative overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${category.accent} blur-2xl`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-2xl bg-white border border-black/6 shadow-sm flex items-center justify-center text-[#8B5CF6]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-semibold text-[#0B1020]">
                            {category.title}
                          </h3>
                          <p className="text-xs text-[#111318]/60">{category.subtitle}</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#111318]/45">
                        {category.items.length} skills
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-xl bg-white border border-[#111318]/8 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#111318]/85 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#8B5CF6]/45 hover:text-[#0B1020] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
