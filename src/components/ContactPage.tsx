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
    <div
      className="relative min-h-screen text-[#132A26] overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #EEF6F4 0%, #D2E7E2 32%, #B6DBD2 68%, #9CCFBE 88%, #81C4B5 100%)',
      }}
    >
      {/* Soft Mist Grid & Seafoam Radial Highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[580px] h-[460px] rounded-full bg-white/70 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/5 w-[480px] h-[420px] rounded-full bg-[#81C4B5]/45 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_88%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16">
        {/* TOP HEADER WITH INTERACTIVE 3D SEAFOAM BEACON */}
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[#132A26]/12">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#81C4B5] px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#1E564C] font-semibold shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#469686]" />
                  <span>08 · Let&apos;s Connect</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#132A26] text-[#EEF6F4] px-3.5 py-1 text-xs font-mono">
                  <span className="h-2 w-2 rounded-full bg-[#81C4B5] animate-pulse" />
                  Open to AI/ML &amp; Full-Stack Roles
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-[1.05] text-[#132A26]">
                Have an Interesting Problem to Solve?
                <br />
                <span className="text-[#276B5E]">Let&apos;s Build Something Intelligent.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[#132A26]/78 leading-relaxed">
                Reach out directly via email, phone, GitHub, LinkedIn, or LeetCode — or compose a
                structured inquiry below to launch your email client pre-filled with context.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#132A26]/75 pt-1">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#276B5E]" />
                  {PROFILE.location}
                </span>
                <span className="text-[#132A26]/25">|</span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#276B5E]" />
                  Local Time: {istTime}
                </span>
              </div>
            </div>

            {/* Right Interactive 3D Signal Sculpture */}
            <div className="lg:col-span-4 relative h-[220px] sm:h-[250px] rounded-[2rem] bg-white/75 backdrop-blur-xl border border-white shadow-[0_24px_60px_-20px_rgba(19,42,38,0.18)] overflow-hidden">
              {shouldReduceMotion ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#81C4B5] to-[#276B5E] shadow-lg" />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-[#81C4B5]/40 animate-pulse" />
                    </div>
                  }
                >
                  <Contact3DBeacon />
                </Suspense>
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/95 border border-[#81C4B5]/50 px-3 py-1 text-[10px] font-mono text-[#132A26] shadow-sm whitespace-nowrap">
                Interactive 3D Beacon · Move Pointer
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* 2-COLUMN INTERACTIVE STUDIO: SMART COMPOSER + DIRECT CHANNELS */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Interactive Smart Inquiry Composer */}
          <SectionReveal delay={0.05} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-white bg-white/88 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_55px_-22px_rgba(19,42,38,0.16)] space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#276B5E] font-semibold">
                    Quick Inquiry Composer
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#132A26]">
                    Draft &amp; Send Directly
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-[#132A26]/55">
                  Launches mailto: with formatted draft
                </span>
              </div>

              {/* Topic Selector Pills */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#132A26]/60 mb-2.5">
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
                            ? 'bg-[#132A26] text-[#EEF6F4] border-[#132A26] shadow-sm'
                            : 'bg-[#EEF6F4] text-[#132A26]/80 border-[#81C4B5]/45 hover:border-[#276B5E] hover:text-[#132A26]'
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
                    className="block text-xs font-mono uppercase tracking-wider text-[#132A26]/65 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full rounded-xl bg-[#EEF6F4]/80 border border-[#81C4B5]/55 focus:border-[#132A26] px-4 py-3 text-sm text-[#132A26] placeholder:text-[#132A26]/40 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-mono uppercase tracking-wider text-[#132A26]/65 mb-2"
                  >
                    Company / Team (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. AI Engineering Team"
                    className="w-full rounded-xl bg-[#EEF6F4]/80 border border-[#81C4B5]/55 focus:border-[#132A26] px-4 py-3 text-sm text-[#132A26] placeholder:text-[#132A26]/40 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#132A26]/65 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or collaboration idea..."
                  className="w-full rounded-xl bg-[#EEF6F4]/80 border border-[#81C4B5]/55 focus:border-[#132A26] px-4 py-3 text-sm text-[#132A26] placeholder:text-[#132A26]/40 focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton
                  href={mailtoHref}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#132A26] hover:bg-[#276B5E] text-[#EEF6F4] px-6 py-3 text-sm font-semibold shadow-md transition-colors"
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#D2E7E2] hover:bg-[#81C4B5] border border-[#81C4B5]/60 px-5 py-3 text-sm font-medium text-[#132A26] transition-colors"
                >
                  {copiedField === 'draft' ? (
                    <>
                      <Check className="w-4 h-4 text-[#132A26]" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#132A26]/75" />
                      <span>Copy Formatted Draft</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </SectionReveal>

          {/* RIGHT: 3D Direct Channels & Resume */}
          <SectionReveal delay={0.1} className="lg:col-span-5 space-y-5">
            <Depth3DCard maxTilt={4} glowColor="rgba(129, 196, 181, 0.35)" className="rounded-[2rem]">
              <div className="rounded-[2rem] border border-white bg-white/88 backdrop-blur-xl p-6 sm:p-7 space-y-4 shadow-[0_24px_55px_-22px_rgba(19,42,38,0.16)]">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#276B5E] font-semibold">
                  Direct Channels
                </p>

                {/* Email Row */}
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#EEF6F4] border border-[#81C4B5]/45 p-3.5">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 min-w-0">
                    <span className="h-10 w-10 rounded-xl bg-[#81C4B5]/35 border border-[#81C4B5]/60 text-[#132A26] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase text-[#132A26]/55">Email</p>
                      <p className="text-xs sm:text-sm font-medium text-[#132A26] truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-xl bg-white border border-[#81C4B5]/45 hover:bg-[#132A26] hover:text-white text-[#132A26] transition-colors shrink-0 shadow-sm"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#EEF6F4] border border-[#81C4B5]/45 p-3.5">
                  <a href="tel:+917820098039" className="flex items-center gap-3 min-w-0">
                    <span className="h-10 w-10 rounded-xl bg-[#B6DBD2]/65 border border-[#81C4B5]/60 text-[#132A26] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-[#132A26]/55">Phone</p>
                      <p className="text-xs sm:text-sm font-medium text-[#132A26]">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-xl bg-white border border-[#81C4B5]/45 hover:bg-[#132A26] hover:text-white text-[#132A26] transition-colors shrink-0 shadow-sm"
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
                    className="flex items-center justify-between gap-2 rounded-2xl bg-[#EEF6F4] hover:bg-[#D2E7E2] border border-[#81C4B5]/50 p-3 transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Github className="w-4 h-4 text-[#132A26] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#132A26]">GitHub</p>
                        <p className="text-[10px] font-mono text-[#132A26]/60 truncate">
                          Prakharporwal120
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#132A26]/55 group-hover:text-[#132A26] shrink-0" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl bg-[#EEF6F4] hover:bg-[#D2E7E2] border border-[#81C4B5]/50 p-3 transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Linkedin className="w-4 h-4 text-[#276B5E] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#132A26]">LinkedIn</p>
                        <p className="text-[10px] font-mono text-[#132A26]/60 truncate">Connect</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#132A26]/55 group-hover:text-[#132A26] shrink-0" />
                  </a>

                  <a
                    href={PROFILE.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl bg-[#EEF6F4] hover:bg-[#D2E7E2] border border-[#81C4B5]/50 p-3 transition-colors group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <LeetCodeIcon className="w-4 h-4 text-[#276B5E] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#132A26]">LeetCode</p>
                        <p className="text-[10px] font-mono text-[#132A26]/60 truncate">
                          _prakhar_porwal_
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#132A26]/55 group-hover:text-[#132A26] shrink-0" />
                  </a>
                </div>
              </div>
            </Depth3DCard>

            {/* Resume Card */}
            <div className="rounded-[2rem] border border-[#132A26]/12 bg-[#132A26] text-[#EEF6F4] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#81C4B5]">
                  Official Resume
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  Prakhar Porwal · PDF
                </p>
                <p className="text-xs text-[#D2E7E2]">
                  Complete education, skills &amp; internships
                </p>
              </div>
              <MagneticButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-[#81C4B5] text-[#132A26] hover:bg-white px-5 py-2.5 text-xs font-bold transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-[#132A26]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#132A26]/80">
          <p>
            © {currentYear} Designed &amp; Built by{' '}
            <span className="text-[#132A26] font-semibold">Prakhar Porwal</span>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#132A26] hover:bg-[#276B5E] text-[#EEF6F4] px-4 py-1.5 text-xs font-medium transition-colors shadow-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </div>
  );
}
