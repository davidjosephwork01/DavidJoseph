import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import { VisitingCardPreview3D } from './VisitingCardPreview3D';
import { useMobileMiniPreviewVisibility } from '../hooks/useMobileMiniPreviewVisibility';

interface VisitingCardConfiguratorProps {
  onContactClick: () => void;
}

const CARD_SIZES = [
  { id: 'us-standard', label: 'Standard US', dimensions: '3.5 × 2 in / 89 × 51 mm' },
  { id: 'eu-iso', label: 'European / ISO', dimensions: '3.35 × 2.17 in / 85 × 55 mm' },
  { id: 'square', label: 'Square Card', dimensions: '2.5 × 2.5 in / 64 × 64 mm' },
  { id: 'slim', label: 'Slim Mini Card', dimensions: '3.5 × 1.5 in / 89 × 38 mm' },
] as const;

const PRINT_SIDES = [
  { id: 'double', label: 'Double-Sided (4/4)' },
  { id: 'single', label: 'Single-Sided (4/0)' },
] as const;

const CARDSTOCKS = [
  { id: '350-art', label: '350 GSM Art Card' },
  { id: '400-matte', label: '400 GSM Heavy Matte' },
  { id: '320-cotton', label: '320 GSM Textured Cotton' },
] as const;

const LAMINATIONS = [
  { id: 'matte-velvet', label: 'Matte Velvet' },
  { id: 'glossy-sheen', label: 'Glossy Sheen' },
  { id: 'uncoated-natural', label: 'Uncoated Natural' },
] as const;

const CORNER_CRAFTS = [
  { id: 'square-corners', label: 'Sharp Square Corners' },
  { id: 'rounded-corners', label: 'Rounded Corners (4mm)' },
  { id: 'foil-accent', label: 'Gold / Spot Foil Accent' },
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function StockThumbnail({ id }: { id: string }) {
  if (id === '320-cotton') {
    return (
      <SafeImage
        src="/assets/aistudio/Curved_Ivory_Notebook_Edge_0ee5799a.webp"
        alt="320 GSM textured cotton card edge close-up"
        fallbackTitle="320 GSM Cotton"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === '400-matte') {
    return (
      <SafeImage
        src="/assets/aistudio/Matte_Black_Yellow_Images_Book_Mockup_3bf57769.webp"
        alt="400 GSM heavy matte rigid cardstock"
        fallbackTitle="400 GSM Heavy Matte"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <SafeImage
      src="/assets/aistudio/Minimalist_White_Paper_Stack_Close-Up_1045b5eb.webp"
      alt="350 GSM smooth art cardstock stack"
      fallbackTitle="350 GSM Art Card"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function FinishThumbnail({ id }: { id: string }) {
  if (id === 'glossy-sheen') {
    return (
      <SafeImage
        src="/assets/aistudio/Glossy_Black_Book_Mockup_with_Gold_Typography_2b154892.webp"
        alt="Glossy UV reflective lamination finish"
        fallbackTitle="Glossy Sheen"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'uncoated-natural') {
    return (
      <SafeImage
        src="/assets/aistudio/Curved_Edge_White_Paper_Stack_0541cced.webp"
        alt="Uncoated natural paper grain"
        fallbackTitle="Uncoated Natural"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <SafeImage
      src="/src/assets/images/service_custom_visiting_cards_1796640405407.jpg"
      alt="Matte velvet laminated visiting cards"
      fallbackTitle="Matte Velvet"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function CraftThumbnail({ id }: { id: string }) {
  if (id === 'rounded-corners') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="26" y="20" width="108" height="60" rx="11" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.6" />
        <path d="M 116 20 Q 134 20 134 38" fill="none" stroke="#C86B28" strokeWidth="2.4" />
        <line x1="42" y1="45" x2="96" y2="45" stroke="#5B4632" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="57" x2="78" y2="57" stroke="#7A634C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'foil-accent') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="26" y="20" width="108" height="60" fill="#2A221B" stroke="#5B4632" strokeWidth="1.5" />
        <rect x="42" y="34" width="32" height="5" fill="#D9AA4C" />
        <line x1="42" y1="50" x2="104" y2="50" stroke="#E8C57B" strokeWidth="3" strokeLinecap="round" />
        <line x1="42" y1="62" x2="84" y2="62" stroke="#FFFDF9" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
      <rect width="160" height="100" fill="#FBF3E4" />
      <rect x="26" y="20" width="108" height="60" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.6" />
      <polyline points="122,20 134,20 134,32" fill="none" stroke="#C86B28" strokeWidth="2.4" />
      <line x1="42" y1="45" x2="96" y2="45" stroke="#5B4632" strokeWidth="3" strokeLinecap="round" />
      <line x1="42" y1="57" x2="78" y2="57" stroke="#7A634C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function VisitingCardConfigurator({ onContactClick }: VisitingCardConfiguratorProps) {
  const [sizeId, setSizeId] = useState<string>('us-standard');
  const [sidesId, setSidesId] = useState<string>('double');
  const [stockId, setStockId] = useState<string>('350-art');
  const [finishId, setFinishId] = useState<string>('matte-velvet');
  const [craftId, setCraftId] = useState<string>('square-corners');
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
      if (sizeDropdownRef.current && !sizeDropdownRef.current.contains(event.target as Node)) {
        setSizeMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSizeMenuOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [sizeMenuOpen]);

  const selectedSize = CARD_SIZES.find((s) => s.id === sizeId) ?? CARD_SIZES[0];
  const selectedSides = PRINT_SIDES.find((s) => s.id === sidesId) ?? PRINT_SIDES[0];
  const selectedStock = CARDSTOCKS.find((s) => s.id === stockId) ?? CARDSTOCKS[0];
  const selectedFinish = LAMINATIONS.find((f) => f.id === finishId) ?? LAMINATIONS[0];
  const selectedCraft = CORNER_CRAFTS.find((c) => c.id === craftId) ?? CORNER_CRAFTS[0];

  return (
    <div ref={sectionRootRef} className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E8D5B7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Visiting Card Workflow Options */}
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#5B4632]">
            Visiting Card
          </h2>

          {/* 1. Card Size & Print Sides */}
          <div ref={optionsStartRef} className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632]">
              Card Trim Size &amp; Print Sides
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
              <div className="sm:col-span-7" ref={sizeDropdownRef}>
                <span id="vcard-size-label" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                  Card Trim Format
                </span>
                <div className="relative">
                  <button
                    id="vcard-size-select"
                    type="button"
                    aria-labelledby="vcard-size-label"
                    aria-haspopup="listbox"
                    aria-expanded={sizeMenuOpen}
                    onClick={() => setSizeMenuOpen((prev) => !prev)}
                    className={`w-full h-12 pl-4 pr-11 bg-[#FFFDF9] border rounded-none text-[15px] sm:text-base text-left flex items-center justify-between gap-2 transition-colors cursor-pointer focus:outline-none ${
                      sizeMenuOpen ? 'border-[#C86B28]' : 'border-[#DEC7A3] hover:border-[#C86B28]'
                    }`}
                  >
                    <span className="truncate">
                      <span className="font-medium text-[#5B4632]">{selectedSize.label}</span>{' '}
                      <span className="text-[#7A634C] text-sm">({selectedSize.dimensions})</span>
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
                        aria-labelledby="vcard-size-label"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                        className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 bg-[#FFFDF9] border border-[#DEC7A3] rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.12)] max-h-[55vh] overflow-y-auto divide-y divide-[#F0E2CA]"
                      >
                        {CARD_SIZES.map((size) => {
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
                                <Check className="w-4 h-4 text-[#C86B28] shrink-0" strokeWidth={2} aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="sm:col-span-5">
                <span className="block text-xs font-medium text-[#7A634C] mb-1.5">Print Sides</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {PRINT_SIDES.map((option) => {
                    const isSelected = sidesId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSidesId(option.id)}
                        aria-pressed={isSelected}
                        className={`h-12 px-3 border rounded-none text-xs sm:text-[13px] text-center transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#FFFDF9] border-[#E8D5B7] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28] font-semibold text-[#C86B28]'
                            : 'bg-[#FBF3E4] border-[#E8D5B7] hover:bg-[#FFFDF9] font-medium text-[#7A634C]'
                        }`}
                      >
                        {option.id === 'double' ? 'Double-Sided' : 'Single-Sided'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Cardstock Weight & Board */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Cardstock Weight
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {CARDSTOCKS.map((option) => {
                const isSelected = stockId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setStockId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <StockThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Lamination & Surface Finish */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Lamination &amp; Surface Finish
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {LAMINATIONS.map((option) => {
                const isSelected = finishId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFinishId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <FinishThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Corner Cut & Craft Detail */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Corner Cut &amp; Craft Detail
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {CORNER_CRAFTS.map((option) => {
                const isSelected = craftId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setCraftId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <CraftThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible Estimate Rows */}
          <div className="border-t border-[#E8D5B7] divide-y divide-[#E8D5B7]">
            <div>
              <button
                type="button"
                onClick={() => setOpenEstimate((prev) => (prev === 'bulk' ? null : 'bulk'))}
                aria-expanded={openEstimate === 'bulk'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Visiting Card Print &amp; Trim Process</span>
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
                      Cards undergo safe-zone &amp; 3mm bleed verification, high-density CMYK offset printing, soft-touch or glossy lamination, precision guillotine trimming, and optional corner rounding or hot-foil stamping.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenEstimate((prev) => (prev === 'shipping' ? null : 'shipping'))}
                aria-expanded={openEstimate === 'shipping'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Box Packing &amp; Delivery Estimates</span>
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
                      Sorted neatly in rigid 100-card or 500-card dust-free boxes and cushioned inside export cartons for tracked door-to-door worldwide delivery.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Live 3D Preview & Specs Summary */}
        <div
          ref={mainPreviewRef}
          className="lg:col-span-5 lg:sticky lg:top-[max(5.5rem,calc(50vh-17rem))]"
        >
          <div className="bg-[#FBF3E4] border border-[#E8D5B7] rounded-none overflow-hidden">
            <div className="relative aspect-[16/11] w-full rounded-none overflow-hidden bg-[#F5D292]/30 border-b border-[#E8D5B7]">
              <VisitingCardPreview3D
                sizeId={sizeId}
                sidesId={sidesId}
                stockId={stockId}
                finishId={finishId}
                craftId={craftId}
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Card Size
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedSize.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Print Sides
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedSides.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Cardstock
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedStock.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Surface Finish
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedFinish.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Corner &amp; Craft
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedCraft.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Packing
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">Rigid Card Boxes</div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#E8D5B7]">
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <span className="text-xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                    Coming Soon
                  </span>
                  <span className="text-xs text-[#7A634C]">per 1,000 Cards</span>
                </div>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
                >
                  <span>Request Visiting Card Quote</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating Mini Preview */}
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
                aria-label="Scroll to full Visiting Card preview"
                className="lg:hidden fixed bottom-4 right-4 z-30 w-[136px] p-0 bg-[#FFFDF9] border border-[#C86B28]/45 rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.2)] overflow-hidden text-left cursor-pointer"
              >
                <div className="h-[92px] w-full bg-[#F5D292]/30">
                  <VisitingCardPreview3D
                    compact
                    sizeId={sizeId}
                    sidesId={sidesId}
                    stockId={stockId}
                    finishId={finishId}
                    craftId={craftId}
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
