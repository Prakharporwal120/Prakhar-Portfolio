import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const navOffset = window.scrollY + 140;

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= navOffset) {
          current = item.id;
        }
      }
      setActiveId(current);

      const darkSections = ['home', 'ai-showcase', 'contact'];
      const probeY = 42;
      let overDark = false;
      for (const id of darkSections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom >= probeY) {
            overDark = true;
            break;
          }
        }
      }
      setIsDarkSection(overDark);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDarkSection
            ? 'bg-[#0B1020]/80 border-b border-white/10 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'bg-[#FAF9F6]/85 border-b border-[#111318]/8 backdrop-blur-xl shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className={`group flex items-center gap-2.5 font-display font-semibold text-base sm:text-lg tracking-tight transition-colors ${
            isDarkSection ? 'text-white' : 'text-[#0B1020]'
          }`}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-white text-sm font-bold shadow-sm transition-transform duration-300 group-hover:scale-105">
            P
          </span>
          <span>Prakhar Porwal</span>
        </a>

        <div
          className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 border backdrop-blur-md shadow-sm transition-colors ${
            isDarkSection
              ? 'border-white/10 bg-white/[0.06]'
              : 'border-black/5 bg-white/50'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? 'text-[#0B1020]'
                    : isDarkSection
                    ? 'text-white/75 hover:text-white'
                    : 'text-[#111318]/65 hover:text-[#0B1020]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-sm border border-[#8B5CF6]/20"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] w-4 rounded-full ${
                      activeId === 'home'
                        ? 'bg-[#E11D2E]'
                        : 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors shadow-sm ${
              isDarkSection
                ? 'bg-white text-[#0B1020] hover:bg-[#E11D2E] hover:text-white'
                : 'bg-[#0B1020] text-[#FAF9F6] hover:bg-[#8B5CF6]'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden p-2 rounded-xl border transition-colors ${
            isDarkSection
              ? 'border-white/15 text-white bg-white/10'
              : 'border-black/10 text-[#0B1020] bg-white/80'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-4 mb-4 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/10 shadow-editorial-lg p-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEEAFE] text-[#0B1020]'
                        : 'text-[#111318]/75 hover:bg-[#F3F4F6]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
                    )}
                  </a>
                );
              })}
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1020] text-white px-4 py-2.5 text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
