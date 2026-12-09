import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  X,
} from 'lucide-react';
import { PageId } from './Navbar';

export interface WorkflowStageDetail {
  step: string;
  title: string;
  subtitle: string;
  stack: string[];
  desc: string;
  flow: { input: string; process: string; output: string };
  highlights: string[];
  realExamples: { title: string; detail: string; target: PageId }[];
}

interface StageDrawerProps {
  stages: WorkflowStageDetail[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
  onSelectSkill: (skill: string) => void;
  onNavigate: (page: PageId) => void;
}

export function StageDrawer({
  stages,
  activeIndex,
  onClose,
  onChangeIndex,
  onSelectSkill,
  onNavigate,
}: StageDrawerProps) {
  const stage = activeIndex !== null ? stages[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % stages.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + stages.length) % stages.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, stages.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {stage && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="stage-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex justify-end bg-black/70 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl h-full bg-[#0E0E12] text-white border-l border-white/12 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Subtle crimson glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E51924]/20 blur-[90px]"
            />

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 p-6 sm:p-7 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Production Blueprint // Stage {stage.step}</span>
                </div>
                <h3
                  id="stage-drawer-title"
                  className="mt-2 uppercase text-white leading-none"
                  style={{
                    fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                    fontSize: 'clamp(2.2rem, 4vw, 3rem)',
                  }}
                >
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/60">{stage.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close stage details"
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-[#E51924] border border-white/15 flex items-center justify-center text-white transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="relative z-10 flex-1 overflow-y-auto p-6 sm:p-7 space-y-6">
              <p className="text-sm sm:text-base text-white/82 leading-relaxed">{stage.desc}</p>

              {/* Input -> Process -> Output Blueprint */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#EF232E] font-semibold">
                  Execution Flow
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-[#15151C] border border-white/10 p-3">
                    <p className="text-[10px] font-mono uppercase text-white/45">01 · Input</p>
                    <p className="mt-1 text-xs font-medium text-white leading-snug">
                      {stage.flow.input}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#15151C] border border-[#E51924]/35 p-3">
                    <p className="text-[10px] font-mono uppercase text-[#EF232E]">02 · Process</p>
                    <p className="mt-1 text-xs font-medium text-white leading-snug">
                      {stage.flow.process}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E51924]/15 border border-[#E51924]/35 p-3">
                    <p className="text-[10px] font-mono uppercase text-[#FF858B]">03 · Output</p>
                    <p className="mt-1 text-xs font-medium text-white leading-snug">
                      {stage.flow.output}
                    </p>
                  </div>
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-white/50">
                  How I Implement This Stage
                </p>
                <ul className="space-y-2.5">
                  {stage.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/82 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EF232E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Technologies */}
              <div className="space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-wider text-white/50">
                  Technologies Used (Click to inspect proof)
                </p>
                <div className="flex flex-wrap gap-2">
                  {stage.stack.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => {
                        onSelectSkill(tech);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.07] hover:bg-[#E51924] border border-white/12 px-3 py-1.5 text-xs font-mono text-white transition-colors"
                    >
                      <Cpu className="w-3 h-3 text-[#EF232E] group-hover:text-white" />
                      <span>{tech}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Real Verified Implementations */}
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-white/50">
                  Verified Real-World Applications
                </p>
                <div className="space-y-2.5">
                  {stage.realExamples.map((ex) => (
                    <button
                      key={ex.title}
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate(ex.target);
                      }}
                      className="w-full text-left rounded-2xl border border-white/10 bg-[#14141A] hover:border-[#E51924]/50 p-4 transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-sm font-bold text-white group-hover:text-[#EF232E] transition-colors">
                          {ex.title}
                        </span>
                        <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-[#EF232E] shrink-0" />
                      </div>
                      <p className="mt-1 text-xs text-white/68 leading-relaxed">{ex.detail}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Stage Switcher */}
            <div className="relative z-10 p-5 sm:p-6 border-t border-white/10 bg-[#0B0B0E] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + stages.length) % stages.length)}
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] hover:bg-white/14 border border-white/12 px-4 py-2 text-xs font-medium text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev Stage</span>
              </button>

              <div className="flex items-center gap-1.5">
                {stages.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`Jump to Stage ${s.step}`}
                    onClick={() => onChangeIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex ? 'w-6 bg-[#E51924]' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % stages.length)}
                className="inline-flex items-center gap-2 rounded-full bg-[#E51924] hover:bg-[#ff2632] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
