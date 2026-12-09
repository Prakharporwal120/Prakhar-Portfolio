import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';
import { TiltCard } from './TiltCard';

const TYPE_META: Record<
  AchievementItem['type'],
  { icon: typeof Award; badgeClass: string }
> = {
  Certification: {
    icon: Award,
    badgeClass: 'bg-[#F3E6DA] text-[#9A523B] border-[#B56D52]/25',
  },
  Hackathon: {
    icon: Trophy,
    badgeClass: 'bg-[#231F1D] text-[#F8F1E5] border-[#231F1D]',
  },
  Leadership: {
    icon: Users,
    badgeClass: 'bg-white text-[#231F1D] border-[#231F1D]/20',
  },
  'Extra-Curricular': {
    icon: Award,
    badgeClass: 'bg-[#EDE3D5] text-[#7C412B] border-[#B56D52]/30',
  },
};

function ParchmentParticles() {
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

    const particles = Array.from({ length: w < 768 ? 14 : 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -0.1 - Math.random() * 0.2,
      alpha: 0.14 + Math.random() * 0.25,
      ring: Math.random() > 0.72,
    }));

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) p.y = h + 20;
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;

        if (p.ring) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(181, 109, 82, ${p.alpha * 0.85})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.8);
          grad.addColorStop(0, `rgba(181, 109, 82, ${p.alpha})`);
          grad.addColorStop(1, 'rgba(181, 109, 82, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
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

export function AchievementsPage() {
  const [filterType, setFilterType] = useState<'All' | AchievementItem['type']>('All');
  const [selectedCert, setSelectedCert] = useState<AchievementItem | null>(null);

  const visibleItems = useMemo(() => {
    if (filterType === 'All') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((item) => item.type === filterType);
  }, [filterType]);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const currentIdx = selectedCert
    ? ACHIEVEMENTS.findIndex((a) => a.id === selectedCert.id)
    : -1;
  const stepCert = (dir: 1 | -1) => {
    if (currentIdx < 0) return;
    const nextIdx = (currentIdx + dir + ACHIEVEMENTS.length) % ACHIEVEMENTS.length;
    setSelectedCert(ACHIEVEMENTS[nextIdx]);
  };

  const lightboxModal = (
    <AnimatePresence>
      {selectedCert && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C1816]/75 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FBF7EF] text-[#231F1D] border border-[#231F1D]/15 shadow-2xl p-6 sm:p-8"
          >
            {/* Header with non-overlapping Close button */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#231F1D]/10">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#B56D52] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {selectedCert.type} · Folio Credential
                </span>
                <h3
                  id="cert-modal-title"
                  className="mt-1 text-2xl sm:text-3xl font-semibold text-[#231F1D]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {selectedCert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#B56D52]">
                  {selectedCert.issuer}
                  {selectedCert.date ? ` · ${selectedCert.date}` : ''}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCert(null);
                }}
                aria-label="Close certificate folio"
                className="relative z-30 h-10 w-10 shrink-0 rounded-full bg-white border border-[#231F1D]/15 hover:bg-[#231F1D] hover:text-white flex items-center justify-center text-[#231F1D] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Full High-Res Certificate Viewer */}
            {selectedCert.certificateImage && (
              <div className="mt-5 rounded-2xl bg-white border border-[#231F1D]/12 p-3 sm:p-4 shadow-inner">
                <img
                  src={selectedCert.certificateImage}
                  alt={`${selectedCert.title} official certificate`}
                  className="w-full max-h-[54vh] object-contain mx-auto rounded-xl"
                />
              </div>
            )}

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-[#231F1D]/80 leading-relaxed">{selectedCert.detail}</p>
                {selectedCert.credentialMeta && (
                  <p className="text-xs font-mono text-[#B56D52] font-medium">
                    {selectedCert.credentialMeta}
                  </p>
                )}
              </div>

              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B56D52] hover:bg-[#9A523B] text-white px-4 py-2 text-xs font-semibold shrink-0 transition-colors"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#231F1D]/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepCert(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#231F1D]/15 hover:bg-[#231F1D] hover:text-white px-4 py-2 text-xs font-medium transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepCert(1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#231F1D]/15 hover:bg-[#231F1D] hover:text-white px-4 py-2 text-xs font-medium transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="text-xs font-mono uppercase tracking-wider text-[#231F1D]/65 hover:text-[#231F1D]"
              >
                Close Folio
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="relative min-h-screen bg-[#F8F1E5] text-[#231F1D] overflow-hidden">
      <ParchmentParticles />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-24">
        {/* Editorial Parchment Header (matching 7th reference image) */}
        <SectionReveal>
          <div className="pb-8 border-b border-[#231F1D]/15">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#B56D52] font-semibold">
              <span className="h-px w-8 bg-[#B56D52]" />
              <span>CHAPTER 07 · RECOGNITION</span>
            </div>

            <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <h1
                className="text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.02] tracking-tight text-[#231F1D] font-normal"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Certifications &amp;{' '}
                <span className="italic text-[#B56D52]">Participation</span>
              </h1>

              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#231F1D]/60 lg:pb-2">
                SELECT A CREDENTIAL TO INSPECT FOLIO
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Filter Strip */}
        <SectionReveal delay={0.05} className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              ['All', 'Certification', 'Hackathon', 'Leadership', 'Extra-Curricular'] as const
            ).map((tab) => {
              const active = filterType === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterType(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                    active
                      ? 'bg-[#231F1D] text-[#F8F1E5] border-[#231F1D] shadow-sm'
                      : 'bg-white/75 text-[#231F1D]/75 border-[#231F1D]/15 hover:border-[#B56D52] hover:text-[#231F1D]'
                  }`}
                >
                  {tab === 'All' ? `All Credentials (${ACHIEVEMENTS.length})` : tab}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-[#B56D52] font-medium">
            {ACHIEVEMENTS.length} Verified Certificates Attached · Click any card to view full-size
          </span>
        </SectionReveal>

        {/* Folio Credential Grid with Real Certificate Previews */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item, idx) => {
            const meta = TYPE_META[item.type];
            const Icon = meta.icon;

            return (
              <SectionReveal key={item.id} delay={idx * 0.05}>
                <TiltCard maxTilt={4} className="h-full">
                  <article
                    onClick={() => setSelectedCert(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCert(item);
                      }
                    }}
                    className="group cursor-pointer h-full rounded-3xl border border-[#231F1D]/12 bg-[#FCF9F2]/95 p-5 sm:p-6 shadow-[0_18px_40px_-24px_rgba(35,31,30,0.2)] hover:border-[#B56D52] hover:shadow-[0_26px_55px_-22px_rgba(181,109,82,0.3)] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono font-medium ${meta.badgeClass}`}
                        >
                          <Icon className="w-3 h-3" />
                          {item.type}
                        </span>
                        {item.date && (
                          <span className="text-[11px] font-mono text-[#231F1D]/55">
                            {item.date}
                          </span>
                        )}
                      </div>

                      {/* Real Certificate Framed Thumbnail */}
                      {item.certificateImage && (
                        <div className="relative mb-5 rounded-2xl overflow-hidden bg-white border border-[#231F1D]/12 aspect-[16/11] p-2 shadow-sm">
                          <img
                            src={item.certificateImage}
                            alt={`${item.title} certificate preview`}
                            loading="lazy"
                            className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-[#231F1D]/85 text-[#F8F1E5] px-2.5 py-1 text-[10px] font-mono inline-flex items-center gap-1 opacity-85 group-hover:bg-[#B56D52] transition-colors">
                            <Maximize2 className="w-2.5 h-2.5" />
                            <span>Inspect</span>
                          </div>
                        </div>
                      )}

                      <h2
                        className="text-xl sm:text-2xl font-semibold text-[#231F1D] group-hover:text-[#B56D52] transition-colors leading-snug"
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                      >
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#B56D52]">
                        {item.issuer}
                      </p>
                      <p className="mt-2.5 text-xs sm:text-sm text-[#231F1D]/72 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#231F1D]/10 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[#231F1D]/55 truncate">
                        {item.credentialMeta ?? item.issuer}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#231F1D] group-hover:text-[#B56D52] shrink-0">
                        <span>Open Folio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                </TiltCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>

      {typeof document !== 'undefined' ? createPortal(lightboxModal, document.body) : lightboxModal}
    </div>
  );
}
