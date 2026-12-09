import { motion, useReducedMotion } from 'framer-motion';
import {
  Brain,
  Cpu,
  Eye,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolioData';
import { AIShowcaseSection } from './AIShowcaseSection';
import { SectionReveal } from './SectionReveal';

const SKILL_BADGES = [
  { label: 'Py', name: 'Python', bg: 'bg-[#111318] text-white' },
  { label: 'FA', name: 'FastAPI', bg: 'bg-[#0F766E] text-white' },
  { label: 'Re', name: 'React', bg: 'bg-[#1D4ED8] text-white' },
  { label: 'AI', name: 'Gemini', bg: 'bg-[#E51924] text-white' },
  { label: 'CV', name: 'OpenCV', bg: 'bg-[#312E81] text-white' },
  { label: 'ML', name: 'scikit', bg: 'bg-[#EA580C] text-white' },
];

const PILLARS = [
  {
    icon: Workflow,
    title: 'Agentic Pipelines',
    desc: 'State-driven LLM workflows combining classification, retrieval, and human-in-the-loop approval.',
  },
  {
    icon: Brain,
    title: 'Applied ML & NLP',
    desc: 'Supervised learning, feature engineering, TF-IDF ranking, and FTS5 retrieval grounded in real data.',
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    desc: 'Production-oriented visual modeling using OpenCV, YOLOv8, and domain-tuned preprocessing.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Delivery',
    desc: 'FastAPI, Node.js, React, Tailwind CSS, JWT/OAuth, and Dockerized deployment end to end.',
  },
];

export function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="relative min-h-screen text-[#111318] overflow-hidden"
      style={{
        backgroundColor: '#F3F3EF',
        backgroundImage:
          'linear-gradient(to right, rgba(17, 19, 24, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 19, 24, 0.065) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      {/* Hidden SVG Filter for crisp jagged crimson sticker outline around Prakhar's transparent cutout */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="crimson-cutout-outline" x="-15%" y="-15%" width="130%" height="130%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="8" result="dilated" />
            <feFlood floodColor="#E51924" result="crimson" />
            <feComposite in="crimson" in2="dilated" operator="in" result="outline" />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Editorial Top Poster Masthead (inspired by Pinterest reference) */}
      <section className="relative pt-10 sm:pt-14 pb-10 sm:pb-14 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <div className="flex flex-col items-center text-center">
            <div className="w-full max-w-3xl flex items-center justify-between text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#111318]/75 mb-1">
              <span>AI/ML ENGINEER · FULL STACK</span>
              <span>2026</span>
            </div>

            <div className="relative flex items-center justify-center gap-1 sm:gap-2 select-none">
              <span
                className="uppercase text-[#111318] leading-none tracking-[-0.02em]"
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                  fontSize: 'clamp(3.2rem, 9.5vw, 6.75rem)',
                }}
              >
                PORTF
              </span>

              {/* Stylized Minimal Emblem substituting the 'O' */}
              <motion.span
                whileHover={shouldReduceMotion ? undefined : { rotate: 8, scale: 1.06 }}
                className="relative inline-flex items-center justify-center h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 rounded-full border-[4px] border-[#111318] bg-white shadow-md mx-0.5 overflow-hidden"
              >
                <img
                  src="/prakhar-blazer.jpg"
                  alt="Prakhar Porwal avatar"
                  className="h-full w-full object-cover object-top"
                />
              </motion.span>

              <span
                className="uppercase text-[#111318] leading-none tracking-[-0.02em]"
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                  fontSize: 'clamp(3.2rem, 9.5vw, 6.75rem)',
                }}
              >
                LIO
              </span>
            </div>

            {/* Minimal geometric editorial markers */}
            <div className="mt-4 flex items-center gap-4 text-[#111318]">
              <Sparkles className="w-5 h-5 fill-[#111318]" />
              <span className="h-2 w-2 rotate-45 bg-[#E51924]" />
              <Terminal className="w-5 h-5" />
            </div>
          </div>
        </SectionReveal>

        {/* 3-COLUMN COLLAGE STRIP: Red Selection Box Photo | HELLO + EDUCATION | SKILLS + EXPERIENCE */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* LEFT: 2nd Photo inside exact Red Figma Selection Bounding Box with 8 white square handles */}
          <SectionReveal className="lg:col-span-4 flex justify-center lg:justify-start">
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -4, rotate: -0.6 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-[290px] sm:max-w-[310px] p-1.5 border-[1.5px] border-[#E51924] bg-white/40 shadow-[0_22px_45px_-20px_rgba(17,19,24,0.28)]"
            >
              {/* 8 Resize Handles */}
              <span className="absolute -top-1.5 -left-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
              <span className="absolute -top-1.5 -right-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
              <span className="absolute top-1/2 -translate-y-1/2 -left-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
              <span className="absolute top-1/2 -translate-y-1/2 -right-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
              <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
              <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />

              <div className="relative overflow-hidden bg-white aspect-[4/5]">
                <img
                  src="/prakhar-blazer.jpg"
                  alt="Prakhar Porwal in formal blazer and TMU tie"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-2.5 right-2.5 rounded-full bg-[#111318]/85 text-white px-2.5 py-0.5 text-[10px] font-mono tracking-wider">
                  IMG_02 · ABOUT
                </div>
              </div>
            </motion.div>
          </SectionReveal>

          {/* CENTER: HELLO + Bio + EDUCATION */}
          <SectionReveal delay={0.08} className="lg:col-span-5 space-y-6">
            <div>
              <h1
                className="uppercase text-[#111318] leading-[0.88]"
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                  fontSize: 'clamp(3.6rem, 6vw, 4.8rem)',
                }}
              >
                HELLO
              </h1>
              <p className="mt-2 font-display text-base sm:text-lg font-bold text-[#111318]">
                Hi, I&apos;m Prakhar Porwal.
              </p>
              <div className="mt-3 space-y-3 text-sm sm:text-[15px] text-[#111318]/80 leading-relaxed">
                <p>
                  Building intelligent systems has never been just coursework for me — it&apos;s how I
                  turn complex engineering problems into practical, deployed software.
                </p>
                <p>
                  I specialize in machine learning, agentic LLM orchestration, retrieval-augmented
                  generation (RAG), NLP, and computer vision — paired with full-stack engineering in
                  FastAPI, Node.js, and React.
                </p>
                <p>
                  Currently pursuing my B.Tech in Artificial Intelligence, Machine Learning &amp; Deep
                  Learning at Teerthanker Mahaveer University while shipping production-ready AI systems.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-black/10">
              <h2
                className="uppercase text-[#111318] text-2xl sm:text-3xl tracking-wide"
                style={{ fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif" }}
              >
                EDUCATION
              </h2>
              <div className="mt-2.5 space-y-3">
                {EDUCATION.map((edu) => (
                  <div key={edu.id}>
                    <p className="text-sm font-bold text-[#111318]">{edu.degree}</p>
                    <p className="text-xs text-[#111318]/70">
                      {edu.institution} | {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* RIGHT: SKILLS ICON TILES + EXPERIENCE SUMMARY */}
          <SectionReveal delay={0.14} className="lg:col-span-3 space-y-7">
            <div>
              <h2
                className="uppercase text-[#111318] text-2xl sm:text-3xl tracking-wide"
                style={{ fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif" }}
              >
                SKILLS
              </h2>
              <div className="mt-3 grid grid-cols-3 gap-2.5 max-w-[230px]">
                {SKILL_BADGES.map((badge) => (
                  <div
                    key={badge.name}
                    title={badge.name}
                    className="group flex flex-col items-center gap-1"
                  >
                    <div
                      className={`h-14 w-14 rounded-2xl ${badge.bg} flex items-center justify-center font-display font-bold text-lg shadow-md transition-transform duration-200 group-hover:-translate-y-1`}
                    >
                      {badge.label}
                    </div>
                    <span className="text-[10px] font-mono text-[#111318]/65">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-black/10">
              <h2
                className="uppercase text-[#111318] text-2xl sm:text-3xl tracking-wide"
                style={{ fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif" }}
              >
                EXPERIENCE
              </h2>
              <div className="mt-3 space-y-3.5">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="text-xs leading-snug">
                    <p className="font-mono font-semibold text-[#E51924]">{exp.period}</p>
                    <p className="font-bold text-[#111318] mt-0.5">{exp.role}</p>
                    <p className="text-[#111318]/70">{exp.company}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* TORN-PAPER DARK BAND WITH CRIMSON-OUTLINED 1ST PHOTO (Home portrait!) */}
      <section className="relative my-6 sm:my-10 overflow-hidden">
        {/* Top Jagged Torn Paper Edge */}
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14 text-[#101013] -mb-px"
          aria-hidden="true"
        >
          <polygon
            fill="currentColor"
            points="0,34 48,18 96,38 152,14 210,36 268,20 330,42 390,15 450,35 512,18 570,40 635,12 700,32 768,16 830,38 895,14 960,36 1024,18 1090,42 1152,16 1218,34 1280,14 1344,36 1400,20 1440,30 1440,56 0,56"
          />
        </svg>

        {/* Dark Torn Paper Strip */}
        <div className="relative bg-[#101013] text-white pt-6 sm:pt-10 pb-0 overflow-hidden">
          {/* Subtle crumpled shadow wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,25,36,0.18),transparent_65%)]"
          />

          {/* Smooth Infinite Sliding White Marquee Backdrop Name */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center overflow-hidden"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 22, repeat: Infinity, ease: 'linear' }
              }
              className="flex w-max shrink-0 items-center whitespace-nowrap opacity-95 will-change-transform"
            >
              {[0, 1].map((track) => (
                <div key={track} className="flex items-center gap-10 pr-10 shrink-0">
                  <span
                    className="uppercase tracking-tight text-white"
                    style={{
                      fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                      fontSize: 'clamp(3.4rem, 9vw, 7.2rem)',
                    }}
                  >
                    PRAKHAR PORWAL ✶ ✦ PRAKHAR PORWAL ✶ ✦
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Centerpiece 1st Photo (from Home) with jagged crimson cutout sticker outline */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 flex justify-center items-end">
            <motion.img
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              src="/prakhar-hero.png"
              alt="Prakhar Porwal cutout portrait"
              className="w-[240px] sm:w-[300px] md:w-[330px] h-auto object-contain select-none -mb-6 sm:-mb-8"
              style={{
                filter: 'url(#crimson-cutout-outline) drop-shadow(0 18px 28px rgba(0,0,0,0.65))',
              }}
            />
          </div>
        </div>

        {/* Bottom Jagged Torn Paper Edge overlapping cleanly over lower edge */}
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="relative z-20 block w-full h-10 sm:h-14 text-[#101013] -mt-px"
          aria-hidden="true"
        >
          <polygon
            fill="currentColor"
            points="0,0 1440,0 1440,22 1388,42 1330,18 1268,40 1205,14 1142,36 1080,18 1018,44 956,16 892,38 828,14 764,34 700,18 638,42 572,14 508,36 444,16 382,40 318,18 254,38 192,16 128,42 64,20 0,32"
          />
        </svg>
      </section>

      {/* LIVE CAPABILITY TOPOLOGY (Kept intact, themed to match About Me paper-grid + crimson + ink) */}
      <AIShowcaseSection theme="paper" />

      {/* Engineering Pillars & Academic Snapshot in Paper-Grid Theme */}
      <section className="py-12 sm:py-16 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <SectionReveal key={pillar.title} delay={index * 0.06}>
                <div className="h-full rounded-3xl border border-[#111318]/12 bg-white/90 p-6 shadow-sm hover:border-[#E51924]/50 transition-colors">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E51924]/10 border border-[#E51924]/20 text-[#E51924] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111318] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#111318]/72 leading-relaxed">{pillar.desc}</p>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal delay={0.18}>
          <div className="mt-6 rounded-3xl bg-[#111318] text-white p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-[#E51924] flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display text-base sm:text-lg font-bold">
                  End-to-End Engineering Philosophy
                </p>
                <p className="text-xs sm:text-sm text-white/70">
                  Preprocessing → Supervised / LLM Modeling → FastAPI Backend → Production UI
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#E51924]" />
                TMU B.Tech AI &amp; ML
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#E51924]" />
                Firozabad, IN
              </span>
            </div>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
