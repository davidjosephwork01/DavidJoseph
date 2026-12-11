import { useState } from 'react';
import { ChevronDown, ArrowRight, Info, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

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
  };

  return (
    <div className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E5E5E5]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Calendar Options */}
        <div className="lg:col-span-7 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Calendar
            </h2>
            <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[12px] px-4 py-3 text-xs text-[#525252] max-w-sm">
              <span className="font-semibold text-[#0A0A0A] block">Bulk Print Ready</span>
              Twin-loop Wire-O binding with drilled hanger hole and prepress bleed verification.
            </div>
          </div>

          {/* 1. Calendar Size & Page Count */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
              Calendar Size &amp; Page Count
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-12 gap-3.5 items-end">
              <div className="sm:col-span-4">
                <label
                  htmlFor="calendar-months-input"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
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
                  className="w-full h-11 px-3.5 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] rounded-[10px] text-sm text-[#0A0A0A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/15"
                />
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="calendar-total-pages"
                  className="block text-xs font-medium text-[#525252] mb-1.5"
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
                  className="w-full h-11 px-3.5 bg-[#EDEDED] border border-[#E5E5E5] rounded-[10px] text-sm text-[#525252] tabular-nums cursor-default focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="calendar-size-select"
                className="block text-xs font-medium text-[#525252] mb-1.5"
              >
                Calendar Size
              </label>
              <div className="relative">
                <select
                  id="calendar-size-select"
                  value={sizeId}
                  onChange={(e) => setSizeId(e.target.value)}
                  className="w-full h-11 pl-3.5 pr-10 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] rounded-[10px] text-sm text-[#0A0A0A] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/15"
                >
                  {CALENDAR_SIZES.map((size) => (
                    <option key={size.id} value={size.id}>
                      {size.label} ({size.dimensions})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[#0A0A0A] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* 2. Binding Type, Interior Color & Paper Type in single 3-col row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Binding Type */}
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#0A0A0A] mb-3">
                Binding Type
              </h3>
              <div className="p-3 rounded-[12px] bg-white border-2 border-[#0A0A0A]">
                <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                  <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
                    <rect width="120" height="72" fill="#F5F5F5" />
                    <polygon points="22,22 96,12 104,48 30,58" fill="#171717" stroke="#0A0A0A" strokeWidth="1.2" />
                    <polygon points="30,58 104,48 102,56 28,66" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <path
                        key={i}
                        d={`M ${24 + i * 11} 18 C ${20 + i * 11} 10, ${28 + i * 11} 10, ${27 + i * 11} 23`}
                        fill="none"
                        stroke="#0A0A0A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    ))}
                  </svg>
                </div>
                <span className="mt-2.5 block text-xs sm:text-sm font-semibold text-[#0A0A0A]">
                  Wire-O
                </span>
              </div>
            </div>

            {/* Interior Color */}
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#0A0A0A] mb-3">
                Interior Color
              </h3>
              <div className="p-3 rounded-[12px] bg-white border-2 border-[#0A0A0A]">
                <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                  <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
                    <rect width="120" height="72" fill="#F5F5F5" />
                    <polygon points="20,16 96,10 102,52 26,58" fill="#262626" stroke="#0A0A0A" strokeWidth="1.2" />
                    <circle cx="46" cy="28" r="8" fill="#FFFFFF" fillOpacity="0.85" />
                    <polygon points="32,52 56,34 74,46 92,30 98,50" fill="#737373" />
                  </svg>
                </div>
                <span className="mt-2.5 block text-xs sm:text-sm font-semibold text-[#0A0A0A]">
                  Premium Color
                </span>
              </div>
            </div>

            {/* Paper Type */}
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#0A0A0A] mb-3">
                Paper Type
              </h3>
              <div className="p-3 rounded-[12px] bg-white border-2 border-[#0A0A0A]">
                <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                  <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
                    <rect width="120" height="72" fill="#F0F0F0" />
                    <polygon points="22,42 74,16 100,26 48,54" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.1" />
                    <polyline points="22,46 48,58 100,30" fill="none" stroke="#A3A3A3" strokeWidth="1" />
                    <polyline points="22,50 48,62 100,34" fill="none" stroke="#A3A3A3" strokeWidth="1" />
                    <polyline points="22,54 48,66 100,38" fill="none" stroke="#A3A3A3" strokeWidth="1" />
                  </svg>
                </div>
                <span className="mt-2.5 block text-xs sm:text-sm font-semibold text-[#0A0A0A]">
                  100# White — Coated
                </span>
              </div>
            </div>
          </div>

          {/* Collapsible Estimate Rows */}
          <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenEstimate((prev) => (prev === 'bulk' ? null : 'bulk'))
                }
                aria-expanded={openEstimate === 'bulk'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#525252] hover:text-[#0A0A0A] transition-colors cursor-pointer"
              >
                <span>Bulk Order &amp; Production Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'bulk' ? 'rotate-180 text-[#0A0A0A]' : ''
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
                    <p className="pb-4 text-sm text-[#737373] leading-relaxed">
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
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#525252] hover:text-[#0A0A0A] transition-colors cursor-pointer"
              >
                <span>Quantity &amp; Shipping Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'shipping' ? 'rotate-180 text-[#0A0A0A]' : ''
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
                    <p className="pb-4 text-sm text-[#737373] leading-relaxed">
                      Every calendar order is flat-packed with corner protection in moisture-sealed export cartons for tracked worldwide courier delivery.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Live Preview & Configuration Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[20px] p-5 sm:p-6">
            {/* 3D Calendar Preview Viewport */}
            <div className="relative aspect-[16/10] w-full rounded-[14px] overflow-hidden bg-[#ECECEC] border border-[#E5E5E5] flex items-center justify-center">
              <svg viewBox="0 0 220 140" className="w-48 h-32" aria-hidden="true">
                {/* Back stand tent leaf */}
                <polygon
                  points="70,32 140,22 152,108 82,118"
                  fill="#262626"
                  stroke="#0A0A0A"
                  strokeWidth="1.4"
                />
                {/* Inner page grid leaf */}
                <polygon
                  points="62,34 134,24 128,112 56,120"
                  fill="#FFFFFF"
                  stroke="#0A0A0A"
                  strokeWidth="1.3"
                />
                {/* Calendar grid lines */}
                <line x1="68" y1="54" x2="122" y2="46" stroke="#D4D4D4" strokeWidth="1" />
                <line x1="67" y1="68" x2="121" y2="60" stroke="#D4D4D4" strokeWidth="1" />
                <line x1="66" y1="82" x2="120" y2="74" stroke="#D4D4D4" strokeWidth="1" />
                <line x1="65" y1="96" x2="119" y2="88" stroke="#D4D4D4" strokeWidth="1" />
                {/* Twin-loop Wire-O top binding */}
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <ellipse
                    key={i}
                    cx={69 + i * 9}
                    cy={31 - i * 1.2}
                    rx="2.4"
                    ry="5.2"
                    fill="none"
                    stroke="#0A0A0A"
                    strokeWidth="1.4"
                  />
                ))}
              </svg>

              <span className="absolute inset-x-4 text-center text-xs sm:text-sm font-semibold text-[#0A0A0A] bg-white/88 backdrop-blur-sm border border-[#E5E5E5] rounded-full py-1.5 px-4 max-w-[230px] mx-auto">
                {hasValidMonths ? 'Options Selected · Ready' : 'Select all product options'}
              </span>
            </div>

            {/* Summary Note */}
            <div className="mt-5 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="text-xs">
                <span className="font-semibold text-[#0A0A0A] block">
                  Print Specification Summary
                </span>
                <span className="text-[#737373]">
                  {hasValidMonths
                    ? 'All calendar specifications selected for your bulk quote.'
                    : 'Enter months count to complete your calendar specification.'}
                </span>
              </div>
            </div>

            {/* Specs Grid (2x3) */}
            <div className="mt-5 pt-5 border-t border-[#E5E5E5] grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Months
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A] tabular-nums">
                  {hasValidMonths ? `${parsedMonths} months` : '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Total Page Count
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A] tabular-nums">
                  {computedTotalPages !== null ? `${computedTotalPages} pages` : '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Calendar Size
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">{selectedSize.label}</div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Interior Color
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">Premium Color</div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Binding Type
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">Calendar Wire-O</div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Paper Type
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">100# White — Coated</div>
              </div>
            </div>

            {/* Reset & Free Check Row */}
            <div className="mt-5 pt-5 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-4 text-xs font-medium text-[#0A0A0A] bg-white hover:bg-[#F5F5F5] border border-[#E5E5E5] rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Reset Options</span>
              </button>
              <span className="text-xs font-medium text-[#737373]">Free File Check</span>
            </div>

            {/* Coming Soon Price + Primary CTA */}
            <div className="mt-5 pt-5 border-t border-[#E5E5E5]">
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <span className="text-xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                  Coming Soon
                </span>
                <span className="text-xs text-[#737373]">per Calendar</span>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors cursor-pointer"
              >
                <span>Request Calendar Quote</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
