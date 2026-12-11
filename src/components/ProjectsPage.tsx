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
  crudapp: 'fullstack',
};

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Works (7)' },
  { key: 'agentic', label: 'Agentic AI & RAG' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'fullstack', label: 'Full Stack & IoT' },
  { key: 'eval', label: 'Evaluation & Concepts' },
];

const TICKER_ITEMS = [
  '~97% RESOLVEAI CLASSIFICATION',
  '89%+ E-WASTE ML ACCURACY',
  '~35% RAG LATENCY REDUCTION',
  '16 LIFELINK PYTEST SCENARIOS',
  '50 MENTORMESH BACKEND TESTS',
  '7 VERIFIED GITHUB REPOSITORIES',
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
    <div className="relative min-h-screen bg-[#0B0705] text-[#FAF7F5] overflow-hidden">
      {/* Burnt-Orange Studio Spotlight & Espresso-Black Atmospheric Glows (inspired by reference background, without photo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[1100px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.34),rgba(194,65,12,0.16)_45%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] -left-24 w-[480px] h-[480px] rounded-full bg-[#EA580C]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 w-[520px] h-[420px] rounded-full bg-[#F97316]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_88%)]"
      />

      {/* TOP HEADER WITH INTERACTIVE 3D BURNT-ORANGE ORB */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-10">
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-white/10">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F97316]/14 border border-[#F97316]/35 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#FB923C] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>05 · Engineering Showcase</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-[1.05] text-white">
                Selected Work That{' '}
                <span className="bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#FDBA74] bg-clip-text text-transparent">
                  Delivers Results.
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">
                Click on any project box below to open its dedicated pop-up architecture menu —
                complete with problem breakdown, system design, verified benchmarks, and direct
                GitHub links.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white px-5 py-2.5 text-sm font-semibold transition-colors shadow-[0_10px_28px_-8px_rgba(249,115,22,0.75)]"
                >
                  <Github className="w-4 h-4" />
                  <span>github.com/Prakharporwal120</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/12 px-4 py-2.5 text-xs font-mono text-white/85">
                  <Layers className="w-3.5 h-3.5 text-[#FB923C]" />
                  <span>7 Verified Repositories · Click Any Box for Details</span>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Polyhedron Stage */}
            <div className="lg:col-span-4 relative h-[230px] sm:h-[260px] rounded-[2rem] bg-[#16100C]/80 backdrop-blur-xl border border-orange-500/25 shadow-[0_24px_60px_-20px_rgba(249,115,22,0.3)] overflow-hidden">
              {shouldReduceMotion ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-[#F97316] to-[#9A3412] rotate-12 shadow-2xl" />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-orange-500/20 animate-pulse" />
                    </div>
                  }
                >
                  <Projects3DOrb />
                </Suspense>
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/65 border border-orange-400/25 px-3 py-1 text-[10px] font-mono text-orange-200 backdrop-blur-md whitespace-nowrap">
                Interactive 3D Core · Move Pointer
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>

      {/* VERIFIED HIGHLIGHTS TICKER BAR (matching reference strip aesthetic) */}
      <div className="relative z-10 border-y border-white/10 bg-[#140E0B]/90 py-3.5 overflow-hidden">
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={
            shouldReduceMotion ? undefined : { duration: 28, repeat: Infinity, ease: 'linear' }
          }
          className="flex w-max shrink-0 items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1].map((track) => (
            <div key={track} className="flex items-center gap-8 pr-8 shrink-0">
              {TICKER_ITEMS.map((item) => (
                <span
                  key={`${track}-${item}`}
                  className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono tracking-wider text-white/85"
                >
                  <span>{item}</span>
                  <span className="text-[#F97316]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* FILTER TABS & CLICKABLE 3D PROJECT CARDS */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-24">
        <SectionReveal delay={0.05} className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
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
                      className="absolute inset-0 rounded-full bg-[#F97316] shadow-[0_6px_20px_-4px_rgba(249,115,22,0.75)]"
                    />
                  )}
                  {!isActive && (
                    <span className="absolute inset-0 rounded-full bg-white/[0.05] border border-white/10" />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-[#FB923C]">
            Tip: Click any project card to open pop-up menu
          </span>
        </SectionReveal>

        {/* FLAGSHIP 3D PROJECT SPREAD (ResolveAI) */}
        {flagship && (
          <SectionReveal delay={0.08} className="mt-8">
            <Depth3DCard
              maxTilt={3.5}
              glowColor="rgba(249, 115, 22, 0.26)"
              className="rounded-[2.2rem]"
            >
              <article
                onClick={() => setSelectedProject(flagship)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(flagship);
                  }
                }}
                className="group cursor-pointer relative rounded-[2.2rem] border border-orange-500/25 bg-gradient-to-br from-[#19110D] via-[#130D0A] to-[#0D0907] p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.85)] hover:border-[#F97316]/60 transition-colors overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#F97316]/16 blur-[120px]"
                />

                <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div
                    className="lg:col-span-6 space-y-5"
                    style={{ transform: 'translateZ(16px)' }}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#F97316] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                        Flagship Project
                      </span>
                      <span className="text-xs font-mono text-[#FDBA74]">{flagship.category}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight group-hover:text-[#FB923C] transition-colors">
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
                            className="rounded-2xl bg-white/[0.05] border border-orange-500/20 p-3 backdrop-blur-md"
                          >
                            <p className="font-display text-lg sm:text-xl font-bold text-[#FB923C]">
                              {metric.value}
                            </p>
                            <p className="text-[11px] text-white/60 leading-tight mt-0.5">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="space-y-2 text-xs sm:text-sm text-white/82">
                      {flagship.highlights.slice(0, 4).map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F97316] shrink-0" />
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
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F97316] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#EA580C] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(flagship);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 text-white px-5 py-2.5 text-sm font-medium hover:bg-white/18 transition-colors"
                      >
                        <Expand className="w-4 h-4 text-[#FB923C]" />
                        <span>Open Pop-Up Details</span>
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <ProjectVisual type={flagship.visualType} interactive />
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-xs text-white/75 flex flex-wrap items-center justify-between gap-3">
                      <span>Dual Role-Guarded Portals: Customer Portal &amp; Agent Command Center</span>
                      <span className="font-mono text-[#FDBA74]">JWT · Google OAuth · 4s Poll</span>
                    </div>
                  </div>
                </div>
              </article>
            </Depth3DCard>
          </SectionReveal>
        )}

        {/* ALL OTHER PROJECT BOXES — CLICK ENTIRE CARD FOR DETAILED POP-UP */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          {restProjects.map((project, idx) => {
            const spanClass =
              project.id === 'resqpulse'
                ? 'lg:col-span-7'
                : project.id === 'ewaste' ||
                  (project.id === 'crudapp' && activeFilter === 'fullstack')
                ? 'lg:col-span-5'
                : 'lg:col-span-6';

            return (
              <SectionReveal key={project.id} delay={idx * 0.06} className={spanClass}>
                <Depth3DCard
                  maxTilt={5.5}
                  glowColor="rgba(249, 115, 22, 0.24)"
                  className="h-full rounded-[2rem]"
                >
                  <article
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="group cursor-pointer relative z-20 h-full rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#17100C] to-[#0F0A08] p-6 sm:p-7 shadow-[0_24px_55px_-22px_rgba(0,0,0,0.82)] hover:border-[#F97316]/55 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#FB923C] font-semibold">
                          {project.category}
                        </span>
                        {project.metrics && project.metrics[0] && (
                          <span className="rounded-full bg-[#F97316]/15 border border-[#F97316]/30 text-[#FDBA74] px-3 py-0.5 text-[11px] font-mono">
                            {project.metrics[0].value}
                          </span>
                        )}
                      </div>

                      <ProjectVisual type={project.visualType} interactive />

                      <div style={{ transform: 'translateZ(14px)' }}>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FB923C] transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-white/72 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <ul className="space-y-1.5 text-xs sm:text-[13px] text-white/78">
                        {project.highlights.slice(0, 3).map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F97316] shrink-0" />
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
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 rounded-full bg-white text-[#0B0705] hover:bg-[#F97316] hover:text-white px-4 py-2 text-xs font-semibold transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub Repo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] group-hover:bg-[#F97316] border border-white/12 group-hover:border-[#F97316] px-4 py-2 text-xs font-medium text-white transition-colors">
                          <Expand className="w-3.5 h-3.5" />
                          <span>Open Details</span>
                        </span>
                      </div>
                    </div>
                  </article>
                </Depth3DCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
}
