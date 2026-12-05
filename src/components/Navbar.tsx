import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { BRAND_NAME, CONTACT_EMAIL, type PageId } from '../data/printingData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onQuoteClick: () => void;
}

const NAV_LINKS: { label: string; page: PageId }[] = [
  { label: 'Services', page: 'services' },
  { label: 'Calculator', page: 'calculator' },
  { label: 'Samples', page: 'samples' },
  { label: 'How It Works', page: 'process' },
  { label: 'About', page: 'about' },
  { label: 'Reviews', page: 'reviews' },
  { label: 'FAQ', page: 'faq' },
  { label: 'Contact', page: 'contact' },
];

export function Navbar({ activePage, onNavigate, onQuoteClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  const { scrollY } = useScroll();
  const anchorY = useRef(0);
  const lastY = useRef(0);
  const goingDownRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isGoingDown = latest > lastY.current;
    if (isGoingDown !== goingDownRef.current) {
      anchorY.current = lastY.current;
      goingDownRef.current = isGoingDown;
    }

    const traveled = latest - anchorY.current;

    if (latest <= 24) {
      setIsCompact(false);
    } else if (traveled >= 20 && latest > 60) {
      setIsCompact(true);
    } else if (traveled <= -20) {
      setIsCompact(false);
    }

    lastY.current = latest;
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    setIsCompact(false);
    anchorY.current = 0;
    onNavigate(page);
  };

  const smoothEase = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      {/* Desktop: Fixed black header (decoupled from document flow so height animation never causes scroll jitter) */}
      <header className="hidden md:block fixed top-0 left-0 right-0 z-40 bg-[#0A0A0A] px-3">
        <motion.div
          animate={{ height: isCompact ? 44 : 84 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.36, ease: smoothEase }}
          className="relative w-full flex items-center justify-center overflow-hidden"
        >
          {/* Expanded State: Floating white rounded pill bar with all nav links & CTA */}
          <motion.div
            initial={false}
            animate={
              isCompact
                ? { opacity: 0, y: -8, scale: 0.96 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: isCompact ? 0.2 : 0.28, delay: isCompact ? 0 : 0.06, ease: smoothEase }
            }
            aria-hidden={isCompact}
            className={`w-full h-16 bg-white border border-[#E5E5E5] rounded-full px-4 lg:px-6 flex items-center justify-between gap-3 ${
              isCompact ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <div className="max-w-[1200px] w-full mx-auto flex items-center justify-between gap-3 lg:gap-5">
              <button
                type="button"
                tabIndex={isCompact ? -1 : 0}
                onClick={() => handleNavClick('home')}
                className="text-base lg:text-lg font-semibold tracking-[-0.04em] text-[#0A0A0A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
              >
                {BRAND_NAME}
              </button>

              <nav aria-label="Primary navigation" className="flex items-center gap-2.5 lg:gap-5 xl:gap-6">
                {NAV_LINKS.map((link) => {
                  const isActive = activePage === link.page;
                  return (
                    <button
                      key={link.page}
                      type="button"
                      tabIndex={isCompact ? -1 : 0}
                      onClick={() => handleNavClick(link.page)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-xs lg:text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm ${
                        isActive
                          ? 'font-semibold text-[#0A0A0A]'
                          : 'font-medium text-[#737373] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                tabIndex={isCompact ? -1 : 0}
                onClick={() => {
                  setIsCompact(false);
                  onQuoteClick();
                }}
                className="inline-flex items-center justify-center h-10 lg:h-11 px-4 lg:px-6 text-xs lg:text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                Get a Free Quote
              </button>
            </div>
          </motion.div>

          {/* Compact Scrolled State: Smaller centered white brand name inside black header */}
          <motion.div
            initial={false}
            animate={
              isCompact
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 6, scale: 0.94 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: isCompact ? 0.26 : 0.15, delay: isCompact ? 0.1 : 0, ease: smoothEase }
            }
            aria-hidden={!isCompact}
            className={`absolute inset-0 flex items-center justify-center ${
              isCompact ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <button
              type="button"
              tabIndex={isCompact ? 0 : -1}
              onClick={() => {
                setIsCompact(false);
                window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
              }}
              className="text-sm font-semibold tracking-[-0.03em] text-white hover:text-[#E5E5E5] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
            >
              {BRAND_NAME}
            </button>
          </motion.div>
        </motion.div>

        {/* Persistent inverted 20px corners below desktop black header so white sheet always stays rounded */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="absolute top-full left-3 pointer-events-none block"
        >
          <path d="M0 0 H20 A20 20 0 0 0 0 20 Z" fill="#0A0A0A" />
        </svg>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="absolute top-full right-3 pointer-events-none block"
        >
          <path d="M0 0 H20 V20 A20 20 0 0 0 0 0 Z" fill="#0A0A0A" />
        </svg>
      </header>

      {/* Mobile: Compact 44px black top bar with persistent 16px inverted rounded corners beneath */}
      <header className="md:hidden sticky top-0 z-40 bg-[#0A0A0A] text-white">
        <div className="h-11 px-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-sm font-semibold tracking-[-0.04em] text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
          >
            {BRAND_NAME}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex flex-col items-end justify-center gap-[4px] w-11 h-11 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer px-2.5"
          >
            <span className="block w-5 h-[1.5px] bg-white rounded-full" />
            <span className="block w-5 h-[1.5px] bg-white rounded-full" />
            <span className="block w-5 h-[1.5px] bg-white rounded-full" />
          </button>
        </div>

        {/* Persistent inverted rounded corner masks so top roundness stays visible during scroll */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="absolute top-full left-0 pointer-events-none block"
        >
          <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="#0A0A0A" />
        </svg>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="absolute top-full right-0 pointer-events-none block"
        >
          <path d="M0 0 H16 V16 A16 16 0 0 0 0 0 Z" fill="#0A0A0A" />
        </svg>
      </header>

      {/* Mobile Full-Screen Black Sheet Sliding Smoothly Down From Top */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={shouldReduceMotion ? { opacity: 0 } : { y: '-100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: '0%' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: '-100%' }}
            transition={
              shouldReduceMotion
                ? { duration: 0.15 }
                : { duration: 0.44, ease: smoothEase }
            }
            className="md:hidden fixed inset-0 z-50 bg-[#0A0A0A] text-white flex flex-col justify-between overflow-y-auto"
          >
            <div className="h-11 px-4 flex items-center justify-between gap-4 border-b border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="text-sm font-semibold tracking-[-0.04em] text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {BRAND_NAME}
              </button>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="relative inline-flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span className="block w-4 h-[1.5px] bg-white rounded-full rotate-45 absolute" />
                <span className="block w-4 h-[1.5px] bg-white rounded-full -rotate-45 absolute" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="px-6 py-6 flex-1 flex flex-col justify-center gap-3.5">
              {NAV_LINKS.map((link, index) => {
                const isActive = activePage === link.page;
                return (
                  <motion.button
                    key={link.page}
                    type="button"
                    onClick={() => handleNavClick(link.page)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: shouldReduceMotion ? 0 : 0.1 + index * 0.035,
                      ease: smoothEase,
                    }}
                    className={`text-left text-2xl font-semibold tracking-[-0.04em] transition-colors flex items-center justify-between py-1 cursor-pointer ${
                      isActive ? 'text-white' : 'text-[#E5E5E5] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-5 h-5 text-[#737373]" strokeWidth={1.5} aria-hidden="true" />
                  </motion.button>
                );
              })}
            </nav>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: smoothEase,
              }}
              className="px-6 pb-8 pt-6 border-t border-white/15 space-y-4 shrink-0"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onQuoteClick();
                }}
                className="w-full h-11 px-6 text-sm font-medium text-[#0A0A0A] bg-white hover:bg-[#F5F5F5] rounded-full transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373]">
                <span>{CONTACT_EMAIL}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
