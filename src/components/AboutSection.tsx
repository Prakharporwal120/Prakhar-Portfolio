import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Brain, Cpu, Eye, Layers, Sparkles, Workflow } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

const PILLARS = [
  {
    icon: Workflow,
    title: 'Agentic Pipelines',
    desc: 'State-driven LLM workflows combining classification, retrieval, and human-in-the-loop approval.',
  },
  {
    icon: Brain,
    title: 'Applied ML & NLP',
    desc: 'Supervised learning, feature engineering, TF-IDF ranking, and FTS5 retrieval grounded in real data.',
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    desc: 'Production-oriented visual modeling using OpenCV, YOLOv8, and domain-tuned preprocessing.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Delivery',
    desc: 'FastAPI, Node.js, React, Tailwind CSS, JWT/OAuth, and Dockerized deployment end to end.',
  },
];

interface AboutSectionProps {
  onOpenPage?: () => void;
}

export function AboutSection({ onOpenPage }: AboutSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#0B0B0E] text-white border-t border-white/8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[480px] rounded-full bg-[#E51924]/10 blur-[130px]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <SectionReveal>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>01 · About</span>
                </div>
                {onOpenPage && (
                  <button
                    type="button"
                    onClick={onOpenPage}
                    className="inline-flex items-center gap-1 text-xs font-mono text-white/60 hover:text-[#EF232E] transition-colors"
                  >
                    <span>Open About Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] text-white">
                Where machine intelligence meets disciplined engineering.
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.08} className="space-y-4 text-base sm:text-lg text-white/72 leading-relaxed">
              <p>
                I am pursuing a B.Tech in Artificial Intelligence, Machine Learning &amp; Deep Learning at
                Teerthanker Mahaveer University, focused on bridging research concepts with reliable software
                systems.
              </p>
              <p>
                My work spans supervised machine learning, computer vision for eyewear products, agentic LLM
                orchestration, retrieval-augmented generation, and responsive full-stack interfaces built with
                Python, FastAPI, React, and modern cloud tooling.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.14}>
              <div className="pt-2">
                <p className="text-xs font-mono uppercase tracking-wider text-white/45 mb-3">
                  Core Technical Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {ABOUT_HIGHLIGHTS.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/[0.05] border border-white/12 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white/90 hover:border-[#E51924]/50 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right Visual Composition */}
          <div className="lg:col-span-6">
            <div className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 420 420"
                className="pointer-events-none absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] opacity-25"
              >
                <motion.circle
                  cx="210"
                  cy="210"
                  r="165"
                  fill="none"
                  stroke="#E51924"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '210px', originY: '210px' }}
                />
                <circle cx="210" cy="210" r="110" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 6" />
              </svg>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PILLARS.map((pillar, index) => {
                  const Icon = pillar.icon;
                  return (
                    <SectionReveal key={pillar.title} delay={0.08 * index} y={20}>
                      <motion.div
                        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                        transition={{ duration: 0.25 }}
                        className="h-full rounded-3xl border border-white/10 bg-[#121217]/90 p-6 shadow-xl backdrop-blur-md hover:border-[#E51924]/40 transition-colors"
                      >
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E51924]/15 border border-[#E51924]/25 text-[#EF232E] mb-4">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-lg font-semibold text-white mb-2">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-white/68 leading-relaxed">{pillar.desc}</p>
                      </motion.div>
                    </SectionReveal>
                  );
                })}
              </div>

              <SectionReveal delay={0.28}>
                <div className="mt-4 rounded-2xl bg-[#141419] border border-white/10 text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 shadow-xl">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-[#EF232E]" />
                    <span className="text-xs sm:text-sm font-medium text-white/90">
                      End-to-End Mindset: Preprocessing → Modeling → API → Production UI
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#EF232E]">Python · TypeScript</span>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
