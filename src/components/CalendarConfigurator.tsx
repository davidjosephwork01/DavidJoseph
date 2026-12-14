import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, ArrowRight, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import { CalendarPreview3D } from './CalendarPreview3D';
import { useMobileMiniPreviewVisibility } from '../hooks/useMobileMiniPreviewVisibility';

interface CalendarConfiguratorProps {
  onContactClick: () => void;
}

const CALENDAR_SIZES = [
  { id: 'us-letter-landscape', label: 'US Letter Landscape', dimensions: '11 × 8.5 in / 279 × 216 mm' },
  { id: 'square-wall', label: 'Square Wall', dimensions: '12 × 12 in / 305 × 305 mm' },
  { id: 'desk-tent', label: 'Desk Tent Calendar', dimensions: '8.5 × 5.5 in / 216 × 140 mm' },
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function CalendarConfigurator({ onContactClick }: CalendarConfiguratorProps) {
  const [months, setMonths] = useState<string>('');
  const [sizeId, setSizeId] = useState<string>('us-letter-landscape');
  const [openEstimate, setOpenEstimate] = useState<string | null>(null);
  const [sizeMenuOpen, setSizeMenuOpen] = useState<boolean>(false);
  const sizeDropdownRef = useRef<HTMLDivElement>(null);
  const sectionRootRef = useRef<HTMLDivElement>(null);
  const optionsStartRef = useRef<HTMLDivElement>(null);
  const mainPreviewRef = useRef<HTMLDivElement>(null);

  const showMobileMini = useMobileMiniPreviewVisibility({
    sectionRootRef,
    optionsStartRef,
    mainPreviewRef,
  });

  useEffect(() => {
    if (!sizeMenuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        sizeDropdownRef.current &&
        !sizeDropdownRef.current.contains(event.target as Node)
      ) {
        setSizeMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSizeMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [sizeMenuOpen]);

  const selectedSize = CALENDAR_SIZES.find((s) => s.id === sizeId) ?? CALENDAR_SIZES[0];

  const parsedMonths = Number(months);
  const hasValidMonths =
    months.trim() !== '' &&
    Number.isInteger(parsedMonths) &&
    parsedMonths >= 1 &&
    parsedMonths <= 24;

  // Standard two-sided calendar sheet count: photo + grid per month + front/back cover
  const computedTotalPages = hasValidMonths ? parsedMonths * 2 + 4 : null;

  const resetAll = () => {
    setMonths('');
    setSizeId('us-letter-landscape');
    setSizeMenuOpen(false);
  };

  return (
    <div ref={sectionRootRef} className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E8D5B7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Calendar Options */}
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#5B4632]">
            Calendar
          </h2>

          {/* 1. Calendar Size & Page Count */}
          <div ref={optionsStartRef} className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632]">
              Calendar Size &amp; Page Count
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-12 gap-3.5 items-end">
              <div className="sm:col-span-4">
                <label
                  htmlFor="calendar-months-input"
                  className="block text-xs font-medium text-[#7A634C] mb-1.5"
                >
                  Months
                </label>
                <input
                  id="calendar-months-input"
                  type="number"
                  min={1}
                  max={24}
                  step={1}
                  inputMode="numeric"
                  placeholder="12"
                  value={months}
                  onChange={(e) => setMonths(e.target.value)}
                  className="w-full h-12 px-4 bg-[#FFFDF9] border border-[#DEC7A3] focus:border-[#C86B28] rounded-none text-[15px] sm:text-base text-[#5B4632] placeholder:text-[#7A634C] tabular-nums focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="calendar-total-pages"
                  className="block text-xs font-medium text-[#7A634C] mb-1.5"
                >
                  Total Page Count
                </label>
                <input
                  id="calendar-total-pages"
                  type="text"
                  readOnly
                  tabIndex={-1}
                  value={computedTotalPages !== null ? String(computedTotalPages) : ''}
                  placeholder="—"
                  className="w-full h-12 px-4 bg-[#F5E7CF] border border-[#E8D5B7] rounded-none text-[15px] sm:text-base text-[#7A634C] tabular-nums cursor-default focus:outline-none"
                />
              </div>
            </div>

            <div ref={sizeDropdownRef}>
              <span
                id="calendar-size-label"
                className="block text-xs font-medium text-[#7A634C] mb-1.5"
              >
                Calendar Size
              </span>
              <div className="relative">
                <button
                  id="calendar-size-select"
                  type="button"
                  aria-labelledby="calendar-size-label"
                  aria-haspopup="listbox"
                  aria-expanded={sizeMenuOpen}
                  onClick={() => setSizeMenuOpen((prev) => !prev)}
                  className={`w-full h-12 pl-4 pr-11 bg-[#FFFDF9] border rounded-none text-[15px] sm:text-base text-left flex items-center justify-between gap-2 transition-colors cursor-pointer focus:outline-none ${
                    sizeMenuOpen
                      ? 'border-[#C86B28]'
                      : 'border-[#DEC7A3] hover:border-[#C86B28]'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-medium text-[#5B4632]">{selectedSize.label}</span>{' '}
                    <span className="text-[#7A634C] text-sm">
                      ({selectedSize.dimensions})
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 absolute right-3.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                      sizeMenuOpen ? 'text-[#C86B28] rotate-180' : 'text-[#5B4632]'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {sizeMenuOpen && (
                    <motion.div
                      role="listbox"
                      aria-labelledby="calendar-size-label"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                      className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 bg-[#FFFDF9] border border-[#DEC7A3] rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.12)] max-h-[55vh] overflow-y-auto divide-y divide-[#F0E2CA]"
                    >
                      {CALENDAR_SIZES.map((size) => {
                        const isSelected = size.id === sizeId;
                        return (
                          <button
                            key={size.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setSizeId(size.id);
                              setSizeMenuOpen(false);
                            }}
                            className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#FBF3E4] text-[#5B4632]'
                                : 'bg-[#FFFDF9] hover:bg-[#FBF3E4]/65 text-[#5B4632]'
                            }`}
                          >
                            <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
                              <span
                                className={`text-[15px] sm:text-base tracking-[-0.01em] ${
                                  isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#5B4632]'
                                }`}
                              >
                                {size.label}
                              </span>
                              <span className="text-[13px] sm:text-sm text-[#7A634C] tabular-nums">
                                {size.dimensions}
                              </span>
                            </div>
                            {isSelected && (
                              <Check
                                className="w-4 h-4 text-[#C86B28] shrink-0"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 2. Binding Type, Interior Color & Paper Type in single 3-col row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
            {/* Binding Type */}
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#5B4632] mb-3">
                Binding Type
              </h3>
              <div className="p-0 rounded-none overflow-hidden bg-[#FFFDF9] border border-[#E8D5B7] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]">
                <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                  <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
                    <rect width="120" height="72" fill="#FBF3E4" />
                    <polygon points="22,22 96,12 104,48 30,58" fill="#5B4632" stroke="#5B4632" strokeWidth="1.2" />
                    <polygon points="30,58 104,48 102,56 28,66" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.2" />
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <path
                        key={i}
                        d={`M ${24 + i * 11} 18 C ${20 + i * 11} 10, ${28 + i * 11} 10, ${27 + i * 11} 23`}
                        fill="none"
                        stroke="#C86B28"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    ))}
                  </svg>
                </div>
                <span className="px-3 py-2.5 block text-xs sm:text-sm font-semibold text-[#C86B28]">
                  Wire-O
                </span>
              </div>
            </div>

            {/* Interior Color */}
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#5B4632] mb-3">
                Interior Color
              </h3>
              <div className="p-0 rounded-none overflow-hidden bg-[#FFFDF9] border border-[#E8D5B7] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]">
                <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                  <SafeImage
                    src="/assets/aistudio/Vibrant_Waterfront_Village_Reflection_83ab853f.webp"
                    alt="Premium color photographic interior page"
                    fallbackTitle="Premium Color"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="px-3 py-2.5 block text-xs sm:text-sm font-semibold text-[#C86B28]">
                  Premium Color
                </span>
              </div>
            </div>

            {/* Paper Type */}
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#5B4632] mb-3">
                Paper Type
              </h3>
              <div className="p-0 rounded-none overflow-hidden bg-[#FFFDF9] border border-[#E8D5B7] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]">
                <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                  <SafeImage
                    src="/assets/aistudio/Curved_Edge_White_Paper_Stack_0541cced.webp"
                    alt="100# white coated paper stack close-up"
                    fallbackTitle="100# White — Coated"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="px-3 py-2.5 block text-xs sm:text-sm font-semibold text-[#C86B28]">
                  100# White — Coated
                </span>
              </div>
            </div>
          </div>

          {/* Collapsible Estimate Rows */}
          <div className="border-t border-[#E8D5B7] divide-y divide-[#E8D5B7]">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenEstimate((prev) => (prev === 'bulk' ? null : 'bulk'))
                }
                aria-expanded={openEstimate === 'bulk'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Bulk Order &amp; Production Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'bulk' ? 'rotate-180 text-[#C86B28]' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence initial={false}>
                {openEstimate === 'bulk' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-[#7A634C] leading-relaxed">
                      Instant unit pricing tiers are coming soon. Share your calendar run quantity and selected layout via our Contact form for an exact bulk quote.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenEstimate((prev) => (prev === 'shipping' ? null : 'shipping'))
                }
                aria-expanded={openEstimate === 'shipping'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Quantity &amp; Shipping Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'shipping' ? 'rotate-180 text-[#C86B28]' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence initial={false}>
                {openEstimate === 'shipping' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-[#7A634C] leading-relaxed">
                      Every calendar order is flat-packed with corner protection in moisture-sealed export cartons for tracked worldwide courier delivery.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Live Preview & Configuration Summary */}
        <div
          ref={mainPreviewRef}
          className="lg:col-span-5 lg:sticky lg:top-[max(5.5rem,calc(50vh-17rem))]"
        >
          <div className="bg-[#FBF3E4] border border-[#E8D5B7] rounded-none overflow-hidden">
            {/* Interactive 3D Calendar Preview Viewport */}
            <div className="relative aspect-[16/11] w-full rounded-none overflow-hidden bg-[#F5D292]/30 border-b border-[#E8D5B7]">
              <CalendarPreview3D
                sizeId={sizeId}
                months={hasValidMonths ? parsedMonths : 12}
              />
            </div>

            <div className="p-5 sm:p-6">
              {/* Specs Grid (2x3) */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Months
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632] tabular-nums">
                  {hasValidMonths ? `${parsedMonths} months` : '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Total Page Count
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632] tabular-nums">
                  {computedTotalPages !== null ? `${computedTotalPages} pages` : '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Calendar Size
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedSize.label}</div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Interior Color
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">Premium Color</div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Binding Type
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">Calendar Wire-O</div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Paper Type
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">100# White — Coated</div>
              </div>
            </div>

            {/* Reset & Free Check Row */}
            <div className="mt-5 pt-5 border-t border-[#E8D5B7] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-4 text-xs font-medium text-[#5B4632] bg-[#FFFDF9] hover:bg-[#F5D292]/35 border border-[#E8D5B7] rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Reset Options</span>
              </button>
              <span className="text-xs font-medium text-[#7A634C]">Free File Check</span>
            </div>

            {/* Coming Soon Price + Primary CTA */}
            <div className="mt-5 pt-5 border-t border-[#E8D5B7]">
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <span className="text-xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                  Coming Soon
                </span>
                <span className="text-xs text-[#7A634C]">per Calendar</span>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
              >
                <span>Request Calendar Quote</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-[#7A634C] text-center">
                Bulk orders only — further discounts are available. Contact us for custom bulk rates.
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom-Right Floating Corner Preview (portaled to body so fixed positioning stays pinned to viewport) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showMobileMini && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                onClick={() =>
                  mainPreviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
                aria-label="Scroll to full calendar preview"
                className="lg:hidden fixed bottom-4 right-4 z-30 w-[136px] p-0 bg-[#FFFDF9] border border-[#C86B28]/45 rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.2)] overflow-hidden text-left cursor-pointer"
              >
                <div className="h-[92px] w-full bg-[#F5D292]/30">
                  <CalendarPreview3D
                    compact
                    sizeId={sizeId}
                    months={hasValidMonths ? parsedMonths : 12}
                  />
                </div>
                <div className="px-2.5 py-1.5 border-t border-[#E8D5B7] bg-[#FFFDF9] text-center truncate">
                  <span className="text-[11px] font-medium text-[#7A634C]">Price: </span>
                  <span className="text-[11px] font-semibold tracking-[-0.01em] text-[#5B4632]">
                    Soon
                  </span>
                </div>
              </motion.button>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
