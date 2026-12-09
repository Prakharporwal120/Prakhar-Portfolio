import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
} from 'lucide-react';
import { EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData';
import { PageId } from './Navbar';
import { SectionReveal } from './SectionReveal';

const EXPERIENCE_META: Record<
  string,
  { track: 'AI / ML' | 'Frontend'; highlight: string; workflow: string[] }
> = {
  'ready-wealth': {
    track: 'Frontend',
    highlight: 'React.js · Tailwind CSS · Component UI Architecture',
    workflow: ['Design Specs', 'Modular React', 'Tailwind UI', 'Responsive Build'],
  },
  linexvision: {
    track: 'AI / ML',
    highlight: 'Govt. Funded Startup · Computer Vision Eyewear AI',
    workflow: ['Data Cleaning', 'Feature Eng.', 'CV Optimization', 'Eyewear Integration'],
  },
  edunet: {
    track: 'AI / ML',
    highlight: '89%+ Accuracy · Adopted Under AICTE Guidelines',
    workflow: ['E-Waste Data', 'Preprocessing', 'scikit-learn Fit', 'AICTE Adoption'],
  },
};

const TOOL_BADGES = [
  { code: 'Py', label: 'Python' },
  { code: 'AI', label: 'Gemini' },
  { code: 'CV', label: 'OpenCV' },
  { code: 'FA', label: 'FastAPI' },
  { code: 'Re', label: 'React' },
];

function SilverBokehCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const orbs = Array.from({ length: w < 768 ? 14 : 26 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 18 + Math.random() * 68,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: 0.03 + Math.random() * 0.06,
      blue: Math.random() > 0.72,
    }));

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -orb.r) orb.x = w + orb.r;
        if (orb.x > w + orb.r) orb.x = -orb.r;
        if (orb.y < -orb.r) orb.y = h + orb.r;
        if (orb.y > h + orb.r) orb.y = -orb.r;

        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        if (orb.blue) {
          grad.addColorStop(0, `rgba(56, 189, 248, ${orb.alpha * 1.3})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${orb.alpha})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-0"
    />
  );
}

interface ExperiencePageProps {
  onNavigate: (page: PageId) => void;
}

export function ExperiencePage({ onNavigate }: ExperiencePageProps) {
  const [selectedExpId, setSelectedExpId] = useState<string>('linexvision');
  const [filterTrack, setFilterTrack] = useState<'All' | 'AI / ML' | 'Frontend'>('All');
  const shouldReduceMotion = useReducedMotion();

  const visibleExperiences = EXPERIENCES.filter((exp) => {
    if (filterTrack === 'All') return true;
    return EXPERIENCE_META[exp.id]?.track === filterTrack;
  });

  const liquidGlassCard =
    'bg-white/[0.14] backdrop-blur-2xl border border-white/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_24px_48px_-16px_rgba(0,0,0,0.35)]';
  const liquidGlassPill =
    'bg-white/[0.22] backdrop-blur-2xl border border-white/50 shadow-[inset_0_1px_2px_rgba(255,255,255,0.75),0_12px_28px_-8px_rgba(0,0,0,0.28)]';

  return (
    <div
      className="relative min-h-screen text-white overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 24%, #B5B8BE 0%, #868990 36%, #5B5E64 72%, #3E4147 100%)',
      }}
    >
      {/* Subtle Ambient Silver/Blue Bokeh Canvas */}
      <SilverBokehCanvas />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-20">
        {/* TOP LIQUID GLASS CAPSULE HEADER (like reference "FELIPE SERNA") */}
        <SectionReveal className="flex justify-center">
          <div
            className={`w-full max-w-3xl rounded-full px-8 sm:px-14 py-5 sm:py-7 text-center ${liquidGlassCard}`}
          >
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.55rem] font-extrabold tracking-tight text-white drop-shadow-sm leading-none">
              PRAKHAR PORWAL
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm font-mono uppercase tracking-[0.26em] text-white/90">
              AI/ML ENGINEER · FULL STACK DEVELOPER
            </p>
          </div>
        </SectionReveal>

        {/* MAIN LIQUID GLASS POSTER STAGE */}
        <div className="relative mt-6 lg:mt-4">
          {/* Desktop Centerpiece Full-Body Cutout Standing Behind Glass Overlap */}
          <div className="hidden lg:flex justify-center pointer-events-none absolute inset-x-0 -top-6 z-10">
            <div className="relative flex flex-col items-center">
              <motion.img
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                src="/prakhar-experience.png"
                alt="Prakhar Porwal full-body portrait"
                className="h-[640px] w-auto object-contain select-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)] translate-x-6"
              />
              {/* Soft studio floor shadow */}
              <div
                aria-hidden="true"
                className="-mt-4 translate-x-6 w-52 h-6 rounded-full bg-black/45 blur-md"
              />
            </div>
          </div>

          {/* Mobile/Tablet Portrait Preview */}
          <div className="lg:hidden flex flex-col items-center my-4">
            <img
              src="/prakhar-experience.png"
              alt="Prakhar Porwal full-body portrait"
              className="h-[390px] sm:h-[460px] w-auto object-contain select-none drop-shadow-[0_20px_32px_rgba(0,0,0,0.45)]"
            />
            <div
              aria-hidden="true"
              className="-mt-3 w-40 h-5 rounded-full bg-black/45 blur-md"
            />
          </div>

          {/* 2-COLUMN OVERLAPPING GLASS PANELS */}
          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start lg:pt-10">
            {/* LEFT COLUMN: "My Experience" Frosted Glass Panel */}
            <SectionReveal className="lg:col-span-5 lg:mt-20">
              <div className="relative pt-5">
                {/* Overlapping Liquid Glass Pill Header */}
                <div className="absolute top-0 left-8 z-30">
                  <span
                    className={`inline-flex items-center rounded-full px-6 py-2 font-display text-base sm:text-lg font-semibold text-white ${liquidGlassPill}`}
                  >
                    My Experience
                  </span>
                </div>

                <div className={`rounded-[2.2rem] p-6 sm:p-7 pt-9 ${liquidGlassCard}`}>
                  {/* Track Filter */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-white/90">
                      INTERNSHIPS
                    </span>
                    <div className="flex gap-1.5">
                      {(['All', 'AI / ML', 'Frontend'] as const).map((track) => (
                        <button
                          key={track}
                          type="button"
                          onClick={() => setFilterTrack(track)}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-mono transition-colors ${
                            filterTrack === track
                              ? 'bg-[#0A84FF] text-white font-semibold shadow-sm'
                              : 'bg-white/15 text-white/80 hover:bg-white/25'
                          }`}
                        >
                          {track}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Experience Items */}
                  <div className="space-y-5">
                    {visibleExperiences.map((exp) => {
                      const meta = EXPERIENCE_META[exp.id];
                      const isSelected = selectedExpId === exp.id;
                      return (
                        <div
                          key={exp.id}
                          onClick={() => setSelectedExpId(exp.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedExpId(exp.id);
                            }
                          }}
                          className={`cursor-pointer rounded-2xl p-3.5 transition-all border ${
                            isSelected
                              ? 'bg-black/20 border-[#38BDF8]/65 shadow-lg'
                              : 'bg-transparent border-transparent hover:bg-white/8 hover:border-white/20'
                          }`}
                        >
                          <p className="font-display text-sm sm:text-base font-bold text-[#38BDF8]">
                            {exp.role}
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                            {exp.company}{' '}
                            <span className="font-normal text-white/75">({exp.period})</span>
                          </p>

                          <ul className="mt-2 space-y-1.5 text-xs text-white/85 leading-relaxed">
                            {exp.responsibilities.map((r) => (
                              <li key={r} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 rounded-full bg-[#38BDF8] shrink-0" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>

                          {isSelected && meta && (
                            <motion.div
                              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-3 pt-2.5 border-t border-white/15 space-y-2"
                            >
                              <p className="text-[11px] font-mono text-[#7DD3FC]">
                                {meta.highlight}
                              </p>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                                {meta.workflow.map((step, idx) => (
                                  <span
                                    key={step}
                                    className="rounded-lg bg-white/12 px-2 py-1 text-[10px] font-mono text-white/90 text-center"
                                  >
                                    0{idx + 1}. {step}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* CENTER SPACER FOR STANDING PORTRAIT ON DESKTOP */}
            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

            {/* RIGHT COLUMN: Speech Bubble, iOS Contact Pills, Competencies */}
            <div className="lg:col-span-4 space-y-6 lg:mt-4">
              {/* "Who am I?" Blue Pill Callout */}
              <SectionReveal delay={0.08}>
                <div className="space-y-3">
                  <div className="inline-flex items-center rounded-full bg-[#1D8FE1] text-white px-5 py-1.5 font-display text-base font-bold shadow-[0_10px_25px_-6px_rgba(29,143,225,0.65)]">
                    Who am I?
                  </div>
                  <p className="text-xs sm:text-sm text-white/92 leading-relaxed drop-shadow-sm">
                    I&apos;m <strong className="text-white">Prakhar Porwal</strong>, an AI/ML
                    Engineer &amp; Full Stack Developer building intelligent systems with LLMs, RAG,
                    Computer Vision, and production React &amp; FastAPI architectures.
                  </p>
                </div>
              </SectionReveal>

              {/* Focus Domains */}
              <SectionReveal delay={0.12}>
                <div className="text-right">
                  <p className="font-display text-sm font-bold text-[#38BDF8]">Core Focus</p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    Agentic AI · RAG · Computer Vision
                  </p>
                  <p className="text-xs text-white/80">FastAPI · React.js · Python</p>
                </div>
              </SectionReveal>

              {/* CONTACT: iOS Notification-Style White Frosted Cards */}
              <SectionReveal delay={0.16}>
                <div className="space-y-2.5">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#22252A] drop-shadow-[0_1px_1px_rgba(255,255,255,0.45)]">
                    CONTACT
                  </p>

                  <a
                    href="tel:+917820098039"
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 hover:bg-white/95 backdrop-blur-xl border border-white px-3.5 py-2.5 text-[#111318] shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-lg bg-[#22C55E] text-white flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-mono uppercase text-[#111318]/55 leading-none">
                          PHONE
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-[#111318] mt-0.5">
                          {PROFILE.phone}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#111318]/45">now</span>
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 hover:bg-white/95 backdrop-blur-xl border border-white px-3.5 py-2.5 text-[#111318] shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-8 w-8 rounded-lg bg-[#0A84FF] text-white flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono uppercase text-[#111318]/55 leading-none">
                          EMAIL
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-[#111318] mt-0.5 truncate">
                          {PROFILE.email}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#111318]/45 shrink-0">now</span>
                  </a>
                </div>
              </SectionReveal>

              {/* Competencies & Toolkit Frosted Card */}
              <SectionReveal delay={0.2}>
                <div className="relative pt-6">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30">
                    <div
                      className={`rounded-full px-5 py-1.5 text-center font-display text-xs sm:text-sm font-semibold text-white whitespace-nowrap ${liquidGlassPill}`}
                    >
                      Core Competencies
                    </div>
                  </div>

                  <div className={`rounded-[2rem] p-6 pt-8 space-y-4 ${liquidGlassCard}`}>
                    <div>
                      <p className="text-xs font-semibold text-white/90 mb-2.5">
                        · Core AI &amp; Full-Stack Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {TOOL_BADGES.map((tool) => (
                          <div
                            key={tool.label}
                            title={tool.label}
                            className="h-10 w-10 rounded-xl bg-[#111318]/90 border border-white/25 text-white flex items-center justify-center font-display font-bold text-xs shadow-md"
                          >
                            {tool.code}
                          </div>
                        ))}
                      </div>
                    </div>

                    <ul className="space-y-2 text-xs text-white/88">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                        <span>Computer vision preprocessing &amp; ML model optimization</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                        <span>Supervised learning &amp; feature engineering (89%+ acc.)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                        <span>Agentic LLM pipelines, RAG &amp; FastAPI backends</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                        <span>Responsive React.js &amp; Tailwind component architecture</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>

          {/* BOTTOM ROW: Education Card (Left) & My Work Capsule (Right) */}
          <div className="relative z-20 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <SectionReveal delay={0.12} className="lg:col-span-5">
              <div className={`rounded-[2rem] p-6 ${liquidGlassCard}`}>
                <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white mb-3">
                  EDUCATION
                </h2>
                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="flex flex-col sm:flex-row sm:items-start gap-2.5">
                      <span
                        className={`inline-block rounded-full px-3 py-0.5 text-[10px] font-mono text-white shrink-0 w-fit ${liquidGlassPill}`}
                      >
                        {edu.period}
                      </span>
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-white">{edu.degree}</p>
                        <p className="text-[11px] text-white/75">{edu.institution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

            <SectionReveal delay={0.18} className="lg:col-span-5">
              <div className="flex flex-col items-start lg:items-end gap-3">
                <p className="font-display text-sm font-bold text-white px-2">My Work</p>
                <div className="flex flex-wrap items-center gap-3 w-full lg:justify-end">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/30 transition-all ${liquidGlassPill}`}
                  >
                    <span>github.com/Prakharporwal120</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1D8FE1] hover:bg-[#0A84FF] text-white px-5 py-3 text-xs sm:text-sm font-semibold shadow-lg transition-colors"
                  >
                    <span>Open Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
