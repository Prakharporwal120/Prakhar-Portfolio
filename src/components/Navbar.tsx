import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export type PageId =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'achievements'
  | 'clients'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'clients', label: 'Client Work' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLightPage =
    activePage === 'about' ||
    activePage === 'skills' ||
    activePage === 'experience' ||
    activePage === 'achievements' ||
    activePage === 'clients' ||
    activePage === 'contact';
  const isExperienceLight = activePage === 'experience';
  const isAchievementsFolio = activePage === 'achievements';
  const isClientsBlue = activePage === 'clients';
  const isProjectsWarm = activePage === 'projects';
  const isContactSeafoam = activePage === 'contact';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isContactSeafoam
          ? 'bg-[#EEF6F4]/90 border-b border-[#132A26]/10 backdrop-blur-xl shadow-sm'
          : isClientsBlue
          ? 'bg-[#EAF3FF]/92 border-b border-[#0A2C63]/12 backdrop-blur-xl shadow-sm'
          : isAchievementsFolio
          ? 'bg-[#F8F1E5]/90 border-b border-[#231F1D]/10 backdrop-blur-xl shadow-sm'
          : isExperienceLight
          ? 'bg-[#FAF6EE]/90 border-b border-stone-900/8 backdrop-blur-xl shadow-sm'
          : isLightPage
          ? 'bg-[#F3F3EF]/88 border-b border-black/10 backdrop-blur-xl shadow-sm'
          : isProjectsWarm
          ? 'bg-[#0B0705]/85 border-b border-orange-500/15 backdrop-blur-xl shadow-lg shadow-black/40'
          : scrolled || activePage !== 'home'
          ? 'bg-[#08080A]/85 border-b border-white/10 backdrop-blur-xl shadow-lg shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between"
      >
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className={`group flex items-center gap-2.5 font-display font-semibold text-base sm:text-lg tracking-tight transition-colors ${
            isLightPage ? 'text-[#111318]' : 'text-white'
          }`}
        >
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-white text-sm font-bold shadow-sm transition-transform duration-300 group-hover:scale-105 ${
              isContactSeafoam
                ? 'bg-gradient-to-br from-[#81C4B5] to-[#276B5E]'
                : isClientsBlue
                ? 'bg-gradient-to-br from-[#1D5BB8] to-[#0A2C63]'
                : isAchievementsFolio
                ? 'bg-gradient-to-br from-[#B56D52] to-[#7C412B]'
                : isExperienceLight
                ? 'bg-gradient-to-br from-[#D97706] to-[#B45309]'
                : isProjectsWarm
                ? 'bg-gradient-to-br from-[#F97316] to-[#C2410C]'
                : 'bg-gradient-to-br from-[#E51924] to-[#991018]'
            }`}
          >
            P
          </span>
          <span>Prakhar Porwal</span>
        </a>

        <div
          className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 border backdrop-blur-md shadow-sm transition-colors ${
            isLightPage
              ? 'border-black/10 bg-white/75'
              : 'border-white/10 bg-white/[0.05]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.id === 'home' ? '#/' : `#/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  isLightPage
                    ? isActive
                      ? 'text-white'
                      : 'text-[#111318]/70 hover:text-[#111318]'
                    : isActive
                    ? 'text-white'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className={`absolute inset-0 rounded-full shadow-sm ${
                      isLightPage
                        ? 'bg-[#111318]'
                        : 'bg-white/12 border border-[#E51924]/45'
                    }`}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] w-4 rounded-full ${
                      isContactSeafoam
                        ? 'bg-[#81C4B5]'
                        : isClientsBlue
                        ? 'bg-[#1D5BB8]'
                        : isAchievementsFolio
                        ? 'bg-[#B56D52]'
                        : isExperienceLight
                        ? 'bg-[#B45309]'
                        : isProjectsWarm
                        ? 'bg-[#F97316]'
                        : 'bg-[#E51924]'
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
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors shadow-sm ${
              isLightPage
                ? 'bg-[#111318] text-white hover:bg-[#E51924]'
                : 'bg-white text-[#08080A] hover:bg-[#E51924] hover:text-white'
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
            isLightPage
              ? 'border-black/15 text-[#111318] bg-white/85'
              : 'border-white/15 text-white bg-white/10'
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
            className={`lg:hidden mx-4 mb-4 rounded-2xl backdrop-blur-xl border shadow-2xl p-4 ${
              isLightPage
                ? 'bg-white/95 border-black/10'
                : 'bg-[#101014]/95 border-white/12'
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.id === 'home' ? '#/' : `#/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isLightPage
                        ? isActive
                          ? 'bg-[#111318] text-white'
                          : 'text-[#111318]/75 hover:bg-black/5'
                        : isActive
                        ? 'bg-[#E51924]/15 text-white border border-[#E51924]/30'
                        : 'text-white/75 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#E51924]" />}
                  </a>
                );
              })}
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E51924] text-white px-4 py-2.5 text-sm font-semibold"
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
