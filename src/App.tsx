/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PricingQuoteSection, type QuoteFormState } from './components/PricingQuoteSection';
import { GallerySection } from './components/GallerySection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { SamplePackModal } from './components/SamplePackModal';
import { Footer } from './components/Footer';
import type { PageId, PrintService } from './data/printingData';

const VALID_PAGES: PageId[] = [
  'home',
  'services',
  'calculator',
  'samples',
  'process',
  'about',
  'reviews',
  'faq',
  'contact',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (hash === ('quote' as unknown as PageId)) return 'calculator';
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const [quoteFormState, setQuoteFormState] = useState<QuoteFormState>({
    bookSize: '6" x 9"',
    customSize: '',
    pageCount: 200,
    quantity: 500,
    bindingType: 'Paperback (Perfect Bound)',
    interior: 'Black & White',
    shippingCountry: 'United States',
    zipCode: '',
    email: '',
    notes: '',
  });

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

  const handleQuoteClick = () => {
    navigateTo('calculator');
  };

  const handleSelectServiceForQuote = (service: PrintService) => {
    setQuoteFormState((prev) => ({
      ...prev,
      bookSize: service.defaultSize,
      pageCount: service.defaultPages,
      quantity: service.defaultQuantity,
      bindingType: service.bindingType,
      interior: service.defaultInterior,
      shippingCountry: 'United States',
    }));
    navigateTo('calculator');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#0A0A0A] overflow-x-clip">
        <Navbar
          activePage={activePage}
          onNavigate={navigateTo}
          onQuoteClick={handleQuoteClick}
        />

        <div className="hidden md:block h-[84px] bg-[#0A0A0A] shrink-0" aria-hidden="true" />

        <div className="flex-1 md:px-3">
          <main className="bg-white rounded-t-[16px] md:rounded-[20px] overflow-hidden min-h-[72vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                {activePage === 'home' && (
                  <HeroSection
                    onQuoteClick={handleQuoteClick}
                    onSampleClick={() => setIsSampleModalOpen(true)}
                  />
                )}

                {activePage === 'services' && (
                  <ServicesSection
                    onSelectServiceForQuote={handleSelectServiceForQuote}
                    onQuoteClick={handleQuoteClick}
                  />
                )}

                {activePage === 'calculator' && (
                  <PricingQuoteSection
                    formState={quoteFormState}
                    setFormState={setQuoteFormState}
                  />
                )}

                {activePage === 'samples' && (
                  <GallerySection
                    onSampleClick={() => setIsSampleModalOpen(true)}
                    onQuoteClick={handleQuoteClick}
                  />
                )}

                {activePage === 'process' && (
                  <ProcessSection onQuoteClick={handleQuoteClick} />
                )}

                {activePage === 'about' && (
                  <AboutSection onQuoteClick={handleQuoteClick} />
                )}

                {activePage === 'reviews' && (
                  <TestimonialsSection onQuoteClick={handleQuoteClick} />
                )}

                {activePage === 'faq' && (
                  <FaqSection onQuoteClick={handleQuoteClick} />
                )}

                {activePage === 'contact' && (
                  <ContactSection onQuoteClick={handleQuoteClick} />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <Footer onQuoteClick={handleQuoteClick} onNavigate={navigateTo} />

        <SamplePackModal
          isOpen={isSampleModalOpen}
          onClose={() => setIsSampleModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
