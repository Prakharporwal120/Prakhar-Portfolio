import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, Navbar, PageId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AboutPage } from './components/AboutPage';
import { AIShowcaseSection } from './components/AIShowcaseSection';
import { SkillsSection } from './components/SkillsSection';
import { SkillsPage } from './components/SkillsPage';
import { ExperienceSection } from './components/ExperienceSection';
import { ExperiencePage } from './components/ExperiencePage';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectsPage } from './components/ProjectsPage';
import { EducationSection } from './components/EducationSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AchievementsPage } from './components/AchievementsPage';
import { ClientPortfoliosSection } from './components/ClientPortfoliosSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ContactPage } from './components/ContactPage';

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'achievements',
  'clients',
  'contact',
]);

function parseHashToPage(): PageId {
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageId;
  return VALID_PAGES.has(cleaned) ? cleaned : 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashToPage());

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashToPage());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActivePage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = NAV_ITEMS.findIndex((item) => item.id === activePage);
  const nextItem = currentIdx >= 0 ? NAV_ITEMS[(currentIdx + 1) % NAV_ITEMS.length] : NAV_ITEMS[0];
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

  const renderStandaloneTopBar = (label: string) => (
    <div
      className={`pt-24 sm:pt-28 pb-2 border-b ${
        isContactSeafoam
          ? 'bg-[#EEF6F4] border-[#132A26]/10 text-[#132A26]'
          : isClientsBlue
          ? 'bg-[#EAF3FF] border-[#0A2C63]/12 text-[#0A2C63]'
          : isAchievementsFolio
          ? 'bg-[#F8F1E5] border-[#231F1D]/12 text-[#231F1D]'
          : isExperienceLight
          ? 'bg-[#FAF6EE] border-stone-900/10 text-[#1C1917]'
          : isLightPage
          ? 'bg-[#F3F3EF] border-black/10 text-[#111318]'
          : isProjectsWarm
          ? 'bg-[#0B0705] border-orange-500/15 text-white'
          : 'bg-[#08080A] border-white/8 text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4 pb-5">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
            isContactSeafoam
              ? 'bg-white hover:bg-[#132A26] hover:text-white border-[#81C4B5]/60 text-[#132A26]'
              : isClientsBlue
              ? 'bg-white hover:bg-[#0A2C63] hover:text-white border-[#1D5BB8]/30 text-[#0A2C63]'
              : isAchievementsFolio
              ? 'bg-white hover:bg-[#B56D52] hover:text-white border-[#231F1D]/15 text-[#231F1D]'
              : isExperienceLight
              ? 'bg-white hover:bg-[#B45309] hover:text-white border-stone-200 text-[#1C1917]'
              : isLightPage
              ? 'bg-white hover:bg-[#111318] hover:text-white border-black/12 text-[#111318]'
              : isProjectsWarm
              ? 'bg-white/[0.06] hover:bg-[#F97316] border-orange-500/25 text-white'
              : 'bg-white/[0.06] hover:bg-[#E51924] border-white/12 text-white'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div
          className={`flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] ${
            isLightPage ? 'text-[#111318]/55' : 'text-white/60'
          }`}
        >
          <span>Dedicated Page</span>
          <span
            className={
              isContactSeafoam
                ? 'text-[#276B5E]'
                : isClientsBlue
                ? 'text-[#1D5BB8]'
                : isAchievementsFolio
                ? 'text-[#B56D52]'
                : isExperienceLight
                ? 'text-[#B45309]'
                : isProjectsWarm
                ? 'text-[#F97316]'
                : 'text-[#E51924]'
            }
          >
            /
          </span>
          <span className={isLightPage ? 'text-[#111318] font-semibold' : 'text-white'}>{label}</span>
        </div>
      </div>
    </div>
  );

  const renderStandaloneBottomNav = () => (
    <div
      className={`border-t py-10 ${
        isContactSeafoam
          ? 'bg-[#81C4B5] border-[#132A26]/15 text-[#132A26]'
          : isClientsBlue
          ? 'bg-[#EAF3FF] border-[#0A2C63]/12 text-[#0A2C63]'
          : isAchievementsFolio
          ? 'bg-[#F8F1E5] border-[#231F1D]/12 text-[#231F1D]'
          : isExperienceLight
          ? 'bg-[#FAF6EE] border-stone-900/10 text-[#1C1917]'
          : isLightPage
          ? 'bg-[#F3F3EF] border-black/10 text-[#111318]'
          : isProjectsWarm
          ? 'bg-[#0B0705] border-orange-500/15 text-white'
          : 'bg-[#08080A] border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
            isLightPage ? 'text-[#111318]/70 hover:text-[#111318]' : 'text-white/75 hover:text-white'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Full Home Overview</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo(nextItem.id)}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            isContactSeafoam
              ? 'bg-[#132A26] hover:bg-[#276B5E] text-[#EEF6F4]'
              : isClientsBlue
              ? 'bg-[#0A2C63] hover:bg-[#1D5BB8] text-white'
              : isAchievementsFolio
              ? 'bg-[#B56D52] hover:bg-[#9A523B] text-white'
              : isExperienceLight
              ? 'bg-[#B45309] hover:bg-[#92400E] text-white'
              : isProjectsWarm
              ? 'bg-[#F97316] hover:bg-[#EA580C] text-white'
              : 'bg-[#E51924] hover:bg-[#ff2632] text-white'
          }`}
        >
          <span>Next: {nextItem.label}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col ${
          isContactSeafoam
            ? 'bg-[#EEF6F4] text-[#132A26]'
            : isClientsBlue
            ? 'bg-[#EAF3FF] text-[#0A2C63]'
            : isAchievementsFolio
            ? 'bg-[#F8F1E5] text-[#231F1D]'
            : isExperienceLight
            ? 'bg-[#FAF6EE] text-[#1C1917]'
            : isLightPage
            ? 'bg-[#F3F3EF] text-[#111318]'
            : isProjectsWarm
            ? 'bg-[#0B0705] text-white'
            : 'bg-[#08080A] text-white'
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#E51924] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar activePage={activePage} onNavigate={navigateTo} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="page-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <HeroSection onExploreProjects={() => navigateTo('projects')} />
                <AboutSection onOpenPage={() => navigateTo('about')} />
                <AIShowcaseSection />
                <SkillsSection onOpenPage={() => navigateTo('skills')} />
                <ExperienceSection onOpenPage={() => navigateTo('experience')} />
                <ProjectsSection onOpenPage={() => navigateTo('projects')} />
                <EducationSection />
                <AchievementsSection onOpenPage={() => navigateTo('achievements')} />
                <ClientPortfoliosSection
                  onOpenPage={() => navigateTo('clients')}
                  onNavigateContact={() => navigateTo('contact')}
                />
                <ContactFooterSection />
              </motion.div>
            )}

            {activePage === 'about' && (
              <motion.div
                key="page-about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStandaloneTopBar('About Me')}
                <AboutPage />
                {renderStandaloneBottomNav()}
              </motion.div>
            )}

            {activePage === 'skills' && (
              <motion.div
                key="page-skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStandaloneTopBar('Skills & Stack')}
                <SkillsPage onNavigate={navigateTo} />
                {renderStandaloneBottomNav()}
              </motion.div>
            )}

            {activePage === 'experience' && (
              <motion.div
                key="page-experience"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStandaloneTopBar('Experience')}
                <ExperiencePage onNavigate={navigateTo} />
                {renderStandaloneBottomNav()}
              </motion.div>
            )}

            {activePage === 'projects' && (
              <motion.div
                key="page-projects"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStandaloneTopBar('Projects Showcase')}
                <ProjectsPage />
                {renderStandaloneBottomNav()}
              </motion.div>
            )}

            {activePage === 'achievements' && (
              <motion.div
                key="page-achievements"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStandaloneTopBar('Certifications & Participation')}
                <AchievementsPage />
                {renderStandaloneBottomNav()}
              </motion.div>
            )}

            {activePage === 'clients' && (
              <motion.div
                key="page-clients"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStandaloneTopBar('Client Deliveries')}
                <ClientPortfoliosSection
                  standalone
                  onNavigateContact={() => navigateTo('contact')}
                />
                {renderStandaloneBottomNav()}
              </motion.div>
            )}

            {activePage === 'contact' && (
              <motion.div
                key="page-contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {renderStandaloneTopBar('Contact')}
                <ContactPage />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
