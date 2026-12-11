import { useState } from 'react';
import { ArrowUp, Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LeetCodeIcon } from './LeetCodeIcon';
import { MagneticButton } from './MagneticButton';
import { SectionReveal } from './SectionReveal';

export function ContactFooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative pt-20 sm:pt-28 pb-12 bg-[#08080A] text-white border-t border-white/8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 w-[520px] h-[520px] rounded-full bg-[#E51924]/14 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-16 sm:pb-20 border-b border-white/10">
          <SectionReveal className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E] font-semibold">
              09 · Let&apos;s Connect
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08]">
              Have an Interesting Problem to Solve?
              <br />
              <span className="bg-gradient-to-r from-[#FF4D56] via-[#E51924] to-white bg-clip-text text-transparent">
                Let&apos;s Build Something Intelligent.
              </span>
            </h2>
            <p className="max-w-xl text-base sm:text-lg text-white/70 leading-relaxed">
              Open to AI/ML engineering roles, agentic AI collaborations, and full-stack product
              engineering opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#E51924] hover:bg-[#ff2632] text-white px-6 py-3.5 text-sm sm:text-base font-semibold shadow-[0_10px_30px_-8px_rgba(229,25,36,0.7)] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </MagneticButton>

              <MagneticButton
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-white/15 text-white px-5 py-3.5 text-sm sm:text-base font-medium hover:bg-white/15 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FF858B]" />
                    <span className="text-[#FF858B]">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-white/75" />
                    <span>Copy Email</span>
                  </>
                )}
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#08080A] px-5 py-3.5 text-sm font-semibold hover:bg-[#E51924] hover:text-white transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Resume PDF</span>
              </MagneticButton>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12} className="lg:col-span-5">
            <div className="rounded-3xl border border-white/12 bg-[#121217]/95 backdrop-blur-xl p-6 sm:p-8 space-y-5 shadow-2xl">
              <a href={`mailto:${PROFILE.email}`} className="flex items-start gap-3.5 group">
                <div className="h-10 w-10 rounded-2xl bg-[#E51924]/15 border border-[#E51924]/25 flex items-center justify-center text-[#EF232E] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/45">Email</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-[#EF232E] transition-colors break-all">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a href="tel:+917820098039" className="flex items-start gap-3.5 group">
                <div className="h-10 w-10 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center text-white shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/45">Phone</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-[#EF232E] transition-colors">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center text-white shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/45">Location</p>
                  <p className="text-sm sm:text-base font-medium text-white/85">{PROFILE.location}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/8 hover:bg-[#E51924] border border-white/12 px-4 py-2.5 text-sm font-medium text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/8 hover:bg-[#E51924] border border-white/12 px-4 py-2.5 text-sm font-medium text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/8 hover:bg-[#E51924] border border-white/12 px-4 py-2.5 text-sm font-medium text-white transition-colors"
                >
                  <LeetCodeIcon className="w-4 h-4" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>

        <footer className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>
            © {currentYear} Designed &amp; Built by{' '}
            <span className="text-white font-medium">Prakhar Porwal</span>
          </p>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <LeetCodeIcon className="w-4 h-4" />
              <span>LeetCode</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#E51924] text-white px-3.5 py-1.5 text-xs font-medium transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
