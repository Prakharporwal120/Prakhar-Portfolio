import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDeepInfo {
  problem: string;
  architectureNote: string;
}

const PROJECT_DEEP_INFO: Record<string, ProjectDeepInfo> = {
  resolveai: {
    problem:
      'Support teams lose hours manually triaging repetitive tickets across categories, while raw LLM replies risk hallucinating policy details without grounded retrieval.',
    architectureNote:
      'Dual role-guarded Streamlit portals communicate via Bearer JWT with FastAPI routers, triggering background Classification & RAG Agents backed by Gemini API and SQLite FTS5 indexing.',
  },
  ewaste: {
    problem:
      'Improper electronic waste sorting reduces recycling efficiency and hinders sustainable disposal workflows.',
    architectureNote:
      'Structured tabular ingestion, preprocessing, and engineered feature pipelines feed supervised scikit-learn classifiers validated for sustainability deployment under AICTE guidelines.',
  },
  resqpulse: {
    problem:
      'High-risk falls among older adults often go undetected during Wi-Fi or internet outages, or suffer from single-caregiver alert bottlenecks.',
    architectureNote:
      'FastAPI telemetry ingestion evaluates tri-axial IMU sliding windows (<0.55g freefall, >2.8g impact, stillness check) and routes emergencies across WebSocket, SIM800L SMS fallback, or local offline buffer.',
  },
  mentormesh: {
    problem:
      'Students struggle to find explainable mentorship matches and transparent career guidance tailored to their actual skill gaps.',
    architectureNote:
      'Combines a React 19 + FastAPI platform with transparent TF-IDF/cosine retrieval (rag_retriever.py), an 8-point semantic matcher, and optional Gemini/OpenAI adapters with deterministic fallbacks.',
  },
  ticketenv: {
    problem:
      'Evaluating customer-support AI agents consistently requires deterministic grading across varied difficulty levels and edge cases.',
    architectureNote:
      'OpenEnv-compatible FastAPI server exposing /reset, /step, and /state endpoints with Pydantic validation, 25 curated tickets, reward shaping, and Docker support.',
  },
  khojmitra: {
    problem:
      'Recovering lost belongings lacks structured AI-assisted matching and trustworthy owner-finder verification.',
    architectureNote:
      'Platform architecture connecting lost/found item reports with AI matching suggestions, secure communication, and an optional verified handover workflow.',
  },
  crudapp: {
    problem:
      'Managing student records cleanly on the frontend requires clear separation of CRUD state transitions and strongly typed data models.',
    architectureNote:
      'Modular React 19 + TypeScript application organized into dedicated CREATE, READ, UPDATE, and DELETE API handler directories with typed interfaces and Vite bundling.',
  },
};

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject?: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const stepProject = (dir: 1 | -1) => {
    if (currentIdx < 0 || !onSelectProject) return;
    const nextIdx = (currentIdx + dir + PROJECTS.length) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx]);
  };

  const deepInfo = project ? PROJECT_DEEP_INFO[project.id] : null;

  const modalContent = (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#120D0A] text-[#FAF7F5] border border-orange-500/25 shadow-[0_30px_90px_-20px_rgba(249,115,22,0.28)] p-6 sm:p-8"
          >
            {/* Subtle top orange ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 left-1/3 w-72 h-40 rounded-full bg-[#F97316]/20 blur-[80px]"
            />

            <div className="relative z-20 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FB923C] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/75 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                aria-label="Close project details"
                className="relative z-30 h-10 w-10 shrink-0 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#F97316] hover:border-[#F97316] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative z-10 mt-6">
              <ProjectVisual type={project.visualType} interactive />
            </div>

            {project.metrics && project.metrics.length > 0 && (
              <div className="relative z-10 mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-white/[0.04] border border-orange-500/20 p-3.5"
                  >
                    <p className="font-display text-xl font-bold text-[#FB923C]">{metric.value}</p>
                    <p className="mt-0.5 text-xs text-white/60">{metric.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Problem & System Architecture Overview */}
            {deepInfo && (
              <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#FB923C] font-semibold mb-1.5">
                    Problem Solved
                  </p>
                  <p className="text-xs sm:text-sm text-white/78 leading-relaxed">
                    {deepInfo.problem}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#FB923C] font-semibold mb-1.5">
                    System Design
                  </p>
                  <p className="text-xs sm:text-sm text-white/78 leading-relaxed">
                    {deepInfo.architectureNote}
                  </p>
                </div>
              </div>
            )}

            <div className="relative z-10 mt-6 space-y-3">
              <h4 className="font-display text-sm uppercase tracking-wider font-semibold text-white/75">
                Verified Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/84 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.architectureSteps && (
              <div className="relative z-10 mt-6 rounded-2xl bg-[#F97316]/10 border border-[#F97316]/25 p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FDBA74] font-semibold mb-3">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Execution Flow</span>
                </div>
                <ol className="space-y-2">
                  {project.architectureSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-white/90">
                      <span className="h-5 w-5 rounded-full bg-[#F97316] text-white text-[11px] font-mono flex items-center justify-center shrink-0 mt-0.5 font-semibold">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="relative z-10 mt-6">
              <p className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/50 mb-2.5">
                <Cpu className="w-3.5 h-3.5 text-[#FB923C]" />
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/[0.06] border border-white/12 px-3 py-1 text-xs font-medium text-white/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F97316] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#EA580C] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View GitHub Repo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {onSelectProject && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/8 hover:bg-white/15 border border-white/12 px-3.5 py-2.5 text-xs font-medium text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/8 hover:bg-white/15 border border-white/12 px-3.5 py-2.5 text-xs font-medium text-white transition-colors"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="text-sm font-medium text-white/65 hover:text-white"
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
}
