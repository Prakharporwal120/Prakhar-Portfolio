import { Suspense, lazy, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Expand, Github, Layers, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem, PROFILE } from '../data/portfolioData';
import { Depth3DCard } from './Depth3DCard';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { SectionReveal } from './SectionReveal';

const Projects3DOrb = lazy(() => import('./Projects3DOrb'));

type FilterKey = 'all' | 'agentic' | 'ml' | 'fullstack' | 'eval';

const PROJECT_GROUPS: Record<string, FilterKey> = {
  resolveai: 'agentic',
  ewaste: 'ml',
  resqpulse: 'fullstack',
  mentormesh: 'agentic',
  ticketenv: 'eval',
  khojmitra: 'eval',
};

const CARD_GLOW: Record<string, string> = {
  resolveai: 'rgba(239, 35, 46, 0.24)',
  ewaste: 'rgba(52, 211, 153, 0.22)',
  resqpulse: 'rgba(56, 189, 248, 0.24)',
  mentormesh: 'rgba(167, 139, 250, 0.24)',
  ticketenv: 'rgba(56, 189, 248, 0.2)',
  khojmitra: 'rgba(245, 158, 11, 0.22)',
};

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Works (6)' },
  { key: 'agentic', label: 'Agentic AI & RAG' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'fullstack', label: 'Full Stack & IoT' },
  { key: 'eval', label: 'Evaluation & Concepts' },
];

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => PROJECT_GROUPS[p.id] === activeFilter);
  }, [activeFilter]);

  const flagship = filteredProjects.find((p) => p.flagship);
  const restProjects = filteredProjects.filter((p) => !p.flagship);

  return (
    <div className="relative min-h-screen bg-[#07080D] text-white overflow-hidden">
      {/* Studio Volumetric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[620px] h-[520px] rounded-full bg-[#8B5CF6]/14 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[520px] h-[500px] rounded-full bg-[#E51924]/12 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[520px] h-[440px] rounded-full bg-[#38BDF8]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_88%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-24">
        {/* TOP HEADER WITH INTERACTIVE 3D ARCHITECTURE ORB */}
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-white/10">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/12 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>05 · Engineering Showcase</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-[1.05]">
                Production AI Systems &amp;{' '}
                <span className="bg-gradient-to-r from-[#EF232E] via-[#A78BFA] to-[#38BDF8] bg-clip-text text-transparent">
                  Full-Stack Builds.
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-white/72 leading-relaxed">
                Every project card below features interactive 3D depth and verified engineering
                details directly from my GitHub repositories — click any card to inspect full
                architecture flows, metrics, and code.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#07080D] hover:bg-[#E51924] hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>github.com/Prakharporwal120</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/12 px-4 py-2.5 text-xs font-mono text-white/80">
                  <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>6 Verified Repositories · 100% Real Benchmarks</span>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Polyhedron Stage */}
            <div className="lg:col-span-4 relative h-[230px] sm:h-[260px] rounded-[2rem] bg-[#101018]/80 backdrop-blur-xl border border-white/12 shadow-[0_24px_60px_-20px_rgba(139,92,246,0.3)] overflow-hidden">
              {shouldReduceMotion ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-[#8B5CF6] to-[#E51924] rotate-12 shadow-2xl" />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white/10 animate-pulse" />
                    </div>
                  }
                >
                  <Projects3DOrb />
                </Suspense>
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 border border-white/15 px-3 py-1 text-[10px] font-mono text-white/75 backdrop-blur-md whitespace-nowrap">
                Interactive 3D Core · Move Pointer
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* FILTER TABS */}
        <SectionReveal delay={0.05} className="mt-8 flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E51924] shadow-[0_6px_20px_-4px_rgba(229,25,36,0.7)]"
                  />
                )}
                {!isActive && (
                  <span className="absolute inset-0 rounded-full bg-white/[0.05] border border-white/10" />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </SectionReveal>

        {/* FLAGSHIP 3D PROJECT SPREAD (ResolveAI) */}
        {flagship && (
          <SectionReveal delay={0.08} className="mt-10">
            <Depth3DCard
              maxTilt={3.5}
              glowColor={CARD_GLOW[flagship.id]}
              className="rounded-[2.2rem]"
            >
              <article className="relative rounded-[2.2rem] border border-white/14 bg-gradient-to-br from-[#14141E] via-[#101017] to-[#0B0C12] p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.85)] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#E51924]/16 blur-[120px]"
                />

                <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-6 space-y-5" style={{ transform: 'translateZ(16px)' }}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#E51924] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                        Flagship Project
                      </span>
                      <span className="text-xs font-mono text-[#FF858B]">{flagship.category}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                      {flagship.title}
                    </h2>

                    <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                      {flagship.description}
                    </p>

                    {flagship.metrics && (
                      <div
                        className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1"
                        style={{ transform: 'translateZ(20px)' }}
                      >
                        {flagship.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-2xl bg-white/[0.05] border border-white/12 p-3 backdrop-blur-md"
                          >
                            <p className="font-display text-lg sm:text-xl font-bold text-[#EF232E]">
                              {metric.value}
                            </p>
                            <p className="text-[11px] text-white/60 leading-tight mt-0.5">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                      {flagship.highlights.slice(0, 4).map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#EF232E] shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {flagship.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/[0.07] border border-white/12 px-3 py-1 text-xs font-medium text-white/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#E51924] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#ff2632] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(flagship)}
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 text-white px-5 py-2.5 text-sm font-medium hover:bg-white/18 transition-colors"
                      >
                        <Expand className="w-4 h-4 text-[#EF232E]" />
                        <span>Inspect Full Architecture</span>
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <ProjectVisual type={flagship.visualType} interactive />
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-xs text-white/75 flex flex-wrap items-center justify-between gap-3">
                      <span>Dual Role-Guarded Portals: Customer Portal &amp; Agent Command Center</span>
                      <span className="font-mono text-[#FF858B]">JWT · Google OAuth · 4s Poll</span>
                    </div>
                  </div>
                </div>
              </article>
            </Depth3DCard>
          </SectionReveal>
        )}

        {/* REMAINING PROJECTS — ALL WITH 3D TILT + SPECULAR GLOW + Z-DEPTH VISUALS */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          {restProjects.map((project, idx) => {
            const spanClass =
              project.id === 'resqpulse'
                ? 'lg:col-span-7'
                : project.id === 'ewaste'
                ? 'lg:col-span-5'
                : 'lg:col-span-4';

            return (
              <SectionReveal key={project.id} delay={idx * 0.06} className={spanClass}>
                <Depth3DCard
                  maxTilt={5.5}
                  glowColor={CARD_GLOW[project.id] ?? 'rgba(139, 92, 246, 0.22)'}
                  className="h-full rounded-[2rem]"
                >
                  <article className="relative z-20 h-full rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#13141D] to-[#0D0E14] p-6 sm:p-7 shadow-[0_24px_55px_-22px_rgba(0,0,0,0.8)] hover:border-white/25 transition-colors flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] font-semibold">
                          {project.category}
                        </span>
                        {project.metrics && project.metrics[0] && (
                          <span className="rounded-full bg-white/[0.08] border border-white/12 text-white px-3 py-0.5 text-[11px] font-mono">
                            {project.metrics[0].value}
                          </span>
                        )}
                      </div>

                      <ProjectVisual type={project.visualType} interactive />

                      <div style={{ transform: 'translateZ(14px)' }}>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-white/72 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <ul className="space-y-1.5 text-xs sm:text-[13px] text-white/78">
                        {project.highlights.slice(0, 3).map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="mt-6 pt-4 border-t border-white/10 space-y-4"
                      style={{ transform: 'translateZ(12px)' }}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-white text-[#07080D] hover:bg-[#38BDF8] px-4 py-2 text-xs font-semibold transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub Repo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/16 border border-white/12 px-4 py-2 text-xs font-medium text-white transition-colors"
                        >
                          <Expand className="w-3.5 h-3.5 text-[#A78BFA]" />
                          <span>Inspect 3D Details</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </Depth3DCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
