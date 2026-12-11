import { useEffect, useState, type RefObject } from 'react';

interface UseMobileMiniPreviewOptions {
  sectionRootRef: RefObject<HTMLElement | null>;
  optionsStartRef: RefObject<HTMLElement | null>;
  mainPreviewRef: RefObject<HTMLElement | null>;
}

/**
 * Shows the mobile bottom-right floating 3D mini preview once the user reaches
 * Step 1 (Size & Page Count) on mobile (< 1024px), and hides it automatically
 * as soon as the main preview card enters the viewport or user scrolls away.
 */
export function useMobileMiniPreviewVisibility({
  sectionRootRef,
  optionsStartRef,
  mainPreviewRef,
}: UseMobileMiniPreviewOptions): boolean {
  const [isMobile, setIsMobile] = useState(false);
  const [inOptionsZone, setInOptionsZone] = useState(false);
  const [isMainPreviewVisible, setIsMainPreviewVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setInOptionsZone(false);
      return;
    }

    const updateScrollZone = () => {
      const startEl = optionsStartRef.current;
      const rootEl = sectionRootRef.current;
      if (!startEl || !rootEl) return;

      const startRect = startEl.getBoundingClientRect();
      const rootRect = rootEl.getBoundingClientRect();
      const enteredOptions = startRect.top <= window.innerHeight * 0.85;
      const stillInSection = rootRect.bottom > 120;
      setInOptionsZone(enteredOptions && stillInSection);
    };

    updateScrollZone();
    window.addEventListener('scroll', updateScrollZone, { passive: true });
    window.addEventListener('resize', updateScrollZone, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollZone);
      window.removeEventListener('resize', updateScrollZone);
    };
  }, [isMobile, sectionRootRef, optionsStartRef]);

  useEffect(() => {
    if (!isMobile) {
      setIsMainPreviewVisible(false);
      return;
    }
    const previewEl = mainPreviewRef.current;
    if (!previewEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsMainPreviewVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.06 }
    );

    observer.observe(previewEl);
    return () => observer.disconnect();
  }, [isMobile, mainPreviewRef]);

  return isMobile && inOptionsZone && !isMainPreviewVisible;
}
