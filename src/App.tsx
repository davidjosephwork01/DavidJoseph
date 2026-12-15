/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorksSection } from './components/WorksSection';
import { PricingSection } from './components/PricingSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { PageId } from './data/printingData';

const VALID_PAGES: PageId[] = ['home', 'services', 'works', 'pricing', 'about', 'contact'];

function getHashPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  useEffect(() => {
    if (window.location.hash && window.location.hash !== '#home') {
      window.history.replaceState(null, '', '#home');
    }
    const handleHashChange = () => {
      setActivePage(getHashPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="never">
      <div className="min-h-screen flex flex-col bg-[#5B4632] text-[#5B4632] overflow-x-clip">
        <Navbar activePage={activePage} onNavigate={navigateTo} />

        <div className="hidden md:block h-[56px] bg-[#5B4632] shrink-0" aria-hidden="true" />

        <div className="flex-1 md:px-1.5">
          <main className="bg-[#FFFDF9] rounded-t-[16px] md:rounded-[10px] overflow-x-clip min-h-[72vh]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                {activePage === 'home' && (
                  <HeroSection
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

                {activePage === 'pricing' && (
                  <PricingSection
                    onContactClick={() => navigateTo('contact')}
                    onServicesClick={() => navigateTo('services')}
                  />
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
      </div>
    </MotionConfig>
  );
}
