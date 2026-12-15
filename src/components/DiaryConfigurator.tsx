import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import { DiaryPreview3D } from './DiaryPreview3D';
import { useMobileMiniPreviewVisibility } from '../hooks/useMobileMiniPreviewVisibility';

interface DiaryConfiguratorProps {
  onContactClick: () => void;
}

const DIARY_SIZES = [
  { id: 'a5', label: 'A5 Executive', dimensions: '5.83 × 8.27 in / 148 × 210 mm' },
  { id: 'executive', label: 'B5 Corporate', dimensions: '7 × 10 in / 178 × 254 mm' },
  { id: 'us-trade', label: 'US Trade Planner', dimensions: '6 × 9 in / 152 × 229 mm' },
  { id: 'pocket', label: 'Pocket Field Diary', dimensions: '4.25 × 6.875 in / 108 × 175 mm' },
] as const;

const COVER_MATERIALS = [
  { id: 'leatherette', label: 'PU Leatherette Cover' },
  { id: 'linen', label: 'Smyth-Sewn Linen Cloth' },
  { id: 'casewrap', label: 'Printed Matte Casewrap' },
] as const;

const INTERIOR_PAPERS = [
  { id: 'ivory-dated', label: '80 GSM Ivory (Dated)' },
  { id: 'white-ruled', label: '80 GSM White (Ruled)' },
  { id: 'executive-planner', label: 'Executive Schedule + Notes' },
] as const;

const DIARY_BUNDLES = [
  { id: 'diary-pen-set', label: 'Diary + Engraved Pen Set' },
  { id: 'ribbon-foil', label: 'Ribbon Marker + Foil Stamp' },
  { id: 'elastic-box', label: 'Elastic Closure + Gift Box' },
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function CoverThumbnail({ id }: { id: string }) {
  if (id === 'linen') {
    return (
      <SafeImage
        src="/assets/aistudio/Hardcover_Book_Corner_in_Charcoal_and_Grey_dc92e209.webp"
        alt="Textured Smyth-sewn linen hardcover diary corner"
        fallbackTitle="Linen Cloth"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'casewrap') {
    return (
      <SafeImage
        src="/assets/aistudio/Charcoal_Hardcover_Book_Corner_9d2b2da8.webp"
        alt="Printed matte casewrap hardcover diary"
        fallbackTitle="Matte Casewrap"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <SafeImage
      src="/assets/aistudio/Luxury_Black_Journal_and_Pen_Gift_Set_92309f26.png"
      alt="Black PU leatherette hardcover custom diary"
      fallbackTitle="PU Leatherette"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function PaperThumbnail({ id }: { id: string }) {
  if (id === 'white-ruled') {
    return (
      <SafeImage
        src="/assets/aistudio/Minimalist_White_Paper_Stack_Close-Up_1045b5eb.webp"
        alt="80 GSM crisp white diary sheets"
        fallbackTitle="80 GSM White"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'executive-planner') {
    return (
      <SafeImage
        src="/src/assets/images/service_journals_1796468222811.jpg"
        alt="Executive daily schedule and planner diary pages"
        fallbackTitle="Executive Planner"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <SafeImage
      src="/assets/aistudio/Curved_Ivory_Notebook_Edge_0ee5799a.webp"
      alt="80 GSM ivory cream fountain-pen friendly diary paper"
      fallbackTitle="80 GSM Ivory"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function BundleThumbnail({ id }: { id: string }) {
  if (id === 'diary-pen-set') {
    return (
      <SafeImage
        src="/src/assets/images/service_custom_pens_1796814623727.jpg"
        alt="Laser-engraved metal pens matched with custom diaries"
        fallbackTitle="Diary + Pen Set"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'elastic-box') {
    return (
      <SafeImage
        src="/assets/aistudio/Luxury_Black_Journal_and_Pen_Gift_Set_92309f26.png"
        alt="Hardcover diary with elastic closure and presentation gift box"
        fallbackTitle="Elastic + Gift Box"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <SafeImage
      src="/assets/aistudio/Glossy_Black_Book_Mockup_with_Gold_Typography_2b154892.webp"
      alt="Foil-stamped cover with woven ribbon bookmark"
      fallbackTitle="Ribbon + Foil"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

export function DiaryConfigurator({ onContactClick }: DiaryConfiguratorProps) {
  const [sizeId, setSizeId] = useState<string>('a5');
  const [pageCount, setPageCount] = useState<string>('192');
  const [coverId, setCoverId] = useState<string>('leatherette');
  const [paperId, setPaperId] = useState<string>('ivory-dated');
  const [bundleId, setBundleId] = useState<string>('diary-pen-set');
  const [isDiaryOpen, setIsDiaryOpen] = useState<boolean>(false);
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

  const selectedSize = DIARY_SIZES.find((s) => s.id === sizeId) ?? DIARY_SIZES[0];
  const selectedCover = COVER_MATERIALS.find((c) => c.id === coverId) ?? COVER_MATERIALS[0];
  const selectedPaper = INTERIOR_PAPERS.find((p) => p.id === paperId) ?? INTERIOR_PAPERS[0];
  const selectedBundle = DIARY_BUNDLES.find((b) => b.id === bundleId) ?? DIARY_BUNDLES[0];

  const parsedPages = Number(pageCount);
  const hasValidPages =
    pageCount.trim() !== '' &&
    Number.isInteger(parsedPages) &&
    parsedPages >= 40 &&
    parsedPages <= 500;

  return (
    <div ref={sectionRootRef} className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E8D5B7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Diary & Pen Workflow Options */}
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#5B4632]">
            Diary &amp; Pen
          </h2>

          {/* 1. Diary Size & Page Count */}
          <div ref={optionsStartRef} className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632]">
              Diary Size &amp; Page Count
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
              <div className="sm:col-span-8" ref={sizeDropdownRef}>
                <span id="diary-size-label" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                  Diary Trim Format
                </span>
                <div className="relative">
                  <button
                    id="diary-size-select"
                    type="button"
                    aria-labelledby="diary-size-label"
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
                        aria-labelledby="diary-size-label"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                        className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 bg-[#FFFDF9] border border-[#DEC7A3] rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.12)] max-h-[55vh] overflow-y-auto divide-y divide-[#F0E2CA]"
                      >
                        {DIARY_SIZES.map((size) => {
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

              <div className="sm:col-span-4">
                <label htmlFor="diary-page-count" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                  Page Count (40–500)
                </label>
                <input
                  id="diary-page-count"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={3}
                  placeholder="192"
                  value={pageCount}
                  onChange={(e) => setPageCount(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  className="w-full h-12 px-4 bg-[#FFFDF9] border border-[#DEC7A3] focus:border-[#C86B28] rounded-none text-[15px] sm:text-base text-[#5B4632] placeholder:text-[#7A634C] tabular-nums focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 2. Cover Material & Smyth-Sewn Binding */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Cover Material &amp; Binding
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {COVER_MATERIALS.map((option) => {
                const isSelected = coverId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setCoverId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <CoverThumbnail id={option.id} />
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

          {/* 3. Interior Paper & Layout */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Interior Paper &amp; Layout
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {INTERIOR_PAPERS.map((option) => {
                const isSelected = paperId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setPaperId(option.id);
                      setIsDiaryOpen(true);
                    }}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <PaperThumbnail id={option.id} />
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

          {/* 4. Bookmark, Foil & Custom Pen Pairing */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Bookmark, Foil &amp; Pen Pairing
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {DIARY_BUNDLES.map((option) => {
                const isSelected = bundleId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setBundleId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <BundleThumbnail id={option.id} />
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
                <span>Diary Binding, Foil &amp; Pen Engraving Process</span>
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
                      Interior signatures are Smyth-sewn to open completely flat, cased into rigid leatherette or linen boards with hot-foil or blind-debossed branding, fitted with woven satin ribbon markers, and paired with laser-engraved metal pens.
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
                <span>Gift Box Packing &amp; Delivery Estimates</span>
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
                      Each diary or diary-and-pen gift set is shrink-wrapped or nestled in foam-lined presentation boxes inside heavy export cartons for tracked worldwide delivery.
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
              <DiaryPreview3D
                sizeId={sizeId}
                pageCount={hasValidPages ? parsedPages : 192}
                coverId={coverId}
                paperId={paperId}
                bundleId={bundleId}
                isOpen={isDiaryOpen}
                onToggleOpen={() => setIsDiaryOpen((prev) => !prev)}
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Diary Size
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedSize.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Page Count
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632] tabular-nums">
                    {hasValidPages ? `${parsedPages} pages` : '—'}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Cover Material
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedCover.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Interior Paper
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedPaper.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Pairing &amp; Finish
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedBundle.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Binding
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">Smyth-Sewn Lay-Flat</div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#E8D5B7]">
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <span className="text-xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                    Coming Soon
                  </span>
                  <span className="text-xs text-[#7A634C]">
                    {bundleId === 'diary-pen-set' ? 'per Gift Set' : 'per Diary'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
                >
                  <span>Request Diary Quote</span>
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
                aria-label="Scroll to full Diary preview"
                className="lg:hidden fixed bottom-4 right-4 z-30 w-[136px] p-0 bg-[#FFFDF9] border border-[#C86B28]/45 rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.2)] overflow-hidden text-left cursor-pointer"
              >
                <div className="h-[92px] w-full bg-[#F5D292]/30">
                  <DiaryPreview3D
                    compact
                    sizeId={sizeId}
                    pageCount={hasValidPages ? parsedPages : 192}
                    coverId={coverId}
                    paperId={paperId}
                    bundleId={bundleId}
                    isOpen={isDiaryOpen}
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
