import { useState } from 'react';
import { ArrowUpRight, Expand, Github, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem, PROFILE } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { SectionReveal } from './SectionReveal';
import { TiltCard } from './TiltCard';

interface ProjectsSectionProps {
  onOpenPage?: () => void;
}

export function ProjectsSection({ onOpenPage }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const flagship = PROJECTS.find((p) => p.flagship)!;
  const featuredSecondary = PROJECTS.filter((p) => p.featured && !p.flagship);
  const supporting = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-[#0B0B0E] text-white border-t border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <SectionReveal className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>05 · Selected Works</span>
              </span>
              {onOpenPage && (
                <button
                  type="button"
                  onClick={onOpenPage}
                  className="inline-flex items-center gap-1 text-xs font-mono text-white/55 hover:text-[#EF232E] transition-colors"
                >
                  <span>Open Projects Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
              Real-World AI Systems &amp; Full-Stack Products.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/68 leading-relaxed">
              Every project below is built, documented, and hosted on GitHub — featuring agentic LLM
              orchestration, supervised ML pipelines, and connectivity-aware full-stack architectures.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#08080A] px-5 py-3 text-sm font-semibold hover:bg-[#E51924] hover:text-white transition-colors shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span>All Repositories on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </SectionReveal>
        </div>

        {/* FLAGSHIP PROJECT 1 */}
        <SectionReveal className="mb-8">
          <TiltCard maxTilt={2.5}>
            <article className="relative rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#14141A] via-[#101014] to-[#0A0A0D] p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden hover:border-[#E51924]/45 transition-colors">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#E51924]/16 blur-[120px]"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#E51924] px-3.5 py-1 text-xs font-semibold text-white">
                      Flagship Project
                    </span>
                    <span className="text-xs font-mono text-[#FF858B]">{flagship.category}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                    {flagship.title}
                  </h3>

                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    {flagship.description}
                  </p>

                  {flagship.metrics && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      {flagship.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-2xl bg-white/[0.05] border border-white/10 p-3"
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
                    {flagship.highlights.slice(0, 3).map((hl) => (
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
                      <span>Inspect Architecture</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <ProjectVisual type={flagship.visualType} />
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-xs text-white/75 flex flex-wrap items-center justify-between gap-3">
                    <span>Dual Role-Guarded Portals: Customer Portal &amp; Agent Command Center</span>
                    <span className="font-mono text-[#FF858B]">JWT · Google OAuth · 4s Poll</span>
                  </div>
                </div>
              </div>
            </article>
          </TiltCard>
        </SectionReveal>

        {/* FEATURED SECONDARY ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-8">
          {featuredSecondary.map((project, idx) => (
            <SectionReveal
              key={project.id}
              delay={idx * 0.08}
              className={idx === 0 ? 'lg:col-span-5' : 'lg:col-span-7'}
            >
              <TiltCard maxTilt={4} className="h-full">
                <article className="h-full rounded-[2rem] border border-white/10 bg-[#121217] p-6 sm:p-8 shadow-xl hover:border-[#E51924]/40 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#EF232E] font-semibold">
                        {project.category}
                      </span>
                      {project.metrics && project.metrics[0] && (
                        <span className="rounded-full bg-[#E51924]/15 border border-[#E51924]/30 text-[#FF858B] px-3 py-1 text-xs font-mono font-medium">
                          {project.metrics[0].value} · {project.metrics[0].label}
                        </span>
                      )}
                    </div>

                    <ProjectVisual type={project.visualType} />

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-white/72 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                      {project.highlights.slice(0, 3).map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#EF232E] shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-medium text-white/85"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white text-[#08080A] px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-[#E51924] hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] border border-white/12 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#EF232E]/50 transition-colors"
                      >
                        <Expand className="w-3.5 h-3.5 text-[#EF232E]" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </SectionReveal>
          ))}
        </div>

        {/* SUPPORTING PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {supporting.map((project, idx) => (
            <SectionReveal key={project.id} delay={idx * 0.06}>
              <TiltCard maxTilt={4} className="h-full">
                <article className="h-full rounded-3xl border border-white/10 bg-[#121217] p-6 shadow-xl hover:border-[#E51924]/40 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#EF232E] font-semibold">
                      {project.category}
                    </span>

                    <ProjectVisual type={project.visualType} />

                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-white/70 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1 text-[11px] font-medium text-white/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#EF232E] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>Repository</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-medium text-[#EF232E] hover:underline"
                      >
                        Inspect →
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </SectionReveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
