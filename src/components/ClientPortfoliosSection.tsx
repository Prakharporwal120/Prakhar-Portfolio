import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Layout,
  Palette,
  Rocket,
  Sparkles,
  X,
} from 'lucide-react';
import { CLIENT_PORTFOLIOS, ClientPortfolioItem, PROFILE } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';
import { TiltCard } from './TiltCard';

interface ClientPortfoliosSectionProps {
  onOpenPage?: () => void;
  onNavigateContact?: () => void;
  standalone?: boolean;
}

function FourPointStar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
    </svg>
  );
}

const DELIVERED_SERVICES = [
  { icon: Palette, label: 'Bespoke Themes' },
  { icon: Layers, label: '3D & Motion' },
  { icon: Layout, label: 'Editorial UI' },
  { icon: Rocket, label: 'Live Hosting' },
];

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

export function ClientPortfoliosSection({
  onOpenPage,
  onNavigateContact,
  standalone = false,
}: ClientPortfoliosSectionProps) {
  const [activeClient, setActiveClient] = useState<ClientPortfolioItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeClient) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveClient(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeClient]);

  const caseBriefModal = (
    <AnimatePresence>
      {activeClient && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          className={`fixed inset-0 z-[90] backdrop-blur-md flex items-center justify-center p-4 sm:p-6 ${
            standalone ? 'bg-[#061838]/75' : 'bg-black/80'
          }`}
          onClick={() => setActiveClient(null)}
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-[2rem] shadow-2xl p-6 sm:p-8 max-h-[88vh] overflow-y-auto ${
              standalone
                ? 'bg-gradient-to-br from-[#F8FBFF] via-[#EAF3FF] to-[#D6E7FF] border border-white text-[#0A2C63]'
                : 'bg-[#121217] border border-white/12 text-white'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveClient(null)}
              aria-label="Close case brief"
              className={`absolute top-5 right-5 h-9 w-9 rounded-full border flex items-center justify-center transition-colors ${
                standalone
                  ? 'bg-white/90 hover:bg-[#0A2C63] text-[#0A2C63] hover:text-white border-[#0A2C63]/15'
                  : 'bg-white/[0.06] hover:bg-[#E51924] text-white border-white/12'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-[0.14em] ${
                standalone
                  ? 'bg-[#0A2C63] text-white'
                  : 'bg-[#E51924]/15 border border-[#E51924]/30 text-[#FF858B]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Client Case Brief · {activeClient.year}</span>
            </span>

            <h3
              className={`mt-4 font-display text-2xl sm:text-3xl font-bold ${
                standalone ? 'text-[#0A2C63]' : 'text-white'
              }`}
            >
              {activeClient.clientName} — {activeClient.projectTitle}
            </h3>
            <p className={`mt-1 text-sm font-medium ${standalone ? 'text-[#1D5BB8]' : 'text-[#EF232E]'}`}>
              {activeClient.tagline}
            </p>

            <p
              className={`mt-4 text-sm sm:text-base leading-relaxed ${
                standalone ? 'text-[#133A76]/90' : 'text-white/75'
              }`}
            >
              {activeClient.summary}
            </p>

            <div
              className={`mt-5 rounded-2xl border p-4 sm:p-5 ${
                standalone
                  ? 'bg-white/85 border-[#154B9E]/15'
                  : 'bg-white/[0.04] border-white/10'
              }`}
            >
              <p
                className={`text-xs font-mono uppercase tracking-[0.14em] font-semibold mb-3 ${
                  standalone ? 'text-[#1D5BB8]' : 'text-[#EF232E]'
                }`}
              >
                Key Deliverables &amp; Highlights
              </p>
              <ul className={`space-y-2.5 text-sm ${standalone ? 'text-[#0D2E63]' : 'text-white/85'}`}>
                {activeClient.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        standalone ? 'text-[#1D5BB8]' : 'text-[#EF232E]'
                      }`}
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeClient.tech.map((t) => (
                <span
                  key={t}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    standalone
                      ? 'bg-white border-[#154B9E]/15 text-[#0A2C63]'
                      : 'bg-white/[0.06] border-white/12 text-white/90'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>

            <div
              className={`mt-6 pt-5 border-t flex flex-wrap items-center gap-3 ${
                standalone ? 'border-[#154B9E]/15' : 'border-white/10'
              }`}
            >
              <a
                href={activeClient.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  standalone
                    ? 'bg-[#0A2C63] hover:bg-[#1D5BB8] text-white'
                    : 'bg-[#E51924] hover:bg-[#ff2632] text-white'
                }`}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Live Portfolio</span>
              </a>
              <a
                href={activeClient.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  standalone
                    ? 'bg-white hover:bg-[#0A2C63] text-[#0A2C63] hover:text-white border-[#0A2C63]/20'
                    : 'bg-white text-[#08080A] hover:bg-[#E51924] hover:text-white border-transparent'
                }`}
              >
                <Github className="w-4 h-4" />
                <span>View Repository</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // HOME PAGE SECTION: Matches the dark Home theme (#08080A / #121217 / #E51924)
  if (!standalone) {
    return (
      <section
        id="client-works"
        className="relative py-20 sm:py-28 bg-[#08080A] text-white border-t border-white/8"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <SectionReveal className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>08 · Client Deliveries</span>
                </span>
                {onOpenPage && (
                  <button
                    type="button"
                    onClick={onOpenPage}
                    className="inline-flex items-center gap-1 text-xs font-mono text-white/55 hover:text-[#EF232E] transition-colors"
                  >
                    <span>Open Client Work Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
                Client Portfolios &amp; Live Builds.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/68 leading-relaxed">
                Production portfolios designed, engineered, and deployed end-to-end for real
                clients — a proud milestone alongside my core AI and full-stack work.
              </p>
            </SectionReveal>

            {onOpenPage && (
              <SectionReveal delay={0.08}>
                <button
                  type="button"
                  onClick={onOpenPage}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#08080A] px-5 py-3 text-sm font-semibold hover:bg-[#E51924] hover:text-white transition-colors shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Explore Blue Showcase Theme</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </SectionReveal>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {CLIENT_PORTFOLIOS.map((client, idx) => (
              <SectionReveal key={client.id} delay={idx * 0.08}>
                <TiltCard maxTilt={3.5} className="h-full">
                  <article className="h-full rounded-[2rem] border border-white/10 bg-[#121217] p-6 sm:p-8 shadow-xl hover:border-[#E51924]/40 transition-all duration-300 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="h-12 w-12 rounded-2xl bg-[#E51924]/15 border border-[#E51924]/25 text-[#EF232E] font-display font-bold text-lg flex items-center justify-center shrink-0">
                            {getInitials(client.clientName)}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                                {client.clientName}
                              </h3>
                              <span className="rounded-full bg-[#E51924]/15 border border-[#E51924]/30 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#FF858B]">
                                {client.year}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-white/65">{client.clientRole}</p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/12 px-3 py-1 text-xs font-medium text-white/85">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          <span>{client.deliveryType}</span>
                        </span>
                      </div>

                      <div className="rounded-2xl bg-[#0B0B0E] border border-white/10 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/8">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="flex items-center gap-1">
                              <span className="h-2 w-2 rounded-full bg-white/25" />
                              <span className="h-2 w-2 rounded-full bg-white/25" />
                              <span className="h-2 w-2 rounded-full bg-white/25" />
                            </span>
                            <span className="text-xs font-mono text-white/70 truncate">
                              {client.liveUrl.replace('https://', '')}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5" title="Delivered Color System">
                            {client.palettePreview.map((hex) => (
                              <span
                                key={hex}
                                style={{ backgroundColor: hex }}
                                className="h-3.5 w-3.5 rounded-full border border-white/20"
                              />
                            ))}
                          </div>
                        </div>

                        <div className="pt-3.5 grid grid-cols-3 gap-2.5">
                          {client.featuredMetrics.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl bg-white/[0.04] border border-white/8 px-3 py-2.5 text-center"
                            >
                              <p className="font-display text-sm sm:text-base font-bold text-[#EF232E]">
                                {m.value}
                              </p>
                              <p className="text-[11px] text-white/55 mt-0.5">{m.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#EF232E] font-semibold">
                          {client.projectTitle}
                        </p>
                        <p className="mt-2 text-sm text-white/72 leading-relaxed">
                          {client.summary}
                        </p>
                      </div>

                      <ul className="space-y-2 text-xs sm:text-sm text-white/80">
                        {client.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#EF232E] shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {client.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-medium text-white/85"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={client.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#E51924] hover:bg-[#ff2632] text-white px-5 py-2 text-xs sm:text-sm font-semibold transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        <a
                          href={client.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-white text-[#08080A] px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-[#E51924] hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub Repo</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setActiveClient(client)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] border border-white/12 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#EF232E]/50 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#EF232E]" />
                          <span>Case Brief</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>

        {caseBriefModal}
      </section>
    );
  }

  // STANDALONE DEDICATED PAGE (#/clients): Sky-Blue & Royal-Navy Theme from reference image
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#5B89C8] via-[#4C7BBF] to-[#3B6AB0] text-[#0A2C63] py-12 sm:py-16 min-h-screen">
      {/* Ambient soft blue board glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[420px] rounded-full bg-[#A8CCFF]/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 w-[560px] h-[420px] rounded-full bg-[#0A2C63]/35 blur-[130px]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-7">
        {/* TOP HERO POSTER PANEL */}
        <SectionReveal>
          <div className="relative rounded-[2rem] bg-gradient-to-br from-[#F4F8FF] via-[#DCEBFF] to-[#C2DCFF] border border-white/70 shadow-[0_26px_60px_-18px_rgba(9,32,74,0.45)] px-6 sm:px-10 lg:px-14 py-9 sm:py-12 overflow-hidden">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 220"
              className="pointer-events-none absolute -top-6 -right-8 w-56 sm:w-80 text-[#1D5BB8] opacity-90"
              fill="currentColor"
            >
              <path d="M85,0 C140,85 215,115 310,112 C365,110 398,135 420,168 L420,0 Z" />
              <path
                d="M140,0 C190,62 252,85 332,84 C372,83 402,102 420,128"
                fill="none"
                stroke="#85B6F7"
                strokeWidth="3"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 380 140"
              className="pointer-events-none absolute -bottom-6 -left-6 w-52 sm:w-72 text-[#1D5BB8] opacity-85"
              fill="currentColor"
            >
              <path d="M0,140 L0,35 C55,20 112,48 165,86 C215,122 288,125 380,140 Z" />
            </svg>

            <FourPointStar className="pointer-events-none absolute top-10 left-[55%] w-5 h-5 text-[#0D387A]/80" />
            <FourPointStar className="pointer-events-none absolute top-28 left-8 sm:left-16 w-4 h-4 text-[#0D387A]/75" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-medium text-[#0D387A]/85">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0D387A] text-white px-3.5 py-1 text-xs font-mono uppercase tracking-[0.16em]">
                    <Award className="w-3.5 h-3.5" />
                    <span>08 · Client Achievement</span>
                  </span>
                  <span className="font-semibold text-[#0A2C63]">Freelance &amp; Client Builds</span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D387A]/10 px-3.5 py-1 text-xs font-mono text-[#0A2C63]">
                  <span>2026 Client Delivery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="mt-7 sm:mt-9 text-center max-w-4xl mx-auto">
                <div className="relative inline-block">
                  <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-[-0.04em] leading-[0.94] text-[#0A2C63] lowercase select-none">
                    client works
                  </h1>
                  <span
                    style={{ fontFamily: "'Caveat', cursive" }}
                    className="block sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-1/2 sm:-translate-y-1/2 mt-1 sm:mt-0 text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold text-white drop-shadow-[0_4px_14px_rgba(10,44,99,0.55)] whitespace-nowrap -rotate-2"
                  >
                    Crafted by Prakhar
                  </span>
                </div>

                <p className="mt-5 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base text-[#133A76]/85 leading-relaxed font-medium">
                  Beyond my own AI &amp; engineering projects, designing and shipping production
                  portfolios for real clients is a milestone I&apos;m proud of — each built from
                  scratch with custom visual identity, 3D/motion polish, and live Vercel deployment.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#0D387A]/15 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-[#0A2C63]">
                <div className="flex items-center justify-center gap-2.5">
                  <span className="h-7 w-7 rounded-full bg-[#0A2C63] text-white flex items-center justify-center shrink-0">
                    <Award className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-semibold">2 Client Portfolios</span>
                </div>
                <div className="flex items-center justify-center gap-2.5">
                  <span className="h-7 w-7 rounded-full bg-[#0A2C63] text-white flex items-center justify-center shrink-0">
                    <Globe className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-semibold">Live on Vercel</span>
                </div>
                <div className="flex items-center justify-center gap-2.5">
                  <span className="h-7 w-7 rounded-full bg-[#0A2C63] text-white flex items-center justify-center shrink-0">
                    <Code2 className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-semibold">React · TS · Three.js</span>
                </div>
                <div className="flex items-center justify-center gap-2.5">
                  <span className="h-7 w-7 rounded-full bg-[#0A2C63] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-semibold">100% Custom Themes</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* TWO CLIENT PORTFOLIO BENTO CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {CLIENT_PORTFOLIOS.map((client, idx) => (
            <SectionReveal key={client.id} delay={idx * 0.08}>
              <TiltCard maxTilt={3} className="h-full">
                <article className="relative h-full rounded-[2rem] bg-gradient-to-br from-[#F8FBFF] via-[#EBF3FF] to-[#D6E7FF] border border-white/80 p-6 sm:p-8 shadow-[0_24px_55px_-18px_rgba(9,32,74,0.42)] flex flex-col justify-between overflow-hidden">
                  <FourPointStar className="pointer-events-none absolute top-6 right-6 w-4 h-4 text-[#1D5BB8]/45" />

                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#0A2C63] to-[#2362C7] text-white font-display font-bold text-lg flex items-center justify-center shadow-md shrink-0">
                          {getInitials(client.clientName)}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2C63] leading-tight">
                              {client.clientName}
                            </h2>
                            <span className="rounded-full bg-[#1D5BB8]/12 border border-[#1D5BB8]/25 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#154B9E]">
                              {client.year}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-medium text-[#24539E]">
                            {client.clientRole}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#1D5BB8]/20 px-3 py-1 text-xs font-semibold text-[#0A2C63] shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>{client.deliveryType}</span>
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white/90 border border-[#154B9E]/15 p-4 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#154B9E]/10">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="flex items-center gap-1">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/80" />
                          </span>
                          <span className="text-xs font-mono text-[#1D4C96] truncate">
                            {client.liveUrl.replace('https://', '')}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5" title="Delivered Color System">
                          {client.palettePreview.map((hex) => (
                            <span
                              key={hex}
                              style={{ backgroundColor: hex }}
                              className="h-4 w-4 rounded-full border border-black/15 shadow-sm"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="pt-3.5 grid grid-cols-3 gap-2.5">
                        {client.featuredMetrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl bg-[#EEF5FF] border border-[#154B9E]/10 px-3 py-2.5 text-center"
                          >
                            <p className="font-display text-sm sm:text-base font-bold text-[#0A2C63]">
                              {m.value}
                            </p>
                            <p className="text-[11px] text-[#285399]/80 mt-0.5">{m.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D5BB8] font-semibold">
                        {client.projectTitle}
                      </p>
                      <p className="mt-2 text-sm sm:text-[15px] text-[#12336B]/85 leading-relaxed">
                        {client.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-[#0D2E63]/90">
                      {client.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#1D5BB8] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#154B9E]/15 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {client.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/90 border border-[#154B9E]/15 px-3 py-1 text-xs font-medium text-[#0A2C63]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={client.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#0A2C63] hover:bg-[#1D5BB8] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors shadow-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Site</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <a
                        href={client.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#0A2C63] text-[#0A2C63] hover:text-white border border-[#0A2C63]/20 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repo</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setActiveClient(client)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#D7E7FF] hover:bg-[#C2DBFF] text-[#0A2C63] px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Case Brief</span>
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </SectionReveal>
          ))}
        </div>

        {/* BOTTOM BENTO ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <SectionReveal className="lg:col-span-6">
            <div className="h-full rounded-[2rem] bg-gradient-to-br from-[#F7FAFF] via-[#E8F2FF] to-[#D4E6FF] border border-white/80 p-6 sm:p-8 shadow-[0_20px_48px_-16px_rgba(9,32,74,0.38)] flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2C63]">
                  What I Deliver for Clients
                </h2>
                <p className="mt-1.5 text-sm text-[#1D4C96]/85">
                  Full-cycle design-to-deployment execution tailored to each client&apos;s personal brand.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {DELIVERED_SERVICES.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <div
                      key={svc.label}
                      className="rounded-2xl bg-[#D7E7FF]/80 border border-[#154B9E]/12 p-4 text-center flex flex-col items-center gap-2.5"
                    >
                      <span className="h-10 w-10 rounded-xl bg-[#0A2C63] text-white flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-semibold text-[#0A2C63] leading-tight">
                        {svc.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08} className="lg:col-span-6">
            <div className="relative h-full rounded-[2rem] bg-gradient-to-br from-[#F7FAFF] via-[#E8F2FF] to-[#CFE3FF] border border-white/80 p-6 sm:p-8 shadow-[0_20px_48px_-16px_rgba(9,32,74,0.38)] overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 220 140"
                className="pointer-events-none absolute -bottom-4 -right-4 w-44 text-[#1D5BB8] opacity-85"
                fill="currentColor"
              >
                <path d="M220,140 L30,140 C85,112 125,65 170,40 C192,28 208,16 220,0 Z" />
              </svg>

              <div className="relative z-10 max-w-sm">
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#1D5BB8] font-semibold">
                  Design · Create · Ship
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#0A2C63] leading-[1.05]">
                  Let&apos;s Work <span className="text-[#1D5BB8]">Together!</span>
                </h2>
                <p className="mt-2.5 text-sm text-[#133A76]/85">
                  Looking for a custom 3D, AI-powered, or editorial web portfolio built and deployed?
                </p>
              </div>

              <div className="relative z-10 flex flex-col gap-2.5 shrink-0">
                {onNavigateContact ? (
                  <button
                    type="button"
                    onClick={onNavigateContact}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A2C63] hover:bg-[#1D5BB8] text-white px-5 py-3 text-sm font-semibold transition-colors shadow-md"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A2C63] hover:bg-[#1D5BB8] text-white px-5 py-3 text-sm font-semibold transition-colors shadow-md"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/90 hover:bg-white text-[#0A2C63] border border-[#0A2C63]/20 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>More on GitHub</span>
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>

      {caseBriefModal}
    </div>
  );
}
