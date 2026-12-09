import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, Navbar, PageId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AIShowcaseSection } from './components/AIShowcaseSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactFooterSection } from './components/ContactFooterSection';

const VALID_PAGES = new Set<PageId>([
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'achievements',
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

  const renderStandaloneTopBar = (label: string) => (
    <div className="pt-24 sm:pt-28 pb-2 bg-[#08080A] border-b border-white/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 pb-5">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-[#E51924] border border-white/12 px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-white/55">
          <span>Dedicated Page</span>
          <span className="text-[#EF232E]">/</span>
          <span className="text-white">{label}</span>
        </div>
      </div>
    </div>
  );

  const renderStandaloneBottomNav = () => (
    <div className="bg-[#08080A] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Full Home Overview</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo(nextItem.id)}
          className="inline-flex items-center gap-2 rounded-full bg-[#E51924] hover:bg-[#ff2632] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
        >
          <span>Next: {nextItem.label}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08080A] text-white flex flex-col">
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
                {renderStandaloneTopBar('About & Education')}
                <AboutSection />
                <AIShowcaseSection />
                <EducationSection />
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
                {renderStandaloneTopBar('Skills')}
                <SkillsSection />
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
                <ExperienceSection />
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
                {renderStandaloneTopBar('Projects')}
                <ProjectsSection />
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
                {renderStandaloneTopBar('Achievements')}
                <AchievementsSection />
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
                <ContactFooterSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
