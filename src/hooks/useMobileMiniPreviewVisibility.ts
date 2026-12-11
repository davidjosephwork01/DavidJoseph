import { useEffect, useState, type RefObject } from 'react';

interface UseMobileMiniPreviewOptions {
  sectionRootRef: RefObject<HTMLElement | null>;
  optionsStartRef: RefObject<HTMLElement | null>;
  mainPreviewRef: RefObject<HTMLElement | null>;
}

/**
 * Shows the mobile bottom-right floating 3D mini preview throughout the Pricing
 * configurator on mobile (< 1024px), and automatically hides once the main preview
 * card enters the viewport or the user scrolls out of the Pricing section.
 */
export function useMobileMiniPreviewVisibility({
  sectionRootRef,
  mainPreviewRef,
}: UseMobileMiniPreviewOptions): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [inPricingZone, setInPricingZone] = useState<boolean>(false);
  const [isMainPreviewVisible, setIsMainPreviewVisible] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setInPricingZone(false);
      setIsMainPreviewVisible(false);
      return;
    }

    const updateVisibility = () => {
      const rootEl = sectionRootRef.current;
      const previewEl = mainPreviewRef.current;
      const pricingEl = document.getElementById('pricing');
      const anchorEl = pricingEl || rootEl;

      if (!anchorEl || !rootEl) {
        setInPricingZone(false);
        return;
      }

      const anchorRect = anchorEl.getBoundingClientRect();
      const rootRect = rootEl.getBoundingClientRect();

      // Active while #pricing is in view and we haven't scrolled past the configurator bottom
      const pricingVisible =
        anchorRect.top <= window.innerHeight * 0.95 && rootRect.bottom > 80;
      setInPricingZone(pricingVisible);

      if (previewEl) {
        const pRect = previewEl.getBoundingClientRect();
        const visible = pRect.top < window.innerHeight * 0.92 && pRect.bottom > 40;
        setIsMainPreviewVisible(visible);
      }
    };

    updateVisibility();
    // Re-check right after AnimatePresence enter animations / layout settle
    const raf1 = requestAnimationFrame(updateVisibility);
    const timer1 = window.setTimeout(updateVisibility, 180);
    const timer2 = window.setTimeout(updateVisibility, 420);

    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    let ro: ResizeObserver | null = null;
    if (sectionRootRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateVisibility);
      ro.observe(sectionRootRef.current);
    }

    return () => {
      cancelAnimationFrame(raf1);
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
      ro?.disconnect();
    };
  }, [isMobile, sectionRootRef, mainPreviewRef]);

  return isMobile && inPricingZone && !isMainPreviewVisible;
}
