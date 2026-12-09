import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpDown,
  Briefcase,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolioData';
import { PageId } from './Navbar';
import { SectionReveal } from './SectionReveal';

interface ExperienceEnrichment {
  track: 'AI / ML' | 'Frontend';
  headlineMetric: string;
  headlineLabel: string;
  workflowSteps: string[];
  environmentNote: string;
  relatedProjectLabel?: string;
}

const EXPERIENCE_DETAILS: Record<string, ExperienceEnrichment> = {
  'ready-wealth': {
    track: 'Frontend',
    headlineMetric: 'React + Tailwind',
    headlineLabel: 'Component Architecture',
    workflowSteps: [
      'Design Requirements',
      'Modular React Components',
      'Tailwind CSS Styling',
      'Responsive UI Delivery',
    ],
    environmentNote: 'Collaborated in a hybrid engineering workflow turning design specs into clean interfaces.',
  },
  linexvision: {
    track: 'AI / ML',
    headlineMetric: 'Computer Vision',
    headlineLabel: 'Production Eyewear AI',
    workflowSteps: [
      'Data Cleaning & Prep',
      'Feature Engineering',
      'CV Model Optimization',
      'Eyewear Product Integration',
    ],
    environmentNote: 'Govt. funded startup environment shipping real-world ML features into smart eyewear.',
  },
  edunet: {
    track: 'AI / ML',
    headlineMetric: '89%+ Accuracy',
    headlineLabel: 'AICTE Sustainability Model',
    workflowSteps: [
      'Dataset Ingestion',
      'Feature Engineering',
      'scikit-learn Classification',
      'AICTE Guideline Adoption',
    ],
    environmentNote: 'Remote AICTE-collaborative program focused on applied ML and environmental sustainability.',
    relatedProjectLabel: 'Inspect E-Waste Classification Project',
  },
};

function SubtleConstellationBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    const pointer = { x: -9999, y: -9999 };

    const count = width < 768 ? 22 : 42;
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.4 + Math.random() * 1.4,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        // Node dot
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.24)';
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.12 * (1 - dist / 135)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Subtle cursor link
        const pdx = a.x - pointer.x;
        const pdy = a.y - pointer.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 160) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(124, 58, 237, ${0.22 * (1 - pdist / 160)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-0 opacity-85"
    />
  );
}

interface ExperiencePageProps {
  onNavigate: (page: PageId) => void;
}

export function ExperiencePage({ onNavigate }: ExperiencePageProps) {
  const [filterTrack, setFilterTrack] = useState<'All' | 'AI / ML' | 'Frontend'>('All');
  const [chronological, setChronological] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('linexvision');
  const shouldReduceMotion = useReducedMotion();

  const orderedExperiences = chronological ? [...EXPERIENCES].reverse() : EXPERIENCES;
  const visibleExperiences = orderedExperiences.filter((exp) => {
    if (filterTrack === 'All') return true;
    return EXPERIENCE_DETAILS[exp.id]?.track === filterTrack;
  });

  return (
    <div className="relative min-h-screen bg-[#FAF8F3] text-[#0B1224] overflow-hidden">
      {/* Subtle Ambient Kinetic Constellation Canvas */}
      <SubtleConstellationBg />

      {/* Soft Indigo & Cobalt Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-[540px] h-[540px] rounded-full bg-[#DBEAFE]/70 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -left-24 w-[480px] h-[480px] rounded-full bg-[#EDE9FE]/70 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
        {/* Editorial Header */}
        <SectionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0B1224]/10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#2563EB]/20 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.16em] text-[#2563EB] font-semibold shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>04 · Experience Dossier</span>
              </div>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0B1224] leading-[1.06]">
                Engineering Impact Across{' '}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                  AI, Vision &amp; UI.
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#0B1224]/72 leading-relaxed">
                From computer vision optimization in a government-funded eyewear startup to
                AICTE-adopted sustainability modeling and component-driven React interfaces.
              </p>
            </div>

            {/* Verified Career Snapshot Box */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
              <div className="rounded-2xl bg-white/90 border border-[#0B1224]/10 px-4 py-3.5 shadow-sm">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#2563EB]">03</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#0B1224]/60 mt-0.5">
                  Internships
                </p>
              </div>
              <div className="rounded-2xl bg-white/90 border border-[#0B1224]/10 px-4 py-3.5 shadow-sm">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#7C3AED]">89%+</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#0B1224]/60 mt-0.5">
                  ML Accuracy
                </p>
              </div>
              <div className="rounded-2xl bg-[#0B1224] text-white px-4 py-3.5 shadow-sm">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#93C5FD]">2025–26</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/65 mt-0.5">
                  Timeline
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Controls Bar: Track Filter + Order Toggle */}
        <SectionReveal delay={0.06} className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'AI / ML', 'Frontend'] as const).map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setFilterTrack(track)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                  filterTrack === track
                    ? 'bg-[#0B1224] text-white border-[#0B1224] shadow-sm'
                    : 'bg-white/90 text-[#0B1224]/75 border-[#0B1224]/12 hover:border-[#2563EB]/45'
                }`}
              >
                {track === 'All' ? 'All Roles (3)' : `${track} Track`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setChronological((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#0B1224]/12 hover:border-[#2563EB]/45 px-4 py-2 text-xs sm:text-sm font-medium text-[#0B1224] shadow-sm transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{chronological ? 'Order: Earliest → Latest' : 'Order: Latest → Earliest'}</span>
          </button>
        </SectionReveal>

        {/* Interactive Career Rail + Detailed Experience Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Left Career Rail (Desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#0B1224]/10 p-5 sm:p-6 shadow-editorial">
              <p className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-4">
                Career Milestone Rail
              </p>

              <div className="space-y-3">
                {visibleExperiences.map((exp) => {
                  const detail = EXPERIENCE_DETAILS[exp.id];
                  const isSelected = selectedId === exp.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(exp.id);
                        const el = document.getElementById(`exp-card-${exp.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className={`w-full text-left rounded-2xl border p-4 transition-all ${
                        isSelected
                          ? 'bg-[#0B1224] text-white border-[#0B1224] shadow-lg'
                          : 'bg-[#FAF8F3]/80 text-[#0B1224] border-[#0B1224]/10 hover:border-[#2563EB]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span className={isSelected ? 'text-[#93C5FD]' : 'text-[#2563EB]'}>
                          {exp.period}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] ${
                            isSelected ? 'bg-white/15 text-white' : 'bg-white text-[#0B1224]/70'
                          }`}
                        >
                          {detail?.track}
                        </span>
                      </div>
                      <p className="mt-1.5 font-display text-sm sm:text-base font-bold">
                        {exp.role}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isSelected ? 'text-white/70' : 'text-[#0B1224]/65'
                        }`}
                      >
                        {exp.company}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-[#0B1224]/10 flex items-center justify-between gap-3">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Download Full Resume PDF →
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="text-xs font-semibold text-[#7C3AED] hover:underline"
                >
                  See Projects →
                </button>
              </div>
            </div>
          </aside>

          {/* Right Detailed Experience Dossier Cards */}
          <div className="lg:col-span-8 space-y-6">
            {visibleExperiences.map((exp, idx) => {
              const detail = EXPERIENCE_DETAILS[exp.id];
              const isSelected = selectedId === exp.id;
              return (
                <SectionReveal key={exp.id} delay={idx * 0.06}>
                  <motion.article
                    id={`exp-card-${exp.id}`}
                    onMouseEnter={() => setSelectedId(exp.id)}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.25 }}
                    className={`rounded-[2rem] border bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-editorial transition-all duration-300 ${
                      isSelected
                        ? 'border-[#2563EB]/45 ring-1 ring-[#2563EB]/20'
                        : 'border-[#0B1224]/10 hover:border-[#2563EB]/35'
                    }`}
                  >
                    {/* Top Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#0B1224]/8">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] px-3 py-0.5 text-[11px] font-mono font-semibold">
                            <Cpu className="w-3 h-3" />
                            {detail?.track}
                          </span>
                          {exp.badge && (
                            <span className="inline-flex items-center rounded-full bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE] px-3 py-0.5 text-[11px] font-medium">
                              {exp.badge}
                            </span>
                          )}
                        </div>

                        <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0B1224]">
                          {exp.role}
                        </h2>

                        <div className="mt-1.5 flex items-center gap-2 text-sm sm:text-base font-semibold text-[#2563EB]">
                          <Briefcase className="w-4 h-4 shrink-0" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F3] border border-[#0B1224]/10 px-3.5 py-1.5 text-xs font-mono text-[#0B1224]">
                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1224] text-white px-3.5 py-1 text-[11px] font-mono">
                          <MapPin className="w-3 h-3 text-[#93C5FD]" />
                          {exp.mode}
                        </span>
                      </div>
                    </div>

                    {/* Key Focus Banner */}
                    {detail && (
                      <div className="mt-5 rounded-2xl bg-gradient-to-r from-[#EFF6FF] via-[#F5F3FF] to-[#FAF8F3] border border-[#2563EB]/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                            {detail.headlineLabel}
                          </p>
                          <p className="text-xs sm:text-sm text-[#0B1224]/80 mt-0.5">
                            {detail.environmentNote}
                          </p>
                        </div>
                        <span className="font-display text-lg sm:text-xl font-bold text-[#0B1224] shrink-0 bg-white px-3.5 py-1.5 rounded-xl border border-[#0B1224]/8 shadow-sm">
                          {detail.headlineMetric}
                        </span>
                      </div>
                    )}

                    {/* Responsibilities */}
                    <div className="mt-5 space-y-2.5">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#0B1224]/50">
                        Key Responsibilities &amp; Outcomes
                      </p>
                      <ul className="space-y-2.5 text-sm sm:text-base text-[#0B1224]/82 leading-relaxed">
                        {exp.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Execution Pipeline Flow */}
                    {detail && (
                      <div className="mt-6 pt-5 border-t border-[#0B1224]/8">
                        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#0B1224]/55 mb-3">
                          <Layers className="w-3.5 h-3.5 text-[#7C3AED]" />
                          <span>Role Engineering Workflow</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {detail.workflowSteps.map((step, sIdx) => (
                            <div
                              key={step}
                              className="rounded-xl bg-[#FAF8F3] border border-[#0B1224]/10 px-3 py-2.5"
                            >
                              <span className="block text-[10px] font-mono text-[#2563EB] font-semibold">
                                0{sIdx + 1}
                              </span>
                              <span className="block text-xs font-medium text-[#0B1224] mt-0.5 leading-snug">
                                {step}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tags & Cross-Navigation */}
                    <div className="mt-5 pt-4 border-t border-[#0B1224]/8 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg bg-[#F1F5F9] border border-[#0B1224]/8 px-2.5 py-1 text-xs font-medium text-[#0B1224]/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {detail?.relatedProjectLabel && (
                        <button
                          type="button"
                          onClick={() => onNavigate('projects')}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#7C3AED] transition-colors"
                        >
                          <span>{detail.relatedProjectLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.article>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
