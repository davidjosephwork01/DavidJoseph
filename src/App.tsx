/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { DesktopInlineNavbar, Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorksSection } from './components/WorksSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { SamplePackModal } from './components/SamplePackModal';
import { Footer } from './components/Footer';
import type { PageId } from './data/printingData';

const VALID_PAGES: PageId[] = ['home', 'services', 'works', 'about', 'contact'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#0A0A0A] overflow-x-clip">
        <Navbar activePage={activePage} onNavigate={navigateTo} />

        <div className="flex-1 md:pt-1.5 md:px-1.5">
          <main className="bg-white rounded-t-[16px] md:rounded-[10px] overflow-hidden min-h-[72vh]">
            <DesktopInlineNavbar activePage={activePage} onNavigate={navigateTo} />
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 10, filter: 'blur(6px)' }
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: 0, y: -6, filter: 'blur(4px)' }
                }
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                {activePage === 'home' && (
                  <HeroSection
                    onSampleClick={() => setIsSampleModalOpen(true)}
                    onServicesClick={() => navigateTo('services')}
                    onContactClick={() => navigateTo('contact')}
                  />
                )}

                {activePage === 'services' && (
                  <ServicesSection onContactClick={() => navigateTo('contact')} />
                )}

                {activePage === 'works' && (
                  <WorksSection onContactClick={() => navigateTo('contact')} />
                )}

                {activePage === 'about' && (
                  <AboutSection onContactClick={() => navigateTo('contact')} />
                )}

                {activePage === 'contact' && <ContactSection />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <Footer onNavigate={navigateTo} />

        <SamplePackModal
          isOpen={isSampleModalOpen}
          onClose={() => setIsSampleModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
