import { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Depth3DCard } from './Depth3DCard';
import { LeetCodeIcon } from './LeetCodeIcon';
import { MagneticButton } from './MagneticButton';
import { SectionReveal } from './SectionReveal';

const Contact3DBeacon = lazy(() => import('./Contact3DBeacon'));

const TOPICS = [
  'AI / ML Role',
  'Agentic AI & RAG Build',
  'Full-Stack Opportunity',
  'Hackathon / Collaboration',
] as const;

export function ContactPage() {
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [istTime, setIstTime] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST (UTC+5:30)');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const copyText = async (value: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback noop
    }
  };

  const buildComposedSubject = () => {
    const fromPart = senderName.trim() ? ` from ${senderName.trim()}` : '';
    const orgPart = organization.trim() ? ` (${organization.trim()})` : '';
    return `[Portfolio Inquiry] ${topic}${fromPart}${orgPart}`;
  };

  const buildComposedBody = () => {
    const greeting = `Hi Prakhar,`;
    const intro = senderName.trim()
      ? `I'm ${senderName.trim()}${organization.trim() ? ` from ${organization.trim()}` : ''}, reaching out regarding ${topic}.`
      : `Reaching out regarding ${topic}.`;
    const bodyText = message.trim() || 'Would love to connect and discuss potential opportunities.';
    return `${greeting}\n\n${intro}\n\n${bodyText}\n\nBest regards,\n${senderName.trim() || 'Your Name'}`;
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    buildComposedSubject()
  )}&body=${encodeURIComponent(buildComposedBody())}`;

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen bg-[#07080E] text-white overflow-hidden">
      {/* Studio Violet, Electric Blue & Cyan Volumetric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[620px] h-[520px] rounded-full bg-[#8B5CF6]/18 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[520px] h-[500px] rounded-full bg-[#3B82F6]/16 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[480px] h-[400px] rounded-full bg-[#67E8F9]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_88%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16">
        {/* TOP HEADER WITH INTERACTIVE 3D SIGNAL BEACON */}
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-white/10">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#C4B5FD] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>08 · Let&apos;s Connect</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/12 px-3.5 py-1 text-xs font-mono text-[#67E8F9]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open to AI/ML &amp; Full-Stack Roles
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-[1.05]">
                Have an Interesting Problem to Solve?
                <br />
                <span className="bg-gradient-to-r from-[#A78BFA] via-[#67E8F9] to-[#3B82F6] bg-clip-text text-transparent">
                  Let&apos;s Build Something Intelligent.
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-white/72 leading-relaxed">
                Reach out directly via email, phone, or LinkedIn — or compose a structured inquiry
                below to launch your email client pre-filled with context.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/70 pt-1">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#67E8F9]" />
                  {PROFILE.location}
                </span>
                <span className="text-white/25">|</span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#A78BFA]" />
                  Local Time: {istTime}
                </span>
              </div>
            </div>

            {/* Right Interactive 3D Signal Sculpture */}
            <div className="lg:col-span-4 relative h-[220px] sm:h-[250px] rounded-[2rem] bg-[#10121F]/80 backdrop-blur-xl border border-white/12 shadow-[0_24px_60px_-20px_rgba(139,92,246,0.32)] overflow-hidden">
              {shouldReduceMotion ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#67E8F9] shadow-glow" />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-violet-500/20 animate-pulse" />
                    </div>
                  }
                >
                  <Contact3DBeacon />
                </Suspense>
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/65 border border-white/15 px-3 py-1 text-[10px] font-mono text-[#67E8F9] backdrop-blur-md whitespace-nowrap">
                Interactive 3D Beacon · Move Pointer
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* 2-COLUMN INTERACTIVE STUDIO: SMART COMPOSER + DIRECT CHANNELS */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Interactive Smart Inquiry Composer */}
          <SectionReveal delay={0.05} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-white/12 bg-[#0E101C]/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#67E8F9] font-semibold">
                    Quick Inquiry Composer
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white">
                    Draft &amp; Send Directly
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-white/50">
                  Launches mailto: with formatted draft
                </span>
              </div>

              {/* Topic Selector Pills */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2.5">
                  Select Topic
                </p>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => {
                    const active = topic === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all ${
                          active
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white border-transparent shadow-sm'
                            : 'bg-white/[0.04] text-white/70 border-white/12 hover:border-[#67E8F9]/50 hover:text-white'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/12 focus:border-[#67E8F9] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    Company / Team (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. AI Engineering Team"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/12 focus:border-[#67E8F9] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or collaboration idea..."
                  className="w-full rounded-xl bg-white/[0.04] border border-white/12 focus:border-[#67E8F9] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton
                  href={mailtoHref}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white px-6 py-3 text-sm font-semibold shadow-glow hover:opacity-95 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                  <span>Open in Email App</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      `To: ${PROFILE.email}\nSubject: ${buildComposedSubject()}\n\n${buildComposedBody()}`,
                      'draft'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] hover:bg-white/14 border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors"
                >
                  {copiedField === 'draft' ? (
                    <>
                      <Check className="w-4 h-4 text-[#67E8F9]" />
                      <span className="text-[#67E8F9]">Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white/75" />
                      <span>Copy Formatted Draft</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </SectionReveal>

          {/* RIGHT: 3D Direct Channels & Resume */}
          <SectionReveal delay={0.1} className="lg:col-span-5 space-y-5">
            <Depth3DCard maxTilt={4} glowColor="rgba(103, 232, 249, 0.2)" className="rounded-[2rem]">
              <div className="rounded-[2rem] border border-white/12 bg-[#0E101C]/90 backdrop-blur-xl p-6 sm:p-7 space-y-4 shadow-2xl">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold">
                  Direct Channels
                </p>

                {/* Email Row */}
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 min-w-0">
                    <span className="h-10 w-10 rounded-xl bg-[#8B5CF6]/18 border border-[#8B5CF6]/30 text-[#C4B5FD] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase text-white/45">Email</p>
                      <p className="text-xs sm:text-sm font-medium text-white truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-xl bg-white/8 hover:bg-[#67E8F9] hover:text-[#07080E] text-white/75 transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                  <a href="tel:+917820098039" className="flex items-center gap-3 min-w-0">
                    <span className="h-10 w-10 rounded-xl bg-[#3B82F6]/18 border border-[#3B82F6]/30 text-[#67E8F9] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-white/45">Phone</p>
                      <p className="text-xs sm:text-sm font-medium text-white">{PROFILE.phone}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-xl bg-white/8 hover:bg-[#67E8F9] hover:text-[#07080E] text-white/75 transition-colors shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Social & Profile Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.05] hover:bg-white/10 border border-white/12 p-3 transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Github className="w-4 h-4 text-white shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">GitHub</p>
                        <p className="text-[10px] font-mono text-white/55 truncate">
                          Prakharporwal120
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/50 group-hover:text-[#67E8F9] shrink-0" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.05] hover:bg-white/10 border border-white/12 p-3 transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Linkedin className="w-4 h-4 text-[#67E8F9] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">LinkedIn</p>
                        <p className="text-[10px] font-mono text-white/55 truncate">Connect</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/50 group-hover:text-[#67E8F9] shrink-0" />
                  </a>

                  <a
                    href={PROFILE.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.05] hover:bg-white/10 border border-white/12 p-3 transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <LeetCodeIcon className="w-4 h-4 text-[#FBBF24] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">LeetCode</p>
                        <p className="text-[10px] font-mono text-white/55 truncate">
                          _prakhar_porwal_
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/50 group-hover:text-[#FBBF24] shrink-0" />
                  </a>
                </div>
              </div>
            </Depth3DCard>

            {/* Resume Card */}
            <div className="rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#14172B] to-[#0B0D18] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#67E8F9]">
                  Official Resume
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  Prakhar Porwal · PDF
                </p>
                <p className="text-xs text-white/60">Complete education, skills &amp; internships</p>
              </div>
              <MagneticButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#07080E] hover:bg-[#67E8F9] px-5 py-2.5 text-xs font-semibold transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>
            © {currentYear} Designed &amp; Built by{' '}
            <span className="text-white font-medium">Prakhar Porwal</span>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#8B5CF6] text-white px-4 py-1.5 text-xs font-medium transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </div>
  );
}
