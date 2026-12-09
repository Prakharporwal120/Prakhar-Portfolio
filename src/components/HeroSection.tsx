import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Plus } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LeetCodeIcon } from './LeetCodeIcon';
import { MagneticButton } from './MagneticButton';

const HERO_STATS = [
  { value: '~97%', label: 'RESOLVEAI', sublabel: 'ACCURACY' },
  { value: '89%+', label: 'ML MODEL', sublabel: 'ACCURACY' },
  { value: '03', label: 'INDUSTRY', sublabel: 'INTERNSHIPS' },
];

interface HeroSectionProps {
  onExploreProjects: () => void;
}

export function HeroSection({ onExploreProjects }: HeroSectionProps) {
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

  return (
    <section
      id="home"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-10 sm:pb-12 overflow-hidden bg-[#08080A] text-white"
    >
      {/* Studio Crimson Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[840px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,25,36,0.28),rgba(130,10,18,0.1)_52%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* Top Micro Editorial Header */}
      <div className="relative z-30 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-1 sm:pt-3 flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase text-white/65">
        <div className="leading-tight">
          <p className="text-white/90 font-medium">AI/ML ENGINEER</p>
          <p className="text-white/50">FULL STACK DEVELOPER</p>
        </div>

        <div className="flex items-center gap-2.5 text-right">
          <span className="hidden sm:inline text-white/80">OPEN TO OPPORTUNITIES</span>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#E51924]/60 text-[#E51924]">
            <Plus className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Main Poster Canvas */}
      <div className="relative flex-1 flex items-center justify-center max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-12 my-2 sm:my-0">
        {/* Giant Background "PORTFOLIO" SVG — guaranteed unclipped P..O at every width */}
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: parallax.x * -16,
                  y: parallax.y * -8,
                }
          }
          transition={{ type: 'spring', stiffness: 120, damping: 24 }}
          className="pointer-events-none select-none absolute inset-x-3 sm:inset-x-6 lg:inset-x-10 top-[2%] sm:top-[2%] z-10 flex justify-center"
        >
          <svg
            viewBox="0 0 1200 255"
            className="w-full h-auto max-h-[290px] sm:max-h-[340px] lg:max-h-[390px] overflow-visible"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="portfolio-crimson-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F01E28" />
                <stop offset="52%" stopColor="#C1121B" />
                <stop offset="100%" stopColor="#08080A" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            <text
              x="600"
              y="222"
              textAnchor="middle"
              textLength="1168"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#portfolio-crimson-grad)"
              style={{
                fontFamily: "'Bebas Neue', 'Anton', Impact, 'Arial Narrow', sans-serif",
                fontSize: '250px',
                fontWeight: 700,
                letterSpacing: '0.015em',
              }}
            >
              PORTFOLIO
            </text>
          </svg>
        </motion.div>

        {/* Centerpiece Cutout Portrait (layered OVER giant PORTFOLIO text) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{
            opacity: 1,
            y: shouldReduceMotion ? 0 : parallax.y * 8,
            x: shouldReduceMotion ? 0 : parallax.x * 12,
            scale: 1,
          }}
          transition={{
            opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            x: { type: 'spring', stiffness: 130, damping: 24 },
            y: { type: 'spring', stiffness: 130, damping: 24 },
          }}
          className="relative z-20 flex justify-center items-end w-full pointer-events-none mt-12 sm:mt-16 lg:mt-20"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[18%] w-[260px] sm:w-[350px] h-[260px] sm:h-[350px] rounded-full bg-[#E51924]/22 blur-[75px]"
          />
          <img
            src="/prakhar-hero.png"
            alt="Prakhar Porwal — AI/ML Engineer and Full Stack Developer"
            className="relative z-10 w-[285px] sm:w-[360px] md:w-[410px] lg:w-[440px] xl:w-[480px] h-auto object-contain select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.92)]"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, black 72%, rgba(0,0,0,0.85) 86%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, black 72%, rgba(0,0,0,0.85) 86%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Left & Right Foreground Editorial Columns */}
        <div className="hidden lg:flex absolute inset-x-10 xl:inset-x-12 bottom-6 top-20 z-30 items-end justify-between pointer-events-none">
          {/* Left Identity & CTA Block */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[390px] xl:max-w-[430px] space-y-3.5 pointer-events-auto pb-2"
          >
            <div>
              <p className="font-script text-3xl xl:text-4xl text-white/95 -rotate-2 mb-0.5 pl-1">
                Hello, I&apos;m
              </p>
              <h1
                className="uppercase text-white leading-[0.86] tracking-[0.01em]"
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, 'Arial Narrow', sans-serif",
                  fontSize: 'clamp(3.6rem, 4.7vw, 4.9rem)',
                }}
              >
                PRAKHAR
                <br />
                PORWAL
              </h1>
            </div>

            <p
              className="text-xl xl:text-2xl tracking-wider uppercase leading-tight text-[#EF232E]"
              style={{
                fontFamily: "'Bebas Neue', 'Anton', Impact, 'Arial Narrow', sans-serif",
              }}
            >
              AI/ML ENGINEER &amp;
              <br />
              AGENTIC AI DEVELOPER
            </p>

            <p className="text-xs xl:text-sm text-white/75 leading-relaxed max-w-[360px]">
              {PROFILE.heroSummary}
            </p>

            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-white/75">
              <span className="h-2 w-2 rounded-full bg-[#EF232E]" />
              <span>Firozabad, India · B.Tech AI &amp; ML</span>
            </div>

            {/* Single-row Action Controls */}
            <div className="flex flex-nowrap items-center gap-2.5 pt-1">
              <MagneticButton
                onClick={onExploreProjects}
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#E51924] hover:bg-[#ff2632] text-white px-5 py-2.5 text-xs xl:text-sm font-semibold shadow-[0_10px_30px_-8px_rgba(229,25,36,0.75)] transition-colors"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white px-4 py-2.5 text-xs xl:text-sm font-medium backdrop-blur-md transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#EF232E]" />
                <span>Resume</span>
              </MagneticButton>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prakhar Porwal on GitHub"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-[#08080A] border border-white/15 text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prakhar Porwal on LinkedIn"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-[#08080A] border border-white/15 text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Prakhar Porwal on LeetCode"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-[#08080A] border border-white/15 text-white transition-colors"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Tagline & Verified Metrics Block */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-end justify-between h-full py-4 pointer-events-auto max-w-[270px]"
          >
            <div className="mt-20 flex items-center gap-3 text-left bg-[#08080A]/70 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3">
              <span className="h-9 w-9 rounded-full border border-[#EF232E]/60 flex items-center justify-center shrink-0 text-[#EF232E]">
                <Plus className="w-4 h-4" />
              </span>
              <p className="text-xs text-white/85 leading-snug font-medium">
                {PROFILE.headlineLine1}
                <br />
                <span className="text-white/55">{PROFILE.headlineLine2}</span>
              </p>
            </div>

            <div className="space-y-5 text-right pb-2">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="flex items-center justify-end gap-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/55 leading-tight">
                    <p className="text-white/85">{stat.label}</p>
                    <p>{stat.sublabel}</p>
                  </div>
                  <span
                    className="leading-none text-[#EF232E] min-w-[76px]"
                    style={{
                      fontFamily: "'Bebas Neue', 'Anton', Impact, 'Arial Narrow', sans-serif",
                      fontSize: 'clamp(2.25rem, 3vw, 2.95rem)',
                    }}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Editorial Content */}
      <div className="lg:hidden relative z-30 max-w-2xl mx-auto w-full px-5 sm:px-8 -mt-10 space-y-5">
        <div>
          <p className="font-script text-3xl text-white/95 -rotate-2 mb-0.5">Hello, I&apos;m</p>
          <h1
            className="text-5xl sm:text-6xl leading-[0.86] uppercase text-white"
            style={{
              fontFamily: "'Bebas Neue', 'Anton', Impact, 'Arial Narrow', sans-serif",
            }}
          >
            PRAKHAR PORWAL
          </h1>
          <p
            className="mt-2 text-xl sm:text-2xl tracking-wider uppercase text-[#EF232E]"
            style={{
              fontFamily: "'Bebas Neue', 'Anton', Impact, 'Arial Narrow', sans-serif",
            }}
          >
            AI/ML ENGINEER · AGENTIC AI · FULL STACK
          </p>
        </div>

        <p className="text-sm sm:text-base text-white/75 leading-relaxed">
          <span className="text-white font-medium">
            {PROFILE.headlineLine1} {PROFILE.headlineLine2}
          </span>{' '}
          {PROFILE.heroSummary}
        </p>

        <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-3">
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <p
                className="text-3xl sm:text-4xl leading-none text-[#EF232E]"
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, 'Arial Narrow', sans-serif",
                }}
              >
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
            onClick={onExploreProjects}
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
          <a
            href={PROFILE.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Prakhar Porwal on LeetCode"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 border border-white/15 text-white"
          >
            <LeetCodeIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
