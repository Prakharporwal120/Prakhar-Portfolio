import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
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

  return (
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1020]/70 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF9F6] text-[#0B1020] border border-black/10 shadow-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#111318] hover:bg-[#0B1020] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-12">
              <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#8B5CF6] font-semibold">
                {project.category}
              </span>
              <h3 id="project-modal-title" className="mt-2 font-display text-2xl sm:text-3xl font-bold">
                {project.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#111318]/72 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="mt-6">
              <ProjectVisual type={project.visualType} />
            </div>

            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-white border border-black/8 p-3.5 shadow-sm"
                  >
                    <p className="font-display text-xl font-bold text-[#0B1020]">{metric.value}</p>
                    <p className="mt-0.5 text-xs text-[#111318]/60">{metric.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 space-y-3">
              <h4 className="font-display text-sm uppercase tracking-wider font-semibold text-[#111318]/75">
                Verified Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#111318]/82 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.architectureSteps && (
              <div className="mt-6 rounded-2xl bg-[#EEEAFE]/65 border border-[#8B5CF6]/20 p-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6D28D9] font-semibold mb-3">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Execution Flow</span>
                </div>
                <ol className="space-y-2">
                  {project.architectureSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-[#0B1020]">
                      <span className="h-5 w-5 rounded-full bg-[#0B1020] text-white text-[11px] font-mono flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="mt-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[#111318]/55 mb-2.5">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white border border-black/10 px-3 py-1 text-xs font-medium text-[#0B1020]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1020] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#8B5CF6] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-[#111318]/65 hover:text-[#0B1020]"
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
