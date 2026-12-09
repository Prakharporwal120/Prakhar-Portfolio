import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { EDUCATION, EXPERIENCES, ExperienceItem, PROFILE } from '../data/portfolioData';
import { PageId } from './Navbar';
import { SectionReveal } from './SectionReveal';
import { TiltCard } from './TiltCard';

const Experience3DBackdrop = lazy(() => import('./Experience3DBackdrop'));

interface InternshipRichData {
  track: 'AI / ML' | 'Frontend';
  domainBadge: string;
  headlineMetric: string;
  context: string;
  workflow: { step: string; title: string; detail: string }[];
  relatedPage?: { label: string; target: PageId };
}

const INTERNSHIP_ENRICHMENT: Record<string, InternshipRichData> = {
  'ready-wealth': {
    track: 'Frontend',
    domainBadge: 'Frontend Engineering',
    headlineMetric: 'React · Tailwind UI',
    context:
      'Building clean, responsive, component-driven web interfaces by translating product design specifications into production-ready frontend code.',
    workflow: [
      { step: '01', title: 'Design Review', detail: 'Analyze layouts, spacing & user flow specs' },
      { step: '02', title: 'Component Split', detail: 'Architect reusable React.js UI modules' },
      { step: '03', title: 'Tailwind Styling', detail: 'Apply responsive utility design tokens' },
      { step: '04', title: 'UX Polish', detail: 'Verify cross-screen usability & interactivity' },
    ],
    relatedPage: { label: 'Explore UI & Full-Stack Projects', target: 'projects' },
  },
  linexvision: {
    track: 'AI / ML',
    domainBadge: 'Computer Vision & ML',
    headlineMetric: 'Production Eyewear AI',
    context:
      'Working inside a government-funded AI-eyewear startup to optimize machine learning models and integrate computer vision capabilities into real-world eyewear products.',
    workflow: [
      { step: '01', title: 'Data Prep', detail: 'Preprocess & clean raw visual datasets' },
      { step: '02', title: 'Feature Eng.', detail: 'Extract & refine discriminative features' },
      { step: '03', title: 'Optimization', detail: 'Tune ML/CV models for real-world accuracy' },
      { step: '04', title: 'Integration', detail: 'Collaborate to ship features into eyewear' },
    ],
    relatedPage: { label: 'Inspect AI & CV Stack', target: 'skills' },
  },
  edunet: {
    track: 'AI / ML',
    domainBadge: 'Applied ML & Sustainability',
    headlineMetric: '89%+ Accuracy',
    context:
      'Remote AICTE-collaborative engineering internship focused on building a supervised e-waste classification pipeline aligned with national sustainability guidelines.',
    workflow: [
      { step: '01', title: 'Ingestion', detail: 'Load & audit structured e-waste data' },
      { step: '02', title: 'Preprocessing', detail: 'Clean anomalies & engineer features' },
      { step: '03', title: 'Modeling', detail: 'Train supervised scikit-learn classifiers' },
      { step: '04', title: 'Adoption', detail: '89%+ accuracy under AICTE guidelines' },
    ],
    relatedPage: { label: 'Open E-Waste Classification Project', target: 'projects' },
  },
};

const TOOL_PILLS = [
  'Python',
  'FastAPI',
  'React.js',
  'scikit-learn',
  'OpenCV',
  'YOLOv8',
  'Tailwind CSS',
  'Git',
];

interface ExperiencePageProps {
  onNavigate: (page: PageId) => void;
}

export function ExperiencePage({ onNavigate }: ExperiencePageProps) {
  const [filterTrack, setFilterTrack] = useState<'All' | 'AI / ML' | 'Frontend'>('All');
  const [filterMode, setFilterMode] = useState<'All' | 'Hybrid' | 'Remote'>('All');
  const [chronological, setChronological] = useState(false);
  const [modalExp, setModalExp] = useState<ExperienceItem | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const ordered = chronological ? [...EXPERIENCES].reverse() : EXPERIENCES;
  const visibleExperiences = ordered.filter((exp) => {
    const trackOk =
      filterTrack === 'All' || INTERNSHIP_ENRICHMENT[exp.id]?.track === filterTrack;
    const modeOk = filterMode === 'All' || exp.mode === filterMode;
    return trackOk && modeOk;
  });

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback noop
    }
  };

  useEffect(() => {
    if (!modalExp) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalExp(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalExp]);

  const modalIndex = modalExp ? EXPERIENCES.findIndex((e) => e.id === modalExp.id) : -1;
  const stepModal = (dir: 1 | -1) => {
    if (modalIndex < 0) return;
    const nextIdx = (modalIndex + dir + EXPERIENCES.length) % EXPERIENCES.length;
    setModalExp(EXPERIENCES[nextIdx]);
  };

  return (
    <div className="relative min-h-screen bg-[#F8F9FC] text-[#0F172A] overflow-hidden">
      {/* Subtle Light Designer Ambient Washes & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[620px] h-[520px] rounded-full bg-[#E0E7FF]/75 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[520px] h-[500px] rounded-full bg-[#E0F2FE]/80 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[480px] h-[420px] rounded-full bg-[#ECFDF5]/80 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_88%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
        {/* Top Designer Header with Interactive 3D Crystal Accent */}
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-slate-900/10">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-indigo-200 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#4F46E5] font-semibold shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>04 · Career &amp; Internships</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.05] text-[#0F172A]">
                Practical Experience in{' '}
                <span className="bg-gradient-to-r from-[#4F46E5] via-[#0284C7] to-[#059669] bg-clip-text text-transparent">
                  AI, Vision &amp; Frontend.
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                Click any 3D-elevated internship card below to open its detailed pop-up breakdown —
                including role context, execution workflow, and verified engineering deliverables.
              </p>

              {/* Verified Metrics Row */}
              <div className="grid grid-cols-3 gap-3 max-w-md pt-1">
                <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3 shadow-sm">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#4F46E5]">03</p>
                  <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500 mt-0.5">
                    Internships
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3 shadow-sm">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#059669]">
                    89%+
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500 mt-0.5">
                    ML Accuracy
                  </p>
                </div>
                <div className="rounded-2xl bg-[#0F172A] text-white px-4 py-3 shadow-sm">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#38BDF8]">
                    2025–26
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-300 mt-0.5">
                    Timeline
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Floating Designer Sculpture */}
            <div className="lg:col-span-4 relative h-[230px] sm:h-[260px] rounded-[2rem] bg-white/75 backdrop-blur-xl border border-slate-200/80 shadow-[0_24px_60px_-20px_rgba(79,70,229,0.2)] overflow-hidden">
              {shouldReduceMotion ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-[#4F46E5] to-[#0284C7] rotate-12 shadow-xl" />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-indigo-100 animate-pulse" />
                    </div>
                  }
                >
                  <Experience3DBackdrop />
                </Suspense>
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/90 border border-slate-200 px-3 py-1 text-[10px] font-mono text-slate-600 shadow-sm whitespace-nowrap">
                Interactive 3D · Move Pointer
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Interactive Controls Bar */}
        <SectionReveal delay={0.05} className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'AI / ML', 'Frontend'] as const).map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setFilterTrack(track)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                  filterTrack === track
                    ? 'bg-[#4F46E5] text-white border-[#4F46E5] font-semibold shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-[#0F172A]'
                }`}
              >
                {track === 'All' ? 'All Tracks' : track}
              </button>
            ))}

            <span className="h-5 w-px bg-slate-200 mx-1 hidden sm:inline-block" />

            {(['All', 'Hybrid', 'Remote'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                  filterMode === mode
                    ? 'bg-[#0F172A] text-white border-[#0F172A] font-semibold shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-[#0F172A]'
                }`}
              >
                {mode === 'All' ? 'All Modes' : mode}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setChronological((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-indigo-300 px-4 py-2 text-xs sm:text-sm font-medium text-[#0F172A] shadow-sm transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#4F46E5]" />
            <span>{chronological ? 'Earliest → Latest' : 'Latest → Earliest'}</span>
          </button>
        </SectionReveal>

        {/* 2-COLUMN BALANCED LAYOUT */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: 3D Tilt Experience Cards */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[#0F172A]">
                My Experience ({visibleExperiences.length})
              </h2>
              <span className="text-xs font-mono text-[#4F46E5] font-medium">
                Click any card for pop-up details
              </span>
            </div>

            {visibleExperiences.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <p className="font-display text-lg font-semibold text-[#0F172A]">
                  No internships match those filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterTrack('All');
                    setFilterMode('All');
                  }}
                  className="mt-4 rounded-full bg-[#4F46E5] text-white px-4 py-2 text-xs font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {visibleExperiences.map((exp, idx) => {
                  const info = INTERNSHIP_ENRICHMENT[exp.id];
                  return (
                    <SectionReveal key={exp.id} delay={idx * 0.06}>
                      <TiltCard maxTilt={4}>
                        <article
                          onClick={() => setModalExp(exp)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setModalExp(exp);
                            }
                          }}
                          className="group cursor-pointer rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-md p-6 sm:p-7 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.12)] hover:shadow-[0_28px_60px_-22px_rgba(79,70,229,0.22)] hover:border-indigo-300 transition-all duration-300"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-0.5 text-[11px] font-mono font-semibold text-[#4F46E5]">
                                  <Cpu className="w-3 h-3" />
                                  {info?.domainBadge}
                                </span>
                                {exp.badge && (
                                  <span className="rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] px-3 py-0.5 text-[11px] font-medium">
                                    {exp.badge}
                                  </span>
                                )}
                              </div>

                              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                                {exp.role}
                              </h3>
                              <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-600">
                                <Briefcase className="w-4 h-4 text-[#0284C7] shrink-0" />
                                <span>{exp.company}</span>
                              </p>
                            </div>

                            <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-mono text-slate-700">
                                <Calendar className="w-3.5 h-3.5 text-[#4F46E5]" />
                                {exp.period}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-[11px] font-mono text-[#0284C7]">
                                <MapPin className="w-3 h-3" />
                                {exp.mode}
                              </span>
                            </div>
                          </div>

                          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
                            {exp.responsibilities.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-1.5">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-lg bg-slate-100 border border-slate-200/70 px-2.5 py-1 text-xs font-medium text-slate-700"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] group-hover:translate-x-0.5 transition-transform">
                              <span>Open Details Pop-Up</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </article>
                      </TiltCard>
                    </SectionReveal>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: 3D Tilt Dossier Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Who Am I Card */}
            <SectionReveal delay={0.08}>
              <TiltCard maxTilt={3}>
                <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.12)]">
                  <span className="inline-flex items-center rounded-full bg-[#4F46E5] text-white px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider">
                    Who am I?
                  </span>
                  <h2 className="mt-3 font-display text-xl font-bold text-[#0F172A]">
                    {PROFILE.name} — {PROFILE.role}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {PROFILE.heroSummary}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <a
                      href={PROFILE.resumePath}
                      download={PROFILE.resumeFileName}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] text-white hover:bg-[#4F46E5] px-4 py-2 text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Resume</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('projects')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-4 py-2 text-xs font-semibold text-[#4F46E5] transition-colors"
                    >
                      <span>View Projects</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </SectionReveal>

            {/* Quick Contact with Copy Actions */}
            <SectionReveal delay={0.12}>
              <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.12)] space-y-3">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#4F46E5] font-semibold">
                  Direct Contact
                </p>

                <div className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 min-w-0">
                    <span className="h-9 w-9 rounded-xl bg-indigo-100 text-[#4F46E5] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase text-slate-400">Email</p>
                      <p className="text-xs sm:text-sm font-medium text-[#0F172A] truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-[#4F46E5] hover:text-white text-slate-600 transition-colors shrink-0 shadow-sm"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                  <a href="tel:+917820098039" className="flex items-center gap-3 min-w-0">
                    <span className="h-9 w-9 rounded-xl bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-slate-400">Phone</p>
                      <p className="text-xs sm:text-sm font-medium text-[#0F172A]">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-[#059669] hover:text-white text-slate-600 transition-colors shrink-0 shadow-sm"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </SectionReveal>

            {/* Core Competencies Card */}
            <SectionReveal delay={0.16}>
              <TiltCard maxTilt={3}>
                <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.12)] space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#0284C7] font-semibold">
                      Core Competencies
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('skills')}
                      className="text-xs font-semibold text-[#4F46E5] hover:underline"
                    >
                      Full Skills →
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {TOOL_PILLS.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-mono text-[#0F172A]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#4F46E5] shrink-0" />
                      <span>Computer vision preprocessing &amp; ML model optimization</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#059669] shrink-0" />
                      <span>Supervised learning &amp; feature engineering (89%+ acc.)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0284C7] shrink-0" />
                      <span>Responsive component-based React &amp; Tailwind UI delivery</span>
                    </li>
                  </ul>
                </div>
              </TiltCard>
            </SectionReveal>

            {/* Education Card */}
            <SectionReveal delay={0.2}>
              <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.12)] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#059669] font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    <span>Education</span>
                  </div>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#4F46E5]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5"
                    >
                      <span className="inline-block rounded-full bg-indigo-50 border border-indigo-200 text-[#4F46E5] px-2.5 py-0.5 text-[10px] font-mono mb-1.5">
                        {edu.period}
                      </span>
                      <p className="text-sm font-semibold text-[#0F172A]">{edu.degree}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>

      {/* LIGHT DESIGNER INTERNSHIP DETAIL POP-UP MODAL */}
      <AnimatePresence>
        {modalExp && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="internship-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalExp(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/55 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-[#0F172A] border border-slate-200 shadow-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalExp(null)}
                aria-label="Close internship pop-up"
                className="absolute top-5 right-5 h-10 w-10 rounded-full bg-slate-100 hover:bg-[#4F46E5] hover:text-white border border-slate-200 flex items-center justify-center text-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {(() => {
                const detail = INTERNSHIP_ENRICHMENT[modalExp.id];
                return (
                  <div className="space-y-6">
                    <div className="pr-12">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-0.5 text-xs font-mono text-[#4F46E5] font-semibold">
                          {detail?.domainBadge}
                        </span>
                        {modalExp.badge && (
                          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs text-[#059669] font-medium">
                            {modalExp.badge}
                          </span>
                        )}
                      </div>

                      <h3
                        id="internship-modal-title"
                        className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]"
                      >
                        {modalExp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-[#4F46E5]">
                        {modalExp.company}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs font-mono text-slate-600">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                          <Calendar className="w-3.5 h-3.5 text-[#4F46E5]" />
                          {modalExp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[#0284C7]">
                          <MapPin className="w-3.5 h-3.5" />
                          {modalExp.mode}
                        </span>
                        {detail && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[#059669]">
                            {detail.headlineMetric}
                          </span>
                        )}
                      </div>
                    </div>

                    {detail && (
                      <div className="rounded-2xl bg-[#F8F9FC] border border-slate-200/80 p-4">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-[#4F46E5] font-semibold mb-1">
                          Role Overview
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">{detail.context}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                        Verified Responsibilities &amp; Impact
                      </p>
                      <ul className="space-y-2.5">
                        {modalExp.responsibilities.map((r) => (
                          <li
                            key={r}
                            className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {detail && (
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                          <Layers className="w-3.5 h-3.5 text-[#4F46E5]" />
                          <span>Execution Workflow</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {detail.workflow.map((w) => (
                            <div
                              key={w.step}
                              className="rounded-2xl bg-[#F8F9FC] border border-slate-200/80 p-3.5"
                            >
                              <p className="text-[10px] font-mono text-[#4F46E5] font-semibold">
                                STEP {w.step} · {w.title}
                              </p>
                              <p className="mt-1 text-xs text-slate-600">{w.detail}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                        Stack &amp; Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {modalExp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-medium text-[#0F172A]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => stepModal(-1)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 px-3.5 py-2 text-xs font-medium text-[#0F172A] transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Prev</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => stepModal(1)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 px-3.5 py-2 text-xs font-medium text-[#0F172A] transition-colors"
                        >
                          <span>Next</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {detail?.relatedPage && (
                        <button
                          type="button"
                          onClick={() => {
                            setModalExp(null);
                            onNavigate(detail.relatedPage!.target);
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white px-4 py-2 text-xs font-semibold transition-colors"
                        >
                          <span>{detail.relatedPage.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
