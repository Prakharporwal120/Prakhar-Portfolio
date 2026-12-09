import { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

function NeuralFallbackVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#3B82F6]/15 to-[#67E8F9]/25 border border-[#8B5CF6]/25 flex items-center justify-center shadow-glow">
        <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#3B82F6]/30 flex items-center justify-center bg-white/40 backdrop-blur-md">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] opacity-85 shadow-lg" />
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const checkWidth = () => setIsCompact(window.innerWidth < 768);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-[#FAF9F6]"
    >
      {/* Subtle pastel ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-[#EEEAFE] blur-[110px] opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-28 w-[520px] h-[520px] rounded-full bg-[#E9F2FF] blur-[110px] opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/85 backdrop-blur-md border border-[#111318]/10 px-4 py-1.5 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-[#0B1020]">
                {PROFILE.name.toUpperCase()}
              </span>
              <span className="text-[#111318]/25">|</span>
              <span className="text-xs font-mono text-[#8B5CF6] font-medium">AI · ML · Full Stack</span>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="text-sm sm:text-base font-medium text-[#111318]/75 tracking-wide"
            >
              {PROFILE.role}
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.15rem] font-bold tracking-tight text-[#0B1020] leading-[1.05]"
            >
              {PROFILE.headlineLine1}
              <br />
              <span className="bg-gradient-to-r from-[#0B1020] via-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
                {PROFILE.headlineLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-base sm:text-lg text-[#111318]/72 leading-relaxed"
            >
              {PROFILE.heroSummary}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B1020] text-[#FAF9F6] px-6 py-3.5 text-sm sm:text-base font-medium shadow-editorial hover:bg-[#8B5CF6] transition-colors duration-300"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2.5 rounded-full bg-white text-[#0B1020] border border-[#111318]/12 px-6 py-3.5 text-sm sm:text-base font-medium shadow-sm hover:border-[#8B5CF6]/50 hover:bg-[#EEEAFE]/40 transition-all duration-300"
              >
                <Download className="w-4 h-4 text-[#8B5CF6]" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Social Links & Quick Anchors */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="flex flex-wrap items-center gap-4 pt-3"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prakhar Porwal on GitHub"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-white/80 border border-black/8 text-[#111318]/80 hover:text-[#0B1020] hover:border-[#8B5CF6]/40 transition-all shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prakhar Porwal on LinkedIn"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-white/80 border border-black/8 text-[#111318]/80 hover:text-[#0B1020] hover:border-[#3B82F6]/40 transition-all shadow-sm"
              >
                <Linkedin className="w-4 h-4 text-[#3B82F6]" />
                <span>LinkedIn</span>
              </a>

              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#111318]/55 pl-2">
                <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
                B.Tech AI, ML & Deep Learning · TMU
              </span>
            </motion.div>
          </div>

          {/* Right 3D Neural Sphere */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative h-[320px] sm:h-[420px] lg:h-[500px] flex items-center justify-center"
          >
            {/* Soft aura behind 3D canvas */}
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#8B5CF6]/18 via-[#3B82F6]/14 to-[#67E8F9]/18 blur-3xl"
            />

            {shouldReduceMotion ? (
              <NeuralFallbackVisual />
            ) : (
              <Suspense fallback={<NeuralFallbackVisual />}>
                <HeroCanvas isCompact={isCompact} />
              </Suspense>
            )}

            {/* Minimal floating telemetry badge */}
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 rounded-2xl bg-white/80 backdrop-blur-md border border-black/8 px-3.5 py-2 shadow-sm flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#3B82F6] animate-pulse" />
              <span className="text-[11px] font-mono text-[#111318]/75">
                Interactive Neural Lattice · Drag Pointer
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
