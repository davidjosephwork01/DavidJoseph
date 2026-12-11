import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BRAND_NAME, CONTACT_EMAIL, type PageId } from '../data/printingData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Services', page: 'services' },
  { label: 'Our Works', page: 'works' },
  { label: 'Pricing', page: 'pricing' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    let anchorScrollY = lastScrollY;
    let goingDown = false;

    const handleScroll = () => {
      const currentY = Math.max(
        0,
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0
      );

      const isGoingDown = currentY > lastScrollY;
      if (isGoingDown !== goingDown) {
        anchorScrollY = lastScrollY;
        goingDown = isGoingDown;
      }

      const traveled = currentY - anchorScrollY;

      if (currentY <= 10) {
        setIsCompact(false);
      } else if (traveled >= 10 && currentY > 20) {
        setIsCompact(true);
      } else if (traveled <= -10) {
        setIsCompact(false);
      }

      lastScrollY = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    onNavigate(page);
  };

  return (
    <MotionConfig reducedMotion="never">
      {/* Desktop: Solid black/white header when expanded; subtly compacts into frosted black bar on scroll down */}
      <header
        className={`hidden md:block fixed top-0 left-0 right-0 z-40 px-1.5 transition-colors duration-300 ${
          isCompact
            ? 'bg-[#0A0A0A]/82 backdrop-blur-md supports-[backdrop-filter]:bg-[#0A0A0A]/78'
            : 'bg-[#0A0A0A]'
        }`}
      >
        <motion.div
          initial={false}
          animate={{ height: isCompact ? 36 : 56 }}
          transition={{ duration: 0.46, ease: SMOOTH_EASE }}
          className="relative w-full flex items-center justify-center overflow-hidden"
        >
          {/* Floating pure white bar (no glassmorphism) that smoothly shrinks away on scroll down */}
          <motion.div
            initial={false}
            animate={
              isCompact
                ? { opacity: 0, scale: 0.92, y: -8 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{
              duration: isCompact ? 0.34 : 0.44,
              delay: isCompact ? 0 : 0.04,
              ease: SMOOTH_EASE,
            }}
            aria-hidden={true}
            className="w-full h-12 bg-white border border-[#E5E5E5] rounded-[8px] pointer-events-none"
          />

          {/* Header interactive row: brand smoothly glides left <-> center while nav & CTA animate out/in */}
          <div className="absolute inset-0 px-4 lg:px-6 flex items-center justify-center">
            <div className="max-w-[1200px] w-full mx-auto relative flex items-center justify-between gap-3 lg:gap-5">
              {/* Layout spacer reserving left width for the animated brand button */}
              <span
                aria-hidden="true"
                className="invisible select-none text-base lg:text-lg font-semibold tracking-[-0.04em] whitespace-nowrap shrink-0 pointer-events-none"
              >
                {BRAND_NAME}
              </span>

              {/* Single continuous brand wordmark: glides from left (black) to center (smaller white) */}
              <motion.button
                type="button"
                initial={false}
                animate={{
                  left: isCompact ? '50%' : '0%',
                  x: isCompact ? '-50%' : '0%',
                  y: '-50%',
                  scale: isCompact ? 0.84 : 1,
                  color: isCompact ? '#FFFFFF' : '#0A0A0A',
                }}
                transition={{
                  duration: 0.46,
                  ease: SMOOTH_EASE,
                }}
                onClick={() => {
                  if (isCompact) {
                    setIsCompact(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    handleNavClick('home');
                  }
                }}
                className="absolute top-1/2 origin-center z-10 text-base lg:text-lg font-semibold tracking-[-0.04em] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#737373] rounded-sm"
              >
                {BRAND_NAME}
              </motion.button>

              {/* Nav links: smoothly slide up & fade out when compact, reverse when expanded */}
              <motion.nav
                aria-label="Primary navigation"
                aria-hidden={isCompact}
                initial={false}
                animate={
                  isCompact
                    ? { opacity: 0, y: -10, scale: 0.95 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={{
                  duration: isCompact ? 0.24 : 0.36,
                  delay: isCompact ? 0 : 0.08,
                  ease: SMOOTH_EASE,
                }}
                className={`flex items-center gap-6 lg:gap-8 ${
                  isCompact ? 'pointer-events-none' : 'pointer-events-auto'
                }`}
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activePage === link.page;
                  return (
                    <button
                      key={link.page}
                      type="button"
                      tabIndex={isCompact ? -1 : 0}
                      onClick={() => handleNavClick(link.page)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm ${
                        isActive
                          ? 'font-semibold text-[#0A0A0A]'
                          : 'font-medium text-[#737373] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </motion.nav>
            </div>
          </div>
        </motion.div>

        {/* Persistent inverted 10px corners below desktop header */}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden="true"
          className="absolute top-full left-1.5 pointer-events-none block"
        >
          <path d="M0 0 H10 A10 10 0 0 0 0 10 Z" fill="#0A0A0A" fillOpacity={isCompact ? 0.82 : 1} />
        </svg>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden="true"
          className="absolute top-full right-1.5 pointer-events-none block"
        >
          <path d="M0 0 H10 V10 A10 10 0 0 0 0 0 Z" fill="#0A0A0A" fillOpacity={isCompact ? 0.82 : 1} />
        </svg>
      </header>

      {/* Mobile: Compact 44px subtle glass top bar with persistent 16px inverted rounded corners beneath */}
      <header className="md:hidden sticky top-0 z-40 bg-[#0A0A0A]/82 backdrop-blur-md supports-[backdrop-filter]:bg-[#0A0A0A]/78 text-white">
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
          <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="#0A0A0A" fillOpacity="0.82" />
        </svg>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="absolute top-full right-0 pointer-events-none block"
        >
          <path d="M0 0 H16 V16 A16 16 0 0 0 0 0 Z" fill="#0A0A0A" fillOpacity="0.82" />
        </svg>
      </header>

      {/* Mobile Full-Screen Frosted Glass Sheet Sliding Smoothly Down From Top */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.46, ease: SMOOTH_EASE }}
            className="md:hidden fixed inset-0 z-50 bg-[#0A0A0A]/92 backdrop-blur-xl text-white flex flex-col justify-between overflow-y-auto"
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

            <nav aria-label="Mobile navigation" className="px-6 pt-8 pb-6 flex-1 flex flex-col justify-start gap-5">
              {NAV_LINKS.map((link, index) => {
                const isActive = activePage === link.page;
                return (
                  <motion.button
                    key={link.page}
                    type="button"
                    onClick={() => handleNavClick(link.page)}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.1 + index * 0.035,
                      ease: SMOOTH_EASE,
                    }}
                    className={`text-left text-4xl leading-tight font-semibold tracking-[-0.04em] transition-colors py-1 cursor-pointer ${
                      isActive ? 'text-white' : 'text-[#737373] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.32,
                delay: 0.28,
                ease: SMOOTH_EASE,
              }}
              className="px-6 pb-8 pt-6 border-t border-white/15 shrink-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373]">
                <span>{CONTACT_EMAIL}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
