import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Plus } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

const HERO_STATS = [
  { value: '~97%', label: 'RESOLVEAI', sublabel: 'ACCURACY' },
  { value: '89%+', label: 'ML MODEL', sublabel: 'ACCURACY' },
  { value: '03', label: 'INDUSTRY', sublabel: 'INTERNSHIPS' },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-10 sm:pb-14 overflow-hidden bg-[#08080A] text-white"
    >
      {/* Studio Crimson Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[780px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,25,36,0.28),rgba(130,10,18,0.1)_52%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* Top Micro Editorial Header */}
      <div className="relative z-30 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-2 sm:pt-4 flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase text-white/65">
        <div className="leading-tight">
          <p className="text-white/90 font-medium">AI/ML ENGINEER</p>
          <p className="text-white/50">FULL STACK DEVELOPER</p>
        </div>

        <div className="flex items-center gap-2.5 text-right">
          <span className="hidden xs:inline sm:inline text-white/80">OPEN TO OPPORTUNITIES</span>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#E51924]/60 text-[#E51924]">
            <Plus className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Main Poster Canvas */}
      <div className="relative flex-1 flex items-center justify-center max-w-7xl mx-auto w-full px-5 sm:px-8 my-4 sm:my-0">
        {/* Giant Background "PORTFOLIO" Wordmark */}
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: parallax.x * -18,
                  y: parallax.y * -10,
                }
          }
          transition={{ type: 'spring', stiffness: 120, damping: 24 }}
          className="pointer-events-none select-none absolute inset-x-0 top-[2%] sm:top-[3%] lg:top-[2%] z-10 flex justify-center overflow-hidden"
        >
          <span
            className="font-poster uppercase text-center leading-[0.82] tracking-[-0.015em] whitespace-nowrap bg-gradient-to-b from-[#EE1D27] via-[#B9121B] to-[#08080A]/15 bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(5.2rem, 20.5vw, 18.2rem)' }}
          >
            PORTFOLIO
          </span>
        </motion.div>

        {/* Centerpiece Cutout Portrait (layered OVER giant PORTFOLIO text) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{
            opacity: 1,
            y: shouldReduceMotion ? 0 : parallax.y * 8,
            x: shouldReduceMotion ? 0 : parallax.x * 14,
            scale: 1,
          }}
          transition={{
            opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            x: { type: 'spring', stiffness: 130, damping: 24 },
            y: { type: 'spring', stiffness: 130, damping: 24 },
          }}
          className="relative z-20 flex justify-center items-end w-full pointer-events-none mt-10 sm:mt-14 lg:mt-16"
        >
          {/* Subtle crimson rim backlight behind shoulders */}
          <div
            aria-hidden="true"
            className="absolute bottom-[18%] w-[260px] sm:w-[340px] h-[260px] sm:h-[340px] rounded-full bg-[#E51924]/20 blur-[70px]"
          />
          <img
            src="/prakhar-hero.png"
            alt="Prakhar Porwal — AI/ML Engineer and Full Stack Developer"
            className="relative z-10 w-[290px] sm:w-[360px] md:w-[400px] lg:w-[430px] xl:w-[460px] h-auto object-contain select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)]"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, black 72%, rgba(0,0,0,0.85) 86%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, black 72%, rgba(0,0,0,0.85) 86%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Left & Right Foreground Editorial Columns (Overlay on lg+, stacked cleanly on mobile) */}
        <div className="hidden lg:flex absolute inset-x-8 bottom-6 top-24 z-30 items-end justify-between pointer-events-none">
          {/* Left Identity & CTA Block */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[330px] xl:max-w-[360px] space-y-4 pointer-events-auto pb-2"
          >
            <div>
              <p className="font-script text-3xl xl:text-4xl text-white/95 -rotate-2 mb-1 pl-1">
                Hello, I&apos;m
              </p>
              <h1 className="font-poster text-6xl xl:text-[4.65rem] leading-[0.86] tracking-[0.01em] uppercase text-white">
                PRAKHAR
                <br />
                PORWAL
              </h1>
            </div>

            <p className="font-poster text-xl xl:text-2xl tracking-wider uppercase leading-tight text-[#EF232E]">
              AI/ML ENGINEER &amp;
              <br />
              AGENTIC AI DEVELOPER
            </p>

            <p className="text-xs xl:text-sm text-white/72 leading-relaxed">
              {PROFILE.heroSummary}
            </p>

            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-white/75">
              <span className="h-2 w-2 rounded-full bg-[#EF232E]" />
              <span>Firozabad, India · B.Tech AI &amp; ML</span>
            </div>

            {/* Action Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <MagneticButton
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-full bg-[#E51924] hover:bg-[#ff2632] text-white px-5 py-2.5 text-xs xl:text-sm font-semibold shadow-[0_10px_30px_-8px_rgba(229,25,36,0.75)] transition-colors"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white px-4 py-2.5 text-xs xl:text-sm font-medium backdrop-blur-md transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#EF232E]" />
                <span>Resume</span>
              </MagneticButton>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prakhar Porwal on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-[#08080A] border border-white/15 text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prakhar Porwal on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-[#08080A] border border-white/15 text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Tagline & Verified Metrics Block */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-end justify-between h-full py-4 pointer-events-auto max-w-[260px]"
          >
            {/* Editorial Circle Callout */}
            <div className="mt-14 flex items-center gap-3 text-left bg-[#08080A]/65 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3">
              <span className="h-9 w-9 rounded-full border border-[#EF232E]/60 flex items-center justify-center shrink-0 text-[#EF232E]">
                <Plus className="w-4 h-4" />
              </span>
              <p className="text-xs text-white/80 leading-snug font-medium">
                {PROFILE.headlineLine1}
                <br />
                <span className="text-white/55">{PROFILE.headlineLine2}</span>
              </p>
            </div>

            {/* Verified Stats Column */}
            <div className="space-y-5 text-right pb-2">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="flex items-center justify-end gap-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/55 leading-tight">
                    <p className="text-white/80">{stat.label}</p>
                    <p>{stat.sublabel}</p>
                  </div>
                  <span className="font-poster text-4xl xl:text-[2.85rem] leading-none text-[#EF232E] min-w-[78px]">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Editorial Content (below portrait) */}
      <div className="lg:hidden relative z-30 max-w-2xl mx-auto w-full px-5 sm:px-8 -mt-10 space-y-5">
        <div>
          <p className="font-script text-3xl text-white/95 -rotate-2 mb-0.5">Hello, I&apos;m</p>
          <h1 className="font-poster text-5xl sm:text-6xl leading-[0.86] uppercase text-white">
            PRAKHAR PORWAL
          </h1>
          <p className="mt-2 font-poster text-xl sm:text-2xl tracking-wider uppercase text-[#EF232E]">
            AI/ML ENGINEER · AGENTIC AI · FULL STACK
          </p>
        </div>

        <p className="text-sm sm:text-base text-white/75 leading-relaxed">
          <span className="text-white font-medium">
            {PROFILE.headlineLine1} {PROFILE.headlineLine2}
          </span>{' '}
          {PROFILE.heroSummary}
        </p>

        {/* Verified Stats Row */}
        <div className="grid grid-cols-3 gap-3 pt-1 pb-1 border-y border-white/10 py-3">
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-poster text-3xl sm:text-4xl leading-none text-[#EF232E]">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] font-mono uppercase tracking-wider text-white/60 leading-tight">
                {stat.label} {stat.sublabel}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton
            onClick={scrollToProjects}
            className="inline-flex items-center gap-2 rounded-full bg-[#E51924] text-white px-5 py-3 text-sm font-semibold shadow-lg"
          >
            <span>Explore My Work</span>
            <ArrowDownRight className="w-4 h-4" />
          </MagneticButton>

          <MagneticButton
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 text-white px-5 py-3 text-sm font-medium"
          >
            <Download className="w-4 h-4 text-[#EF232E]" />
            <span>Download Resume</span>
          </MagneticButton>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Prakhar Porwal on GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 border border-white/15 text-white"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Prakhar Porwal on LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 border border-white/15 text-white"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Subtle bottom edge vignette transitioning cleanly into About (#EEEAFE) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[#08080A]"
      />
    </section>
  );
}
