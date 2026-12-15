import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import { IdCardPreview3D } from './IdCardPreview3D';
import { useMobileMiniPreviewVisibility } from '../hooks/useMobileMiniPreviewVisibility';

interface IdCardConfiguratorProps {
  onContactClick: () => void;
}

const BADGE_FORMATS = [
  { id: 'cr80-vertical', label: 'CR80 Vertical Badge', dimensions: '2.125 × 3.375 in / 54 × 85.6 mm' },
  { id: 'cr80-horizontal', label: 'CR80 Horizontal Badge', dimensions: '3.375 × 2.125 in / 85.6 × 54 mm' },
  { id: 'event-pass', label: 'Event / Conference Pass', dimensions: '3 × 4 in / 76 × 102 mm' },
] as const;

const PRINT_SIDES = [
  { id: 'double', label: 'Double-Sided (Front + Back)' },
  { id: 'single', label: 'Single-Sided (Front Only)' },
] as const;

const CARD_MATERIALS = [
  { id: 'pvc-800', label: '800 Micron Rigid PVC' },
  { id: 'rfid-pvc', label: 'RFID / Smart Chip PVC' },
  { id: 'laminated-pouch', label: 'Laminated Event Pouch' },
] as const;

const SURFACE_OPTIONS = [
  { id: 'glossy', label: 'Glossy Laminated' },
  { id: 'matte', label: 'Matte Anti-Glare' },
  { id: 'qr-variable', label: 'QR + Variable Roster' },
] as const;

const ATTACHMENT_OPTIONS = [
  { id: 'ribbon-hook', label: 'Printed Ribbon + Hook' },
  { id: 'acrylic-holder', label: 'Acrylic Badge Holder' },
  { id: 'slot-only', label: 'Slot-Punched Card Only' },
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function MaterialThumbnail({ id }: { id: string }) {
  if (id === 'rfid-pvc') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="30" y="18" width="100" height="64" rx="6" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.6" />
        <rect x="44" y="40" width="22" height="18" rx="3" fill="#E5C07B" stroke="#C86B28" strokeWidth="1.4" />
        <path d="M 96 42 Q 104 50 96 58" fill="none" stroke="#C86B28" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 103 37 Q 114 50 103 63" fill="none" stroke="#C86B28" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 110 32 Q 124 50 110 68" fill="none" stroke="#C86B28" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'laminated-pouch') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="26" y="14" width="108" height="72" rx="6" fill="#FFFDF9" fillOpacity="0.65" stroke="#C86B28" strokeWidth="1.5" strokeDasharray="4 2" />
        <rect x="34" y="22" width="92" height="56" rx="4" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
        <line x1="48" y1="45" x2="104" y2="45" stroke="#5B4632" strokeWidth="3" strokeLinecap="round" />
        <line x1="48" y1="57" x2="88" y2="57" stroke="#7A634C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <SafeImage
      src="/src/assets/images/service_custom_id_cards_1796640405649.jpg"
      alt="800 micron rigid PVC printed ID cards"
      fallbackTitle="800 Micron PVC"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function SurfaceThumbnail({ id }: { id: string }) {
  if (id === 'qr-variable') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="30" y="18" width="100" height="64" rx="5" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
        <rect x="42" y="31" width="24" height="24" fill="#5B4632" />
        <rect x="46" y="35" width="7" height="7" fill="#FFFDF9" />
        <rect x="55" y="44" width="7" height="7" fill="#FFFDF9" />
        <line x1="76" y1="36" x2="116" y2="36" stroke="#C86B28" strokeWidth="3" strokeLinecap="round" />
        <line x1="76" y1="47" x2="110" y2="47" stroke="#5B4632" strokeWidth="2" strokeLinecap="round" />
        <line x1="42" y1="68" x2="116" y2="68" stroke="#5B4632" strokeWidth="4" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (id === 'matte') {
    return (
      <SafeImage
        src="/assets/aistudio/Matte_Black_Yellow_Images_Book_Mockup_3bf57769.webp"
        alt="Matte anti-glare badge surface"
        fallbackTitle="Matte Anti-Glare"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <SafeImage
      src="/assets/aistudio/Glossy_Black_Book_Mockup_with_Gold_Typography_2b154892.webp"
      alt="Glossy laminated ID card surface"
      fallbackTitle="Glossy Laminated"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function AttachmentThumbnail({ id }: { id: string }) {
  if (id === 'acrylic-holder') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="50" y="14" width="60" height="76" rx="6" fill="#E8E4DC" stroke="#7A634C" strokeWidth="1.6" />
        <rect x="56" y="24" width="48" height="60" rx="4" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.2" />
        <rect x="70" y="17" width="20" height="4" rx="2" fill="#5B4632" />
        <circle cx="80" cy="44" r="9" fill="#DEC7A3" />
        <line x1="65" y1="64" x2="95" y2="64" stroke="#C86B28" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'slot-only') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="53" y="15" width="54" height="72" rx="5" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
        <rect x="70" y="20" width="20" height="5" rx="2.5" fill="#FBF3E4" stroke="#C86B28" strokeWidth="1.6" />
        <circle cx="80" cy="44" r="9" fill="#DEC7A3" />
        <line x1="66" y1="64" x2="94" y2="64" stroke="#5B4632" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <SafeImage
      src="/src/assets/images/service_id_cards_ribbons_1796814624943.jpg"
      alt="Custom ID badges attached to woven printed lanyard ribbons"
      fallbackTitle="Printed Ribbon + Hook"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

export function IdCardConfigurator({ onContactClick }: IdCardConfiguratorProps) {
  const [formatId, setFormatId] = useState<string>('cr80-vertical');
  const [sidesId, setSidesId] = useState<string>('double');
  const [materialId, setMaterialId] = useState<string>('pvc-800');
  const [finishId, setFinishId] = useState<string>('glossy');
  const [attachmentId, setAttachmentId] = useState<string>('ribbon-hook');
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

  const selectedFormat = BADGE_FORMATS.find((f) => f.id === formatId) ?? BADGE_FORMATS[0];
  const selectedSides = PRINT_SIDES.find((s) => s.id === sidesId) ?? PRINT_SIDES[0];
  const selectedMaterial = CARD_MATERIALS.find((m) => m.id === materialId) ?? CARD_MATERIALS[0];
  const selectedFinish = SURFACE_OPTIONS.find((s) => s.id === finishId) ?? SURFACE_OPTIONS[0];
  const selectedAttachment =
    ATTACHMENT_OPTIONS.find((a) => a.id === attachmentId) ?? ATTACHMENT_OPTIONS[0];

  return (
    <div ref={sectionRootRef} className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E8D5B7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: ID Card Workflow Options */}
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#5B4632]">
            ID Card
          </h2>

          {/* 1. Badge Format & Print Sides */}
          <div ref={optionsStartRef} className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632]">
              Badge Format &amp; Print Sides
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
              <div className="sm:col-span-7" ref={sizeDropdownRef}>
                <span id="idcard-format-label" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                  Badge Size &amp; Orientation
                </span>
                <div className="relative">
                  <button
                    id="idcard-format-select"
                    type="button"
                    aria-labelledby="idcard-format-label"
                    aria-haspopup="listbox"
                    aria-expanded={sizeMenuOpen}
                    onClick={() => setSizeMenuOpen((prev) => !prev)}
                    className={`w-full h-12 pl-4 pr-11 bg-[#FFFDF9] border rounded-none text-[15px] sm:text-base text-left flex items-center justify-between gap-2 transition-colors cursor-pointer focus:outline-none ${
                      sizeMenuOpen ? 'border-[#C86B28]' : 'border-[#DEC7A3] hover:border-[#C86B28]'
                    }`}
                  >
                    <span className="truncate">
                      <span className="font-medium text-[#5B4632]">{selectedFormat.label}</span>{' '}
                      <span className="text-[#7A634C] text-sm">({selectedFormat.dimensions})</span>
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
                        aria-labelledby="idcard-format-label"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                        className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 bg-[#FFFDF9] border border-[#DEC7A3] rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.12)] max-h-[55vh] overflow-y-auto divide-y divide-[#F0E2CA]"
                      >
                        {BADGE_FORMATS.map((fmt) => {
                          const isSelected = fmt.id === formatId;
                          return (
                            <button
                              key={fmt.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setFormatId(fmt.id);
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
                                  {fmt.label}
                                </span>
                                <span className="text-[13px] sm:text-sm text-[#7A634C] tabular-nums">
                                  {fmt.dimensions}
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

          {/* 2. Card Material & Core */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Card Material &amp; Core
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {CARD_MATERIALS.map((option) => {
                const isSelected = materialId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMaterialId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <MaterialThumbnail id={option.id} />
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

          {/* 3. Surface Finish & Variable Data */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Surface Finish &amp; Variable Data
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {SURFACE_OPTIONS.map((option) => {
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
                      <SurfaceThumbnail id={option.id} />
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

          {/* 4. Lanyard Ribbon & Clip Attachment */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Lanyard Ribbon &amp; Attachment
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {ATTACHMENT_OPTIONS.map((option) => {
                const isSelected = attachmentId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setAttachmentId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <AttachmentThumbnail id={option.id} />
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
                <span>ID Card Roster Merge &amp; Lamination Process</span>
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
                      Share your staff or student Excel/CSV roster and photo folder—we merge individual names, ID numbers, and QR codes, fuse print onto 800-micron waterproof PVC, die-cut clean oval slots, and print matching woven lanyards.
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
                <span>Sorting &amp; Delivery Estimates</span>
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
                      Badges are sorted sequentially by department or class inside scratch-free sleeves, bundled with matching lanyard clips for fast distribution on arrival.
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
              <IdCardPreview3D
                formatId={formatId}
                sidesId={sidesId}
                materialId={materialId}
                finishId={finishId}
                attachmentId={attachmentId}
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Badge Format
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedFormat.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Print Sides
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">
                    {selectedSides.id === 'double' ? 'Double-Sided' : 'Single-Sided'}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Card Material
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedMaterial.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Finish &amp; Data
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedFinish.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Attachment
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedAttachment.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Punch Style
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">
                    {attachmentId === 'acrylic-holder' ? 'Acrylic Frame' : 'Oval Slot Punch'}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#E8D5B7]">
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <span className="text-xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                    Coming Soon
                  </span>
                  <span className="text-xs text-[#7A634C]">per Card Set</span>
                </div>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
                >
                  <span>Request ID Card Quote</span>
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
                aria-label="Scroll to full ID Card preview"
                className="lg:hidden fixed bottom-4 right-4 z-30 w-[136px] p-0 bg-[#FFFDF9] border border-[#C86B28]/45 rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.2)] overflow-hidden text-left cursor-pointer"
              >
                <div className="h-[92px] w-full bg-[#F5D292]/30">
                  <IdCardPreview3D
                    compact
                    formatId={formatId}
                    sidesId={sidesId}
                    materialId={materialId}
                    finishId={finishId}
                    attachmentId={attachmentId}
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
