import { useEffect, useState } from 'react';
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
    <div className="relative min-h-screen bg-[#070B18] text-white overflow-hidden">
      {/* Subtle Midnight Navy & Cyan/Violet Aurora Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[520px] rounded-full bg-[#38BDF8]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/5 w-[520px] h-[480px] rounded-full bg-[#8B5CF6]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
        {/* Top Executive Header */}
        <SectionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 border-b border-white/10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/25 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>04 · Career &amp; Internships</span>
              </div>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                Practical Experience in{' '}
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#34D399] bg-clip-text text-transparent">
                  AI, Vision &amp; Frontend.
                </span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">
                Click any internship card below to open its full pop-up breakdown — including role
                context, engineering workflow, deliverables, and applied stack.
              </p>
            </div>

            {/* Verified Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="rounded-2xl bg-[#0F172A]/90 border border-white/10 px-4 py-3.5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#38BDF8]">03</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/55 mt-0.5">
                  Internships
                </p>
              </div>
              <div className="rounded-2xl bg-[#0F172A]/90 border border-white/10 px-4 py-3.5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#34D399]">89%+</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/55 mt-0.5">
                  ML Accuracy
                </p>
              </div>
              <div className="rounded-2xl bg-[#0F172A]/90 border border-white/10 px-4 py-3.5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#A78BFA]">
                  2025–26
                </p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/55 mt-0.5">
                  Timeline
                </p>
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
                    ? 'bg-[#38BDF8] text-[#070B18] border-[#38BDF8] font-semibold shadow-sm'
                    : 'bg-[#0F172A]/80 text-white/75 border-white/12 hover:border-[#38BDF8]/50 hover:text-white'
                }`}
              >
                {track === 'All' ? 'All Tracks' : `${track}`}
              </button>
            ))}

            <span className="h-5 w-px bg-white/15 mx-1 hidden sm:inline-block" />

            {(['All', 'Hybrid', 'Remote'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                  filterMode === mode
                    ? 'bg-[#8B5CF6] text-white border-[#8B5CF6] font-semibold shadow-sm'
                    : 'bg-[#0F172A]/80 text-white/70 border-white/12 hover:border-[#8B5CF6]/50 hover:text-white'
                }`}
              >
                {mode === 'All' ? 'All Modes' : mode}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setChronological((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F172A]/90 border border-white/12 hover:border-[#38BDF8]/50 px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{chronological ? 'Earliest → Latest' : 'Latest → Earliest'}</span>
          </button>
        </SectionReveal>

        {/* BALANCED 2-COLUMN LAYOUT (Left: My Experience | Right: Identity, Contact, Competencies & Education) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: My Experience Cards (Click any card for Pop-up Modal) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white/90">
                My Experience ({visibleExperiences.length})
              </h2>
              <span className="text-xs font-mono text-[#38BDF8]">Click card for full details</span>
            </div>

            {visibleExperiences.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-[#0F172A]/85 p-10 text-center">
                <p className="font-display text-lg font-semibold text-white">
                  No internships match those filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterTrack('All');
                    setFilterMode('All');
                  }}
                  className="mt-4 rounded-full bg-[#38BDF8] text-[#070B18] px-4 py-2 text-xs font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {visibleExperiences.map((exp, idx) => {
                  const info = INTERNSHIP_ENRICHMENT[exp.id];
                  return (
                    <SectionReveal key={exp.id} delay={idx * 0.06}>
                      <motion.article
                        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setModalExp(exp)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setModalExp(exp);
                          }
                        }}
                        className="group cursor-pointer rounded-3xl border border-white/10 bg-[#0F172A]/85 backdrop-blur-xl p-6 sm:p-7 shadow-xl hover:border-[#38BDF8]/55 hover:shadow-[0_24px_50px_-20px_rgba(56,189,248,0.28)] transition-all duration-300"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8]/12 border border-[#38BDF8]/30 px-3 py-0.5 text-[11px] font-mono font-semibold text-[#38BDF8]">
                                <Cpu className="w-3 h-3" />
                                {info?.domainBadge}
                              </span>
                              {exp.badge && (
                                <span className="rounded-full bg-[#34D399]/12 border border-[#34D399]/30 text-[#34D399] px-3 py-0.5 text-[11px] font-medium">
                                  {exp.badge}
                                </span>
                              )}
                            </div>

                            <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                              {exp.role}
                            </h3>
                            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white/80">
                              <Briefcase className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                              <span>{exp.company}</span>
                            </p>
                          </div>

                          <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-mono text-white/85">
                              <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                              {exp.period}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 px-3 py-1 text-[11px] font-mono text-[#C4B5FD]">
                              <MapPin className="w-3 h-3" />
                              {exp.mode}
                            </span>
                          </div>
                        </div>

                        <ul className="space-y-2 text-sm text-white/75 leading-relaxed">
                          {exp.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1 text-xs font-medium text-white/80"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Details Pop-Up</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </motion.article>
                    </SectionReveal>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Who Am I + Direct Contact + Core Competencies + Education */}
          <div className="lg:col-span-5 space-y-6">
            {/* Who Am I Card */}
            <SectionReveal delay={0.08}>
              <div className="rounded-3xl border border-white/10 bg-[#0F172A]/85 backdrop-blur-xl p-6 shadow-xl">
                <span className="inline-flex items-center rounded-full bg-[#38BDF8] text-[#070B18] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider">
                  Who am I?
                </span>
                <h2 className="mt-3 font-display text-xl font-bold text-white">
                  {PROFILE.name} — {PROFILE.role}
                </h2>
                <p className="mt-2 text-sm text-white/72 leading-relaxed">{PROFILE.heroSummary}</p>
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-[#070B18] hover:bg-[#38BDF8] px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Resume</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/12 px-4 py-2 text-xs font-medium text-white transition-colors"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8]" />
                  </button>
                </div>
              </div>
            </SectionReveal>

            {/* Quick Contact with Copy Actions */}
            <SectionReveal delay={0.12}>
              <div className="rounded-3xl border border-white/10 bg-[#0F172A]/85 backdrop-blur-xl p-6 shadow-xl space-y-3">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8] font-semibold">
                  Direct Contact
                </p>

                <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.05] border border-white/10 p-3">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 min-w-0">
                    <span className="h-9 w-9 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase text-white/45">Email</p>
                      <p className="text-xs sm:text-sm font-medium text-white truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-xl bg-white/8 hover:bg-[#38BDF8] hover:text-[#070B18] text-white/75 transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.05] border border-white/10 p-3">
                  <a href="tel:+917820098039" className="flex items-center gap-3 min-w-0">
                    <span className="h-9 w-9 rounded-xl bg-[#34D399]/15 border border-[#34D399]/30 text-[#34D399] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-white/45">Phone</p>
                      <p className="text-xs sm:text-sm font-medium text-white">{PROFILE.phone}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-xl bg-white/8 hover:bg-[#34D399] hover:text-[#070B18] text-white/75 transition-colors shrink-0"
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
              <div className="rounded-3xl border border-white/10 bg-[#0F172A]/85 backdrop-blur-xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold">
                    Core Competencies
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('skills')}
                    className="text-xs text-[#38BDF8] hover:underline"
                  >
                    Full Skills →
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {TOOL_PILLS.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1 text-xs font-mono text-white/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-white/75">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                    <span>Computer vision preprocessing &amp; ML model optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#34D399] shrink-0" />
                    <span>Supervised learning &amp; feature engineering (89%+ acc.)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#A78BFA] shrink-0" />
                    <span>Responsive component-based React &amp; Tailwind UI delivery</span>
                  </li>
                </ul>
              </div>
            </SectionReveal>

            {/* Education Card */}
            <SectionReveal delay={0.2}>
              <div className="rounded-3xl border border-white/10 bg-[#0F172A]/85 backdrop-blur-xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#34D399] font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    <span>Education</span>
                  </div>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-[#38BDF8]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="space-y-3.5">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-2xl bg-white/[0.04] border border-white/8 p-3.5"
                    >
                      <span className="inline-block rounded-full bg-[#38BDF8]/15 text-[#38BDF8] px-2.5 py-0.5 text-[10px] font-mono mb-1.5">
                        {edu.period}
                      </span>
                      <p className="text-sm font-semibold text-white">{edu.degree}</p>
                      <p className="text-xs text-white/65 mt-0.5">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>

      {/* DEDICATED INTERNSHIP DETAIL POP-UP MODAL */}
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0B1120] text-white border border-white/15 shadow-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalExp(null)}
                aria-label="Close internship pop-up"
                className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white/10 hover:bg-[#38BDF8] hover:text-[#070B18] border border-white/15 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {(() => {
                const detail = INTERNSHIP_ENRICHMENT[modalExp.id];
                return (
                  <div className="space-y-6">
                    <div className="pr-12">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/30 px-3 py-0.5 text-xs font-mono text-[#38BDF8] font-semibold">
                          {detail?.domainBadge}
                        </span>
                        {modalExp.badge && (
                          <span className="rounded-full bg-[#34D399]/15 border border-[#34D399]/30 px-3 py-0.5 text-xs text-[#34D399] font-medium">
                            {modalExp.badge}
                          </span>
                        )}
                      </div>

                      <h3
                        id="internship-modal-title"
                        className="font-display text-2xl sm:text-3xl font-bold text-white"
                      >
                        {modalExp.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#38BDF8]">
                        {modalExp.company}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs font-mono text-white/75">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-3 py-1">
                          <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                          {modalExp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5CF6]/20 px-3 py-1 text-[#C4B5FD]">
                          <MapPin className="w-3.5 h-3.5" />
                          {modalExp.mode}
                        </span>
                        {detail && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#34D399]/15 px-3 py-1 text-[#34D399]">
                            {detail.headlineMetric}
                          </span>
                        )}
                      </div>
                    </div>

                    {detail && (
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] mb-1">
                          Role Overview
                        </p>
                        <p className="text-sm text-white/80 leading-relaxed">{detail.context}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2.5">
                        Verified Responsibilities &amp; Impact
                      </p>
                      <ul className="space-y-2.5">
                        {modalExp.responsibilities.map((r) => (
                          <li
                            key={r}
                            className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {detail && (
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
                          <Layers className="w-3.5 h-3.5 text-[#A78BFA]" />
                          <span>Execution Workflow</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {detail.workflow.map((w) => (
                            <div
                              key={w.step}
                              className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5"
                            >
                              <p className="text-[10px] font-mono text-[#38BDF8] font-semibold">
                                STEP {w.step} · {w.title}
                              </p>
                              <p className="mt-1 text-xs text-white/75">{w.detail}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2">
                        Stack &amp; Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {modalExp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/8 border border-white/12 px-3 py-1 text-xs font-medium text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => stepModal(-1)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-white/15 px-3.5 py-2 text-xs font-medium text-white transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Prev</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => stepModal(1)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/8 hover:bg-white/15 px-3.5 py-2 text-xs font-medium text-white transition-colors"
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
                          className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#070B18] px-4 py-2 text-xs font-semibold transition-colors"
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
